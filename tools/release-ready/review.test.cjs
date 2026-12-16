// Run with node --test tools/release-ready/review.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.resolve(__dirname, "../../demos/release-ready-content.html"), "utf8");
const data = html.slice(html.indexOf("const DATA ="),html.indexOf("const STAGES ="));
const model = html.slice(html.indexOf("/* Review model."),html.indexOf("function decisionName("));
const {practiceDrafts, D43, newReview, recordReview, totals, reviewStatus} = vm.runInNewContext(
  data + model + "({practiceDrafts, D43, newReview, recordReview, totals, reviewStatus})"
);

const answers = {
  "HC-104": ["edit", {6:"remove"}],
  "HC-221": ["approve"],
  "ACA-301": ["route", {}, "Academy"],
  "HC-050": ["route", {1:"verify"}, "Product"],
  "HC-512": ["edit", {2:""}],
  "ACA-410": ["route", {}, "Academy"],
  "HC-538": ["approve"],
  "HC-546": ["reject", {1:"", 2:""}],
  "ACA-428": ["route", {}, "Academy"],
  "HC-563": ["route", {}, "Product"]
};

function submit(draft, r, [dec,flags={},owner=""] = answers[draft.asset]) {
  Object.assign(r, {dec,flags:{...flags},owner});
  return recordReview(draft, r, practiceDrafts.includes(draft));
}

test("four rejections earn zero first-try credit, including after a reload and corrections", () => {
  let rows = {};
  for (const d of practiceDrafts) {
    const r = rows[d.asset] = newReview();
    submit(d, r, ["reject"]);
    assert.equal(r.done, false);
    assert.equal(totals(practiceDrafts,rows).first, 0);
    assert.equal(totals(practiceDrafts,rows).complete, 0);
  }
  rows = JSON.parse(JSON.stringify(rows));
  for (const d of practiceDrafts) {
    submit(d, rows[d.asset], ["reject"]);
    submit(d, rows[d.asset]);
    assert.equal(rows[d.asset].first.dec, "reject");
  }
  assert.deepEqual({...totals(practiceDrafts, rows)}, {total:4,submitted:4,first:0,missed:4,fixed:4,complete:4});
});

test("incomplete forms consume no attempt, unsubmitted choices earn no credit", () => {
  const r = newReview();
  assert.equal(submit(practiceDrafts[0], r, ["edit", {6:""}]), false);
  assert.equal(submit(practiceDrafts[0], r, ["route"]), false);
  assert.equal(r.attempts, 0);
  assert.equal(r.first, null);
  assert.equal(totals(practiceDrafts, {"HC-104":r}).submitted, 0);
});

test("line evidence, action, decision and routing are all required when applicable", () => {
  for (const [draft, answer, error] of [
    [practiceDrafts[0], ["edit"], "Missed evidence"],
    [practiceDrafts[0], ["edit", {6:"revise"}], "Line action"],
    [practiceDrafts[2], ["route", {}, "Product"], "Wrong owner"],
    [D43[2], ["approve", {1:""}], "Extra flags"],
    [D43[3], ["reject", {1:""}], "Missed evidence"],
    [D43[4], ["approve"], "Publication decision"],
    [D43[5], ["route", {}, "Academy"], "Wrong owner"]
  ]) {
    const r = newReview();
    submit(draft, r, answer);
    assert.equal(r.first.ok, false);
    assert.ok(r.first.errors.includes(error));
    assert.equal(reviewStatus(r,true), "Submitted");
    submit(draft, r);
    assert.equal(r.first.ok, false);
    assert.equal(reviewStatus(r,false), "Corrected");
  }
});

test("all ten keyed reviews are attainable, locked after success and scored separately", () => {
  const rows = {};
  assert.equal(practiceDrafts.length, 4);
  assert.equal(D43.length, 6);
  for (const drafts of [practiceDrafts,D43]) {
    for (const d of drafts) {
      const r = rows[d.asset] = newReview();
      assert.ok(submit(d,r));
      assert.equal(r.done,true,d.asset);
      assert.equal(reviewStatus(r,true),"Submitted");
      assert.equal(recordReview(d,r,drafts===practiceDrafts),false);
      assert.equal(r.attempts,1);
    }
    assert.equal(totals(drafts,rows).first,drafts.length);
    assert.equal(totals(drafts,rows).fixed,0);
  }
  assert.equal(Object.keys(rows).length,10);
});
