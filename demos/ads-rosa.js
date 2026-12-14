/* role-play: Rosa, bakery owner. Each turn: client line, options with trust change and coaching */
const CALL = [
 {
  "stage": "Open",
  "them": "Hi, this is Rosa… sorry, it’s loud in here. I’ve got maybe ten minutes before the lunch pickup rush. What’s this about?",
  "o": [
   {
    "t": "No problem, I’ll keep it short. We’re running a promotion for new advertisers this month: your first $200 in clicks is matched. Want me to walk you through it?",
    "d": -10,
    "rep": "Hmm. I get these calls every week. I’m not really looking to buy anything right now.",
    "c": "A promotion is a pitch before she knows why she’d need it. On a short call, lead with her business."
   },
   {
    "t": "Thanks for squeezing me in, Rosa. I work with a lot of local food businesses. Before I say anything about ads, what part of the business would you most like to grow this year?",
    "d": 12,
    "ok": true,
    "rep": "Oh. Um… honestly? Catering. Office orders. One big order is worth a whole Saturday at the counter.",
    "c": "An open question about her goals, before any product. That earns the right to recommend later."
   },
   {
    "t": "Thanks for taking the call! I was looking at your reviews, and you have a really loyal following. Have you thought about running ads to reach more people like them?",
    "d": -4,
    "rep": "I mean… sure, I’ve thought about it. I’m just not sure it’s worth it for a bakery.",
    "c": "Friendly and researched, but it’s a yes-or-no question that steers toward ads. An open question gets her talking about her goals."
   }
  ]
 },
 {
  "stage": "Discover",
  "them": "But catering’s been really slow since the spring. The big office orders just kind of… stopped.",
  "o": [
   {
    "t": "Sounds like a lot of offices went hybrid. Search ads are a great way to get back in front of them. Want me to put together a quick plan?",
    "d": -8,
    "rep": "Maybe? I don’t know if that’s the reason. Let’s not get ahead of ourselves.",
    "c": "You may be right about hybrid work, but you guessed and jumped to a plan. Ask first."
   },
   {
    "t": "Got it. Roughly what do you spend on marketing each month right now?",
    "d": -3,
    "rep": "Uh… it changes. Not a lot. Some flyers, the website.",
    "c": "Budget will matter later. Asked this early, it sounds like you’re sizing her up before you understand the problem."
   },
   {
    "t": "When those orders were coming in, how did new catering customers usually find you?",
    "d": 10,
    "ok": true,
    "rep": "Mostly word of mouth, honestly. Though my manager says some people found us by searching “catering near me”.",
    "c": "You found the channel and a search behavior. That points to a search campaign."
   }
  ]
 },
 {
  "stage": "Discover",
  "them": "And when someone does find us online, they usually just call the shop.",
  "o": [
   {
    "t": "And what happens after they call? Who picks up, and is there any way to tell which orders started online?",
    "d": 10,
    "ok": true,
    "rep": "My manager answers. She writes it on the order pad. We don’t really track where people heard about us.",
    "c": "You found a measurement gap. Call tracking will be part of your recommendation."
   },
   {
    "t": "Perfect, calls are the easiest thing to get more of. Ads can add a click-to-call button right on your listing.",
    "d": -6,
    "rep": "Maybe. That’s kind of what the last company said, too.",
    "c": "True, but it’s a feature pitch. You still don’t know whether she can tell which calls came from online."
   },
   {
    "t": "Do you get many calls that turn out to be the wrong kind of order?",
    "d": -2,
    "rep": "Sometimes? People call about birthday cakes, mostly. That’s fine, though.",
    "c": "A fair question, but it skips what matters for measuring results: whether she knows where orders come from."
   }
  ]
 },
 {
  "stage": "Recommend",
  "them": "Okay. So what would you actually suggest for us?",
  "o": [
   {
    "t": "Most bakeries your size do best with a package covering search, maps and social, so you’re visible everywhere. It’s about $600 a month.",
    "d": -10,
    "rep": "Six hundred a month? That’s… a lot for us.",
    "c": "“Everywhere” spreads a small budget thin and doesn’t match her one goal."
   },
   {
    "t": "I’d start small: a two-week test on searches like “office catering near me”, with call tracking so you can see exactly which calls came from the ads.",
    "d": 14,
    "ok": true,
    "rep": "Okay, that’s more specific than I expected. What would something like that cost?",
    "c": "Tailored to her goal, her customers’ searches and her tracking gap. A small test lowers her risk."
   },
   {
    "t": "I’d target the word “bakery” across your whole neighborhood, so you show up for anyone looking for baked goods.",
    "d": -6,
    "rep": "Wouldn’t that just get me people looking for one cupcake? That’s not catering.",
    "c": "Broad and generic. She’d pay for cupcake searches when she wants catering orders."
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
    "c": "A credit lowers the price. Her real risk stays the same: she still couldn’t tell if it worked."
   },
   {
    "t": "Ads work much better now than two years ago. The targeting has gotten a lot smarter.",
    "d": -6,
    "rep": "That’s pretty much what they said last time.",
    "c": "A general promise without evidence. She’s heard it before."
   },
   {
    "t": "That’s fair, and I’d be skeptical too. What did they show you to tell you whether it was working? This time I’d want us to agree on one number up front and look at it together after two weeks.",
    "d": 14,
    "ok": true,
    "rep": "Honestly? Nothing. They sent me a report full of clicks. I didn’t know what any of it meant.",
    "c": "Empathize, ask, then reduce risk with a clear measure. Her objection became a reason for tracking."
   }
  ]
 },
 {
  "stage": "Next step",
  "them": "Okay. I’m not saying yes yet. But what would happen next?",
  "o": [
   {
    "t": "How about this: we aim for ten catering calls in two weeks. I’ll set up call tracking with you on Thursday, and we’ll look at the numbers together on the 28th. Fifteen minutes.",
    "d": 12,
    "ok": true,
    "rep": "Thursday works. And ten calls? That’d be a good month for us, never mind two weeks.",
    "c": "A specific goal, a date and who does what. A clear next step turns a good conversation into pipeline."
   },
   {
    "t": "I’ll send you a proposal by email, and you can let me know when you’ve had a chance to look it over.",
    "d": -8,
    "rep": "Sure, send it over.",
    "c": "Polite, but it leaves the next move to her. Busy owners rarely reply. Agree on a date."
   },
   {
    "t": "Great! I can send the contract over now and we can get you live by Monday.",
    "d": -10,
    "rep": "Whoa. I said I’m not saying yes yet.",
    "c": "She just told you she isn’t ready. Pushing to close loses the trust you built."
   }
  ]
 }
];

const ROSA_GOAL = 70;
const ROSA_SKILLS = ["open","channel","tracking","plan","concern","close"];
const newCall = () => ({k:0, trust:28, h:[], done:false, firstOk:0});

// Count only distinct choices for the current moment. Reviewing a slide cannot earn credit.
function recordRosaReply(call, k, j){
  const option = CALL[k]?.o[j];
  if (!option || !Number.isInteger(j) || call.done || k !== call.k ||
      call.h.some(([i, choice]) => i === k && choice === j)) return false;
  const retry = call.h.some(([i]) => i === k);
  const gain = option.ok && retry ? Math.floor(option.d / 2) : option.d;
  call.trust = Math.max(0, Math.min(100, call.trust + gain));
  call.h.push([k, j]);
  if (option.ok) {
    if (!retry) call.firstOk++;
    call.k++;
  }
  return true;
}
