# Storyline build guide: Discovery Call with Rosa

The web version of this scenario (`demos/ads-seller-scenario.html`) was built in HTML on the same model as an Articulate Storyline project. This guide maps every part to Storyline (Storyline 3 or 360) so the scenario can be rebuilt there and published to an LMS.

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
- Pass: Trust 70 or higher

These rules were checked against every way through the call (which moments were missed, and whether the learner tried the milder weak reply, the worse one, or both):

| Moments missed | Final Trust | Passes? |
|---|---|---|
| 0 | 100 | Always |
| 1 | 76–93 | Always |
| 2 | 53–85 | About half the time (75 of 135 ways) |
| 3 | 32–75 | Almost never (9 of 540 ways) |
| 4 or more | 62 or lower | Never |

The first version started at 40 and gave full points after a miss. Under those rules, a learner who missed three of six moments passed in 532 of 540 ways, so the pass mark did not match the objective.

## Variables
| Variable | Type | Default | Use |
|---|---|---|---|
| Trust | Number | 28 | Client trust, shown in a text box (`%Trust%`) and a bar |
| FirstTry | Number | 0 | Moments where the best reply was chosen first |
| Missed | True/False | False | Whether a weak reply was chosen on the current moment; reset when each moment's timeline starts |

## Slides
| # | Slide | Main objects | Timeline |
|---|---|---|---|
| 1 | Welcome | Title, subtitle, Rosa, Start the call button | Fly-in and fade entrances; Start button appears last with a pulse emphasis |
| 2 | Meet Rosa | Scene, Rosa, call goals card, trust meter, Call guide button (optional) | Rosa slides in; goals appear one by one; Next enabled when the timeline ends |
| 3–8 | Moments 1–6 | Rosa's line (callout), three reply buttons, trust meter, stage label | Callout zooms in; replies appear after Rosa's audio ends |
| 9 | Results | Trust score, six-step recap with first-try marks, debrief, reflection prompt, CRM note and Replay buttons | Score counts up; steps appear one by one |

## Object naming: by role, not position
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
1. Add 1 to `FirstTry`, if `Missed` = False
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
A button on Meet Rosa shows a `CallGuide` layer with the six steps from the action map. The same list is attached as a PDF under the player's Resources so it stays available during the call. It is optional: it helps novices, and experienced sellers can skip it.

1. Ask about her goals before any product.
2. Find out how customers find her.
3. Find out whether she can measure results.
4. Recommend a small test tied to her goal.
5. Meet her doubt with empathy and one clear measure.
6. Agree a specific next step with a date.

## Results slide
- Show layer `Result_Pass` when the timeline starts, if `Trust` ≥ 70: "Rosa agreed to a dated next step…", Rosa Happy
- Show layer `Result_Fail` when the timeline starts, if `Trust` < 70: "Rosa stayed guarded…", Rosa Skeptical
- The six steps as a recap, and the reflection prompt: "Before you replay: which moment cost you the most trust, and what would you say instead?"
- Optional: a ✓ or ↻ next to each step, using one True/False variable per moment (`FirstTry_M1` … `FirstTry_M6`)
- Show layer `CRM_Note` when the user clicks View CRM note
- Replay: set `Trust` = 28, set `FirstTry` = 0, jump to slide 1

## Navigation
Moment slides and the Results slide use **When revisiting: Reset to initial state**, so Replay starts clean. Because of that, a learner who could go back to an earlier moment could earn its points again. So: turn off the sidebar menu, and remove the player's Prev and Next buttons on Welcome, the six moments and Results. Learners move on through Continue, and Replay is the only way back. (The HTML version keeps its menu because an answered moment there stays answered when revisited.)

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
- Tracking: using triggers. On the Results slide, a Complete course trigger reports Passed if Trust ≥ 70, otherwise Failed. (In Storyline 3 this trigger needs a later update; without it, track by slides viewed.)
- Test the package in SCORM Cloud

## Build status
The HTML version is complete. The Storyline 3 build follows this guide and is in progress.
