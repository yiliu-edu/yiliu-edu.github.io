// Read-only examples. Each replay is a new in-memory call, separate from the course.
(() => {
  "use strict";
  const byId = id => document.getElementById(id);

  function openSection() {
    const target = byId(location.hash.slice(1));
    const notes = target?.closest("details");
    if (notes && !notes.open) {
      notes.open = true;
      notes.scrollIntoView({block:"start"});
    }
  }
  window.addEventListener("hashchange", openSection);
  openSection();

  const audio = byId("fp-audio");
  const play = byId("fp-voice");
  function setPlaying(playing) {
    play.setAttribute("aria-label", (playing ? "Pause" : "Play") + " Rosa’s question");
    byId("fp-play").setAttribute("d", playing ? "M5 4h5v16H5z M14 4h5v16h-5z" : "M7 4v16l13-8z");
  }
  play.addEventListener("click", async () => {
    byId("voice-help").textContent = "";
    if (!audio.paused) return audio.pause();
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== "AbortError") byId("voice-help").textContent = "Audio unavailable";
    }
  });
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  play.hidden = false;

  if (typeof newCall !== "function") return;
  const examples = [
    {route:[1,2,0,1,0,2,0], moment:1, title:"Thursday is for tracking.",
     meaning:"Rosa agrees to set up call tracking and review results on the 28th. The proposed $140 limit still needs her approval."},
    {route:[1,1,0,1,2,2,1], moment:1, title:"Thursday is for a review.",
     meaning:"Asking about money so early makes Rosa cautious. She and her manager will review a $70 plan together. She hasn’t agreed to set up tracking or spend anything."},
    {route:[1,2,0,1,0,2,2], moment:6, title:"There’s no meeting on Thursday.",
     meaning:"The seller asks Rosa to sign before she’s ready. She hangs up. Even with enough trust points, this attempt can’t pass without an agreed next step."}
  ];
  const choices = document.querySelectorAll(".fp-choice button");
  function showExample(index) {
    const example = examples[index];
    const call = newCall();
    for (const reply of example.route) {
      if (!recordRosaReply(call, call.k, reply)) return;
    }
    byId("seller-line").textContent = "“" + rosaEvents(call)[example.moment].option.t + "”";
    byId("score-line").textContent = call.trust + "/100 trust · " + rosaOutcome(call);
    byId("next-title").textContent = example.title;
    byId("next-meaning").textContent = example.meaning;
    choices.forEach(choice => choice.setAttribute("aria-pressed", String(Number(choice.dataset.path) === index)));
  }
  choices.forEach(choice => choice.addEventListener("click", () => showExample(Number(choice.dataset.path))));
  showExample(0);
  byId("example-controls").hidden = false;
})();
