/* Shared scripted dialogue and consequence rules for both players. */
const LINES = {
  "goal-alt": "The counter’s busy enough. What I really miss are the big catering orders for offices.",
  "repair": "I’ve only got a minute left. Are we talking about my shop or your promotion?",
  "last-chance": "I’ve got a line at the counter. This isn’t a fit. I’m going to go.",
  "slow-down": "You’re moving pretty fast. How do you know which calls are worth paying for?",
  "recovered": "Referrals and local searches. We don’t log where calls come from. I’d need my manager to look at that plan.",
  "price": "What’s the most I’d spend for the whole two weeks?",
  "limit": "I could consider seventy dollars total, but I’d have to show my manager first. Is that enough?",
  "price-high": "A hundred and forty dollars for both weeks? I could consider that, if I get to approve it first.",
  "price-low": "Seventy for both weeks sounds manageable. I’d still want to see it in writing.",
  "over-limit": "That’s twice what I just said I could consider. Are you listening?",
  "no-promise": "Ten calls for sure? How could you possibly know that before we’ve even tried it?",
  "price-review": "I can take that to my manager. We haven’t agreed to spend anything yet.",
  "review": "I won’t start a campaign today. What would my manager and I be reviewing?",
  "review-yes": "Thursday works for both of us. Let’s look at the plan together before spending anything.",
  "no-contract": "I said I wasn’t ready to sign. Let’s leave it here. Goodbye.",
  "bad-plan": "That’s a lot to spend when we haven’t even figured out where the orders come from.",
  "review-no": "You’re asking us to set things up already. I only agreed to review a plan."
};
const CALL = [
 {
  "stage": "Open",
  "them": "Hi, this is Rosa… sorry, it’s loud in here. I’ve got maybe ten minutes before the lunch pickup rush. What’s this about?",
  "o": [
   {
    "t": "No problem, I’ll keep it short. We’re running a promotion for new advertisers this month: your first $200 in clicks is matched. Want me to walk you through it?",
    "d": -10,
    "rep": "Hmm. I get these calls every week. I’m not really looking to buy anything right now.",
    "c": "A promotion is a pitch before she knows why she’d need it. On a short call, lead with her business.",
    "clip": "m0-o0",
    "pressure": true
   },
   {
    "t": "Thanks for squeezing me in, Rosa. I work with a lot of local food businesses. Before I say anything about ads, what part of the business would you most like to grow this year?",
    "d": 10,
    "ok": true,
    "rep": "Oh. Um… honestly? Catering. Office orders. One big order is worth a whole Saturday at the counter.",
    "c": "An open question about her goals, before any product. That earns the right to recommend later.",
    "clip": "m0-o1"
   },
   {
    "t": "Thanks for a minute, Rosa. If we could bring more of one kind of order to your two shops, which would you choose?",
    "d": 10,
    "ok": true,
    "rep": "The counter’s busy enough. What I really miss are the big catering orders for offices.",
    "clip": "goal-alt",
    "c": "You gave a busy owner a concrete way to name her priority. Follow her lead on catering."
   }
  ],
  "clip": "m0"
 },
 {
  "stage": "Customer sources",
  "them": "But catering’s been really slow since the spring. The big office orders just kind of… stopped.",
  "o": [
   {
    "t": "Sounds like a lot of offices went hybrid. Search ads are a great way to get back in front of them. Want me to put together a quick plan?",
    "d": -8,
    "rep": "Maybe? I don’t know if that’s the reason. Let’s not get ahead of ourselves.",
    "c": "You may be right about hybrid work, but you guessed and jumped to a plan. Ask first.",
    "clip": "m1-o0",
    "pressure": true
   },
   {
    "t": "Got it. Roughly what do you spend on marketing each month right now?",
    "d": -4,
    "rep": "Uh… it changes. Not a lot. Some flyers, the website.",
    "c": "You used the discovery window on budget. The call moves on without a clear customer source. Expect to revisit it before making a plan.",
    "clip": "m1-o1",
    "detour": true
   },
   {
    "t": "When those orders were coming in, how did new catering customers usually find you?",
    "d": 10,
    "ok": true,
    "rep": "Mostly word of mouth, honestly. Though my manager says some people found us by searching “catering near me”.",
    "c": "You found the channel and a search behavior. That points to a search campaign.",
    "clip": "m1-o2"
   }
  ],
  "clip": "m1"
 },
 {
  "stage": "Tracking",
  "them": "And when someone does find us online, they usually just call the shop.",
  "o": [
   {
    "t": "And what happens after they call? Who picks up, and is there any way to tell which orders started online?",
    "d": 10,
    "ok": true,
    "rep": "My manager answers. She writes it on the order pad. We don’t really track where people heard about us.",
    "c": "You found a measurement gap. Call tracking will be part of your recommendation.",
    "clip": "m2-o0"
   },
   {
    "t": "Perfect, calls are the easiest thing to get more of. Ads can add a click-to-call button right on your listing.",
    "d": -6,
    "rep": "Maybe. That’s kind of what the last company said, too.",
    "c": "True, but it’s a feature pitch. You still don’t know whether she can tell which calls came from online.",
    "clip": "m2-o1",
    "pressure": true
   },
   {
    "t": "Do you get many calls that turn out to be the wrong kind of order?",
    "d": -4,
    "rep": "Sometimes? People call about birthday cakes, mostly. That’s fine, though.",
    "c": "You learned what callers want but missed how orders are tracked. Rosa will want evidence before she considers a test.",
    "clip": "m2-o2",
    "detour": true
   }
  ],
  "clip": "m2"
 },
 {
  "stage": "Recommend",
  "them": "Okay. So what would you actually suggest for us?",
  "o": [
   {
    "t": "Most bakeries your size do best with a package covering search, maps and social, so you’re visible everywhere. It’s about $600 a month.",
    "d": -10,
    "rep": "Six hundred a month? That’s… a lot for us.",
    "c": "“Everywhere” spreads a small budget thin and doesn’t match her one goal.",
    "clip": "m3-o0",
    "pressure": true
   },
   {
    "t": "How about a two-week test on searches like “office catering near me”? We can track calls from the ads and check which ones lead to orders.",
    "d": 12,
    "ok": true,
    "rep": "Okay, that’s more specific than I expected. What would something like that cost?",
    "c": "Tailored to her goal, her customers’ searches and her tracking gap. A small test lowers her risk.",
    "clip": "m3-o1"
   },
   {
    "t": "I’d target the word “bakery” across your whole neighborhood, so you show up for anyone looking for baked goods.",
    "d": -6,
    "rep": "Wouldn’t that just get me people looking for one cupcake? That’s not catering.",
    "c": "Broad and generic. She’d pay for cupcake searches when she wants catering orders.",
    "clip": "m3-o2"
   }
  ],
  "clip": "m3"
 },
 {
  "stage": "Price",
  "them": "What’s the most I’d spend for the whole two weeks?",
  "clip": "price",
  "o": [
   {
    "t": "You pay per click. At $10 a day for 14 days I’d cap it at $140 total, subject to your approval. Call volume can vary.",
    "ok": true,
    "d": 10,
    "cap": 140,
    "rep": "A hundred and forty dollars for both weeks? I could consider that, if I get to approve it first.",
    "clip": "price-high",
    "c": "You made the total cost explicit, protected approval and kept the result uncertain."
   },
   {
    "t": "We can cap the two weeks at $70. Based on similar bakeries, I can commit to at least ten catering calls for that.",
    "d": -8,
    "pressure": true,
    "rep": "Ten calls for sure? How could you possibly know that before we’ve even tried it?",
    "clip": "no-promise",
    "c": "A spending limit is a commitment you can make. Call volume is a target. Correct the promise and give her control over the cap."
   },
   {
    "t": "You’d pay per click, up to $5 a day for 14 days, $70 total. A smaller test may bring fewer calls. Would you approve that cap?",
    "ok": true,
    "d": 10,
    "cap": 70,
    "rep": "Seventy for both weeks sounds manageable. I’d still want to see it in writing.",
    "clip": "price-low",
    "c": "A lower ceiling is reasonable too. You explained the trade-off and asked for approval before spending."
   }
  ]
 },
 {
  "stage": "Concern",
  "them": "Look, I’ll be honest. I tried ads two years ago, spent like five hundred dollars, and got nothing. Why would this be any different?",
  "o": [
   {
    "t": "If you start this month, I can get you a 20% credit on your first month, so there’s less risk this time.",
    "d": -8,
    "rep": "A discount on something that didn’t work isn’t really a deal.",
    "c": "A credit lowers the price. Her real risk stays the same: she still couldn’t tell if it worked.",
    "clip": "m4-o0",
    "pressure": true
   },
   {
    "t": "Ads work much better now than two years ago. The targeting has gotten a lot smarter.",
    "d": -6,
    "rep": "That’s pretty much what they said last time.",
    "c": "A general promise without evidence. She’s heard it before.",
    "clip": "m4-o1"
   },
   {
    "t": "That’s frustrating. What did they track? I’d agree on one business outcome with you first, then check it together after two weeks.",
    "d": 10,
    "ok": true,
    "rep": "Honestly? Nothing. They sent me a report full of clicks. I didn’t know what any of it meant.",
    "c": "Empathize, ask, then reduce risk with a clear measure. Her objection became a reason for tracking.",
    "clip": "m4-o2"
   }
  ],
  "clip": "m4"
 },
 {
  "stage": "Next step",
  "them": "Okay. I’m not saying yes yet. But what would happen next?",
  "o": [
   {
    "t": "Could we aim for ten catering calls in two weeks? I’ll set up tracking with you Thursday. Let’s review for 15 minutes on the 28th.",
    "d": 10,
    "ok": true,
    "rep": "Thursday works. And ten calls? That’d be a good month for us, never mind two weeks.",
    "c": "A specific goal, a date and who does what. A clear next step turns a good conversation into pipeline.",
    "clip": "m5-o0"
   },
   {
    "t": "I’ll send you a proposal by email, and you can let me know when you’ve had a chance to look it over.",
    "d": -8,
    "rep": "Sure, send it over.",
    "c": "Polite, but it leaves the next move to her. Busy owners rarely reply. Agree on a date.",
    "clip": "m5-o1"
   },
   {
    "t": "Great! I can send the contract over now and we can get you live by Monday.",
    "d": -10,
    "rep": "I said I wasn’t ready to sign. Let’s leave it here. Goodbye.",
    "c": "Rosa declined to sign. Treat an invitation to discuss next steps as a conversation, never permission to launch.",
    "clip": "no-contract",
    "stop": true
   }
  ],
  "clip": "m5"
 }
];

const ROSA_GOAL = 70;
const ROSA_SKILLS = ["open","channel","tracking","plan","price","concern","close"];
const newCall = () => ({k:0, trust:28, h:[], done:false, firstOk:0, pressure:0, detour:false,
  cap:null, ended:false, agreement:null});
const rosaPassed = c => !c.ended && !!c.agreement && c.trust >= ROSA_GOAL;
function rosaOutcome(c){
  if (c.ended) return "Rosa ended the call";
  if (c.agreement === "review") return "Plan review booked";
  if (c.agreement === "setup") return "Tracking setup booked";
  return "Call in progress";
}

// The selected route changes the offer Rosa will consider and the commitment she can make.
function rosaMoment(c, k){
  const q = rosaRoute(c, k);
  if (k !== 4 || !c.h.some(([i,j]) => i === 4 && j === 1)) return q;
  // After guaranteeing results, the seller must explicitly retract the promise.
  return {...q, o:q.o.map(o => !o.ok ? o : {...o, t:o.cap === 140
    ? "I can’t promise ten calls. You’d pay per click, at most $140 over 14 days, only with your approval."
    : c.detour
      ? "I was wrong to guarantee calls. You’d pay per click, up to $70 total for 14 days if you and your manager approve."
      : "I can’t promise ten calls. You’d pay per click, up to $70 over 14 days. May I send that for approval?"})};
}
function rosaRoute(c, k){
  const base = CALL[k];
  if (k === 0 && c.h.some(([i,j]) => i === 0 && j === 0)) {
    return {...base, them:LINES.repair, clip:"repair", o:[
      base.o[0],
      {...base.o[1],t:"I jumped ahead. Sorry, Rosa. What kind of business would you most like to grow?"},
      {...base.o[2],t:"Let me back up. Which part of the shop could use more orders right now?"}
    ]};
  }
  if (!c.detour) return base;
  switch(k){
    case 3: return {...base, them:LINES["slow-down"], clip:"slow-down", o:[
      {...base.o[0],t:"We could start at $300 for the first month, then adjust once we see the call volume.",rep:LINES["bad-plan"],clip:"bad-plan",c:"A lower quote still assumes the test is right. Reconstruct the order path first."},
      {...base.o[1],t:"Before a two-week catering search test with call tracking, how do callers find you? Can staff trace orders to a source?",rep:LINES.recovered,clip:"recovered",c:"You checked the missing facts. Rosa will review a proposal with her manager before any spend."},
      {...base.o[2],t:"Let’s track every call on the bakery listing for two weeks and use the total to judge demand.",c:"Counting every call mixes catering and retail demand. Verify the source and flag catering inquiries."}
    ]};
    case 4: return {...base, them:LINES.limit, clip:"limit", o:[
      {t:"I’d start at $10 a day for two weeks, $140 total. We can revisit it with your manager.",d:-8,pressure:true,rep:LINES["over-limit"],clip:"over-limit",c:"Rosa gave you a total ceiling. Check the multiplication before making an offer."},
      base.o[1],
      {...base.o[2],t:"Yes. Pay per click, up to $5 a day for 14 days, $70 total. No spend until you both approve. Call volume can vary.",rep:LINES["price-review"],clip:"price-review",c:"You respected her cap, separated cost from results and left approval with the client."}
    ]};
    case 6: return {...base, them:LINES.review, clip:"review", o:[
      {t:"I’ll set up tracking with your team Thursday and we’ll check the first calls together on the 28th.",d:-8,rep:LINES["review-no"],clip:"review-no",c:"She only offered a planning meeting. Get agreement to review the proposal before discussing setup."},
      {t:"I’ll bring the $70 proposal on Thursday. Can you and your manager review our goal of ten catering calls in two weeks before deciding?",d:10,ok:true,rep:LINES["review-yes"],clip:"review-yes",c:"You secured a date and a decision maker without treating the meeting as approval."},
      base.o[2]
    ]};
    default: return base;
  }
}

// Replaying the ordered choices is the single source of truth for voice, transcript and scoring.
function rosaDecision(c,k,j){
  if (c.ended || c.done || k !== c.k || !CALL[k] || !Number.isInteger(j) ||
      c.h.some(([i,choice]) => i === k && choice === j)) return null;
  const q = rosaMoment(c,k), o = q.o[j];
  if (!o) return null;
  const retry = c.h.some(([i]) => i === k);
  const ends = !!o.stop || !!(o.pressure && c.pressure);
  const advance = !!(o.ok || o.detour);
  const option = ends && !o.stop
    ? {...o,rep:LINES["last-chance"],clip:"last-chance",c:"Rosa had already pushed back. A second hard sell ended the call. Next time, ask permission before offering a solution."}
    : o;
  return {k,j,them:q.them,option,ends,advance,retry};
}
function recordRosaReply(c,k,j){
  const event = rosaDecision(c,k,j);
  if (!event) return false;
  const {option:o,ends,advance,retry} = event;
  const gain = o.ok && retry ? Math.floor(o.d/2) : o.d;
  c.trust = Math.max(0, Math.min(100, c.trust + gain));
  c.h.push([k,j]);
  if (o.pressure) c.pressure++;
  if (ends) { c.ended = true; return true; }
  if (o.detour) c.detour = true;
  if (advance) {
    if (o.ok && !retry) c.firstOk++;
    if (k === 4) c.cap = o.cap;
    if (k === 6) c.agreement = c.detour ? "review" : "setup";
    c.k++;
  }
  return true;
}
function rosaEvents(c){
  const history = newCall();
  return c.h.map(([k,j]) => {
    const e = rosaDecision(history,k,j);
    if (e) recordRosaReply(history,k,j);
    return e;
  }).filter(Boolean);
}
function rosaDraft(c, corrected = false){
  const review = c.agreement === "review";
  return [
    "Call: Rosa Alvarez, owner of two bakeries",
    "Goal: more office catering orders after a slowdown this spring",
    "Current channel: referrals and local searches. The shop takes orders by phone without logging the source.",
    "Concern: a $500 campaign two years ago reported clicks with no clear link to orders.",
    "Proposal: a two-week catering search test with call tracking. Proposed total cap of $" + c.cap + ". No spend approved.",
    ...(corrected ? ["Proposed target: 10 catering calls in 2 weeks, with no guarantee of volume"] : []),
    review ? "Next step: I’ll bring the proposal to Rosa and her manager Thursday for review. Setup is still pending."
      : "Next step: set up tracking with Rosa on Thursday. Review the numbers together for 15 minutes on the 28th."
  ].join("\n");
}
