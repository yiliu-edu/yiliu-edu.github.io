# Quality and accessibility review: BUS 210, Week 11

## Quality self-review
An informal self-review of one module, organized by the eight General Standards of the Quality Matters (QM) Higher Education Rubric. This is not an official QM review, which is done by certified peer reviewers on a whole course. The checks below are my own wording.

| # | General Standard | What I checked in this module | Status | Notes |
|---|---|---|---|---|
| 1 | Course Overview and Introduction | The brief and overview say what to do first, how long it takes, what's due when, and where to get help | Met | Course-level items live in the syllabus |
| 2 | Learning Objectives (Competencies) | Five measurable objectives, written for students, linked to course outcomes, shown on the first page | Met | One observable verb each |
| 3 | Assessment and Measurement | Each objective has an assessment at the same Bloom level; memo rubric visible before submission; practice quiz before the graded quiz; two attempts | Met | See `memo-assignment.md` |
| 4 | Instructional Materials | Free open textbook; worked examples before practice; research cited where it's used | Met | Case data are invented and labeled as such |
| 5 | Learning Activities and Learner Interaction | Activities practice every objective; team workshop and board meeting give student-to-student interaction; instructor responds to the muddiest point | Met | See `case-discussion-guide.md` |
| 6 | Course Technology | One linked interactive, no sign-up, works on phones | Met | Checked at phone width in a desktop browser |
| 7 | Learner Support | Office hours and the Business Learning Lab are on the overview page | Met | |
| 8 | Accessibility and Usability | See the checklist below | Met, with follow-ups | |

## Where the review lives
The module runs in a Canvas-style course shell. Two features make this review visible to anyone who opens it:
- **Designer notes** (switch in the top bar): on every item, a note explains why it's designed that way and which QM General Standard and WCAG criteria it meets. In a real course these notes would not be published.
- **Course Quality** (course menu): the QM table below, a live automated WCAG check that renders all 10 items and tests each one, the manual checks, and a quality control log.

## Automated testing
| Tool | What it checks | Result |
|---|---|---|
| Built-in check (Course Quality view) | Text contrast (1.4.3), text alternatives (1.1.1), button and link names (4.1.2), field labels (1.3.1, 3.3.2), one page title and no skipped heading levels (1.3.1, 2.4.6), 24×24 px targets (2.5.8, WCAG 2.2 bonus) | All pass. Its first run caught a real failure: the green "Completed" label was 4.2:1 on the gray progress bar. I darkened the green to #087A40 (4.98:1). |
| axe-core 4.10, WCAG 2.0/2.1 A and AA rules | Every item fresh and completed, Home, Modules, Grades, Course Quality, and an item with designer notes: 25 page states at desktop width, 24 at 320 px; plus the case study page | 0 violations. An earlier run on the case study flagged 8 tables that scroll sideways but couldn't be reached by keyboard (2.1.1); scrolling tables are now focusable, labeled regions on both pages |

Automated tools find only part of the problems. The manual checks below cover the rest.

## Accessibility checklist
Target: WCAG 2.1 AA, plus Universal Design for Learning (UDL) choices that help everyone.

| Check | Status | How |
|---|---|---|
| Skip link | Done | "Skip to content" is the first focusable element (2.4.1) |
| Works with keyboard only | Built, to test | Every control is a native button, slider, text field or select; a keyboard-only walk-through is on the pre-launch list |
| Focus is never lost | Done | Opening an item moves focus to its title; when a choice locks, focus moves to its feedback (2.4.3). Checked by script |
| Visible focus | Done | 3px outline on every control |
| Charts have a text alternative | Done | The profit chart has a text description that updates with the price, and the same numbers appear as text above it |
| Color is never the only signal | Done | Feedback text says whether an answer is right and why |
| Text contrast at least 4.5:1 | Done | Canvas-style palette: body text 11.5:1, links and buttons 5.45:1, muted text 6.0:1 |
| UI component contrast at least 3:1 | Done | Field, button and toggle borders 4.0:1; focus outline 5.45:1 (1.4.11) |
| Sliders announce their value | Done | Each slider reports price and contribution through aria-valuetext |
| Feedback is announced | Done | Feedback and character counts go to a status region, so screen readers announce them without moving focus (4.1.3). Checked by script |
| Math is readable | Done | Formulas are written as text, not images; one worked example is shown in full before any practice |
| No time limits | Done | Nothing in the module is timed |
| Reflow at 320 px | Done | Every item checked at 320 px wide with no sideways scrolling; course menu moves behind a menu button (1.4.10) |
| Respects reduced motion | Done | Animations off when the system setting is on |

## UDL choices
- **Representation:** each idea appears as numbers, a chart and a plain-words explanation; the algebra is optional.
- **Action and expression:** students show understanding by calculating, choosing, sorting, writing a memo and arguing in class.
- **Engagement:** a realistic job task with a clear audience; students may argue against the module's plan in their memo.

## Follow-ups before launch
1. Keyboard-only walk-through of all 10 items, and a text-spacing test (1.4.12).
2. Test the sliders with a screen reader on iOS and Android, and ask accessibility services to review it.
3. Try the module with three students who feel least confident in math; time each page.
4. Ask Prof. Tan to check every number and claim in the case against the course's own notation.
