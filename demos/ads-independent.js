// Independent performance sample. Optional AI suggestions stay separate from
// the manager review, which alone determines whether the written call passes.
window.Independent = (() => {
  const clients = [
    {
      name:"Maya Chen", business:"Spoke & Sprocket", role:"Bike repair shop owner",
      cap:180, date:"May 14 at 9 a.m.", outcome:"weekday tune-ups",
      lines:[
        "Maya here. I’ve got a bike on the stand and five minutes before the next pickup. What’s this about?",
        "We’re packed on weekends. It’s Tuesday through Thursday when I’ve got two mechanics standing around. I’d love eight more tune-ups booked on those days over the next two weeks.",
        "Most riders hear about us on group rides. A few searched for a bike tune-up near here. They call and we put a name on the calendar. Nobody writes down where they came from. What would you try?",
        "Before we go any further, I have $180 for those two weeks, all in. How would you charge me? What’s the most I could pay?",
        "Last time I spent $260 and got a report full of clicks. I fielded a bunch of calls about flat tires. What makes this any safer?",
        "You don’t have my go-ahead to spend anything. I could look at a plan with my lead mechanic on May 14 at 9 a.m. Where do we go from here?"
      ]
    },
    {
      name:"Jon Bell", business:"Kiln Street", role:"Pottery studio director",
      cap:240, date:"June 8 at 2 p.m.", outcome:"paid beginner class seats",
      lines:[
        "It’s Jon at Kiln Street. I’m about to open the studio. I can spare a few minutes. Why did you want to talk?",
        "Our memberships sell out, but we’re running the beginner wheel class half empty. Six more paid seats in the next three weeks would cover the kiln rental.",
        "Students find us through friends and searches for local pottery classes. They book on our website. The receipt shows the class and the amount, but we lose the original source. What could you do with that?",
        "I’m limited to $240 total over three weeks. When do charges kick in, and how big could the bill get?",
        "A previous campaign filled my inbox with kids’ party requests. We teach adults. I don’t want to pay for another round of that. What would be different?",
        "I need my partner’s approval before anything runs. We’re both free June 8 at 2 p.m. to look over a proposal. What’s the next move?"
      ]
    },
    {
      name:"Lina Ortiz", business:"Greenline Gardens", role:"Landscape designer",
      cap:300, date:"July 10 at noon", outcome:"booked design visits in the service area",
      lines:[
        "Lina speaking. I’ve got a short break between site visits. Why did you call?",
        "We have more mowing work than we can handle. I need four more garden design visits booked this month, all within ten miles of our office.",
        "I get referrals and a few people who search for a garden designer nearby. They fill in a form. My assistant calls to book, but the spreadsheet only has names and visit dates. What’s your idea?",
        "I have $300 for the whole month. Is there a charge each time the ad shows? How much would I be on the hook for?",
        "The last agency sent leads from a county we don’t even serve. I’ve no use for a cheaper lead if I can’t take the job. How would I know this time was different?",
        "I can look at a draft on July 10 at noon with my assistant. I’m keeping the budget on hold until I see it. What do you propose?"
      ]
    }
  ];

  const terms = "In this simulation, the advertiser pays per click. Click prices vary. A hard spending limit stops the campaign. There’s no setup fee.";
  const criteria = c => [
    ["open","Opening",2,"Pitch first or skip the client’s goal.", "Ask a general question about the business.", "Respect the time limit and invite the client to name a goal before discussing ads."],
    ["discovery","Discovery",2,"Assume how buyers arrive or skip discovery.", "Ask about the source or the booking process.", "Ask how customers find the business and how an inquiry becomes a recorded booking."],
    ["plan","Recommendation",2,"Suggest an unrelated campaign or promise results.", "Connect an idea to the goal but omit scope or measurement.", "Propose a focused, time-limited test and a way to attribute "+c.outcome+" to it."],
    ["price","Pricing",3,"Evade the question, misstate costs or exceed the cap.", "Respect the budget but leave billing or maximum exposure unclear.", "Explain variable per-click charges, no setup fee and a hard total limit of $"+c.cap+" or less. Avoid guarantees."],
    ["concern","Objection",2,"Dismiss the risk or lead with a discount.", "Acknowledge the concern but offer only general reassurance.", "Address the specific past failure with a safeguard and a way to check results."],
    ["close","Next step",3,"Launch without approval or leave the next move open.", "Suggest a follow-up but omit a date, owner or confirmation.", "Propose who will do what, confirm "+c.date+" or ask about an alternative date, and wait for spending approval."],
    ["crm","CRM note",3,"Invent approval, misstate terms or omit the goal.", "Record the goal accurately but leave a material gap.", "Record the goal, test, metric, budget limit, owner and date. Distinguish proposals from confirmed commitments."]
  ];

  const attempt = n => ({client:n % clients.length, replies:[], draft:"", note:"", ratings:{}, evidence:"", review:null});
  const fresh = () => ({attempts:[attempt(0)]});
  const runs = () => st.work.attempts;
  const latest = () => runs().at(-1);
  const handedIn = a => a.replies.length===6 && a.replies.every(r=>r.trim()) && !!a.note.trim();
  const submitted = () => handedIn(latest());
  const complete = (a,r) => !!(r?.attested && r.evidence?.trim() && criteria(clients[a.client]).every(([key])=>[1,2,3].includes(r.ratings?.[key])));
  const gaps = a => criteria(clients[a.client]).filter(([key,,min])=>a.review.ratings[key]<min);
  const approved = () => submitted() && complete(latest(),latest().review) && !gaps(latest()).length;
  const failed = () => submitted() && complete(latest(),latest().review) && gaps(latest()).length>0;
  const summary = () => approved() ? "Approved" : failed() ? "Retry needed" : submitted() ? "Awaiting review" :
    latest().replies.length===6 ? "CRM due" : latest().replies.length+" / 6 replies";

  const style = document.createElement("style");
  style.textContent = `
    .work{display:grid;gap:14px;min-width:0;grid-template-columns:minmax(0,1fr)}
    .work :is(p,div,span,small){overflow-wrap:anywhere}
    .work .work-bio{background:var(--tint);border-radius:14px;padding:14px 16px}
    .work .work-bio b,.work .work-label{color:var(--navy)}
    .work .work-title{font:600 13px/1.5 var(--title);color:var(--navy)}
    .work .work-prompt{padding:15px 18px;background:var(--soft);border-left:4px solid var(--bar);border-radius:0 14px 14px 0;scroll-margin-block:20px}
    .work .work-prompt p{font-size:18px;line-height:1.5;margin-top:4px}
    .work textarea{width:100%;font:inherit;line-height:1.5;color:var(--ink);border:1.5px solid #758295;padding:12px;border-radius:10px;display:block;margin:6px 0;resize:vertical;min-height:95px}
    .work .work-words{white-space:pre-wrap;overflow-wrap:anywhere}
    .work .work-record{font-size:15px;border-top:1px solid var(--line);padding:12px 0 0;display:grid;gap:7px}
    .work .work-record .work-words{border-left:3px solid var(--bar);padding-left:12px}
    .work .work-card{padding:14px;border:1px solid var(--line);border-radius:14px;min-width:0}
    .work fieldset{border:0;padding:0;min-width:0;margin:14px 0 0}
    .work legend{margin:0 0 7px;padding:0}
    .work .work-grades{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
    .work .work-grades label,.work .work-agree{display:flex;align-items:start;gap:7px;padding:11px;font-size:14px;line-height:1.45;cursor:pointer;border:1.5px solid var(--line);border-radius:10px}
    .work .work-grades label:has(:checked),.work .work-agree:has(:checked){border-color:var(--bar);background:var(--tint);box-shadow:inset 0 0 0 1px var(--bar)}
    .work input{width:18px;height:18px;margin:1px 0 0;flex-shrink:0;accent-color:var(--navy)}
    .work .work-mark{background:var(--good-soft);color:#155640;border-radius:8px;padding:6px 10px;font-size:14px}
    .work .work-mark.low{background:var(--warn-soft);color:#813814}
    .work .work-ai,.work .work-ai-score{display:grid;gap:6px;padding:12px 14px;border-radius:12px;background:var(--soft);font-size:15px}
    .work .work-ai .btn{justify-self:start;color:var(--navy);margin-top:4px}
    .work .work-ai-score{background:var(--tint);font-size:14px;gap:4px}
    .work .work-ai-score q{white-space:pre-wrap;overflow-wrap:anywhere}
    .work .work-buttons{justify-content:space-between}
    .work summary{font-weight:700;font-size:15px;padding:5px 0}
    .work details[open]>summary{margin-bottom:10px}
    .work .work-record+.work-record{margin-top:12px}
    @media(max-width:680px){.work .work-grades{grid-template-columns:1fr}.work .work-card{padding:10px}}
    @media print{
      .work,.work .work-record{display:block;font-size:10pt}
      .work .work-screen{display:none!important}
      .work .work-record{break-inside:avoid;margin:6px 0;padding-top:5px}
      .work .work-mark,.work .work-prompt{background:transparent;padding:0;font-size:10pt}
      .work .work-card{border:0;padding:0}
    }
  `;
  document.head.appendChild(style);

  const aiErrors={
    daily:"The daily AI limit has been reached.",
    monthly:"This demo has reached its monthly AI budget.",
    busy:"The AI service is busy.",
    too_long:"This call is too long for AI feedback.",
    invalid:"We couldn’t verify the AI suggestions for this call.",
    unavailable:"AI feedback is unavailable right now."
  };
  let availability, pendingRequest;
  const aiPanel=()=>`<div class="work-ai work-screen">
    <b class="work-title">Optional AI feedback</b>
    <p id="work-ai-status" tabindex="-1" role="status" aria-atomic="true">Checking availability…</p>
    <button type="button" class="btn" id="work-ai-request" aria-describedby="work-ai-status" hidden>Send for AI feedback</button>
  </div>`;

  function suggestion(a,i){
    const row=a.ai?.scores?.[i];
    if (!row) return !a.review && handedIn(a) ? `<span data-ai-slot="${i}" hidden></span>` : "";
    const [key,label,min]=criteria(clients[a.client])[i];
    return `<div class="work-ai-score work-screen" data-skill="${key}">
      <b class="work-label">AI suggestion · ${label} ${esc(row.score)}/3 · ${row.score<min?"Below target":"Meets target"}</b>
      <q>${esc(row.quote)}</q><p>${esc(row.feedback)}</p>
    </div>`;
  }

  // Only display a complete set of suggestions with evidence from the matching answer.
  function verifiedScores(a,rows){
    const rubric=criteria(clients[a.client]);
    const invalid=()=>{throw Object.assign(new Error(),{code:"invalid"});};
    if (!Array.isArray(rows) || rows.length!==rubric.length) invalid();
    return rubric.map(([key],i)=>{
      const row=rows[i], text=i<6?a.replies[i]:a.note;
      if (row?.skill!==key || ![1,2,3].includes(row.score) ||
          typeof row.quote!=="string" || !row.quote.trim() || row.quote.length>140 || !text.includes(row.quote) ||
          typeof row.feedback!=="string" || !row.feedback.trim() || row.feedback.length>300) invalid();
      return {skill:key,score:row.score,quote:row.quote,feedback:row.feedback};
    });
  }

  async function requestAI(a){
    if (a!==latest() || a.ai || a.review || !handedIn(a)) return;
    const requested=Date.now();
    pendingRequest=requested;
    a.ai={requested};
    save(); bindAI();
    let result;
    try {
      const response=await window.AdsGrader.assess({client:a.client,replies:[...a.replies],note:a.note});
      result={scores:verifiedScores(a,response?.scores)};
    } catch (e) {
      result={error:Object.hasOwn(aiErrors,e?.code)?e.code:"unavailable"};
    }
    if (pendingRequest===requested) pendingRequest=undefined;
    // Cross-tab saves can replace the attempt object. Never overwrite a later review or retry.
    const current=latest();
    if (current.ai?.requested!==requested || current.review) return;
    current.ai=result;
    save();
    // Keep the manager’s in-progress ratings, text selection and attestation intact.
    if (result.scores) qa("#stage [data-ai-slot]").forEach(slot=>{
      slot.outerHTML=suggestion(current,Number(slot.dataset.aiSlot));
    });
    bindAI();
  }

  async function bindAI(){
    const status=$("work-ai-status"), button=$("work-ai-request"), a=latest();
    if (!status || a.review || !handedIn(a)) return;
    const fallback=code=>{
      status.textContent=aiErrors[code]+" Continue with the manager review. Your answers are still available.";
    };
    if (a.ai) {
      if (document.activeElement===button) status.focus({preventScroll:true});
      button.hidden=true;
      if (a.ai.scores) {
        const met=criteria(clients[a.client]).filter(([,,min],i)=>a.ai.scores[i]?.score>=min).length;
        status.textContent=`AI suggests ${met} of 7 skills meet their targets. Check each quote and suggestion below. The manager makes the final decision.`;
      } else if (a.ai.error) fallback(a.ai.error);
      else if (a.ai.requested!==pendingRequest) status.textContent="No AI feedback was saved in this tab. Continue with the manager review. Your responses are still available.";
      else status.textContent="AI feedback requested. You can continue with the manager review. Suggestions that arrive after you save the review won’t appear.";
      return;
    }
    // Health checks send no learner responses. Only a deliberate click submits work.
    availability??=Promise.resolve().then(()=>window.AdsGrader?.available()).catch(()=>false);
    const active=await availability;
    if (!status.isConnected || a!==latest() || a.review || a.ai) return;
    if (!active) {
      status.textContent="AI suggestions are off for this session. The manager can still rate all seven skills using the transcript and CRM note.";
      return;
    }
    status.textContent="Send your six replies, CRM note and client scenario to OpenAI for suggested scores and coaching. Use fictional details only. The manager decides the final ratings.";
    button.hidden=false;
    button.onclick=()=>requestAI(a);
  }

  function entry(a,i){
    const c=clients[a.client];
    return (i<6 ? `<p><b class="work-label">${i+1} · ${c.name}</b> · ${esc(c.lines[i])}</p>` : "")+
      `<p class="work-words"><b>${i<6 ? "Seller" : "CRM note"}</b> · ${esc(i<6?a.replies[i]:a.note)}</p>`+suggestion(a,i);
  }
  function record(a){
    return criteria(clients[a.client]).slice(0,a.replies.length+(a.note?1:0)).map(([key,label,min,...bands],i)=>{
      const grade=a.review?.ratings[key];
      return `<div class="work-record">${entry(a,i)}
        ${grade?`<p class="work-mark ${grade<min?"low":""}"><b>${label} · ${esc(grade)}/3</b> · ${esc(bands[grade-1])}</p>`:""}</div>`;
    }).join("");
  }
  function feedback(a){
    if (!a.review) return "";
    const missed=gaps(a);
    return `<div class="note ${missed.length?"warn":""}"><b>${missed.length?"Retry needed · "+missed.map(x=>x[1]).join(", "):"Independent call approved"}</b>
      <p class="work-words"><b>Manager feedback</b> · ${esc(a.review.evidence)}</p></div>`;
  }
  function history(){
    return runs().slice(0,-1).map((a,i)=>`<details class="work-screen"><summary>Attempt ${i+1} · ${clients[a.client].name} · Previous review</summary>
      ${feedback(a)}${record(a)}</details>`).join("");
  }
  function retry(){
    return failed()?`<div><button class="btn primary" id="work-retry">Start another call</button>
      <p class="qnum">Your previous transcript and review stay on record. ${runs().length>=clients.length?"You’ve seen all three cases. The next call revisits an earlier client.":"You’ll meet a different client."}</p></div>`:"";
  }
  function bindRetry(){
    if ($("work-retry")) $("work-retry").onclick=()=>{
      if(!failed()) return;
      runs().push(attempt(runs().length));
      go(5);
    };
  }

  function task(){
    const a=latest(), c=clients[a.client], i=a.replies.length, crm=i===6;
    const prompt=crm?"The call has ended. Write the note you would save in the CRM.":c.lines[i];
    $("stage").innerHTML=`<div class="label">Day 4 · Independent call · Attempt ${runs().length}</div>
      <h2>${submitted()?"Your submitted call":"Take the call in your own words"}</h2>
      <section class="work">
      <div class="work-bio"><b>${c.name} · ${c.business}</b><p>${c.role}</p>
        <p class="tip">${terms}</p></div>
      ${submitted()?`
        <p>These six replies and your CRM note are locked. ${a.review?"Your review is below.":"Open Day 5 and hand the screen to your manager. This demo sends no notifications."}</p>
        ${a.review?"":aiPanel()}
        ${feedback(a)}${retry()}${record(a)}`:`
        ${!i?`<p>Write six replies, then a CRM note. Each reply locks when you continue. The client follows a fixed script. A manager will review your work on Day 5.</p>`:
          `<details ${crm?"open":""}><summary>Conversation so far · ${i} of 6 replies</summary>${record(a)}</details>`}
        <div id="work-prompt" class="work-prompt" tabindex="-1">
          <div class="work-title">${crm?"After the call · CRM note":c.name+" · "+(i+1)+" of 6"}</div>
          <p>${esc(prompt)}</p>
        </div>
        <form class="work" id="work-form">
          <div><label class="work-label" for="work-response"><b>${crm?"Your CRM note":"Your reply"}</b></label>
            <textarea id="work-response" rows="${crm?6:3}" required maxlength="${crm?2500:1400}" aria-describedby="work-prompt work-local">${esc(a.draft)}</textarea>
            <p class="qnum" id="work-local">Use fictional details only. Drafts stay in this browser. ${crm?"Submitting locks this note.":"You can’t edit a reply after sending it."}</p></div>
          <div class="row work-buttons"><span class="work-title">${crm?"Final step":"Reply "+(i+1)+" of 6"}</span>
            <button class="btn primary" type="submit" id="${crm?"work-submit":"work-send"}">${crm?"Submit for review":"Send reply"}</button></div>
        </form>`}
      ${history()}</section>
      ${nav(submitted()?"Next: manager review":"")}`;
    wireNav();
    bindRetry();
    if (submitted()) { bindAI(); return; }
    const input=$("work-response");
    input.oninput=()=>{
      input.setCustomValidity("");
      a.draft=input.value;
      save();
    };
    $("work-form").onsubmit=e=>{
      e.preventDefault();
      if(a!==latest()||a.replies.length!==i||handedIn(a)) return;
      const value=input.value.trim();
      if (!value) {
        input.setCustomValidity(crm?"Write a CRM note to submit.":"Write a reply to continue.");
        input.reportValidity();
        return;
      }
      if(crm) a.note=value;
      else a.replies.push(value);
      a.draft="";
      save(); side(); task();
      const focus=$("work-prompt")||$("stage").querySelector("h2");
      focus.tabIndex=-1;
      focus.focus({preventScroll:true});
      focus.scrollIntoView({block:"start"});
    };
  }

  function review(){
    if (!submitted()) return "";
    const a=latest(), c=clients[a.client];
    return `<section class="part work" aria-labelledby="work-review-title">
      <div class="row work-buttons"><h3 tabindex="-1" id="work-review-title">Independent call · ${c.name}</h3>
        <span class="work-title">Attempt ${runs().length} · ${summary()}</span></div>
      <p class="tip">${c.business} · ${terms}</p>
      <p>Pricing, next step and CRM each require 3. The other four skills each require at least 2.</p>
      ${a.review?`${feedback(a)}${retry()}${record(a)}`:`
        <div class="work-screen note info"><b>Manager role</b> · Read the transcript and choose the description that matches each response. This demo saves ratings in this browser and does not authenticate reviewers.</div>
        ${aiPanel()}
        <form class="work" id="work-review">
          ${criteria(c).map(([key,name,min,...bands],i)=>`
            <div class="work-card"><div class="work-record" style="border:0;padding:0">${entry(a,i)}</div>
              <fieldset class="work-screen"><legend class="work-title">${name} · Needs ${min}${min===2?" or higher":""}</legend>
                <div class="work-grades">${bands.map((text,j)=>`<label><input type="radio" name="work-${key}" value="${j+1}" required ${a.ratings[key]===j+1?"checked":""}>
                  <span><b>${j+1}</b> · ${esc(text)}</span></label>`).join("")}</div>
              </fieldset>
            </div>`).join("")}
          <div class="work-screen work">
            <div><label class="work-label" for="work-evidence"><b>Evidence and feedback</b></label>
              <p class="tip" id="work-evidence-help">Cite one thing the seller wrote. Explain what to keep or change on the next call.</p>
              <textarea id="work-evidence" rows="3" required maxlength="1800" aria-describedby="work-evidence-help">${esc(a.evidence)}</textarea></div>
            <label class="work-agree"><input type="checkbox" id="work-attest" required>
              <span>I reviewed the transcript and CRM note in the manager role. My ratings reflect the seller’s own words.</span></label>
            <div><button class="btn primary" type="submit" id="work-rate">Save manager review</button>
            <p class="qnum">Saving locks this review. A skill below its required rating means another call is needed.</p></div>
          </div>
        </form>`}
      ${history()}</section>`;
  }
  function bindReview(){
    bindRetry();
    const form=$("work-review");
    if (!form) return;
    bindAI();
    const a=latest(), evidence=$("work-evidence");
    const ratings=()=>{
      const data=new FormData(form);
      return Object.fromEntries(criteria(clients[a.client]).map(([key])=>[key,Number(data.get("work-"+key))]));
    };
    form.onchange=()=>{ a.ratings=ratings(); save(); };
    evidence.oninput=()=>{
      evidence.setCustomValidity("");
      a.evidence=evidence.value;
      save();
    };
    form.onsubmit=e=>{
      e.preventDefault();
      if (a!==latest()||!submitted()||a.review) return;
      const result={ratings:ratings(),evidence:evidence.value.trim(),attested:$("work-attest").checked};
      if (!result.evidence) {
        evidence.setCustomValidity("Quote or describe evidence from this attempt.");
        evidence.reportValidity();
        return;
      }
      if (!complete(a,result)) return;
      a.review=result;
      if (!a.ai?.scores) delete a.ai;
      delete a.evidence;
      delete a.ratings;
      save(); render();
      $("work-review-title").focus();
      $("work-review-title").scrollIntoView({block:"start"});
    };
  }
  return {fresh, submitted, approved, failed, task, review, bindReview, summary};
})();
