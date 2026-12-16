// Run with node --test tools/leo/answer-order.test.cjs from the repository root.
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const demo = fs.readFileSync(path.resolve(__dirname, "../../demos/leo-trainer-practice.html"), "utf8");
function section(from, to) {
  const start = demo.indexOf(from), end = demo.indexOf(to, start);
  assert.ok(start >= 0 && end > start, from);
  return demo.slice(start, end);
}
function practice(name) {
  let seed = 1234, snapshot;
  const env = {
    Math: {floor: Math.floor, random: () => (seed = (seed * 16807) % 2147483647) / 2147483647},
    document: {createElement: () => ({isConnected:true})},
    R0: () => env.round,
    renderMap() {},
    save() { snapshot = JSON.stringify(env.round); },
    resume() { env.round = JSON.parse(snapshot); }
  };
  const source = [
    section("function right(item)", "function finish("),
    section("function shuffledCopy(", "const RND ="),
    section("const " + name + " = [", "const S = R0()"),
    "this.items = " + name
  ].join("\n");
  vm.runInNewContext(source, env);
  return env;
}
const fresh = () => ({k:0, h:[], miss:[], pts:0});

for (const [name, counts] of [["Q", [1,2,2]], ["D", [2,2,3]]]) {
  test(name + " distributes correct positions evenly and varies them across attempts", () => {
    const p = practice(name), patterns = new Set();
    for (let i = 0; i < 100; i++) {
      p.round = fresh();
      p.prepareReplies(p.round, p.items);
      const keys = p.items.map(({o}, k) => {
        assert.equal(o.filter(x => x.ok).length, 1);
        const order = p.round.order[k];
        assert.deepEqual([...order].sort(), [0,1,2]);
        return order.findIndex(j => o[j].ok);
      });
      assert.deepEqual([0,1,2].map(j => keys.filter(x => x === j).length).sort(), counts);
      patterns.add(keys.join(""));
    }
    assert.ok(patterns.size > 10);
  });

  test(name + " keeps display and scoring aligned through a miss, reload and retry", () => {
    const p = practice(name);
    p.round = fresh();
    p.prepareReplies(p.round, p.items);
    const box = {replaceChildren(...buttons) { this.buttons = buttons; }};
    for (const [k, {o}] of p.items.entries()) {
      const render = () => p.displayReplies(box, "choice", p.round, o, j => p.scoreReply(p.round, j, o[j]));
      render();
      const texts = box.buttons.map(b => b.textContent);
      const correct = o.findIndex(x => x.ok);
      const miss = o.findIndex(x => !x.ok);
      if (k % 2 === 0) {
        box.buttons.find(b => b.textContent === o[miss].t).onclick();
        p.resume();
        p.prepareReplies(p.round, p.items);
        render();
        assert.deepEqual(box.buttons.map(b => b.textContent), texts);
        assert.ok(box.buttons.find(b => b.textContent === o[miss].t).disabled);
        assert.deepEqual(p.round.h.at(-1), [k, miss]);
      }
      box.buttons.find(b => b.textContent === o[correct].t).onclick();
      p.resume();
      assert.deepEqual(p.round.h.at(-1), [k, correct]);
      assert.equal(p.round.k, k + 1);
      assert.equal(p.round.pts, Math.floor((k + 1) / 2));
    }
  });

  test(name + " resumes old saves interrupted between click and scoring", () => {
    const p = practice(name), {o} = p.items[0];
    for (const [j, option] of o.entries()) {
      p.round = {...fresh(), h:[[0, j]]};
      p.prepareReplies(p.round, p.items);
      p.resume();
      assert.equal(p.round.k, option.ok ? 1 : 0);
      assert.equal(p.round.pts, option.ok ? 1 : 0);
      assert.deepEqual(p.round.miss, option.ok ? [] : [0]);
    }
  });
}
