// Run with Node 18+ from the repository root:
// node --test tools/first-pitch/rosa-paths.test.cjs
// Count completed conversations, including retries and early endings.
// These tests do not measure how often learners choose any of these paths.
"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const vm = require("node:vm");
const demos = path.resolve(__dirname, "../../demos");
const source = fs.readFileSync(path.join(demos, "ads-rosa.js"), "utf8");
const {newCall, rosaMoment, recordRosaReply, rosaPassed, rosaEvents, rosaOutcome, rosaDraft} =
  vm.runInNewContext(source + "\n({newCall, rosaMoment, recordRosaReply, rosaPassed, rosaEvents, rosaOutcome, rosaDraft})");

test("Rosa’s two agreements, refusals and CRM notes across all paths", t => {
  let paths = 0;
  let highScoreEnded = 0;
  const clips = new Set();
  function visit(call) {
    if (call.ended || call.k === 7) {
      paths++;
      const pass = rosaPassed(call);
      assert.equal(pass, !call.ended && call.trust >= 70);
      if (call.ended) {
        if (call.trust >= 70) highScoreEnded++;
        assert.equal(call.agreement, null);
        assert.equal(rosaOutcome(call), "Rosa ended the call");
        assert.equal(pass, false);
      } else {
        assert.equal(call.agreement, call.detour ? "review" : "setup");
        assert.ok(call.cap === 70 || (!call.detour && call.cap === 140));
        const draft = rosaDraft(call);
        assert.match(draft, /No spend approved\./);
        assert.ok(draft.includes("$" + call.cap + "."));
        assert.match(draft, /Thursday/);
        assert.equal(draft.includes("her manager Thursday"), call.detour);
        assert.equal(draft.includes("28th"), !call.detour);
        assert.doesNotMatch(draft, /Proposed target:/);
        assert.match(rosaDraft(call, true), /10 catering calls in 2 weeks/);
      }
      return;
    }
    assert.equal(rosaPassed(call), false);
    const question = rosaMoment(call, call.k);
    clips.add(question.clip);
    let legal = 0;
    for (let reply = 0; reply < question.o.length; reply++) {
      const next = structuredClone(call);
      const used = call.h.some(([step, choice]) => step === call.k && choice === reply);
      assert.equal(recordRosaReply(next, next.k, reply), !used);
      if (used) continue;
      legal++;
      const events = rosaEvents(next);
      assert.equal(events.length, next.h.length);
      clips.add(events.at(-1).option.clip);
      assert.ok(next.trust >= 0 && next.trust <= 100);
      visit(next);
    }
    assert.ok(legal > 0, "Unfinished call has no available reply");
  }
  visit(newCall());
  assert.equal(paths, 1828);
  assert.equal(highScoreEnded, 8);
  for (const clip of clips) {
    assert.ok(fs.existsSync(path.join(demos, "audio", "rosa", clip + ".mp3")), "Missing audio for " + clip);
  }
  t.diagnostic(paths + " paths. All " + highScoreEnded + " early endings at or above 70 blocked.");
});
