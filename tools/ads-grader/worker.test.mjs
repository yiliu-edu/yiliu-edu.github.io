// Run with Node 24. Real SQLite statements, isolated clocks and no outbound requests.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import worker from "./worker.mjs";

const origin = "https://yiliu-edu.github.io";
const migration = readFileSync(new URL("./0000_limits.sql", import.meta.url), "utf8");
const day = Date.parse("2026-04-15T18:00:00Z");
const limit = 2_000_000;
const sample = {
  client: 0,
  replies: [
    "What does success look like?", "How do riders find you?",
    "Test local ads for two weeks.", "Keep the total under $180.",
    "Track confirmed bookings.", "Could we meet on May 14?"
  ],
  note: "Maya will consider a proposal."
};
const report = {
  scores: ["open", "discovery", "plan", "price", "concern", "close", "crm"].map((skill, i) => ({
    skill, score: 2, quote: sample.replies[i] ?? sample.note, feedback: "Add more detail."
  }))
};
const reply = (data = report, usage = {input_tokens: 1601, output_tokens: 800}) =>
  Response.json({status: "completed", usage, output: [{
    type: "message", role: "assistant", content: [{type: "output_text", text: JSON.stringify(data)}]
  }]});

function fixture(t) {
  t.mock.timers.enable({apis: ["Date"], now: day});
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  sqlite.exec(migration);
  const env = {
    OPENAI_API_KEY: "test-only",
    P4_VISITOR_SALT: "test-salt",
    DB: {prepare(sql) {
      const statement = sqlite.prepare(sql);
      let values = {};
      return {
        bind(...args) {
          values = Object.fromEntries(args.map((arg, i) => [i + 1, arg]));
          return this;
        },
        async first() { return statement.get(values) ?? null; },
        async run() { return {success: true, meta: statement.run(values)}; }
      };
    }}
  };
  const rows = () => sqlite.prepare("SELECT * FROM p4_calls").all();
  const cost = () => rows().reduce((x, row) => x + row.cost_usd_micro, 0);
  const api = t.mock.method(globalThis, "fetch", async () => reply());
  const request = (path, method, headers, body) => worker.fetch(
    new Request("https://worker.example" + path, {method, headers, body}), env
  );
  const post = (version = 0, visitor = 1, headers = {}, body) =>
    request("/score", "POST", {
      origin, "content-type": "application/json",
      "x-p4-visitor": visitor.toString(16).padStart(32, "0"), ...headers
    }, body ?? JSON.stringify({...sample, note: sample.note + " " + version}));
  return {sqlite, env, request, post, rows, cost, api: api.mock};
}

test("health and allowed preflight are free, unsupported origins and malformed calls never reach the API", async t => {
  const {request, post, env, rows, api} = fixture(t);
  const preflight = await request("/score", "OPTIONS", {origin});
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("access-control-allow-origin"), origin);
  assert.match(preflight.headers.get("access-control-allow-headers"), /x-p4-visitor/i);
  assert.equal((await request("/score", "OPTIONS", {})).status, 403);
  assert.deepEqual(await (await request("/health", "GET", {origin})).json(), {active: true});
  assert.equal((await post(0, 1, {origin: "https://elsewhere.example"})).status, 403);
  assert.equal((await post(0, 1, {"content-type": "text/plain"})).status, 415);
  assert.equal((await post(0, 1, {"x-p4-visitor": ""})).status, 400);
  for (const invalid of ["{", "x".repeat(37000), JSON.stringify({...sample, note: ""}),
    JSON.stringify({...sample, model: "override"}), JSON.stringify({...sample, replies: []})]) {
    assert.equal((await post(0, 1, {}, invalid)).status, 400);
  }
  delete env.OPENAI_API_KEY;
  assert.deepEqual(await (await request("/health", "GET", {origin})).json(), {active: false});
  assert.equal((await post()).status, 503);
  assert.equal(api.callCount(), 0);
  assert.equal(rows().length, 0);
});

test("reserve before the only API call, settle rounded up and return verified suggestions only", async t => {
  const {post, rows, cost, api} = fixture(t);
  let held;
  api.mockImplementation(async () => {
    held = cost();
    return reply();
  });
  const response = await post();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), report);
  assert.equal(api.callCount(), 1);
  const [url, init] = api.calls[0].arguments;
  assert.equal(url, "https://api.openai.com/v1/responses");
  assert.equal(init.method, "POST");
  const payload = JSON.parse(init.body);
  assert.equal(payload.model, "gpt-6-luna");
  assert.equal(payload.max_output_tokens, 2048);
  assert.equal(payload.store, false);
  assert.equal(payload.text.format.strict, true);
  assert.ok(held >= Math.ceil(Buffer.byteLength(init.body) * 0.125 + 2048 * 0.5));
  assert.equal(cost(), Math.ceil(1601 * 0.125 + 800 * 0.5));
  assert.equal(rows().length, 1);
  assert.doesNotMatch(JSON.stringify(rows()), /Maya|180\.|test-only|test-salt|00000000000000000000000000000001/);
});

test("duplicate submissions, concurrent fourth attempt and the 31st site request are blocked until UTC midnight", async t => {
  const {post, api, rows} = fixture(t);
  assert.equal((await post()).status, 200);
  assert.equal((await post()).status, 429);
  const other = await Promise.all([1, 2, 3].map(n => post(n)));
  assert.deepEqual(other.map(x => x.status).sort(), [200, 200, 429]);
  assert.equal(api.callCount(), 3);
  for (let i = 2; i <= 28; i++) assert.equal((await post(0, i)).status, 200);
  const full = await post(0, 29);
  assert.equal(full.status, 429);
  assert.deepEqual(await full.json(), {code: "daily"});
  assert.equal(api.callCount(), 30);
  assert.equal(rows().length, 30);
  t.mock.timers.setTime(Date.parse("2026-04-16T00:00:00Z"));
  assert.equal((await post()).status, 200);
  assert.notEqual(rows()[0].visitor, rows().at(-1).visitor);
});

test("two concurrent requests compete for one remaining hold at the $2 boundary", {timeout: 3000}, async t => {
  const {sqlite, post, cost, api} = fixture(t);
  // Measure one hold for the fixed-size request, then place a prior charge in this month.
  let hold;
  api.mockImplementationOnce(async () => { hold = cost(); return reply(); });
  assert.equal((await post()).status, 200);
  sqlite.prepare("UPDATE p4_calls SET cost_usd_micro = ?, day = '2026-04-01'").run(limit - hold);
  const gate = Promise.withResolvers();
  api.mockImplementation(() => gate.promise);
  const racing = [post(1, 2), post(2, 3)];
  try {
    const blocked = await Promise.race(racing);
    assert.equal(blocked.status, 429);
    assert.deepEqual(await blocked.json(), {code: "monthly"});
    assert.equal(cost(), limit);
  } finally {
    gate.resolve(reply(report, null)); // Missing usage leaves the original hold in place.
  }
  assert.deepEqual((await Promise.all(racing)).map(r => r.status).sort(), [200, 429]);
  assert.equal(cost(), limit);
  assert.equal((await post(3, 4)).status, 429);
  assert.equal(api.callCount(), 2);
  t.mock.timers.setTime(Date.parse("2026-05-01T00:00:00Z"));
  api.mockImplementation(async () => reply());
  assert.equal((await post(3, 4)).status, 200);
});

test("ambiguous network failures keep the reservation and never auto-retry", async t => {
  const {post, cost, api, sqlite} = fixture(t);
  let held;
  api.mockImplementation(async () => { held = cost(); throw Error("sensitive upstream detail"); });
  const failed = await post();
  assert.equal(failed.status, 503);
  assert.deepEqual(await failed.json(), {code: "unavailable"});
  assert.ok(held > 0);
  assert.equal(cost(), held);
  assert.equal((await post()).status, 429);
  sqlite.exec("DROP TABLE p4_calls");
  assert.equal((await post(1)).status, 503);
  assert.equal(api.callCount(), 1);
});

test("bad evidence, incomplete output and provider throttling never become ratings", async t => {
  const {post, api} = fixture(t);
  const forged = structuredClone(report);
  forged.scores[3].quote = "No setup fees";
  api.mockImplementationOnce(async () => reply(forged), 0);
  api.mockImplementationOnce(async () => Response.json({status: "incomplete", output: []}), 1);
  api.mockImplementationOnce(async () => Response.json({error: "private"}, {status: 429}), 2);
  for (const [i, code] of ["unavailable", "unavailable", "busy"].entries()) {
    const response = await post(i);
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {code});
  }
  assert.equal(api.callCount(), 3);
});
