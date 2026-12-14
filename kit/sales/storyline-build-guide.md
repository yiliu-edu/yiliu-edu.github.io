# Discovery Call with Rosa

## Storyline build guide

The web version of this scenario (`demos/ads-seller-scenario.html`) was built in HTML on the same model as an Articulate Storyline project. This guide maps every part to Storyline (Storyline 3 or 360) so the scenario can be rebuilt there and published to an LMS.

## How the call fits into Day 3

Learners open **Practice with an AI client** after completing the bakery plan. The sprint presents the voiced scenario in the lesson and records each choice before the coaching appears. Learners can review a slide or resume after a refresh without earning points twice.

- Below 70 trust, **Replay the call** starts another attempt. The sprint retains earlier scores and the skills that needed coaching.
- At 70 or above, **Check CRM note** takes the learner to the draft below the call. They can expand the transcript to check what Rosa said. Correcting the draft unlocks Day 4.
- **Extra practice** uses the 24 practice cases. Day 4 still requires independent evidence for every coached skill across all attempts.

Portfolio visitors can also try the scenario on its own. The standalone controls described below keep that practice independent of the sprint.

## Project setup
- Slide size: 16:9, 960 × 540 (Storyline 3 defaults to 4:3, so set this first under Design → Story Size)
- Player: sidebar menu off (see Navigation), seekbar read-only, Previous and Next buttons, Resources tab with the Call guide
- Theme colors: navy #1C4587, blue #3878BC, orange #F28A26, dark ink #18263A, white
- Text on orange is always dark ink (6.1:1); text on navy is white (9.3:1)
- Character: Rosa, with three states: Normal, Happy, Skeptical

## Scoring rules
- Trust starts at 28, so a perfect call ends at exactly 100
- A weak reply subtracts its value (−2 to −10)
- The best reply adds its full value (+10 to +14) on the first try, and half its value (+5 to +7) after a miss
- The practice goal is 70 or higher. A seller can reach it with coaching. Keep the first reply and any later verification visible alongside trust.

The table covers all 4,096 scoring patterns. For each moment, the seller uses the strongest reply immediately, tries either weaker option first, or tries both before correcting. The order of the two weak replies gives the same final score. Counts describe possible paths. Learner pass rates would require pilot data.

| Moments missed | Final trust | Trust goal met |
|---|---|---|
| 0 | 100 | Always |
| 1 | 76–93 | Always |
| 2 | 53–85 | About half the time (75 of 135 ways) |
| 3 | 32–75 | Almost never (9 of 540 ways) |
| 4 or more | 62 or lower | Never |

Even with three missed moments, nine patterns can still reach 70. The follow-up therefore checks each coached skill on a new client regardless of the trust score. The standalone result applies to this practice session only. The full sprint evaluates readiness for a supervised call separately.

## Variables
| Variable | Type | Default | Use |
|---|---|---|---|
| Trust | Number | 28 | Client trust, shown in a text box (`%Trust%`) and a bar |
| FirstTry | Number | 0 | Moments where the best reply was chosen first |
| Missed | True/False | False | Set true after any weak reply. Reset only when starting a new moment. |
| FirstTry_M1 … FirstTry_M6 | True/False | False | Set the corresponding flag when the seller chooses the strongest reply first. |
| Verified_M1 … Verified_M6 | True/False | False | Mark a coached skill after a correct answer on a fresh case. |
| Case_M1 … Case_M6 | Number | 1 | Index of the next follow-up case for each skill. A value above four means a replay is needed if the skill is still unverified. |

## Slides
| # | Slide | Main objects | Timeline |
|---|---|---|---|
| 1 | Welcome | Title, subtitle, Rosa, Start the call button | Fly-in and fade entrances; Start button appears last with a pulse emphasis |
| 2 | Meet Rosa | Scene, Rosa, call goals card, trust meter, Call guide button (optional) | Rosa slides in; goals appear one by one; Next enabled when the timeline ends |
| 3–8 | Moments 1–6 | Rosa's line (callout), three reply buttons, trust meter, stage label | Callout zooms in; replies appear after Rosa's audio ends |
| 9 | Results | Trust score, six-step recap with first-try marks, targeted debrief, new-client checks, reflection prompt, CRM note and Replay buttons | Score counts up; steps appear one by one |

## Name objects by role
On every moment slide the buttons are named `Reply_Best`, `Reply_Weak1` and `Reply_Weak2`, and the layers `Feedback_Best`, `Feedback_Weak1` and `Feedback_Weak2`. The best reply sits in a different position on different slides (B, C, A, B, C, A), but because its name stays the same, a duplicated slide keeps working triggers: only the text, the point values and the button positions change. After moving buttons, reset the tab order top to bottom.

## Layers on each moment slide
- `Feedback_Best`: Rosa's reply, green coach note, Continue button
- `Feedback_Weak1` and `Feedback_Weak2`: Rosa's reply, orange coach note written for that mistake, Try again button
- On every feedback layer, the coach note and button start after Rosa's reply audio ends: the learner sees the consequence before hearing why
- Layer options: Hide other slide layers; Prevent the user from clicking on the base layer

## Button states
Normal, Hover, Down, Disabled (grey with strikethrough, for a weak reply already tried).

## Triggers (moment slide)
On the slide:
1. Set `Missed` = False when the timeline starts on this slide
2. Set `Trust` = 0 when `Trust` changes, if `Trust` < 0 (no ceiling needed: a perfect call ends at 100)

On `Reply_Best` (in this order):
1. Add 1 to `FirstTry` and set the current moment’s `FirstTry_M#` to True if `Missed` = False
2. Add the full value to `Trust` (e.g. 12), if `Missed` = False
3. Add half the value to `Trust` (e.g. 6), if `Missed` = True
4. Change state of Rosa to Happy
5. Show layer `Feedback_Best`

On `Reply_Weak1` and `Reply_Weak2` (in this order):
1. Subtract the reply's value from `Trust`
2. Set `Missed` = True
3. Change state of Rosa to Skeptical
4. Show layer `Feedback_Weak1` / `Feedback_Weak2`
5. Change state of this button to Disabled

On the feedback layers:
- Continue: jump to the next slide
- Try again: change state of Rosa to Normal, then hide this layer

## Call guide (optional)
A button on Meet Rosa shows a `CallGuide` layer with the six steps from the action map. Link to the same list from Resources during the call. Disable guide access during the follow-up checks. It is optional: it helps novices, and experienced sellers can skip it.

1. Ask about her goals before any product.
2. Find out how customers find her.
3. Find out whether she can measure results.
4. Recommend a small test tied to her goal.
5. Meet her doubt with empathy and one clear measure.
6. Agree a specific next step with a date.

## Results slide

1. Use `Trust` to choose the practice goal message and Rosa’s expression. At 70 or above show Happy. Below 70 show Skeptical.
2. Use the six `FirstTry_M#` flags to identify strengths and missed moments. A seller who opened well, found the channel and checked tracking gets credit for discovery, even with a low overall score. Name each step that needed coaching.
3. Show an explicit status for each behavior. Use “First try” for a strong initial reply, “Coached” for a retry and “Coached · verified later” for a later independent check. Retain the original call score and first-reply count.
4. Show **Check missed steps** whenever an unverified coached step still has an unused case. If all six responses were strong on the first try, use a reflection prompt about adapting to another business.
5. **View CRM note** opens the sample draft. It records word of mouth and local searches, phone orders, the reporting problem, the proposed test and the next step. It leaves out the target of ten catering calls in two weeks so the seller can check the draft.
6. **Replay the call** resets trust to 28, first-try count and flags, all answers and all case counters, then returns to Welcome. Closing a follow-up or reviewing the results preserves the current run.

### Follow-up cases

Use the four practice cases per skill in `demos/ads-practice.js`. Start with the first case and move forward after each miss. The sprint uses a separate set of 40 assessment cases, so reviewing answers in the practice player does not reveal assessment items. The skill keys follow the six moments in order.

| Moment | Bank key | Behavior to verify |
|---|---|---|
| 1 | `open` | Ask about the client’s goal |
| 2 | `channel` | Ask where customers come from |
| 3 | `tracking` | Check how outcomes are measured |
| 4 | `plan` | Recommend a focused test |
| 5 | `concern` | Respond to the client’s concern |
| 6 | `close` | Agree on responsibilities and a date |

- With the Results slide as the base, show a modal layer for the first coached, unverified step with an unused case. Hide the guide and underlying controls. Present the prompt and three choices before any feedback.
- On the first response, lock the choices and explain the answer. For a correct response, set the step’s verification flag. For a miss, increment its case counter so the next attempt uses another client.
- **Next case** selects the next eligible item. **Back to results** preserves all recorded attempts. Reopening an unanswered question shows the same case.
- After four misses on one skill, flag it for replay and continue with any other outstanding skills. If trust is below 70, recommend a new call even when all follow-ups were correct.
- Keep the case record separate from the original trust score. The standalone sample holds the record in memory for this run. In Day 3, the browser saves optional practice alongside the current call and keeps it separate from Day 4 results.

### Regression checks

| Call path | Expected outcome |
|---|---|
| All best choices first | 100 trust, six first replies, no follow-up required |
| Offer a credit, then send an undated proposal, correcting each after coaching | 71 trust, four first replies, separate checks for handling concerns and agreeing a dated next step |
| Also suggest generic bakery searches before correcting the plan | 58 trust, three first replies, recognition of strong discovery and checks for the three later decisions |
| Miss a new-client check and then answer another correctly | The call score and the six first-reply flags stay unchanged. Verification updates only for that skill. |

## Navigation
In the Storyline version, reset the moment slides on replay and rebuild the Results slide from the current variables after any follow-up. To prevent a learner from earning points twice, turn off the sidebar menu and remove the player’s Prev and Next buttons on Welcome, the six moments and Results. Learners advance through Continue and begin a new call through Replay. In the HTML version, answered moments stay answered when revisited, so the menu remains available.

## Audio
- Import Rosa's clips (`demos/audio/rosa/m0.mp3` … `m5-o2.mp3`): each moment's line on the base layer, each reply on its feedback layer
- Replies appear when Rosa's line ends; the coach note appears when her reply ends
- Add closed captions from the script for every clip; the player's captions button turns them on

## Accessibility
- Alt text on Rosa and the scene; decorative shapes hidden from screen readers
- Tab order set on every slide and layer, and reset after moving buttons
- Optional closed captions for Rosa's lines
- Contrast checked against WCAG 2.1 AA (4.5:1 for normal text): dark ink on orange, white on navy

## Publishing and tracking
- Publish to Web as HTML5 only (Storyline 3 can still offer Flash output, which browsers no longer support)
- Publish to LMS as SCORM 2004
- For LMS tracking, mark the standalone practice complete when the learner has reached the trust goal and every coached step has been verified. Report the original trust score, first responses and follow-up attempts separately. Reserve live-call approval for the full sprint and manager review.
- Test the package in SCORM Cloud

## Build status
The player uses `demos/ads-seller-scenario.html`, the shared dialogue and scoring in `demos/ads-rosa.js`, the optional cases in `demos/ads-practice.js` and the clips in `demos/audio/rosa/`. Keep those paths together. Day 3 loads the player from `demos/ads-seller-onboarding.html`. The sprint also needs `demos/ads-questions.js`. LMS publishing and tracking above describe the proposed Storyline implementation.
