# Discovery Call with Rosa

## Storyline build guide

The portfolio player runs in HTML. Use this guide to rebuild the seven-decision call in Storyline 360. The source of truth for each line, choice, trust change and outcome is `demos/ads-rosa.js`.

## Where the call fits

On Day 3, sellers open **Practice with an AI client** after planning a call with a bakery owner. The sprint saves each choice before showing feedback. On a completed call with at least 70 trust and a dated agreement, the seller checks the CRM draft against the transcript. Correcting the draft unlocks Day 4.

The standalone call lets visitors sample the same decisions without changing the sprint record. Its optional cases give the seller extra practice. The sprint checks every coached skill independently, including skills missed on earlier calls.

## Project setup

- Set the slide size to 960 × 540, 16:9.
- Use a read-only seekbar. Hide the sidebar menu in the Storyline build and let feedback buttons control progression.
- Use navy #1C4587, blue #3878BC, orange #F28A26, dark ink #18263A and white. Pair white text with navy and dark text with orange.
- Give Rosa three states, Normal, Happy and Skeptical. Keep her spoken words visible as text.
- Name reply buttons `Reply_A`, `Reply_B` and `Reply_C`. Some moments have more than one defensible answer. Assign outcomes to choices separately for each version of the moment.

## Slide map

| Slides | Content | Interaction |
|---|---|---|
| 1 | Welcome | Animate the title and Rosa, then reveal Start the call. |
| 2 | Meet Rosa | Introduce the bakery, show the goals and offer the call guide. |
| 3–9 | Seven decisions | Show the current client line and trust. Reveal the available replies after the line plays. |
| 10 | Results | Show what Rosa agreed to, or why she left. Review first choices, coaching and any unreached steps. Offer the appropriate next action. |

Use layers or states within slides 3–9 for different versions of the same decision. Keep the slide numbers stable across routes. A seller who loses the call goes straight to Results.

## Decisions and trust

Start trust at 28. A strong first reply earns the full value. A strong reply after coaching earns half of that moment’s value. Apply each weak reply’s signed change from the script and keep trust within 0–100. A weak choice that moves the story forward leaves a gap on the record.

| Moment | Bank key | What to listen for | Full credit |
|---|---|---|---|
| 1 | `open` | Find out what Rosa wants to grow before offering a product. | 10 |
| 2 | `channel` | Find out how buyers discover the bakery. | 10 |
| 3 | `tracking` | Follow a call through to an order and check whether its source is recorded. | 10 |
| 4 | `plan` | Recommend a focused search test or recover missing facts before proposing one. | 12 |
| 5 | `price` | State a total ceiling for two weeks, explain what it covers and seek approval. | 10 |
| 6 | `concern` | Acknowledge the earlier spend and ask what the report measured. | 10 |
| 7 | `close` | Agree on a date, an owner and an action Rosa has authorized. | 10 |

All seven strong first replies bring trust to 100. A high score alone cannot secure a meeting.

## Branches to build

| What happened | How the rest of the call changes |
|---|---|
| The seller learned how buyers find the bakery and how staff track orders. | Rosa will consider a proposed total of $70 or $140 over two weeks. She can agree to set up tracking on Thursday and review results on the 28th. Spending requires approval. |
| The seller asked about budget before finding the channel, or asked what kinds of calls came in without checking tracking. | The seller must recover the missing background. Rosa will only consider a $70 ceiling and a Thursday plan review with her manager. Record that spending is still pending. |
| The seller makes a mistake that Rosa allows them to repair. | Show her reaction before coaching. Keep the first answer on record, disable the used choice and allow recovery where the script permits it. |
| The seller pressures Rosa twice or asks her to sign before she agrees. | Rosa ends the conversation. Stop collecting decisions, show the reason and offer a replay. Leave the CRM task locked even if trust reached 70. |

Both successful routes use ten catering calls in two weeks as a proposed goal. Never present those calls as guaranteed. The CRM note should distinguish agreeing to review a plan from authorizing work.

## Storyline variables

These are suggested variable names for the rebuild. Use one set of indexed fields per moment.

| Variable | Type | Initial value | Use |
|---|---|---|---|
| Trust | Number | 28 | Show `%Trust%` beside the meter. |
| Route | Text | Discovery | Select the recommendation, pricing and next-step variants when evidence is missing. |
| Pressure | Number | 0 | Count choices the script flags as pressure. A corrected answer preserves that history. |
| ProposedCap | Number | 0 | Record the proposed two-week ceiling. Keep spending approval separate. |
| Outcome | Text | Open | Record a scheduled setup, plan review, or early end. |
| First_M1 … First_M7 | Text | Unreached | Record the first choice once. |
| Coached_M1 … Coached_M7 | True/False | False | Mark each skill needing an independent check. Preserve a cumulative set in the sprint. |
| Complete_M1 … Complete_M7 | True/False | False | Block scoring a finished moment again. |
| Practice_M1 … Practice_M7 | True/False | False | Track optional practice success for this call only. |
| Case_M1 … Case_M7 | Number | 1 | Pick the next practice case for the skill. Each skill has four cases. |

## Trigger order

1. On entering a moment, use the route and previous choices to select Rosa’s line, the matching audio, the three replies and their consequences. On a revisit, restore the recorded choice and feedback.
2. On a reply, ignore a disabled choice or a completed moment. Capture the first choice if the moment was unreached. Determine its credit before changing the coaching flag.
3. Apply the trust change once. Record any gap and update the route, proposed cap, pressure count or agreement that the reply affects. Save the decision before playback.
4. Show the matching feedback layer. Hide other layers and prevent interaction with the base slide. Change Rosa’s expression, play her response, then reveal the coach’s explanation and the next available action.
5. If the call ended, jump to Results. Otherwise, give a retry only when the script permits it. A choice that advances with a discovery gap must carry its consequence into the next slide.
6. On Results, require a completed conversation, a dated agreement and at least 70 trust before opening the sprint’s CRM check. After a failed run, replay resets this call’s score and branches. Keep the prior attempt and its coaching record in the sprint.

Use Normal, Hover, Down and Disabled states on each button. Label disabled replies in text. Close the guide during follow-ups and keep the independent assessment free of coaching.

## Results, practice and review

- Display the outcome next to trust. Separate strong first replies, coached skills and unreached moments. Credit only decisions the seller actually made.
- On a successful run, display the CRM draft for the agreement reached. The sprint lets sellers expand the transcript and restore the missing success metric.
- For optional follow-ups, use the 28 cases in `demos/ads-practice.js`. Present the first outstanding coached skill in a modal with three choices. Lock the answer before revealing feedback. Use a new case for each miss. Reopening an unanswered item must preserve that case.
- After four misses on one skill, continue with the remaining skills. Keep the call score and original responses unchanged. Extra practice never substitutes for the sprint assessment.
- Day 4 starts with five decisions drawn from a separate bank of 44 cases across 11 skills. Sellers need at least four correct, including all four core sales decisions. Recheck each coached skill using a new client.
- In **Independent call**, sellers write six replies and a CRM note without answer choices or coaching. A manager scores seven behaviors on Day 5, cites evidence and confirms the review. Pricing and permission, the dated next step and the CRM note each need 3/3. Every other behavior needs at least 2/3. A failed attempt stays on record and leads to another client.
- Approval unlocks Day 7 recall. Passing recall prepares the seller for a supervised call. Link the manager summary and the final success screen to the [Day 10 observation form](day-10-observation.html).

## Day 10 observation

With permission, observe the first live call and compare the CRM note with the conversation. Apply the same seven criteria and minimum scores as on Day 5. Score the affected skill 1 for a guarantee, unauthorized spending or a false record of approval.

If a skill never comes up, mark it **Not observed**. Never push for a quote or a meeting to complete the form. Coach any skill below its minimum. Check all missed or unobserved skills on another supervised call.

Allow 15 minutes for feedback. Agree on one practice goal, an observer and a follow-up date. Once all seven criteria are met, the manager reviews any remaining risks and decides whether to approve independent calls.

## Audio and accessibility

Import the dialogue and response clips from `demos/audio/rosa/`. Match each clip by its script reference, including recordings for alternate routes. Check both sound-on and muted playback. Keep controls available if playback fails.

Set tab order from the client’s line to the available replies, then to the feedback action. Provide captions, visible focus and a text equivalent for each change in trust. Hide decorative scenery from screen readers. Check text contrast at normal and reduced display sizes.

## Regression checks

| Try this | Expected result |
|---|---|
| Complete discovery, choose a suitable cap and secure a dated next step on the first try throughout. | 100 trust, seven strong first decisions and a CRM draft for that agreement. |
| Ask about budget before customer sources. | Later choices reflect the $70 limit and a plan review with the manager. The earlier discovery gap remains on record. |
| Ask for a signature at high trust before Rosa agrees. | The conversation ends without a CRM task. Replay is available. |
| Review an answered slide or resume a saved sprint. | No duplicate credit. The route and earlier decisions stay intact. |
| Complete an optional case, then move to Day 4. | The corresponding coached skill still needs independent evidence. |
| Give the written call a 2 for pricing and 3 for every other criterion. | The work needs another attempt. A high total cannot compensate for a missed critical behavior. |
| Mark one Day 10 skill **Not observed** and rate the other six 3. | Keep supervision in place and check the missing skill on another supervised call. |
| Meet every Day 10 minimum. | The manager still decides whether to approve independent calls. |

## Publishing and tracking

The HTML project uses `demos/ads-seller-scenario.html`, `demos/ads-rosa.js`, `demos/ads-practice.js` and `demos/audio/rosa/`. The sprint also needs `demos/ads-seller-onboarding.html`, `demos/ads-questions.js` and `demos/ads-independent.js`. The portfolio simulates both roles on one device. Browser storage holds the learner record and the review.

For a Storyline implementation, publish to HTML5 and test a SCORM 2004 package in SCORM Cloud. Track call completion, trust, outcomes, first choices and practice separately. A production rollout would need authenticated manager review and a way to store written work securely before using approval for a readiness decision.
