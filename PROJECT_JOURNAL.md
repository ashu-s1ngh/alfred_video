# ALFRED — Project Journal

A dated log of what was done and decided, newest entry first. Open work lives in `TODO_CHECKLIST.md`; explanations and lessons live in `PROJECT_WALKTHROUGH_AND_LESSONS.md`.

Dates are Pacific time, where the work was done. The commits carry a +05:30 clock, so a commit can show the next calendar day; Appendix A gives both. Three appendices at the end collect what the dated entries spread out: the repository history, every problem with its cause, fix and proof, and how the test suite grew.

## Timeline at a glance

Oldest first. "Tests" is the size of the passing suite at the end of the step.

| # | Date | Milestone | What it produced | Tests | Commit |
| :--- | :--- | :--- | :--- | ---: | :--- |
| 0 | 2026-11-26 | Baseline scaffold | A static notch prototype, a 20-line store, a 10-line quoter, one-line stubs, the specs | 0 | `c88a452` |
| 1 | 2026-11-26 | Phase 1: audit, decisions, research | The first checklist, the owner's five standing decisions, verified pytest-qt and SQLite practices | 0 | none (documents only) |
| 2 | 2026-11-26 | Phase 2: parallel implementation | The wired application: `core/`, `ui/`, `main.py`, the test suite; seven prototype bugs and eleven audit findings fixed | 546 | in `9deec14` |
| 3 | 2026-11-26 | Phase 3: owner decisions and independent review | Explicit Start Listening; seven bugs found by a second model; tests for 13 seeded bugs the suite had missed | 605 | in `9deec14` |
| 4 | 2026-11-26 | Phase 4: non-blocking Stop, `.env` paths, quote de-duplication | Stop on a helper thread, anchored paths, packaging research, the GPL v3 decision | 628 | `9deec14`, merged as `c37c6be` |
| 5 | 2026-11-26 | Pill mode text | The pill's label follows the session | 638 | `16f2d78` |
| 6 | 2026-11-27 | In-window toggle shortcut | `Ctrl+K` / `⌘K` while the notch is active | 647 | in `78dfc1f` |
| 7 | 2026-11-27 | Audit against the official documentation | Four fixes: exception hook, Ctrl+C wake-up, no-screen guard, single-writer lock | 652 | `78dfc1f` |
| 8 | 2026-11-27 | New checkout set up | A fresh environment, a proven baseline, the next task chosen | 652 | none (documents only) |
| 9 | 2026-11-27 | Pulse on the listening dot | A self-painted dot that pulses only while listening; an opacity-effect bug found and avoided | 672 | in `84cb282` |
| 10 | 2026-11-27 | Documentation audit of the whole tree | The three living files checked against every source file and deepened | 672 | `84cb282` |
| 11 | 2026-11-27 | New checkout set up (`a.l.f.r.e.d-base`) | A fresh environment, a proven baseline, the next item proposed | 672 | none (documents only) |
| 12 | 2026-11-27 | The notch follows screen changes | `reposition()` wired to four screen signals; built by two agents against one contract | 707 | in `7edb4a5` |
| 13 | 2026-11-27 | Bug and vulnerability scan (no code changed) | 22 findings listed in checklist §4.1: 2 high, 6 medium, 14 low | 707 | in `7edb4a5` |
| 14 | 2026-11-27 | Panel-sizing fix (§4.1, first high finding) | `natural_height()` drops stale cached sizes before measuring; the panel fits new text at once | 715 | `7edb4a5` |
| 15 | 2026-11-27 | New checkout set up (`a.l.f.r.e.d-try`) | A fresh environment, a proven baseline, the candidates for the next item laid out | 715 | none (documents only) |
| 16 | 2026-11-27 | Closed-window fix, step 1 of 3 (§4.1, second high finding) | Closing the window stops the session: microphone released, meeting row ended. The app does not quit yet (step 2) | 719 | in `686eb20` |
| 17 | 2026-11-27 | Closed-window fix, step 2 of 3 | Closing the window also quits the app; the finding is closed | 724 | in `686eb20` |
| 18 | 2026-11-27 | Closed-window fix, step 3 of 3 | Tests for a close that comes from the window system; the real-key check written out as a manual item | 727 | in `686eb20` |
| 19 | 2026-11-27 | Session-state fix, step 1 of 3 (§4.1, first medium finding) | A failed un-mute is shown truthfully and can be retried; the state after a failure is read from the microphone | 730 | in `686eb20` |
| 20 | 2026-11-27 | Session-state fix, step 2 of 3 | A failure from the previous meeting's call no longer touches the new meeting | 732 | in `686eb20` |
| 21 | 2026-11-27 | Session-state fix, step 3 of 3 | The state after a failure is chosen and set as one action; the finding is closed | 734 | in `686eb20` |
| 22 | 2026-11-27 | Second bug check: a review of the two fixes and a hunt through the rest | 20 findings in checklist §4.2; the 5 in the fixes themselves fixed, 15 listed (3 medium, 12 low) | 746 | `686eb20` |
| 23 | 2026-11-27 | New checkout set up (`alfred`) | A fresh environment, a proven baseline, the candidates for the next item laid out | 746 | none (documents only) |
| 24 | 2026-11-27 | Three privacy fixes in one hour (§4.2 medium twice, §4.1 medium) | A double-click counts as one click on the capture controls; a new meeting opens clean; a failed call stays on the pill | 772 | not committed |
| 25 | 2026-11-27 | Follow-ups to the three fixes | A "recovered" event ends the pill's "Error" after a silent call that works; a double-click on Save stores one deal (step 1 of 3 of the Save finding) | 778 | not committed |
| 26 | 2026-11-27 | Save finding, steps 2 and 3 (§4.2 medium, closed) | An unchanged form is saved once; a saved form is not carried into the next meeting | 790 | not committed |
| 27 | 2026-11-27 | First steps of two §4.1 medium findings | A model target below the floor is refused; a line or advice whose database write fails is still shown | 802 | not committed |
| 28 | 2026-11-27 | Both §4.1 findings closed (second steps) | One target everywhere: the model's figure is never displayed; a meeting whose end failed is ended later with its real end time | 807 | not committed |
| 29 | 2026-11-27 | The model's price as a suggestion (owner decision; replaces step 2 of row 28) | "AI suggests $21k" beside the target, at or above the floor only; a Use button makes it the target everywhere; the pricing rule revised | 817 | not committed |
| 30 | 2026-11-27 | Promo video (`saas-video/`) | A 39-second Remotion product video with music and sound effects; no application code changed | 817 (not re-run) | not committed |
| 31 | 2026-11-27 | Launch film planned (no code changed) | Creative brief, claims register, script, 15-shot storyboard, motion and sound direction, 13 production phases; a checklist for the film | 817 (not re-run) | not committed |
| 32 | 2026-11-27 | Check of the video project (no source code changed) | 16 findings in rough cut v0.1 listed (3 medium, 13 low); 8 errors in the brief, 7 corrected and 1 left as decision D10; a `.venv` for this checkout | 817 | not committed |
| 33 | 2026-11-27 | Improvements for the rough cut recorded (no code changed) | 18 proposed improvements, I1–I18, in five groups by impact, each tied to the finding or decision it closes | 817 (not re-run) | not committed |
| 34 | 2026-11-28 | Launch film: owner decisions settled (no code changed) | Review 2 given; the defaults for D1–D9 accepted; D10 settled as Quote before Hold, quoted without a retainer; four steps listed to write D10 into the brief | 817 (not re-run) | not committed |
| 35 | 2026-11-28 | Guide to watching the video (no code changed) | `saas-video/HOW_TO_WATCH.md`: render and open the file, preview in the Studio, check single frames, known limits, fixes for common failures | 817 (not re-run) | not committed |
| 36 | 2026-11-28 | Launch film: D10 step 1 of 4 (no code changed) | The brief's shot list and shots 09–12 reordered to Quote, Hold, Hold close, Save; the quote shown without a retainer | 817 (not re-run) | not committed |
| 37 | 2026-11-28 | Launch film: D10 step 2 of 4 (no code changed) | Script lines V5 and V6 swapped; the quoter line rewritten without the retainer; 92 words | 817 (not re-run) | not committed |
| 38 | 2026-11-28 | Launch film: D10 steps 3a and 4a, by two agents (no code changed) | Steps 3 and 4 split into six small items; the claims register carries the new figures; the film checklist's shot numbers follow the new order | 817 (not re-run) | not committed |
| 39 | 2026-11-28 | Launch film: D10 step 3b and the first styleframe step, by two agents | The attention map in the new order; `npm run styleframes` and a baseline still of the rough cut; the first video code since the rough cut | 817 (not re-run) | not committed |
| 40 | 2026-11-28 | Launch film: D10 step 3c and the styleframe comparison, by the same two agents (no code changed) | Cut-downs in the new order; nine differences between the baseline still and the brief, all in the panel; the caption column needs nothing | 817 (not re-run) | not committed |
| 41 | 2026-11-28 | Launch film: decisions D11 and D12 settled (no code changed) | The 28 px legibility rule is a font size; the quote selects `FastAPI backend` and `3D rendering` so the "Drop 3D modeler" lever follows from it, ranges unchanged; written into the brief (§6, §9.2, §17, §18, shot 09) and the film checklist (58 of 182) | 817 (not re-run) | not committed |
| 42 | 2026-11-28 | Launch film: D10 step 3d, by lane A of two new agents (no code changed) | The brief's reasons to believe run Hear, Quote, Hold, Keep, the quote without a retainer; film checklist 59 of 182 | 817 (not re-run) | not committed |
| 43 | 2026-11-28 | Launch film: styleframe 07 step 4a, by lane B | `Styleframe07`: the shot 07 still from a static panel set by props (`src/styleframes/panel/`), 0.5% of pixels off the baseline by design; lint clean; film checklist 60 of 182 | 817 (not re-run, no Python changed) | not committed |
| 44 | 2026-11-28 | Launch film: exact margin-card strings and styleframe 07 step 4b, by the same two agents | The brief quotes `+ $600 ARR` and `Conceded -$3,500` as the application prints them; the still's status row, timer (`00:05 elapsed`) and target badge follow the application; six more strings wait for the owner as D13; film checklist 62 of 184 | 817 (not re-run, no Python changed) | not committed |
| 45 | 2026-11-28 | Launch film: small corrections in the brief and styleframe 07 step 4c, by the same two agents | `STATE_VIEWS`, the 50 s sum in D7, the proof order in §1; the still's cue glow held, leverage badge and sentence not yet in, tilt −5° and 1.6°; film checklist 64 of 185 | 817 (not re-run, no Python changed) | not committed |
| 46 | 2026-11-28 | Video code checked for bugs by the two agents; first two fixes | Lint, render, stills and bundle run clean; 11 new items B1–B11 listed, with the causes of F9, F10, F11 and F13. Fixed: B1 with F10 (a pressed button hidden by its leaving pane, and the empty panel at each tab change; `src/Notch.tsx`) and B2 (centred text left of centre; `src/Words.tsx`); film re-rendered; film checklist 67 of 196 | 817 (not re-run, no Python changed) | not committed |
| 47 | 2026-11-28 | Video bugs B3 and B5 fixed, by the same two agents | The quoter never reads `$0` and its placeholder leaves before the range arrives (`src/panes/NegotiationPane.tsx`); `saas-video/.gitignore` tracks every audio type under `public/` at any depth; film re-rendered; film checklist 69 of 196 | 817 (not re-run, no Python changed) | not committed |
| 48 | 2026-11-28 | Four listed next steps done in the foreground, no agents (the owner wants nothing in the background) | F13: effect sounds start on their frame (`trimBefore` in `src/Soundtrack.tsx`, measured on the rendered sound). B6: frame range and silent-render command in `HOW_TO_WATCH.md` and `README.md`. Brief: no header waveform in shot 07. Styleframe 07 step 4d: `FILM_LOOK`, text 17 px or more in 500–600, palette colors, lowest contrast 7.28:1. Film re-rendered; film checklist 73 of 196 | 817 (not re-run, no Python changed) | not committed |
| 49 | 2026-11-28 | Launch film: brief marked version 1.2 and styleframe 07 step 5, by two agents started in this checkout (`lane-a-brief`, `lane-b-code`; never more than two, reused) | The brief is version 1.2: §21 keeps the version 1.1 list as written and adds a 15-row version 1.2 table; D13 listed as open. The shot 07 still is final: measured against §9.1, §9.2, §9.5 and §17, two small fixes (the full stop after `$18,500` no longer emerald; panel edge at the 16% hairline), baseline byte-identical, lint clean; film checklist 75 of 198 | 817 (not re-run) | not committed |
| 50 | 2026-11-28 | Launch film: three small corrections in the brief and styleframe 08 step 1, by the same two agents | The brief names the close-ups as shots 08 and 11, the odometer in shots 09 and 10, and Review 2 as given; three rows added to its version 1.2 list. The shot 08 close-up was split into four steps; step 1 renders `shot08.png`, the shot 07 panel flat at 1.8× with the cue card at 82.9% of the frame's width (`src/styleframes/hear.ts` shared by both stills); earlier stills byte-identical, lint clean; film checklist 77 of 202 | 817 (not re-run) | not committed |
| 51 | 2026-11-28 | Launch film: layout T3's width rule corrected in the brief and styleframe 08 step 2, by the same two agents | T3 reads 78–92% of the frame's width, which is what its 1.7–2.0× gives for the 884 px card (shot 08 at 1.8× is 82.9%, shot 11 at 2.0× is 92.1%); the scales stay. The shot 08 still shows the panel at 1.5 s: `High Power` and the leverage sentence in, an emerald line under `$18,500` (`cueUnderline`), timer `00:07`; earlier stills byte-identical, lint clean; film checklist 79 of 203 | 817 (not re-run) | not committed |
| 52 | 2026-11-28 | Launch film: four loose rules tightened in the brief and styleframe 08 step 3, by two agents | The brief has a `Panel labels` row (JetBrains Mono 500, 17 px), an accent rule that names the cue's `$18,500` as the one emerald focal point and keeps other emerald text at 23 px or less, `#000000` as text on white, and the 17 px floor as a font size; four rows added to its version 1.2 list. The shot 08 still has its focus (all but the two cards blurred 6 px and dimmed to 55%, a `focus` prop of `StaticPanel`) and the super "Ready to say out loud." (`src/styleframes/Super.tsx`); card interiors unchanged, earlier stills byte-identical, lint clean; five loose rules found by the still listed as a new item; film checklist 81 of 204 | 817 (not re-run) | not committed |
| 53 | 2026-11-28 | Launch film: five more loose rules tightened in the brief and styleframe 08 step 4, by the same two agents | The brief has a `Super (close-ups)` row (Inter 400, 36 px, white, one line), 55% brightness in place of opacity, the 6 px blur measured in the frame, a ground behind a super only where something readable would cross it, and the 1 px border as a set width; five rows added to its version 1.2 list. The shot 08 still is final: every check of §9.2, §9.3 and §17 passes (cue drawn 55.8 px, lowest contrast 6.94:1, super 18.9:1), with one fix, the super's ground at 90%; earlier stills byte-identical, lint clean; two small brief items added from what the measurement found; film checklist 83 of 206 | 817 (not re-run) | not committed |
| 54 | 2026-11-28 | Launch film: three small corrections in the brief and styleframe 11 step 1, by the same two agents | The brief gives the super's ground as 90% (18.9:1), names the `High Power` badge among the emerald accents, and lets a card that belongs to the subject stay in focus with it; three rows added to its version 1.2 list, the earlier 80% row left as written. The shot 11 close-up was split into five steps; step 1 renders `shot11.png`, the panel on its Negotiation tab after three levers (`StaticNegotiationPane`, `src/styleframes/hold.ts`), labels from `ui/tabs.py`, figures from `core/quoter.py`; three earlier stills byte-identical, lint clean; five differences from the application's tab listed for the brief; film checklist 85 of 212 | 817 (not re-run) | not committed |
| 55 | 2026-11-28 | Launch film: the Negotiation tab's five differences from the application decided in the brief and styleframe 11 step 2, by the same two agents; `PREFERENCES.md` written | The brief states the rule that the film may change how the interface is set, not what it shows: the margin bar has no knob, the concession figures are not amber, `+ $600 ARR` is plain emerald text, the live price is 31 px, the levers stay tinted cards with a tick; five rows added to its version 1.2 list. The shot 11 still is pushed in at 2.0× on the margin card (92.1% of the frame's width, live price drawn 62 px, 326 px free under the card); three earlier stills byte-identical, lint clean. `PREFERENCES.md` at the repository root lists every standing preference of the owner; film checklist 87 of 214 | 817 (not re-run) | not committed |
| 56 | 2026-11-28 | Launch film: decision D13 settled by the owner; shot 11's annotations placed in the brief and the knob removed from its still, by the same two agents | D13: the film shows the application's text (the full cue and leverage sentence, the Deals form as the application fills it), with the film's setting kept for the `LISTENING` badge and the `Negotiation` tab; recorded in the film checklist, still to be written into the brief. The brief puts both of shot 11's annotations under the card, in line with the bar, labels left-aligned, and says the safe area binds text in focus; four rows added to its version 1.2 list. The shot 11 still's bar is a track and a round-ended fill with no knob, ending at x 496.67; three earlier stills byte-identical, lint clean. `PREFERENCES.md` gained the rule that every reply ends with what is next; film checklist 91 of 217 | 817 (not re-run) | not committed |
| 57 | 2026-11-28 | Launch film: D13 written into the brief and styleframe 11 step 3, by the same two agents | The brief carries the application's cue and leverage sentence in full (`DEMO_CUE`, `DEMO_LEVERAGE`), the Deals form as the application fills it, the `LISTENING` badge as setting and the tab without its `•` as a recorded removal; D1–D13 settled, no decision open; four rows added to its version 1.2 list. The shot 11 still has its two annotations under the card (`src/styleframes/FloorAnnotations.tsx`): the floor marker with `FLOOR $14,000` and the emerald bracket with `$1,000 above your floor`, placed from the card and the bar through the push-in; three earlier stills byte-identical, lint clean. Found: the full cue needs about 6.5 s to read and has about 4.5 s; film checklist 93 of 218 | 817 (not re-run) | not committed |
| 58 | 2026-11-28 | New checkout set up (`alfred-video-lab`); launch film: shot 11's annotation labels sized in the brief and styleframe 11 step 4, by two agents | A fresh environment inside the repository root (`.venv` on Python 3.15.2, `npm ci` in `saas-video/`, caches and temporary files inside the root and deleted afterwards) and a proven baseline: 817 tests pass, the video's lint is clean, and the four stills and the rough cut render byte-identical to the earlier checkouts. The two agents, `lane-a-brief` and `lane-b-code`, were started once with the rules of `PREFERENCES.md` and given one item each. The brief has a row `Annotation labels (close-ups)`: `$1,000` in Inter 600 at 56 px, emerald and shot 11's focal point (the still has 36 px, the smallest figure in the frame), "above your floor" at 28 px in white, `FLOOR $14,000` at 23 px, uppercase, muted; shot 11's rows are given by baselines; one row added to its version 1.2 list. The shot 11 still has the margin card alone in focus, the super "Your floor holds." bottom left and the ground whole from y 795, behind both labels (`shot11.png` sha1 `7a42d647`); three earlier stills byte-identical, lint clean. Two items added: the amount at 56 px in the still, and shot 11's focal point in §9.1 and §17; film checklist 95 of 220 | 817 (run in the new checkout) | not committed |
| 59 | 2026-11-28 | Launch film: the full cue's reading time settled in the brief and the amount at 56 px in the shot 11 still, by the same two agents | The brief moves no shot time: its reading rule (0.3 s a word plus 0.5 s) binds text the viewer must read, and of the application's 20-word cue that is the first sentence, 8 words, which needs 2.9 s and is held 4.7 s; the whole cue would need 6.5 s and is whole for 4.1 s. Shot 07's hold is 3.9–4.4 s; one row added to its version 1.2 list. The shot 11 still has `$1,000` at 56 px on a baseline at y 841, the ground whole from y 794 (`shot11.png` sha1 `d5fbe932`); three earlier stills byte-identical, lint clean. Two brief items added: three timings found on the way (the social cut, the push-in's length, shot 07's headline) and shot 11's rows as measured; film checklist 97 of 222 | 817 | not committed |
| 60 | 2026-11-28 | Launch film: shot 11's rows written into the brief as measured and styleframe 11 step 5, by the same two agents | The brief's shot 11 gives the positions the 56 px still has (the `$` and the whole ground from y 794, first ink at x 142, the line's end 47 px past the bracket, 17 px between the comma and the tag) and states the marker and the bracket by where they stand with their ink beside it; one row added to its version 1.2 list. The shot 11 still is final: every check of §9.2, §9.3 and §17 passes with no change (card 92.1% of the width at 2.0×, lowest contrast 7.28:1, `$1,000` 10.0:1 and the super 18.7:1 on the ground, one emerald focal point, blur 5.7 px); the faint tick-box smudge behind the super stays, at 1.07:1; all four stills byte-identical, lint clean. One brief item added (small corrections, round 5); film checklist 99 of 223 | 817 | not committed |
| 61 | 2026-11-28 | Launch film: shot 11's focal point named in the brief's rules and the application's full cue in the stills of shots 07 and 08, by the same two agents | The brief's accent rule (§9.1) and its check (§17) name `$1,000` with the fill and the bracket as shot 11's emerald focal point, and say a focal point is named for a shot when its still is made; one row added to its version 1.2 list. The item for the two stills was split into three steps by kind of work, because both take their words from `src/styleframes/hear.ts`. Step 1: the cue and the leverage sentence are the application's in full, checked against `ui/tabs.py`; the cue is still three lines, the sentence one line with about 7 panel px to spare, and no layout changed (`shot07.png` sha1 `f3092eeb`, `shot08.png` `12f273e2`); the baseline and shot 11 byte-identical, lint clean. One brief item added (small corrections, round 6: the apostrophe, the still's time, the sentence's room, one stale figure); film checklist 101 of 226 | 817 | not committed |
| 62 | 2026-11-28 | Launch film: small corrections, round 6, in the brief and the shot 07 still measured again, by the same two agents; an hourly test routine | The brief takes the still of shot 07 at 4.0 s, inside the hold; rules that the leverage sentence is one line and wraps, with the card growing, if it ever does not fit; and counts the cue's curly apostrophe as setting, since the word and the mark are the application's; four rows added to its version 1.2 list. The shot 07 still with the full cue passes every check of §9.2, §9.3 and §17 with no change; it differs from the previous final still only in the cue's third line (x 992–1375, y 514–544); all four stills byte-identical, lint clean. One item added for the code (the still's comments at 4.0 s) and two points for the brief (the arrow in `Open Matrix →`, the tilt's text scale). At the owner's request the suite was run (817 passed) and a routine runs it every hour at minute 33, reporting only a failure or a changed count; it expires after 7 days and is removed by its id; film checklist 103 of 227 | 817 | not committed |
| 63 | 2026-11-28 | The hourly test routine removed (no code changed) | At the owner's request, the same afternoon and before its first run. Nothing else was running: no background task, no monitor, no process of the project; the two agents are finished and idle. `PREFERENCES.md` says again that nothing is left running, and that a routine the owner asks for is deleted when the owner says so | 817 (not re-run) | not committed |
| 64 | 2026-11-28 | Launch film: checkout `alfred-video-base` set up as far as a full disk allowed; shot 08's underline given a draw time in the brief and the shot 07 still's comments at 4.0 s, by two agents | Setup: `.venv` inside the repository and the suite run (817 passed); `npm ci` and lint clean in `saas-video`. The disk had about 350 MB free, the renderer's browser download ran it to zero, and the partial download and the caches were removed again, so no still and no rough cut was rendered in this checkout and their sha1s are not reproduced here. Both tasks were chosen because they need no render. Lane A: the underline under `$18,500` draws left to right over 150 ms with `linear` and is whole at 1.45 s, three frames before the hold and the poster still at 1.5 s; §10.2 says why `linear` fits a line that draws; one row added to the version 1.2 list. Lane B: the two comments in `Styleframe07.tsx` and `hear.ts` say 4.0 s and 0:22.0; the bundle built before and after differs only in those two lines and webpack's hash; lint clean. Its item is left unticked until the four stills' sha1s can be compared. Four items added: three for the brief (shot 11's figure arrives after its hold begins; lines and ticks that draw have no time or easing; the underline's thickness, standing and exit) and one for the code (three more comments that follow the brief's times); film checklist 104 of 231 | 817 | not committed |
| 65 | 2026-11-28 | Launch film: a round cut off by the full disk and finished after it was freed: shot 11's rise and hold timed in the brief, five comments and the shot 08 still checked by render, by the same two agents | The disk reached zero while both agents worked; every command and read failed, lane A's edit to the brief was lost (the file was intact and unchanged) and the documents could not be written. After the owner freed space: the four stills rendered in this checkout for the first time, all with the recorded sha1s, so the two comments of row 64 and three more (`Styleframe07Baseline.tsx` at 4.0 s, `Styleframe08.tsx` at 2.5 s on and the underline's 150 ms) are proved to change no pixel, the second set also by the bundle built before and after, and both items are ticked. Lane A applied its decision again: shot 11's bracket and figure rise from 1.1 s with `ease.enter` over 400 ms and are whole at 1.5 s, the hold is 1.5–2.4 s and the still is at 2.0 s; one row added to the version 1.2 list. Lane B's D13 stills step 3: the shot 08 still with the full cue and leverage sentence passes every check of §9.2, §9.3 and §17 with no change; it differs from the previous final still only in the cue's third line and the leverage sentence; the sentence clears `Open Matrix` by 25.9 panel px against the 20 asked. Five items added: three for the brief (shot 11's line is whole 0.9 s where the rule asks 1.7 s; its tag and pulse have no times; what the 20 px gap is measured from) and two for the code (the shot 11 still's comment at 2.0 s; the sentence cannot wrap in the stills' panel). The rough cut was not rendered in this checkout; film checklist 108 of 236 | 817 | not committed |
| 66 | 2026-11-28 | Launch film: one rule for a line that draws in the brief and the shot 11 still's comment at 2.0 s, by the same two agents | Lane A: §10.2's paragraph now covers the four lines the shots name. Each draws with `linear`; a line that marks the text beside it takes 150 ms, left to right (shot 07's eyebrow line, shot 08's underline, unchanged), and a line that leads the eye takes 300 ms, from its source to what it points at (shot 11's marker, shot 14's hairline, both keeping the 300 ms they had). No hold or still moved; one row added to the version 1.2 list. The item was split as its line allowed: the ticks are a new item, since §10.2 still gives a tick two times and no shot has a tick that pops. Lane B: the comment in `Styleframe11.tsx` says the still is shot 11 at 2.0 s, inside its 1.5–2.4 s hold; all four stills byte-identical, lint clean. Four items added for the brief (the ticks; shot 14's hairline has no exit; shot 12's toast holds 1.4 s for about eleven words; small corrections, round 7). The brief's open small items are now twelve: each round closes one and finds about three; film checklist 110 of 240 | 817 | not committed |
| 67 | 2026-11-28 | Launch film: the ticks settled in the brief and the first step of the shot 06 still, by the same two agents; an hourly test routine | Lane A: a tick is a line that draws with a corner in it, 150 ms with `linear`, never a pop; `spring.pop` no longer names ticks; the ticks of shots 09, 10, 12 and 14 have their times, and the holds of shots 12 and 14 start 0.1 s later (2.7 s and 3.9 s) so that each tick is whole three frames before; one row added to the version 1.2 list. The shot 06 still (layout T4) was split into five steps before work began. Lane B, step 1: a fifth still, `shot06.png` (sha1 `4d164bf8`), the desktop alone: menu bar, call window, the tiles `AC` and `You`, in `src/styleframes/desktop/`; the brief gives the desktop no sizes, so they were chosen, measured and listed for lane A; the four earlier stills byte-identical, lint clean. Three items added for the brief (shot 06's still has no hold; the desktop of shot 06; small corrections, round 8). At the owner's request the suite was run (817 passed) and a routine runs it every hour at minute 47, reporting only a failure or a changed count; it expires after 7 days and is removed by its id; film checklist 112 of 247 | 817 | not committed |
| 68 | 2026-11-28 | Launch film: the desktop of shot 06 written into the brief after a review of its still, and the leverage sentence's wrap built, by the same two agents | Lane A judged the desktop still and wrote T4's measures into §9.3: the shot's 0.7× is the scale of the pill and the panel alone (pill 224×42 at x 848, y 48; panel 658×588 at x 631, y 48, flat), the desktop is in px of the frame; the menu bar's bars stand; a type row for the tile marks; no pill or panel text is must-read in shot 06. It changed the layout: the call window is 912×512 at y 464, with no empty band over the tiles, the tiles 420 px wide, the marks muted; that is a new step 1b for lane B. The caption's place was split off. One row added to the version 1.2 list. Lane B: the leverage sentence wraps at a word space and keeps its 20 px gap; the card grows 23 px for each line more, driven by a line count in the content that a guard checks against what is drawn; rows under the card, shot 08's camera and the super's ground follow; a scratch render with a longer sentence shows two lines; all five stills byte-identical, lint clean. Four items added: three for the brief (T4's caption; shot 06's caption during the pull-back and the long camera moves; what the panel does when the card grows) and one for the code (step 1b); film checklist 114 of 251 | 817 | not committed |
| 69 | 2026-11-28 | Launch film: the rough cut rendered in checkout `alfred-video-base`, the last part of its setup (no code changed) | Left over from row 64, when the disk was full. `npm run render` gives `out/alfred-promo.mp4`: 1,170 frames, 39.0 s, 1920×1080, 30 fps, sha1 `52f3b022`, the recorded one, so the rough cut is unchanged by the stills' work of rows 64–68 and the checkout reproduces every recorded output. The owner asked whether any promise was open; none was | 817 (not re-run) | not committed |
| 70 | 2026-11-28 | The hourly test routine removed (no code changed) | At the owner's request, about 45 minutes after it was made and three minutes before its first run at 23:47. Nothing else was running: no routine in the account, no background task, no monitor, no process of the project, nothing listening on ports 3000–3002; the two agents are finished and idle. The rendered outputs under `saas-video/out/` (five stills and the rough cut, ignored by git) are kept | 817 (not re-run) | not committed |
| 71 | 2026-11-29 | Launch film: checkout `alfred-video-core` set up; shot 06's hold and T4's caption settled in the brief, and styleframe 06 steps 1b and 2 built, by two agents with two tasks each | Setup, nothing tracked changed: `.venv` inside the repository, `npm ci`, lint clean, the five stills and the rough cut rendered with the recorded sha1s (`52f3b022` for the film). The two agents were started by name with their roles and the owner's rules and no task. The owner then asked for two tasks each; they were given one at a time, the second after the first was checked. Lane A, first: shot 06 gets a hold with no time moved. The `AC` tile's border lights over 300 ms from 3.0 s (1 px emerald at 38%, a glow no wider than 24 px), the hold is 3.3–3.4 s and the still is at 3.35 s. Lane A, second: T4's caption stands in a column x 1330–1820, left-aligned and centred on y 540, as "Top of your" / "screen." and "Listens only" / "when you say so.", from widths rendered by the main conversation; it leaves to the right from 3.4 s (`ease.exit`, 250 ms). Its supporting line is whole for about 1.8 s of the 2.3 s the reading rule asks; that is left open and passed to the item on the caption's arrival. The brief is 774 lines; two rows added to §21, no earlier row edited. Lane B, first: the desktop as §9.3 has it, in `desktop/tokens.ts` alone (window 912×512 at x 100, y 464; tiles 420×420; marks muted). Lane B, second: the panel open over the call window at 0.7×, box x 631–1288, y 48–635, in the state the application shows at the press of Start Listening, every string compared with `ui/notch.py`, `ui/tabs.py` and `ui/formatting.py`; a new `src/styleframes/Ground.tsx` places the panel's light by a prop and reproduces the old ground exactly without it; the badge has a neutral tone. `shot06.png` is sha1 `5bee2624` (rendered twice); the four other stills are byte-identical; lint clean. Found: the panel's fill is 1.00–1.05:1 against the window it crosses and its hairline 1.30–1.41:1. Seven new items for lane A; film checklist 118 of 258. One fault of the main conversation's: its width measurement was rendered while lane B was rendering, failed on the shared build cache and left a headless browser running, which lane B reported; it was stopped by its pid and the measurement run again (lesson 145). Nothing is left running | 817 | not committed |
| 72 | 2026-11-29 | Launch film: the panel's shadow and the camera moves settled in the brief, and styleframe 06 steps 3 and 4 built, by the same two agents with two tasks each | Each agent's second task was sent after its first was checked. Lane A, first: the panel's separation from the call window is enough as built for a context shot (the window's lines stop at the panel, the panel's hairline is 1.30–1.41:1 along the crossing, the shadow leaves the ground under its foot darker than its fill), and the shadow is written into §9.4 as built (black 75%, 70 px down, blur 160 px; emerald 7%, blur 120 px; a white 8% line inside the top edge), compared with `StaticPanel.tsx`; no still changes. Lane A, second: one rule, a camera move into a shot begins on that shot's first frame. The move to T2 is 0.0–0.8 s of shot 07 and the push-in 0.0–0.8 s of shot 08, 800 ms each, where both ran 1.3–1.4 s across two shots; shot 06's caption arrives at 0.8 s, after the pull-back, and its supporting line is whole for 2.35 s of the 2.3 s asked; shot 06 holds 3.3–4.0 s and shot 07 3.9–5.0 s. No shot's length and no still's time moved. The brief is 777 lines; two rows added to §21, no earlier row edited. Lane B, first: the caption (`CaptionBlock.tsx`, ink x 1331–1775, y 393–691, 44 px inside the safe line, the supporting line 5.0–7.0:1 on the lit ground) and the cursor at rest on `Stop Listening` (`RestingCursor.tsx`, tip at x 1264, y 187). Lane B, second: the `AC` tile lit at 3.35 s through a `lit` prop of `Desktop` (border `#205c48`, glow a 20 px blur at 12%, reaching 18 px); against the step before, every changed pixel lies round that tile. `shot06.png` is sha1 `4ed68155`, rendered by lane B and again by the main conversation; the four other stills are byte-identical; lint clean; the still looked at after each step. Step 4 was sent while lane A was still deciding the camera's start, because lane A had already said the still stands while it is before 3.8 s; it stood. Four new items for lane A (the cursor at rest, §14's row for shot 07, shot 11's push-in starting in shot 10, short and double camera moves); film checklist 122 of 262. Nothing is left running | 817 | not committed |
| 73 | 2026-11-29 | Launch film: the cursor's resting point and step 2's choices settled in the brief, the opening still begun and the cursor moved in the shot 06 still, by the same two agents with two tasks each | The main conversation first split "T1 opening, shot 02" into four steps in the film checklist and added an item for lane A on the still's time. Lane A, first: at rest on a control the cursor's point stands under the last letter of its label, on the baseline, half the drawn size before the ink's end; it may cross a control's or a card's edge and not the panel's; the shadow stays as built (§9.4). Lane A, second: T4's light (centred on the panel, 1700 px at 12%, not scaled) and the neutral badge (`#a3a3a3` on white 8% with a white 16% line) stand as built; a row `Badge tones` in §9.1 and a bullet in §9.5, which says the light gives if a frame falls under 4.5:1. The brief is 781 lines; two rows added to §21, no earlier row edited. Lane B, first: `Styleframe02`, the amber ground with one light, the label `CLIENT · LIVE CALL`, the flat waveform and the question at 132 px on two lines, the block centred on y 520, no emerald pixel; `shot02.png` is sha1 `4eb2761d`; six choices listed for lane A. Lane B, second, in place of step 5: the cursor's point built from the rule (`restingTip`), tip at (1252.2, 191.6), the arrow 5.8 px inside the panel's edge; `shot06.png` is sha1 `8c243291`. The five other stills were byte-identical after each step, in lane B's renders and the main conversation's; lint clean; both stills looked at. Found on the still: the rule's sentence that the arrow covers no letter does not hold for `Stop Listening`, whose `g` loses 18 pixels of its descender; lane B kept the rule's point and reported it, and it is an item for lane A, with step 5 waiting. Two new items for lane A and one for lane B done in the round; film checklist 126 of 269. Nothing is left running | 817 | not committed |
| 74 | 2026-11-29 | The owner's splitting rule tightened in `PREFERENCES.md`; launch film: the cursor's rule corrected and the opening's text block settled in the brief, and the shot 06 still's type and layout measured, by the same two agents (no code changed) | The owner asked for one more edit to `PREFERENCES.md`: whenever a task gets a little too big it is broken into smaller ones for the todo, only one is done at a time, and it is not completed in a single run. The three lines under Task splitting and the one under Agents were rewritten, nothing added beside them, and both agents were told. It was applied three times in the round: the main conversation split "The opening of shots 01 and 02" in two before sending it; lane A did the first part of its half and split off the place of `You:` and the counter; lane B measured one of five groups of step 5 and stopped, and step 5 became steps 5a–5e. Lane A, first: the cursor's point stays; §9.4 now says what the still shows, that the arrow's outline covers the end of a last letter's descender (18 pixels of the `g`) and that the shadow dims the label's end, both standing; the point is not dropped because the button ends 6 px under the baseline. Lane A, second: the opening's label (23 px, muted), the waveform as a row of dots, the question's drawn quotation marks and break, and the block centred on y 520 by its boxes and placed once all stand as built; a T1 paragraph in §9.3. The brief is 785 lines; two rows added to §21, no earlier row edited. Lane B, first: step 5a, the type of the shot 06 still, nine checks pass. Lane B, second: step 5b, its layout against T4, six checks pass. No file of the code changed and nothing was rendered; the six stills' sha1s are the recorded ones (`shot06.png` `8c243291`, `shot02.png` `4eb2761d`) and lint is clean. Styleframe 02 step 2 did not run: it waits for `You:` and the counter. Three new items for lane A; film checklist 130 of 277. Nothing is left running | 817 | not committed |
| 75 | 2026-11-29 | The chat in checkout `alfred-video-core` wrapped up (no code changed) | At the owner's request. No promise was left open: every point the two agents were told would be passed on is an item in the film checklist, and every figure one lane asked the other to check is in a step (5c, 5d). Asked just before to stop and delete anything in the background: there was none, no routine in the account, no task, no monitor, no process of this checkout; a test run of another chat in `alfred-try` was left alone. The film checklist's Phase and Waiting-on rows were brought up to date (three stills final, shot 06 being measured, shot 02 begun; this checkout set up). State left: 20 files changed and uncommitted on `6e9fcfb` (13 edited, 7 new under `saas-video/src/styleframes/`); the brief at 785 lines; film checklist 130 of 277; six stills, `shot02.png` `4eb2761d`, `shot06.png` `8c243291`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut `52f3b022`; lint clean. The two agents are finished and idle. Next, when the owner says so: lane A, `You:`, its caret and the counter chip, then shot 02's still at 2.5 s; lane B, styleframe 06 steps 5c and 5d | 817 | not committed |
| 76 | 2026-11-29 | Checkout `alfred-video-v` set up (no code changed) | At the owner's request, after `PREFERENCES.md` was read. The checkout is on `ec0a79a`, which holds the 20 files that row 75 left uncommitted; the tree was clean before and after. Python: `.venv` inside the repository with pip isolated and uncached (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0), 817 passed offline. Film: `npm ci` in `saas-video/` (341 packages) with npm's cache, `HOME` and `TMPDIR` under `.venv/tmp`; lint clean; the six stills and the rough cut rendered with the recorded sha1s (`shot02.png` `4eb2761d`, `shot06.png` `8c243291`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`, the film `52f3b022`). The caches and temporary folders were deleted afterwards; the rendered outputs under `saas-video/out/` are kept and ignored by git. No agent was started and nothing runs in the background. The film checklist stands at 130 of 277. Next, when the owner says so: lane A, `You:`, its caret and the counter chip; lane B, styleframe 06 step 5c | 817 | none (documents only) |
| 77 | 2026-11-29 | Two tasks an agent in `PREFERENCES.md`; launch film: the `You:` row, the counter chip and the caret settled in the brief, and the shot 06 still's contrast and cursor measured, by two agents with two tasks each (no code changed) | The owner asked for the two agents to be started and for two tasks each from now on, with anything a little too big broken up and put in the todo for later; the two lines under Agents in `PREFERENCES.md` were rewritten, nothing added beside them. The main conversation first split "`You:`, its caret and the counter chip" in two, its five points being a little too big for one turn, and named the four tasks to the owner. The two agents, `lane-a-brief` and `lane-b-code`, were started once with their roles and the owner's rules; each got its second task after the first was checked against the files. Lane A, first: §9.3 has a `You:` row under T1's block, y 749–805, one row centred on x 960 in the order `You:`, the caret, the chip; `You:` at 36 px in the supporting line's type and the counter in a new row of §9.2 at 28 px, sized so that shot 14's answer is one line. Lane A, second: the chip is 288×48 px, amber at 12% with a line at 38% and amber text, 9.8:1 by calculation; the counter's zero is the chip's arrival at 0.4 s, so the still at 2.5 s reads `2.1s of silence` and not `2.5s`, which the brief's own 2.6 s and 4.3 s require; the caret is a white bar of 4×40 px, switched once a second on the counter's clock and lit at 2.5 s. The brief is 798 lines; two rows added to §21, no earlier row edited. Lane B, first, step 5c: six checks pass (the caption at its worst 5.89:1, the tile marks, `Pending`, the badge tones, emerald at 0.14% of the frame, no amber or red pixel) and two fail at the panel's rounded corner (the hairline under 1.3:1 on the arc and at four meetings with the window's lines; nine pixels under the corner not darker than the fill). Lane B, second, step 5d: the tip within 0.47 px of its point, the cursor 5.28 px inside the panel's edge, the label 11.7:1 where dimmest; three of the brief's figures on the cursor are not as the still has them. No source file changed and the six stills keep their sha1s; nothing was rendered but one scratch still, deleted. Styleframe 02 step 2 can start. Ten items added: nine for the brief (shot 14's answer line and its hairline's path, shot 03's row, the counter's last reading, the ticks' clock, the hairline at the corner, the nine pixels, the `You` mark's ratio and round 9 of small corrections with the button's edge) and one for the code (the cursor's tip on its point); film checklist 134 of 289. The two agents are finished and idle. Next, when the owner says so: lane A, the hairline at the corner, then the nine pixels; lane B, styleframe 02 step 2, then the cursor's tip | 817 (not re-run, no code changed) | not committed |
| 78 | 2026-11-29 | Launch film: the panel's edge at its corner settled in the brief, and the `You:` row built into the shot 02 still and measured, by the same two agents with two tasks each | At the owner's word. Before the round the main conversation split styleframe 02 step 2 into building (2a) and measuring (2b) and told the owner; the cursor's tip moved to the next round. Each agent's second task was sent after its first was checked. Lane A, first: the 1.3:1 of the panel's hairline binds its straight runs alone (the left edge at y 465–612, the foot at x 655–1010); the corner's arc is checked by the line's light, 20 or more of 255 in each row and column (the still has 24–46 and 26–34, measured again by the main conversation), and the four meetings with the window's lines stand; a stronger edge was not chosen, since it would change the final stills of shots 07, 08 and 11. Lane A, second: the sentence on the pixels under the panel's foot is for the same straight run, and the still passes it. So both checks that step 5c failed are settled with no change to the still. The brief is 800 lines; two rows added to §21, no earlier row edited. Lane B, first, step 2a: `You:`, the lit caret and the amber chip under the question, the chip reading `2.1s of silence` from the still's time through a new `opening/silence.ts`; `shot02.png` is sha1 `73c74d8c`, nothing above y 749 moved, the five other stills byte-identical, lint clean. Lane B, second, step 2b: all seven checks of the row pass (type, the brief's estimates, the caret, the chip at 12% and 38%, the counter 8.86:1 at its worst, amber at 0.14% of the frame, the order). The main conversation read the diff, ran the suite and lint, read pixels of both stills and looked at the new still. Four items added (the edge over the open ground; round 10 of small corrections) or split (the opening's ground in two); film checklist 138 of 293. The two agents are finished and idle. Next, when the owner says so: lane A, shot 02's still at 2.5 s, then the opening's light; lane B, the cursor's tip on its point, then styleframe 06 step 5e | 817 | not committed |
| 79 | 2026-11-29 | Open promises checked and the one left kept: shot 14's answer line rendered and measured (no code changed) | The owner asked for anything promised and not done to be done. Everything said to the owner and to the two agents in this checkout was read against the files. One thing was open: lane A had been told that the main conversation would render the exact width of shot 14's answer line, which the brief gives as an estimate. A scratch still of the row was rendered and deleted: 1131 px with the quotation marks (x 395–1525) and 1101 px without (x 409–1509), against the brief's 1126 px and 1098 px, so the estimate holds within half a percent and the line is 294 px or more inside the safe lines; the figures are written into the item "Shot 14's answer line" for lane A. Everything else was in place: each point the agents were told would go into the todo is an item or a point of one (the note that the answer has ten words is in the done item, the brief having no word count to correct), and `You:`'s width and the shot 02 row were measured in step 2b. Before it, at the owner's request: the suite and the film's lint run again (817 passed, lint clean), and a check for anything in the background (no routine in the account, no task, no monitor, no process of this checkout; the two agents finished and idle). The six stills keep their sha1s; film checklist 138 of 293 | 817 | not committed |
| 80 | 2026-11-29 | The chat in checkout `alfred-video-v` wrapped up (no code changed) | At the owner's request. No promise is open: the one that was is kept in row 79, and the "Next" lists were information and nothing in them was started. Run once more: 817 tests pass and the film's lint is clean. The docs were read against the code: the film checklist's counts agree with its boxes by phase (phase 4, 50 of 86; phase 5, 39 of 48; 138 of 293 in all) and its Phase row was brought up to date (shot 06 measured but for step 5e and the cursor's tip; shot 02 with its `You:` row). Nothing runs in the background: no routine in the account, no task, no monitor, no process of this checkout; the two agents, `lane-a-brief` and `lane-b-code`, are finished and idle. State left: 9 files changed and uncommitted on `ec0a79a` (`PREFERENCES.md`, the journal, both checklists, the brief at 800 lines, three edited files and the new `opening/silence.ts` under `saas-video/src/styleframes/`); six stills, `shot02.png` `73c74d8c`, `shot06.png` `8c243291`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut `52f3b022`. Waiting on the owner: the commit, which is the owner's, and the word to continue. Next, two tasks an agent: lane A, shot 02's still at 2.5 s, then the opening's light; lane B, the cursor's tip on its point in the shot 06 still, then styleframe 06 step 5e | 817 | not committed |
| 81 | 2026-11-29 | Checkout `alfred-video-v-alt` set up (no code changed) | At the owner's request, after `PREFERENCES.md` was read and taken as this chat's rules. The checkout is on `38870d6`, which holds the 9 files that row 80 left uncommitted; the tree was clean before the setup. Python: `.venv` inside the repository with pip isolated and uncached (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0), 817 passed offline. Film: `npm ci` in `saas-video/` (341 packages) with npm's cache, `HOME` and `TMPDIR` under `.venv/tmp`; lint clean; the six stills and the rough cut rendered with the recorded sha1s (`shot02.png` `73c74d8c`, `shot06.png` `8c243291`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`, the film `52f3b022`). The caches and temporary folders were deleted afterwards; the rendered outputs under `saas-video/out/` are kept and ignored by git. No agent was started and nothing runs in the background. The film checklist stands at 138 of 293 and the brief at 800 lines. Next, when the owner says so, two tasks an agent: lane A, shot 02's still at 2.5 s, then the opening's light; lane B, the cursor's tip on its point in the shot 06 still, then styleframe 06 step 5e | 817 | none (documents only) |
| 82 | 2026-11-29 | Launch film: shot 02's still settled at 2.5 s and the opening's light settled in the brief, and the cursor's tip put on its point in the shot 06 still and measured, by two agents with two tasks each | At the owner's word, with the rule said again: anything a little too big is broken up and put in the todo, and the work goes one task at a time. Before the round the main conversation sized the four named tasks: lane A's two were one decision each and stayed whole; the cursor's tip became part 1 (the build) and part 2 (the measuring), and step 5e became 5e-i and 5e-ii and moved to a later round; the owner was told before anything went out. The two agents, `lane-a-brief` and `lane-b-code`, were started once in this checkout with their roles and the owner's rules; each got its second task after the first was checked against the files. Lane A, first: the still stays at 2.5 s and the fragments' spacing gives, 500 ms for 600 ms; they start at 1.0 s, 1.5 s and 2.0 s, rise with `ease.enter` in 400 ms and are at rest at 1.4 s, 1.9 s and 2.4 s; shot 02 names a hold, 2.4–3.0 s; the vignette deepens `linear` over the shot and is 67.5% at 2.5 s; the counter reads `2.1s of silence` and the caret is lit. Lane A, second: the opening's light stands as built, one amber light alone in shots 01 to 03, `#fbbf24`, centred at (1380, 180), 1500 px across, 13% at its centre; nothing in the still changes. The brief is 803 lines; two rows added to §21, no earlier row edited. Lane B, first: `RestingCursor.tsx` puts the cursor's box on a whole pixel and carries the rest by a `translate` on the path, Chrome drawing an absolutely placed `<svg>` box at whole pixels; `shot06.png` is sha1 `8f8a23c3` (was `8c243291`), 665 pixels changed, all at the cursor; the five other stills byte-identical; lint clean. Lane B, second: the tip is at (1252.18, 191.66), 0.03 px from its point (0.47 px before), the arrow 5.77 px inside the panel's edge, the `g` covered as before, the shadow's reach x 1294. The main conversation read both diffs, did lane A's sums again, read pixels of both stills and ran the suite and lint. Eleven items added: the two splits of lane B's (2), the fragments' size and places, their rotation and softness, shot 02's unset motion and §10.2's band (4), the light's drift, shot 04's three lights and shot 14's ground (3), the grid and vignette split in two (1), the outline on the foot of the `n` (1); a note in "Small corrections, round 9" that the dimming measures 17/255. Film checklist 142 of 304. Nothing runs in the background; the two agents are finished and idle. Next, when the owner says so: lane A, the opening's grid, then its vignette; lane B, step 5e-i, then 5e-ii | 817 | not committed |
| 83 | 2026-11-29 | Launch film: the opening's grid settled in the brief, and the shot 06 still's state at 3.35 s measured, by the same two agents with one task each (no code changed) | At the owner's word, who named one task for each agent: the opening's grid for lane A and styleframe 06 step 5e-i for lane B (the message was dictated and read so, and the reading was told to the owner first). Both were sized before they went out and stayed whole: one decision, and one group of checks. Lane A: the amber act has the grid, as built, and nothing in the still changes; it is the film's one grid, 96 px squares, white lines of 1 px at 4.5% at their strongest, at (960, 486), falling to nothing on an ellipse 1344 px and 756 px from there; the line across the counter chip stands, 1.06:1 against the chip's fill; shot 04 now has "the grid of shots 01 to 03, gone with the cut to black, returns". The brief is 804 lines; one row added to §21, no earlier row edited. Lane B: all five groups of step 5e-i pass on `shot06.png` `8f8a23c3`: the strings, the timer at `00:00 elapsed`, the dot at its brightest, the `AC` tile's border at 37.5% with its glow ending 18 px out of the 24 px allowed, and the `You` tile's hairline at 7.7%, lighter than its neighbours under the panel's shadow too. The main conversation read lane A's diff and checked its figures against `Ground.tsx`, read pixels of both stills and the six sha1s; no code changed after the suite and lint of row 82. Two items added (the grid's drift as a rate; the old hold in `Styleframe06.tsx`'s header comment) and one point put into the item on shot 04's lights. Film checklist 144 of 306. Nothing runs in the background; the two agents are finished and idle. Next, when the owner says so: lane A, the opening's vignette; lane B, step 5e-ii | 817 | not committed |
| 84 | 2026-11-29 | Launch film: the opening's vignette settled in the brief, and the shot 06 still's last check passed, the still final, by the same two agents with one task each (no code changed) | At the owner's word, who named the two tasks: the opening's vignette for lane A and styleframe 06 step 5e-ii for lane B. Both were sized before they went out and stayed whole. Lane A: the vignette stands as built and the brief now says what its percentage measures, the black's full strength on an outer ellipse 1632 px and 918 px from the frame's centre, outside the frame, rising evenly from an inner ellipse of 898 px and 505 px; the corners have 62.5% of it, which is the third that was measured where the brief had been read as 55% at the corners; in shot 02 the percentage alone deepens, 55% to 70%, 67.5% at 2.5 s, and the opening's texts lie inside the inner ellipse; lane B has one figure to change in shot 02's still, 0.675 for 0.55, with six pixels to check it by; the deepening changes no pixel by more than 2 of 255 and is not seen. The brief is 805 lines; one row added to §21, no earlier row edited. Lane B: both checks that step 5c failed pass as §9.3 now has them (the hairline 1.301–1.337:1 on the left edge but for the two meetings that stand, 1.333–1.411:1 on the foot; the arc's light 24–46 and 26–34 of 255; all 355 pixels under the foot darker than `#0e0e11`), the still looked at whole with nothing new, and `shot06.png` `8f8a23c3` is recorded as final. The main conversation read lane A's diff and did its sums again against `Ground.tsx`, computed lane B's worst figures again from the pixels and read the six sha1s; no code changed after the suite and lint of row 82. Styleframe 02 step 3 split in two, the vignette (3a, ready) and the fragments (3b); one item added from lane A (what shows that "the light tightens", the deepening not being seen). Film checklist 146 of 308. Nothing runs in the background; the two agents are finished and idle. Next, when the owner says so: lane A, the fragments' size, type and resting places; lane B, styleframe 02 step 3a | 817 | not committed |
| 85 | 2026-11-29 | Launch film: the fragments' boxes and type settled in the brief, and the vignette at 67.5% built into the shot 02 still, by the same two agents with one task each | At the owner's word, who named the two tasks: the fragments' size, type and resting places for lane A and styleframe 02 step 3a for lane B. Before they went out the main conversation split lane A's in two, the boxes and type first and the resting places after, and told the owner; lane B's stayed whole. Lane A: each fragment is an opaque plate in `#1b1c22` with a closed 1 px line of white at 16%, its words at 22 px in muted `#a3a3a3`; the tab `pricing-v7.xlsx` is 40 px high and about 226 px wide with rounded shoulders, its name in JetBrains Mono 500; the notes have a cut lower right corner and Inter 500 on lines of 30 px, `what did we quote last time?` in two lines at about 205 × 92 px and `margin??` at about 130 × 62 px; given at rest, upright and at full strength, the text widths to be measured when built. The brief is 809 lines; a row in §9.2, a paragraph in §9.3, shot 02's Seen and Text lines, one row added to §21, no earlier row edited. Lane B: `Ground.tsx` takes the vignette's strength as an optional value, the new `opening/vignette.ts` gives it from the still's time, and `shot02.png` is sha1 `0e03b3dc` (was `73c74d8c`); five of the six pixels read as the brief's sums give them and (0, 1079) is 1 of 255 over in blue by Chrome's dither of the gradient, not tuned; 337,776 pixels changed, none by more than 2 of 255 and none inside the inner ellipse; the five other stills byte-identical, `shot06.png` `8f8a23c3` among them; lint clean. Lane B's first attempt ended on a tool error before any file was written; the same agent was sent the task again and did it from the top. The main conversation read both diffs, did lane A's sums again, rendered the stills again from the files as they stand (the same six sha1s), ran lint and the suite and read eight pixels. Three items added (the resting places as their own item; the claims register and the fragments' and the counter's words; the corner pixels within the dither). Film checklist 148 of 311. Nothing runs in the background; the two agents are finished and idle. Next, when the owner says so: lane A, the fragments' resting places; lane B, the comment in `Styleframe06.tsx` | 817 | not committed |
| 86 | 2026-11-29 | Launch film: the fragments' resting places settled in the brief, and a stale comment corrected in `Styleframe06.tsx`, by the same two agents with one task each | At the owner's word ("go on with the task for lane A and lane B"), read as the two tasks named last: the fragments' resting places for lane A and the comment for lane B, and told to the owner first. Both stayed whole. Lane A: each fragment rests at the centre of its upright box, the tab at (470, 832), the long note at (1440, 868), the short note at (742, 916), all under the row's foot, scattered at either side of the `You:` row and under it, with nothing under the chip; 119, 129 and 192 px from the question's block, 177 px from the row's two ends and 80 px under it, inside the safe lines by 33 px at the least and inside the vignette's inner ellipse, with room for a rotation of 5° (6–10 px at a corner). The brief is 812 lines; a sentence and a paragraph in §9.3, shot 02's Seen line, one row added to §21, no earlier row edited. Lane B: line 18 of `Styleframe06.tsx` gives the brief's hold, 3.3-4.0 s, where it had 3.3-3.4 s; nothing else changed; the stills rendered once, all six sha1s unchanged (`shot02.png` `0e03b3dc`, `shot06.png` `8f8a23c3`); lint clean. The main conversation read both diffs, did lane A's sums again and ran lint and the suite. Before the next round's tasks were named, two items were split: the fragments' rotation and softness in two, and styleframe 02 step 3b in four (the tab; the two notes; the turning and softening; the measuring), so that lane B can build the boxes upright while the brief settles the rest. Film checklist 150 of 315. Nothing runs in the background; the two agents are finished and idle. Next, when the owner says so: lane A, the fragments' rotation; lane B, styleframe 02 step 3b-i, the tab | 817 | not committed |
| 87 | 2026-11-29 | The chat in checkout `alfred-video-v-alt` wrapped up (no code changed) | At the owner's request, with the word to keep any promise left hanging. Everything said to the owner and to the two agents in this checkout was read against the files. One thing was open: lane A had been told, when the resting places were set, that the fragments' places in shot 04 were an item of their own, and no such item was in the checklist; it is written now, in phase 4. Everything else was in place: each point the agents were told would go into the todo is an item or a note in one, and the "Next" lists were information and nothing in them was started. Asked before it, each at the owner's request: the suite, the film's lint and the six stills run once more (817 passed, lint clean, the recorded sha1s), and a check for anything in the background (no routine in the account, no cron job, no task, no monitor, no process of this checkout; a test run of another chat in `fun-shi-core` was left alone). Run again for this row: 817 passed, lint clean. The docs were read against the code: the film checklist's counts agree with its boxes in each of its 18 parts (phase 4, 56 of 102; phase 5, 45 of 55; 150 of 316 in all), and its Waiting-on row has this checkout's state. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named one each in the rounds of rows 83 to 86 without changing the rule. State left: 8 files changed and one new, uncommitted on `38870d6` (the journal, both checklists, the brief at 812 lines, `Ground.tsx`, `RestingCursor.tsx`, `Styleframe02.tsx`, `Styleframe06.tsx` and the new `opening/vignette.ts` under `saas-video/src/styleframes/`); six stills, `shot02.png` `0e03b3dc`, `shot06.png` `8f8a23c3` (final), baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut `52f3b022`. The two agents, `lane-a-brief` and `lane-b-code`, are finished and idle. Waiting on the owner: the commit, which is the owner's, and the word to continue. Next: lane A, the fragments' rotation, then their softness; lane B, styleframe 02 step 3b-i, the tab, then 3b-ii, the two notes | 817 | not committed |
| 88 | 2026-11-29 | Checkout `alfred-video-v-dev` set up (no code changed) | At the owner's request, after `PREFERENCES.md` was read and taken as this chat's rules. The checkout is on `659dc25`, which holds the 8 changed files and the new one that row 87 left uncommitted; the tree was clean before the setup. Python: `.venv` inside the repository with pip isolated and uncached (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0), 817 passed offline. Film: `npm ci` in `saas-video/` (341 packages) with npm's cache, `HOME` and `TMPDIR` under `.venv/tmp`; lint clean; the six stills and the rough cut rendered with the recorded sha1s (`shot02.png` `0e03b3dc`, `shot06.png` `8f8a23c3`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`, the film `52f3b022`). The caches and temporary folders were deleted afterwards; the rendered outputs under `saas-video/out/` are kept and ignored by git. No agent was started and nothing runs in the background. The film checklist stands at 150 of 316 and the brief at 812 lines. `PREFERENCES.md` was not edited: it has two tasks an agent in a round. Next, when the owner says so: lane A, the fragments' rotation, then their softness; lane B, styleframe 02 step 3b-i, the tab, then 3b-ii, the two notes | 817 | none (documents only) |
| 89 | 2026-11-29 | Launch film: the fragments' rotation and softness settled in the brief, and the tab and the two notes built upright into the shot 02 still, by two agents with two tasks each | At the owner's word ("fire up those agents and assign them their respective tasks"), read as the tasks named in row 88, two an agent as `PREFERENCES.md` has it, and told to the owner first. The two agents, `lane-a-brief` and `lane-b-code`, were started once in this checkout, each with the owner's rules in its brief, and each was sent its second task only after the first was checked. All four were sized beforehand and stayed whole. Lane A, rotation: each fragment turns about the centre of its box, positive clockwise as CSS `rotate()` has it, the tab −3°, the long note −5°, the short note +6°; the two at the sides climb to the right and the one between falls, and 3° is the most in whole degrees that keeps the tab's raised corner under the row's foot (y 806.1). Checked: the diff read, the twelve corners and the tab at 4° summed again. Lane A, softness: `opacity: 0.8` on each fragment's box as a whole, no blur; 80% is the lowest step of 5% that keeps the words at 4.5:1 (4.7:1; 75% has 4.3:1) and under every text that is read, and shot 03's 30% and shot 04's 40% are shares of full strength, so their figures stand. Checked: the diff read, the colors and ratios at 80% and 75% worked again. The brief is at 818 lines, with two new paragraphs in §9.3 and two rows appended to §21. Lane B, step 3b-i: the tab at (470, 832), 226 × 40 px as estimated, the name 198 px, in a new `opening/Fragments.tsx` with tokens in `opening/tokens.ts`; `shot02.png` then `33fbe8db`. Lane B, step 3b-ii: the two notes at (1440, 868) and (742, 916), measuring 202 × 92 px and 132 × 62 px (205 and 130 px wide estimated), the cut corner by a `clip-path` with a 1 px band of the line's 16% inside the diagonal; `shot02.png` now `cfc8586a`. Checked each time: the six sha1s (the five other stills byte-identical: `8f8a23c3`, `7959013c`, `f3092eeb`, `12f273e2`, `d5fbe932`), the code read, the boxes' edges and the cut read on the still. Run again by the main conversation at the end: lint clean, 817 passed. Checklist: four items ticked; six new brief items written (the tab's padding wording, the notes' measured sizes, the turned corners at those sizes, the notes' word spaces, shot 03's blur and the 1 px line, whether §17's 4.5:1 binds texture), notes added to the items on shot 04's places and shot 02's motion, and step 3b-iii split in two, the turn and the 80%; 154 of 323, phase 4 at 58 of 108 and phase 5 at 47 of 56, counted against the boxes. The rough cut was not rendered again (no code of it changed). Nothing runs in the background and the temporary folders are deleted. Next, when the owner says so: lane A, the notes' measured sizes, then the turned corners at the measured sizes; lane B, step 3b-iii-a, the fragments turned, then 3b-iii-b, the 80% | 817 | not committed |
| 90 | 2026-11-29 | Launch film: the notes' measured sizes written into the brief, and the three fragments turned in the shot 02 still, by the same two agents with one task each | At the owner's word, who named the two tasks: the notes' measured sizes for lane A and styleframe 02 step 3b-iii-a for lane B (the message was dictated and read so, and the reading was told to the owner first; `PREFERENCES.md` was not edited, the owner having named one each without changing the rule). Both were sized before they went out and stayed whole. Lane A: §9.3's upright figures for the two notes are the boxes as drawn, 202 × 92 px at x 1339–1541 and 132 × 62 px at x 676–808 (205 and 130 px wide estimated), with the clearances that follow (179 px from the row's right end, 279 px from the right safe line, the empty ground x 808–1339, the tab and the short note 99 px apart); the rotation paragraph has one clause saying its corners are for the estimated sizes, which is the next item; one row appended to §21, the brief at 819 lines. Checked: the diff read, no old width left in the two upright paragraphs, the sums worked again. Lane B: a `turn` prop on both fragments, drawn as a `rotate()` on the frame-sized placing box whose centre is the resting point; the tab −3°, the long note −5°, the short note +6°, still at full strength; the turned bounding boxes as expected for the boxes as built, the lines whole but antialiased over two pixels; `shot02.png` now `9840bc95`, the five other stills byte-identical (`8f8a23c3`, `7959013c`, `f3092eeb`, `12f273e2`, `d5fbe932`). Checked: the six sha1s, the code read, each plate's edges read on the still for its angle and mid-height; lint clean and 817 passed, run again by the main conversation. Checklist: two items ticked, 156 of 323 (phase 4 at 59 of 108, phase 5 at 48 of 56), counted against the boxes. Nothing runs in the background and the temporary folders are deleted. Next, when the owner says so: lane A, the fragments' turned corners at the measured sizes; lane B, step 3b-iii-b, the 80% | 817 | not committed |
| 91 | 2026-11-29 | Launch film: the fragments' turned corners at the measured sizes written into the brief, and the three fragments at 80% in the shot 02 still, by the same two agents with one task each | At the owner's word ("go on with the ones you mentioned"), read as the two tasks named in row 90, one an agent, and told to the owner first. Both were sized before they went out and stayed whole. Lane A: §9.3's paragraph on the rotation summed again for the notes as measured, the long note at (1335.4, 831.0), (1536.6, 813.4), (1544.6, 905.0), (1343.4, 922.6) and the short note at (679.6, 878.3), (810.9, 892.1), (804.4, 953.7), (673.1, 939.9), the corners moved 9.7 and 7.6 px; four clearances moved by 1 px (275, 175, x 811–1335, 101) and the others hold; the tab's figures stand; one row appended to §21, the brief at 820 lines. Checked: the eight corners, the movements and the tab-to-note distance worked again, each new figure found once and no old one left. Lane B: `opacity: 0.8` once on each fragment's placing box, no `filter`, `FRAGMENT_STRENGTH.shot02` in `opening/tokens.ts` and a required `strength` prop; the fill reads `#17181d`, the line's peak `#343539`, the brightest glyph pixel `#848484` to `#858585`; `shot02.png` now `4118a4c3`, the five other stills byte-identical (`8f8a23c3`, `7959013c`, `f3092eeb`, `12f273e2`, `d5fbe932`). Checked: the six sha1s, the code read, fill pixels and the brightest pixel of each fragment read on the still; lint clean and 817 passed, run again by the main conversation. Found: the line at 80% is one level under the brief's `#35353a`, which is worked from the unrounded line; a new item for lane A. Before the next tasks were named, step 3b-iv was split in two, where the fragments are and how they look, its figures being of two kinds. Checklist: two items ticked, 158 of 325 (phase 4 at 60 of 109, phase 5 at 49 of 57), counted against the boxes. Nothing runs in the background and the temporary folders are deleted. Next, when the owner says so: lane A, the fragments' line at 80%; lane B, step 3b-iv-a, where the fragments are, measured | 817 | not committed |
| 92 | 2026-11-29 | Launch film: the fragments' line at 80% given in the brief as a still shows it, and the fragments' places and angles measured on the shot 02 still, all passing, by the same two agents with one task each (no code changed) | At the owner's word, who named the two tasks: the fragments' line at 80% for lane A and styleframe 02 step 3b-iv-a for lane B ("3B, 4A" was read so and told to the owner first). Both stayed whole. Lane A: §9.3's paragraph on the softness has the line at 80% as `#343539`, 1.62:1 over the ground and 1.45:1 on the fill, with one sentence saying the figures are in whole levels as a browser draws them (the line drawn first as the 8-bit `#3f4045`, the opacity dimming that); the fill and the words come out as they stood; one row appended to §21, the brief at 821 lines. Checked: the paragraph read, the blend and the two ratios worked again. Two points found there are new items: the line's two ratios at full strength are from the unrounded color (1.94 and 1.65 against 1.92 and 1.64), and the long note's line ratio, 1.62:1 in the brief, comes to 1.60–1.61 over the ground read beside it on the still. Lane B, measuring only: sizes, centres, angles, the twelve corners and every turned clearance of §9.3 pass, by edges fitted over their whole length (about ±0.2 px and ±0.05°); nothing crosses the question, the row or the chip; `shot02.png` stays `4118a4c3` and the tree is as it was. Checked: the six sha1s, and each plate's highest and lowest rows read on the still. The vignette's inner ellipse and the light's share were not on lane B's list and are a new step, 3b-iv-c. Checklist: two items ticked and three written, 160 of 328 (phase 4 at 61 of 111, phase 5 at 50 of 58), counted against the boxes. No code changed, so lint and the suite were not run again (817 passed in row 91). Nothing runs in the background. Next, when the owner says so: lane A, the tab's padding wording; lane B, step 3b-iv-b, how the fragments look, measured | 817 | none (documents only) |
| 93 | 2026-11-29 | Launch film: the tab's padding said from the box's edge in the brief, and the fragments' look measured on the shot 02 still, all that can be measured passing, by the same two agents with one task each (no code changed) | At the owner's word ("continue with both the lanes and their tasks"), read as the two tasks named in row 92, one an agent, and told to the owner first. Both stayed whole. Lane A: §9.3 has the tab's name 14 px inside the box's edge at either end, the 1 px line counted in them, as a note's padding is, and the tab 226 px wide, the name's advance of 198 px and twice 14 px; one row appended to §21, the brief at 822 lines. Checked: the two sentences read, no "from the line" left of the tab. Lane B, measuring only, against §9.2's row and §9.3's paragraphs on the measures and the softness, sentence by sentence: the fill, the grid through it, the line's color, width and closing, the corners and the cuts, the words' size, pitch, face, alignment, break, ink widths, color and contrast, the padding, no blur and no shadow all pass; `shot02.png` stays `4118a4c3` and the tree is as it was. Not measurable on this still and listed with the reason: the notes' 16 px at top and bottom, weight and tracking, the full-strength figures and those at 30% and 40%, the laid-out widths. One finding, a new item for lane B: the long note's cut line reads about 1.14 px wide against 0.91–0.96 px on its straight edges, from its fractional layout width. Checked: the six sha1s and the tree. Checklist: two items ticked and one written, 162 of 329 (phase 4 at 62 of 111, phase 5 at 51 of 59), counted against the boxes. No code changed, so lint and the suite were not run again (817 passed in row 91). Nothing runs in the background. Next, when the owner says so: lane A, the notes' word spaces; lane B, step 3b-iv-c, the ellipse and the light, measured | 817 | none (documents only) |
| 94 | 2026-11-29 | The chat in checkout `alfred-video-v-dev` wrapped up (no code changed) | At the owner's request, with the word to close anything in the background and to keep any promise left hanging. Background: no routine in the account, no cron job, no background task or monitor of this chat, no process of this checkout; the two agents, `lane-a-brief` and `lane-b-code`, are finished and idle. Two test runs of another chat, in `fun-shi-try`, were running and were left alone. Before it, at the owner's word, the suite was run once (817 passed, lint clean). Promises: everything said to the owner and to the two agents in this checkout was read against the files. No promise to the owner is open; the "Next" lists were information and nothing in them was started. One thing was open: lane B had reported in step 3b-i that the brief sets no layer for the fragments, as an item for lane A, and it stood only as a clause in that step's entry; it is an item of its own now, in phase 4. Every other point the agents reported as a separate item is an item or a note in one. Run again for this row: 817 passed, lint clean, and the six stills rendered again with the recorded sha1s. The docs were read against the code: the film checklist's counts agree with its boxes in each of its 18 parts (phase 4, 62 of 112; phase 5, 51 of 59; 162 of 330 in all), and its Waiting-on row has this checkout's state. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named one each in the rounds of rows 90 to 93 without changing the rule. State left: 6 files changed and one new, uncommitted on `659dc25` (the journal, both checklists, the brief at 822 lines, `Styleframe02.tsx`, `opening/tokens.ts` and the new `opening/Fragments.tsx` under `saas-video/src/styleframes/`); six stills, `shot02.png` `4118a4c3`, `shot06.png` `8f8a23c3` (final), baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut `52f3b022`, not rendered again since row 88, no code of it having changed. Waiting on the owner: the commit, which is the owner's, and the word to continue. Next: lane A, the notes' word spaces; lane B, styleframe 02 step 3b-iv-c, the ellipse and the light, measured, then the long note's cut line | 817 | not committed |
| 95 | 2026-11-29 | Checkout `alfred-video-v-main` set up and the two agents started with their roles, no task given (no code changed) | At the owner's request, after `PREFERENCES.md` was read and taken as this chat's habit ("set up the environment according to it and start up those agents. Don't assign them tasks yet"). The checkout is on `9c2cabe`, which holds the 6 changed files and the new one that row 94 left uncommitted; the tree was clean before the setup. Python: `.venv` inside the repository with pip isolated and uncached (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0), 817 passed offline. Film: `npm ci` in `saas-video/` (341 packages) with npm's cache, `HOME` and `TMPDIR` under `.venv/tmp`; lint clean; the six stills and the rough cut rendered with the recorded sha1s (`shot02.png` `4118a4c3`, `shot06.png` `8f8a23c3`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`, the film `52f3b022`). The caches and temporary folders were deleted afterwards; the rendered outputs under `saas-video/out/` are kept and ignored by git. Agents: `lane-a-brief` (edits only the brief, does not render) and `lane-b-code` (code under `saas-video/src/styleframes/`, renders and measures the stills) were started once in this checkout, each with its role and every rule of `PREFERENCES.md`; each read the file and its own lane's files, changed nothing, and answered that it is ready. Neither has a task, both are finished and idle, and nothing runs in the background (three test runs of other chats, in `leadsense-v2-try` and `alfred-v2-main`, were running and were left alone). The film checklist stands at 162 of 330 and the brief at 822 lines. `PREFERENCES.md` was not edited: it has two tasks an agent in a round. Next, when the owner says so: lane A, the notes' word spaces, then the fragments' line at full strength, its two ratios; lane B, styleframe 02 step 3b-iv-c, the ellipse and the light, measured, then the long note's cut line | 817 | none (documents only) |
| 96 | 2026-11-29 | Launch film: the notes' plain word spaces and the line's two ratios at full strength written into the brief, the vignette's inner ellipse and the light's share measured on the shot 02 still, and the long note's cut line made to follow the box as drawn, by the same two agents with two tasks each | At the owner's word ("let's go with Lane A and Lane B as they are meant to go"), read as the round `PREFERENCES.md` has: two tasks an agent, the ones named in row 95, one after the other, the second sent only after the first was checked; told to the owner first. Sized before they went out: the cut line's item was split in two in the film checklist, the fix (step a) and its measuring (step b), and only step a was given. Lane A, 1: the notes keep plain spaces, as built, and §9.2's row `Fragments (opening)` says so, with the reason that the 0.24em of the question and the captions is the room between the boxes word rise needs and a note arrives whole; no figure changes and nothing is to be built. Lane A, 2: §9.3 gives the line at full strength as the color is drawn, `#3f4045`, 1.92:1 over the ground and 1.64:1 on the fill, where it had 1.94:1 and 1.65:1 from the unrounded 16% of white; one method for the paragraph. The brief is at 824 lines, two rows added to §21, no earlier row touched. Lane B, 1: step 3b-iv-c, measuring only, all three figures pass on `shot02.png` `4118a4c3`: every corner inside the inner ellipse (the farthest at 0.919, 0.973 and 0.854 of the way out), the long note's lower right corner at 0.973 for the brief's 0.97, the light 1.83% at the middle of the long note's upper edge by the code and 1.76–1.83% on the still, none at the tab and the short note. Lane B, 2: the cut line's step a. The cause was confirmed by two comparison renders (the note is laid out 202.5 px wide, drawn on whole pixels, and `clip-path` is measured from the laid-out box); the fix is a `drawnEnd` in `opening/Fragments.tsx` from which `cutClip`'s diagonal is taken; `shot02.png` is now `27b5b32b`, the five other stills byte-identical, lint clean; 55 pixels changed, 27 at the long note's cut and 28 at the short note's, nowhere else. Checked by the main conversation, each first task before the second went out: lane A's diffs read and its sums worked again (5.28, 6.1, 1.7, 200.8; luminances 0.0515, 0.0028, 0.0118, ratios 1.924 and 1.643); lane B's 0.973 and 1.83% worked again from the corner and from `Ground.tsx`; the fix's diff read and its sums worked for both notes, and the still rendered again from the committed file in a scratch copy under `.venv/tmp`, since deleted, which gave `4118a4c3` and differs from the new still in the same 55 pixels in the same two boxes. Three new items from the agents' reports, each its own line: the 0.24em of a word-rise line is not in the brief's own sections (lane A); where on the long note's upper edge the 1.8% is taken (lane A); a note's cut is right only while its centre is on a whole pixel (lane B, for phase 8). Step b has a note: the short note's lower edge read 0.92 px against its cut's 1.02 px. The film checklist stands at 166 of 334 (phase 4, 64 of 114; phase 5, 53 of 61), its counts agreeing with its boxes. The agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, the long note's line ratio at 80%, then where on the edge the 1.8% is taken; lane B, the cut line's step b, then styleframe 02 step 4, split first | 817 | not committed |
| 97 | 2026-11-29 | Launch film: the ground under the long note's line and the point of its upper edge that has the light named in the brief, the cut line measured on both notes, and the first part of the shot 02 still's final measuring passing, by the same two agents with two tasks each (no code changed); a new rule on naming tasks | At the owner's word ("let's go with the next assigned jobs for Lane A and Lane B"), read as the four tasks named in row 96, two an agent, one after the other, the second sent only after the first was checked; told to the owner first. With it a new rule, written into `PREFERENCES.md` (Replies) in the same turn: the lanes' tasks are named to the owner in a few words each, never as whole lines. Sized before they went out: styleframe 02 step 4 was split in three in the film checklist (4a type and layout, 4b contrast and color, 4c the state at 2.5 s, §17 and the look), and only 4a was given. Lane A, 1: the long note's line ratio at 80%. The 1.62:1 holds and no figure changed; §9.3's sentence names the place, the ground and the three colors (the upper edge, `#0d0c0b`, the fill `#18191d` 1.11:1, the line `#353639` 1.62:1, the words `#858585` 4.8:1 on the fill), and says that lower on the note the line is `#353539` and 1.61:1 at the least; the doubt had come of pairing that color with the upper edge's ground. Lane A, 2: §9.3's paragraph on the angles has "1.83% of the light at the middle of its upper edge, its nearest point to the light, and 1.69% at the edge's ends" where it had 1.8% with no place. The brief is at 826 lines, two rows added to §21, no earlier row touched. Lane B, 1: the cut line's step b on `shot02.png` `27b5b32b`. The cut's line is 1 px within 0.1 on both notes (0.98 and 1.07 px) and clean at its joins; against the straight lines the long note agrees and the short note's cut is 0.12–0.16 px wider, a fail by the item's word. What it comes to: the cut is built to 1 px and reads so, and a turned 1 px border reads about 0.93 px. Lane B, 2: step 4a, all four checks pass: the label, its dot, the waveform, the question's two lines and the `You:` row are where and what steps 1 and 2b measured, and everything is inside the safe area (nearest 253, 257, 277 and 28 px). Checked by the main conversation, each first task before the second went out: lane A's diffs read and its sums worked again (the ground from the amber at 13%, 1.113, 1.618, 4.760, 1.610–1.612; the distances 644.6 and 652.5 px; the upright edge's 1.87% and 1.53%); for step b a rough reading of its own with the outer edge fixed at the box (long note 0.89–0.91 px straight, 0.94 on the cut; short note 0.85–0.88 and 1.10), which agrees; for step 4a five boxes read again on the still by lane B's thresholds, each as given; the six sha1s unchanged throughout. Two new items from lane B's report, each its own line: the line along a note's cut, 1 px or as wide as the straight lines (lane A, design), and the short note's cut, its cause not found, which waits for it (lane B). The film checklist stands at 170 of 338 (phase 4, 66 of 115; phase 5, 55 of 64), its counts agreeing with its boxes. The agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, the line along a note's cut, then the 0.24em of a word-rise line; lane B, step 4b, then step 4c | 817 | not committed |
| 98 | 2026-11-30 | Launch film: the rule for the line along a note's cut and the 0.24em between the words of a word-rise line written into the brief, and the shot 02 still's contrast and color measured, passing but for the long note's lit colors, by the same two agents (no code changed) | At the owner's word, who named the tasks: "cut line rule, then the 0.24 em word gap for lane A, and step 4B for lane B", two for lane A, one after the other, and one for lane B; told to the owner first. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named the tasks of this round without changing the rule. Lane A, 1, design: the cut's line is held to its 1 px as set and not to the note's straight lines; on a still its width, the mean along the cut clear of either end by 3.5 px, is within 0.15 px of 1 px. The reasons are in §21: the straight lines are 1 px too and read 0.91–1.02 px on a turned box, a different figure on each edge; 0.15 px lets through what a right line reads and stops the quarter-pixel fault this line had; in light it is 1.05–1.06:1, under the grid's strongest line. The still passes on both notes, so lane B's item on the short note's cut was closed with nothing built. Lane A, 2: §10.3's row `Word rise` says that in the film's own lines each word is a box of its own, 0.24em from the next and none after the last, in the place of the face's word space; the cue is left out of it, being built otherwise. The brief is at 828 lines, two rows added to §21, no earlier row touched. Lane B: step 4b on `shot02.png` `27b5b32b`. Contrast passes (the label 6.86:1 at its worst place read, the question 15.09–19.90, `You:` 7.64–7.89, the counter's text 8.83–9.76); amber is only the light, the label's dot, the waveform and the chip; no emerald, blue or red pixel. One check fails by a level: at the long note's upper edge the still has the fill `#18181d`, the line's peak `#353539` and the words `#848484` where the brief, by calculation, has `#18191d`, `#353639` and `#858585`. Checked by the main conversation, lane A's first task before its second went out: the diffs read and the sums worked again (0.18; 1.046 and 1.058; 31.68, 36.67, 5.94, 8.64 beside 9.46), the code read for the two word gaps; for step 4b the long note's colors read again on the still in the note's turned frame (the fill under its upper line `#18181d` in 752 pixels of 848), which agrees with lane B; the six sha1s and the tree unchanged. The three sums that differ end in .8, .6 and .6 and the still has the level under each, so the browser's blend at 80% seems to round down where the brief rounds to the nearest; that is written into the new item as a lead and not as a finding. Three new items for lane A, each its own line: the long note's lit colors; the cue's word gap, 0.26em after every word; §9.1's amber row, which does not name the dot and the waveform. The film checklist stands at 174 of 341 (phase 4, 68 of 118; phase 5, 57 of 64), its counts agreeing with its boxes. The agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, the long note's lit colors, then the cue's word gap; lane B, step 4c | 817 | not committed |
| 99 | 2026-11-30 | The chat in checkout `alfred-video-v-main` wrapped up (no code changed) | At the owner's request, with the word to fulfil any promise left unfulfilled; before it, at the owner's word, the suite was run once (817 passed, lint clean) and the background was checked. Background: no routine in the account, no cron job, no background task or monitor of this chat, no process of this checkout; the two agents, `lane-a-brief` and `lane-b-code`, are finished and idle. Two processes of another chat, in checkout `leadsense-v`, were running at the end and were left alone. Promises: everything said to the owner and to the two agents in this checkout was read against the files. No promise to the owner is open; the "Next" lists were information and nothing in them was started. Nothing said to an agent is open either: each point an agent reported as an item is a line of its own in the film checklist (a note's cut and the whole-pixel centre; the cue's word gap; the long note's lit colors; §9.1's amber row), the short note's cut was closed on lane A's rule, and three points stand as notes where they were found: the short note's lower edge in the cut line's step b, the label's earlier 6.3:1 that lane B cannot place in step 4b, and the 1.20:1 of an earlier §21 row on "soft", where whole levels give 1.21:1, which lane A wrote into its own §21 row since the body has only the range. Run again for this row: 817 passed, lint clean, and the six stills rendered again with the recorded sha1s. The docs were read against the code: the film checklist's counts agree with its boxes (phase 4, 68 of 118; phase 5, 57 of 64; 174 of 341 in all), its Where-it-stands rows have this checkout's state, the root checklist's film line is current, and the comment over `drawnEnd` says what the code does. `PREFERENCES.md` has one new line from this chat (the lanes' tasks named in a few words each) and still has two tasks an agent in a round; the owner named the tasks of the last round, two and one, without changing the rule. State left: 6 files changed, uncommitted on `9c2cabe` (`PREFERENCES.md`, the journal, both checklists, the brief at 828 lines, and `opening/Fragments.tsx` under `saas-video/src/styleframes/`); six stills, `shot02.png` `27b5b32b`, `shot06.png` `8f8a23c3` (final), baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut `52f3b022`, not rendered again since row 95, no code of it having changed. Waiting on the owner: the commit, which is the owner's, and the word to continue. Next: lane A, the long note's lit colors, then the cue's word gap; lane B, styleframe 02 step 4c | 817 | not committed |
| 100 | 2026-11-30 | Checkout `alfred-video-v-work` set up, and the rule to stay in this folder only added to `PREFERENCES.md` (no code changed) | At the owner's request, after `PREFERENCES.md` was read and taken as this chat's habit ("follow it as a habit ... add one small addition ... at any cost stay in this folder only ... set up the environment according to the preferences file"). The checkout is on `6fa9069`, which holds the 6 changed files that row 99 left uncommitted; the tree was clean before the setup. `PREFERENCES.md`: one new line in Workspace (stay in this folder only, at any cost; no other project, checkout, chat or folder is read, listed, searched, written to or run in, by the main conversation or the agents, no exceptions; only the packages of a setup the owner asked for come in) and the date in its head; 67 lines. Python: `.venv` inside the repository with pip isolated and uncached (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0), 817 passed offline. Film: `npm ci` in `saas-video/` with npm's cache, `HOME` and `TMPDIR` under `.venv/tmp`; lint clean; the six stills and the rough cut rendered with the recorded sha1s (`shot02.png` `27b5b32b`, `shot06.png` `8f8a23c3`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`, the film `52f3b022`). The caches and temporary folders were deleted afterwards; the rendered outputs under `saas-video/out/` are kept and ignored by git. No agent was started in this checkout and nothing runs in the background. The film checklist stands at 174 of 341 and the brief at 828 lines. `PREFERENCES.md` still has two tasks an agent in a round. Next, when the owner says so: lane A, the long note's lit colors, then the cue's word gap; lane B, styleframe 02 step 4c | 817 | not committed |
| 101 | 2026-11-30 | Launch film: the long note's lit colors given in the brief as the still has them, and the shot 02 still's state at 2.5 s measured, passing, by the two agents, started in this checkout with one task each (no code changed) | At the owner's word, who named the tasks, dictated: "the long notes lit class to lane A and style frame O2 step 4C to lane B", read as the long note's lit colors and styleframe 02 step 4c, one each; told to the owner first. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named this round's without changing the rule. No agent existed in this checkout, so `lane-a-brief` and `lane-b-code` were started once, each with its role, every rule of `PREFERENCES.md` (the new one, to stay in this folder only, among them) and its task; they are reused by name from here. Before it went out, step 4c was split, its three parts being a little too big for one turn: step 4c-i, the state at 2.5 s against shot 02's Seen and Motion lines, which lane B got, and step 4c-ii, §17, the look and the final sha1, which is left. Lane A: §9.3's paragraph on "soft" has the still's figures at the long note's upper edge, over `#0d0c0b`: the fill `#18181d` (1.10:1), the line `#353539` (1.60:1), the words `#848484` (4.7:1 on the fill), and `#848484` for the words on unlit ground. It says what a whole level is: the sum rounded down, read from the still and not proven of the browser. That fits seventeen of the eighteen channels, where rounding to the nearest fits twelve; the one left is the words' red over `#0d0c0b`, 133.0 by the sum and 132 in the still, for which the paragraph gives the place as the likely cause, unmeasured, and a still is allowed one level in a channel from a figure. The sentence on the line lower on the note follows the same sum: 1.60:1 is the least it has, over the note's upper half. One row in §21; the brief is at 829 lines. Lane B, measuring only: every figure of the two lines has a verdict on `shot02.png` `27b5b32b`. The label, the question, the flat waveform, `You:`, the lit caret (4×40 px), the chip (288×48 px, no dot or icon), the counter's `2.1s of silence`, and the three fragments at their places and angles pass; the corners' black reads 41.8–42.2% for 42.2%; one corner pixel, (0, 1079), is `#050507` for the brief's `#050506`, the dither, which is an open item of the brief's since step 3a. A still cannot tell 67.5% from 70%; the code has 0.675. Checked by the main conversation: the brief's diff is line 217 and the new row; the eighteen sums and the ratios redone (1.105, 1.600, 4.73, 4.74); on the still the three corners with their counts, the caret and the chip read again, as given; the still's sha1 and the tree unchanged, no temporary folder left. Four new items: the grounds in the paragraph on "soft", still worked to the nearest level (lane A); the line at the long note's centre and the ground under its words, each to be read on the still (lane B); `vignetteAt`, which rounds to the thousandth, more than a frame's step at 60 fps (lane B, phase 8 waits for it). Lane B's point on "frame 150" is no item: the brief's frames are at 60 fps and the stills' code is in seconds. The film checklist stands at 176 of 346 (phase 4, 69 of 119; phase 5, 58 of 68). Both agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, the cue's word gap; lane B, styleframe 02 step 4c-ii | 817 | not committed |
| 102 | 2026-11-30 | Launch film: the cue's word gap settled in the brief as built, and the shot 02 still measured against §17 and called final as a still, by the same two agents with one task each (no code changed) | At the owner's word, who named the tasks, dictated: "the cues word gap is going to lane A and step 4C2 is going to lane B", read as the cue's word gap and step 4c-ii; told to the owner first. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named one each. Both went to the same two agents by name. Lane A, design: the built gap stands, 0.26em after every word of the cue, the last included, and §9.4 has it as a fourth case of the film's setting of an application's text; §10.3's row `Word rise` points there. The application sets the cue as one string in a label that wraps, and the film's boxes are there only so that a word can rise, so the gap to have is the one that looks typed: 8.06 px at the cue's 31 px, beside a typed space of 7.93 px with the cue's tracking (by the brief's estimate of the face's space), where the film's 0.24em would be 7.44 px; the two figures are one rule at two trackings. The gap after the last word is not seen in a left-aligned line and moves no word. No still changes. One row in §21; the brief is at 831 lines. Lane B, measuring only: each of §17's fourteen rows has its verdict for `shot02.png`. Legibility passes but for the label's 23 px, unsettled; Safe area passes (the nearest key text 289 px from an edge, the fragments' words 151 px); Accent passes, with no emerald and no red; Truth fails as worded, since §6 has no row for any of the still's seven texts; the rest are not a still's. Looked at whole and in 2× crops, nothing is cut off, doubled, misplaced or out of line. The still has no fault of its own and is final as a still, `27b5b32ba43e1d596d2bcdfc59ccd1193b9119af`; what is left is the brief's. Checked by the main conversation: the brief's diff since row 101 is the bullet at line 235, the row at line 301 and the new §21 row; lane A's sums redone and the code's `0.26em` and `-0.022em` read; on the still the full sha1, the question's 436 and 427 px, the label's 353 px and `You:`'s foot read again; the tree unchanged, no temporary folder left. Eight new items, each a line of its own. Lane A: the cue's tracking and line height, in no §9.2 row; §6's rows for the label, the question and `You:`; the label's 23 px among texts to be read; the focal point of a shot with no emerald; the fragments' words as key text; the counter under Comfort. Lane B: the space of Inter 600 at 31 px, measured; the cue's rise as §10.3 has it, for phase 8. The film checklist stands at 178 of 354 (phase 4, 70 of 125; phase 5, 59 of 70). Both agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, §9.1's amber row; lane B, the line at the long note's centre, read on the still | 817 | not committed |
| 103 | 2026-11-30 | Launch film: the opening's dot and waveform named in §9.1's amber row, and the long note's line read on the shot 02 still at twelve places, all within a level, by the same two agents with one task each (no code changed) | At the owner's word, who named the tasks, dictated: "the amber row in the Brave Scholar section is going to get assigned to Lane A and Lane B is going to get the task that handles the line at the Long Notes Center", read as §9.1's amber row, in the brief's color section, and the line at the long note's centre; told to the owner first. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named one each. Both went to the same two agents by name. Lane A: the row `Amber` names the label's dot (11 px, `#fbbf24` at 100%, with its glow, a 16 px blur of the same amber, not counted apart from the dot) and the waveform's sixteen bars (52% where they lie flat, up to 100% while it speaks, a strength not set), as small accents that show state beside the counter, the act's amber focal point. They are in the row and not behind a pointer because the row is the list a color check reads. One row in §21; the brief is at 832 lines; no still changes. Lane B, measuring only: the line's peak and the ground beside it at twelve places round the long note, in its turned frame. Each is within one level in a channel of §9.3's figure: `#353539` over `#0d0c0b` on the upper edge, `#343539` over the unlit ground at the foot, and under those by the part strength where no pixel is at full coverage. The centre does not try the rounding rule: the brightest pixels there, `#343438` and `#333438`, fit either. Checked by the main conversation: the brief's diff since row 102 is the row at line 138 and the new §21 row; the code's glow and the bars' 0.516 read; on the still five of the twelve places read again in the turned frame, as given; the sha1 and the tree unchanged, no temporary folder left. Five new items for lane A, each a line of its own: §9.3 names the dot and not its glow; the color of shot 14's dot and waveform; how the two dim in shot 03; over `#0d0c0b` the line's full pixels are `#353539` twice and `#343539` twice; a turned line's figure can be tried only at a pixel of full coverage. The film checklist stands at 180 of 359 (phase 4, 71 of 130; phase 5, 60 of 70). Both agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, the register's rows for the fragments' words and the counter's; lane B, the ground under the long note's words | 817 | not committed |
| 104 | 2026-11-30 | Launch film: the fragments' words and the silence counter entered in the claims register as staging, and the ground under the long note's words read on the shot 02 still, the brief's cause standing, by the same two agents with one task each (no code changed) | At the owner's word, who named the tasks: "lane A is going to get the registers row for the fragments and the counter and lane B is going to get the ground under the long notes words"; told to the owner first. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named one each. Both went to the same two agents by name. Lane A's brief had one limit from the main conversation: nothing the register has as Not allowed or Held may become Allowed and no claim about ALFRED may be added; if only that would do, to stop and name it a decision for the owner. It was not needed. Lane A: §6's table has two new rows, by their words, and a paragraph on staging under it: a text of the film's own that sets the scene and says nothing of ALFRED has no basis in the repository and needs none, but it passes only as a row, invented for the film, naming no client, person or brand, with no figure of money, and any figure in it true of the film itself on the frame that shows it. The fragments' words are things from the seller's desk; the row forbids any line in which ALFRED opens, reads or imports a spreadsheet or a note. The counter is the film's own clock from 0:03.4 and no statistic and no response time; the row forbids it in a shot with the pill or the panel and beside any time ALFRED takes. Because they called the counter a statistic, §8's first rule and shot 02's Why line were reworded, and §6's opening sentence names staging. One row in §21; the brief is at 837 lines. This is a new kind of entry in the register, which is the owner's to accept or strike, and is said to the owner in the reply. Lane B, measuring only: the two lines' bounds on the long note, the ground beside the note at six heights, left and right, and the words' cores. The ground is red 12 or less from 16 px under the upper edge, and the first line's ink begins 22 px under it, so all but the tops of a few tall letters stand over ground darker than `#0d0c0b`; the cores are `#848484`, and the one core over ground taken to be `#0d0c0b`, at (1428, 845), is `#858484`, the red the sum gives. The cause the brief gave as likely stands, measured. Checked by the main conversation: the brief's diff since row 103 is lines 63, 88, 89, 95, 120, 456 and the new §21 row, and no row that was Not allowed or Held differs; `load_context` reads `*.md` only; on the still (1428, 845) and the ground at four heights, left and right, read again, as given; the sha1 and the tree unchanged, no temporary folder left. Three new items for lane A, each a line of its own: the register has no rows for the film's lines, captions and voiceover by their words (to be split when taken); shot 04's absorb of the spreadsheet tab may read as an import; the words' red over `#0d0c0b` is no misfit, the cause being measured. The open item on the label, the question and `You:` has a sentence more: they are staging and still need their rows. The film checklist stands at 182 of 362 (phase 4, 72 of 133; phase 5, 61 of 70). Both agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, the register's rows for the label, the question and `You:`; lane B, the space of Inter 600 at 31 px | 817 | not committed |
| 105 | 2026-11-30 | Launch film: the label, the question and `You:` entered in the claims register as staging, so that Truth passes for the shot 02 still, and Inter 600's space measured, which shows the brief's estimate to be off, by the same two agents with one task each (no code changed) | At the owner's word, who named the tasks, dictated: "Lane A is going to get register rows for the label, the question, and you. Also Lane B is going to get measure inter 600 words, 600-word space", read as the rows for the label, the question and `You:`, and the measuring of Inter 600's word space; told to the owner first. `PREFERENCES.md` was not edited: it has two tasks an agent in a round, and the owner named one each. Both went to the same two agents by name; lane A's brief had the same limit as in row 104, and it was not needed. Lane A: three staging rows in §6's table, one each, tried against every condition of the paragraph on staging. `CLIENT · LIVE CALL` is the film's caption of the scene, in these words alone and on the ground, never inside the pill or the panel or joined with the application's states. The question is the client's speech in the scene, never in the panel's transcript or as words ALFRED has heard. `You:` is the film's mark for the seller's turn, the label alone, never as a line of the application's transcript, which can print the same word. With them all seven texts of shot 02's still are Allowed and §17's Truth passes for it as worded; shot 14's answer needs a row of its own and Truth fails there until it has one. One row in §21; the brief is at 841 lines. Lane B, measuring only, by a scratch still under `.venv/tmp`: Inter 600's space at 31 px is 7.80 px (0.2517em), and 7.12 px with the cue's tracking, where the brief's estimate has 8.61 and 7.93 px; the built gap is drawn at 8.02 px. So the cue's gap is 0.94 px over a typed, tracked space and not the 0.13 px that §9.4's reason, written today in row 102, rests on. It is under the item's 1 px, the stills of shots 07 and 08 stand, and the reason is to be worked again with the measure: an item for lane A. Checked by the main conversation: the brief's diff since row 104 is lines 89 to 92, 98 and the new §21 row, and no row that was Not allowed or Held differs; the code has `you` for the microphone and `Client` in the demo transcript; a scratch still of its own, deleted after, gives 7.80 px a space and 7.10 px with the tracking; the six stills' sha1s and the tree unchanged, no temporary folder and no bundle cache left. Six new items, each a line of its own. Lane A: shot 14's answer has no row; §12 has the question and the answer under lines spoken by the interface; shot 06's tile marks `AC` and `You` have no row; the cue's gap beside the measured space; the estimate of 10 px at 36 px in §9.3 and §9.2. Lane B: Inter's space at weights 400 and 500, measured. A lesson: a figure that a design reason rests on is measured before the reason is written, when a scratch still can give it in a minute; row 102's reason stood on an estimate for three rounds. The film checklist stands at 184 of 368 (phase 4, 73 of 138; phase 5, 62 of 71). Both agents are finished and idle and nothing runs in the background. Next, when the owner says so: lane A, the cue's gap beside the measured space; lane B, Inter's space at weights 400 and 500 | 817 | not committed |
| 106 | 2026-11-30 | The chat in checkout `alfred-video-v-work` wrapped up (no code changed) | At the owner's request, with the word to fulfil any promise left hanging; before it, at the owner's word, the background was checked and nothing was found to close. Background: no routine of this chat, no cron job, no background task or monitor, and no process of this checkout but the chat itself; the two agents, `lane-a-brief` and `lane-b-code`, are finished and idle. By the rule added to `PREFERENCES.md` in row 100, only this chat and this folder were looked at: the account's other routines and other checkouts' processes were not listed. Promises: everything said to the owner and to the two agents in this checkout was read against the files. No promise to the owner is open; the "Next" lists were information and nothing in them was started. Nothing said to an agent is open either: each of the twenty-two points an agent reported as an item, and still open, is a line of its own in the film checklist, searched for one by one; what was named "the next item" in a brief was either done in a later round (step 4c-ii, the ground under the long note's words, the rows for the label, the question and `You:`) or is an open line (shot 14's answer). Three points stand as notes in their done entries and are no items: the brief's "frame 150" beside the code's seconds, the quotation marks' form in Inter's bold, and `public/audio/LICENSES.md`, which does not exist yet and is phase 9's music item. Run again for this row: 817 passed, lint clean, and the six stills rendered again with the recorded sha1s; the caches and the temporary folder deleted. The docs were read against the code and the brief: the film checklist's counts agree with its boxes and its table (184 of 368; phase 4, 73 of 138; phase 5, 62 of 71), its Where-it-stands rows have this checkout's state, the root checklist's film line is current, and the brief is at 841 lines with one §21 row for each of lane A's five tasks of rows 101 to 105. State left: 5 files changed, uncommitted on `6fa9069`, documents only: `PREFERENCES.md` (67 lines, the new line in Workspace: stay in this folder only), the journal, both checklists and the brief. Six stills, `shot02.png` `27b5b32b` (final as a still since row 102), `shot06.png` `8f8a23c3` (final), baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut `52f3b022`, rendered in row 100. Waiting on the owner: the commit, which is the owner's; whether "staging" stands as a kind of entry in the claims register (rows 104 and 105), which was told to the owner as theirs to accept or strike and has no answer yet; and the word to continue. Next: lane A, the cue's gap beside the measured space; lane B, Inter's space at weights 400 and 500 | 817 | not committed |
| 107 | 2026-11-30 | Checkout `alfred-video-v-next` set up, and the project's progress counted for the owner (no code changed) | At the owner's request ("check out the preferences markdown file and set up the environment according to it. Also let me know how much of the project has been done till now, as a percentage, and how much is left"). `PREFERENCES.md` was read (67 lines, last updated 2026-11-30) and is followed from this turn; it was not edited. The checkout is on `73ef97f`, which holds the 5 changed files that row 106 left uncommitted; the tree was clean before the setup. Python: `.venv` inside the repository with pip isolated and uncached (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0), 817 passed offline. Film: `npm ci` in `saas-video/` with npm's cache, `HOME` and `TMPDIR` under `.venv/tmp`; lint clean; the six stills and the rough cut rendered with the recorded sha1s (`shot02.png` `27b5b32b`, `shot06.png` `8f8a23c3`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`, the film `52f3b022`). The caches and temporary folders were deleted afterwards; the rendered outputs under `saas-video/out/` are kept and ignored by git. No agent was started in this checkout and nothing runs in the background. Progress, by checklist items, which are not of equal size: the film checklist stands at 184 of 368, 50% done and 50% left (phases 0–3 done but for one item, phase 4 73 of 138, phase 5 62 of 71, phases 6–12 not started, 71 items); the app's checklist at the root stands at 234 of 404, 58% done and 42% left. The brief has 841 lines. `PREFERENCES.md` still has two tasks an agent in a round. Next, when the owner says so: lane A, the cue's gap beside the measured space; lane B, Inter's space at weights 400 and 500 | 817 | not committed |
| 108 | 2026-11-30 | Launch film: the cue's gap reasoned again in the brief by the measured space, the built 0.26em standing as the film's own spacing, and Inter's space measured at weights 400 and 500, by the two agents, started in this checkout with one task each (no code changed) | At the owner's word, who named the tasks, dictated: "assign the Q's gap beside the measured space to Lane A and inter space at weights 400 and 500 to Lane B", read as the cue's gap and told to the owner first; one task each, where `PREFERENCES.md` has two, the file left as it is since no rule was changed. Both items were of one point and went out unsplit. The two agents, `lane-a-brief` and `lane-b-code`, were started once in this checkout, both in one call, each with its role, the rules of `PREFERENCES.md` and its task; they are reused by name. Lane A, brief only: §9.4's fourth case has the measured figures (the gap 8.06 px at 31 px; Inter 600's space 7.80 px, 0.2517em; typed with the cue's tracking 7.12 px, 0.230em; the gap 0.94 px over that and 0.26 px over the face's space with no tracking). The decision, lane A's with its reason, design being delegated: 0.26em stands, as the film's spacing and not as a likeness of typing; "looks typed", "0.1 px more" and the one rule at two trackings are withdrawn; one new row in §21, no earlier row edited; the brief has 842 lines. I had given lane A the limit that no code and no still change, and that a gap that did not stand would be reported as lane B's item and not done. Lane B, measuring only: Inter 400's space is 0.2812em (10.12 px at 36 px, 6.19 px at 22 px) and Inter 500's 0.2665em (9.59 px, 5.86 px), with Inter 600 at 31 px as the control, 7.80 px; so the brief's estimate nearly holds at the weights it is used at for the `You:` row and the notes, which lane A's next item is to see. Checked by me: the brief's diff is the one bullet and the one row; every sum redone; no letter spacing under `ui/`; the three weights on one line within 0.0001em; the tree clean of scratch files, the six stills' sha1s unchanged. I did not render lane B's measure again. A fault of mine: lane B's brief said an installed font needs no network; a render fetches Inter from Google Fonts, as `README.md` and `HOW_TO_WATCH.md` say, and lane B reported it. Lesson: a brief states only what the repository's documents say of the build. Checklist: two items done, three new (lane B: Inter 700's space; where the cue's lines would break at 0.23em and 0.24em; phase 7: the film's fonts without the network, a proposal first), and lane A's item on the estimate in §9.3 and §9.2 no longer waits; the film checklist stands at 186 of 371 (phase 4 74 of 138, phase 5 63 of 73). Nothing runs in the background. Next, when the owner says so: lane A, the estimate of Inter's space in §9.3 and §9.2; lane B, Inter's space at weight 700 | 817 | not committed |
| 109 | 2026-11-30 | Launch film: the measured space of Inter given in the brief for the `You:` row and the notes, the built 10 px standing, and Inter's space measured at weight 700, by the same two agents with one task each (no code changed) | At the owner's word, who named the tasks, dictated: "interspace estimate in 9.3 and 9.2 to Lane A and interspace at weight 700 to Lane B", read as Inter's space and told to the owner first; one task each. Before it went out I cut lane A's item in two and told the owner: part a, the two places in the body, went out; part b, what the film's 0.24em is beside a typed space, is a new item, since it rests on the weight lane B was to measure in the same round. Both tasks went to the existing two agents by message; each came back as a turn of its own and was checked then. Lane B, measuring only: Inter 700's space is 0.2370em (31.28 px at 132 px, 28.44 px at 120 px, 20.38 px at 86 px), with Inter 600 at 31 px as the control, 7.800 px, and a stem's width showing the weight was 700; the four weights lie on one line, 0.0147em for each 100 of weight. By it a typed space in a hero line, with the tracking of −0.045em, is 0.192em and not the 0.233em that §21's row on word rise has by the estimate: the film's 0.24em is 6.3 px over it at 132 px. That is part b, not worked this round. Lane A, brief only: §9.3's `You:` row has the measured space, 10.12 px, and the typed one, 9.58 px, after "10 px to the whole pixel", which is true by either and stays, as does the built 10 px; §9.2's notes row has "measured, 5.86 px ... so about 6 px"; one new row in §21, no earlier row edited; the brief has 843 lines. Checked by me: the brief's diff is the two places and the one row; the sums redone; `YOU_ROW` in `src/styleframes/opening/tokens.ts` is as the row says; lane B's products and steps redone; the tree clean of scratch files, the six stills' sha1s unchanged. I did not render lane B's measure again. Checklist: two items done, two new (lane A: part b, which is ready; the 10 px after `You:` in shot 14, a gap between two boxes or the typed space); the film checklist stands at 188 of 373 (phase 4 75 of 140, phase 5 64 of 73). Lesson: when one agent's item rests on a figure the other is measuring in the same round, cut that part off before the round and give it the next. Nothing runs in the background. Next, when the owner says so: lane A, the film's 0.24em beside a typed space; lane B, shot 03's T1 line still, to be split first | 817 | not committed |
| 110 | 2026-11-30 | Launch film: the film's 0.24em reasoned again in the brief by the measured space and standing, and shot 03's still begun, its ground and its line (styleframe 03 step 1a), by the same two agents with one task each | At the owner's word, who named the tasks: "the film's 0.24 em gap beside the typed space is going to Lane A and Shot 03's T1 line is going to Lane B"; one task each. Shot 03's still was one line in the checklist and far too big, so before anything went out I cut it into five steps and told the owner: 1a, the ground and the line (built this round); 1b, measuring it; 2, what is behind the line, dimmed and blurred; 3, the `You:` row and the counter; 4, §17 and the final sha1; steps 2 to 4 are to be split when taken and wait for lane A. The brief gives the line no place, so I chose one for the build, design being delegated, and wrote it into the item: a box 127 px high centred on x 960, y 520, the ground as shot 02 ends (vignette 0.70) at the drift of 0:07.0. Both choices are new items for lane A (the line's place and box; the ground at 1.0 s). Lane B, build: new `src/styleframes/Styleframe03.tsx`; `opening/tokens.ts` (`OPENING_DRIFT_SHOT03`, `COST_LINE`), `opening/Opening.tsx` (`CostLine`), `Styleframes.tsx` and `scripts/render-styleframes.mjs` changed; `shot03.png` is `25a5e6ac2a792d622a212123bafcc271f8aec6a3`, the six earlier stills byte-identical; the line's ink x 400–1519, y 471–588, centred on x 960.0. The box's edges are on half pixels and Chrome paints it as at y 457–584, so the line is half a pixel under y 520; that went into lane A's item on the box. Lane A, brief only: by the measure the 0.24em is the face's own untracked space at weight 700 to 0.4 px (31.68 px beside 31.28 px at 132 px) and a quarter over a typed, tracked one (25.34 px, 0.192em), and in a supporting line 0.94 px under a typed space; "within 1 px of a typed space" did not hold. The decision, lane A's with its reason: 0.24em stands for all three lines as the film's spacing, one figure, no likeness of typing; so shot 03's line is right as built. §10.3's row `Word rise` has the figures, §9.4 points there, one new row in §21, no earlier row edited; the brief has 844 lines. Checked by me: lane A's sums redone and its diff read (two places and the row); the trackings it cites are in `CaptionBlock.tsx` and `Super.tsx`; lane B's code read, five files and no other; the suite, lint and `npm run styleframes` run again by me, 817 passed and the seven sha1s as reported; the still looked at. Checklist: two items done, ten new this round (the still's five steps; lane A: the line's place and box, the ground at 1.0 s, the tracking of §9.2's rows `Headline` and `Supporting line`, the tagline's row, the super's typed spaces); the film checklist stands at 190 of 383 (phase 4 76 of 145, phase 5 65 of 78). For the recipe, from lane B: `npm run` asks npm's registry whether npm is up to date; `npm_config_update_notifier=false` beside the three folders stops that, and I used it in my own run. Nothing runs in the background. Next, when the owner says so: lane A, shot 03's line, its place and its box; lane B, styleframe 03 step 1b | 817 | not committed |
| 111 | 2026-11-30 | An hourly test routine made for this checkout, and the suite run once (no code changed) | At the owner's request ("schedule automated tests for a 1-hour interval and run them once right now"). The suite was run once at once: 817 passed. The routine, id `e3746bfda5ed6e02fd80e79e92871dba`, belongs to this chat and runs at 7 minutes past each hour, Pacific time, first at 10:07: the full offline pytest suite in this folder, in the foreground, changing no file and starting no agent; quiet when all pass, one short message to the owner when a test fails or the suite cannot run. It ends by itself after 7 days and is deleted with one call by its id as soon as the owner says so (`PREFERENCES.md`, Background work). It covers the Python suite only; the film's lint and stills are not in it | 817 | not committed |
| 112 | 2026-11-30 | Launch film: shot 03's line placed in the brief, over the middle of the question's two lines, by lane A alone (no code changed) | At the owner's word: "let's just start Lane A for now"; lane A got the first item of its Next list, shot 03's line, its place and its box, and lane B none, which was told to the owner first. `PREFERENCES.md` has two tasks an agent in a round and was left as it is, no rule being changed. Lane A, brief only, a design decision with its reason: the line stands in a box 128 px high centred on x 960 and y 553, y 489–617, placed by the box. Not on the block's y 520, my working choice of step 1a: the line answers the question, and on y 553 its lowercase lies between the question's first line (baseline y 531) and the lowercase of its second (from y 598), where on y 520 every letter is cut across by the feet of the first line; that holds whatever the dim and the blur behind it will be. 128 px so that the box is on whole pixels. A new paragraph in §9.3, shot 03's Seen line, one new row in §21, no earlier row edited; the brief has 847 lines. Checked by me: the diff is those three places; the sums redone; the rows of the two stills read again with my own count, which agree with lane A's (the question's ink y 433–532 and y 569–672, the line's lowercase y 497–564 as built); the 7.5:1 worked again. What follows is in the checklist: step 1c for lane B (the line on y 553 with a line height of 128 px, `shot03.png` changes, the six others must not), step 1b now waits for it, and one new lane A item (§9.2's row `Hero line (centred)` gives no line height). Until step 1c `shot03.png` shows the working choice. Lesson: a working choice of place made to start a build costs a second build when the brief then decides otherwise; where the choice is one decision of lane A's, give lane A the item first and lane B the build in the next round. The film checklist stands at 191 of 385 (phase 4 77 of 146, phase 5 65 of 79). The hourly routine of row 111 is still set; nothing else runs in the background. Next, when the owner says so: lane A, shot 03's ground at 1.0 s; lane B, styleframe 03 step 1c | 817 | not committed |
| 113 | 2026-11-30 | The hourly test routine deleted (no code changed) | At the owner's word ("delete the automations"). The routine of row 111, id `e3746bfda5ed6e02fd80e79e92871dba`, was deleted by its id. Checked after, for this chat only: no routine is listed, no background task or monitor runs, the user's crontab has no line for this folder, and no process of this checkout runs but the chat itself. Nothing is left in the background | 817 | not committed |
| 114 | 2026-11-30 | The chat in checkout `alfred-video-v-next` wrapped up (no code changed) | At the owner's request ("wrap up the chat"). Rows 107 to 114 are this checkout's. Promises: none is open. The Next lists were information and nothing in them was started unasked. Every point the two agents reported has its line in the film checklist, each looked for by its words; one is not an item and stands here: the render recipe takes `npm_config_update_notifier=false` beside `HOME`, `TMPDIR` and `npm_config_cache`, or `npm run` asks npm's registry for its version (lane B, row 110). Run once more: 817 tests passed; lint clean; `npm run styleframes` wrote seven stills with the recorded sha1s, `shot02.png` `27b5b32b`, `shot03.png` `25a5e6ac`, `shot06.png` `8f8a23c3`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut was rendered at the setup only (`52f3b022`) and nothing it is made of has changed since. Scratch folders and the bundle cache deleted. Documents against the code: the film checklist's counts add up, 191 done and 194 open of 385 (phase 4 77 of 146, phase 5 65 of 79), and its tables say seven stills; the brief has 847 lines; `PREFERENCES.md` has 67 and was not edited in this chat. One place where the documents are ahead of the code, on purpose and written down: §9.3 has shot 03's line in a box at y 489–617, centred on y 553, and the code (`COST_LINE`) and `shot03.png` have it on y 520 with a comment that the place is the still's choice; that is styleframe 03 step 1c, ready for lane B. Uncommitted on `73ef97f`, nine files: `PROJECT_JOURNAL.md`, both checklists, the brief; `saas-video/scripts/render-styleframes.mjs`, `src/styleframes/Styleframes.tsx`, `src/styleframes/opening/Opening.tsx`, `src/styleframes/opening/tokens.ts`, and the new `src/styleframes/Styleframe03.tsx`. A new checkout has none of it unless the owner commits and syncs. Background, this chat only: no routine (the hourly one of row 111 was deleted, row 113), no background task or monitor, no cron line for this folder, no process of this checkout but the chat itself; the two agents, `lane-a-brief` and `lane-b-code`, are finished and idle. Waiting for the owner: the commit; and whether "staging" stands as a kind of entry in the claims register (§6), asked once in checkout `alfred-video-v-work` and not asked again. Next, when the owner says so: lane A, shot 03's ground at 1.0 s, then whether the `You:` row dims with the question; lane B, styleframe 03 step 1c, then step 1b | 817 | not committed |
| 115 | 2026-11-30 | Checkout `alfred-video-v-lab` set up, and the film's progress counted for the owner (no code changed) | At the owner's request ("go and look at the preferences.markdown file ... Set up the environment according to it. Also let me know how much of the project is done, like the video, as a percentage"). `PREFERENCES.md` was read (67 lines, last updated 2026-11-30) and is followed from this turn; it was not edited, and it already has the rule to stay in this folder only. The checkout is on `fad4f07`, which holds the nine files that row 114 left uncommitted; the tree was clean before the setup and is clean after it but for this row and the film checklist's table. Python: `.venv` inside the repository with pip isolated and uncached (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0), 817 passed offline. Film: `npm ci` in `saas-video/` with npm's cache, `HOME` and `TMPDIR` under `.venv/tmp` and `npm_config_update_notifier=false`; lint clean; the seven stills and the rough cut rendered with the recorded sha1s (`shot02.png` `27b5b32b`, `shot03.png` `25a5e6ac`, `shot06.png` `8f8a23c3`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`, the film `52f3b022`). The caches and temporary folders were deleted afterwards; the rendered outputs under `saas-video/out/` are kept and ignored by git. No agent was started in this checkout and nothing runs in the background. Progress, by checklist items, which are not of equal size: the film checklist stands at 191 of 385, 50% done and 50% left (phases 0–3 done but for one item, phase 4 77 of 146, phase 5 65 of 79, phases 6–12 not started, 72 items); what is done is the planning and the stills, and the film itself in its new look is not begun (the rough cut v0.1 of 39 s is the old look). The app's checklist at the root stands at 234 of 404, 58%. The brief has 847 lines. `PREFERENCES.md` still has two tasks an agent in a round. Next, when the owner says so: lane A, shot 03's ground at 1.0 s; lane B, styleframe 03 step 1c | 817 | not committed |
| 116 | 2026-11-30 | Launch film: shot 03's ground set in the brief, and the still's line built in the brief's box (styleframe 03 step 1c) | At the owner's word ("shot 03 is ground at 1 second, is going to lane A, and style frame 03, step 1C, is going to lane B"): one task each. The two agents were started once in this checkout, `lane-a-brief` and `lane-b-code`, each with every rule of `PREFERENCES.md` in its brief, and are reused from here. Lane A, brief only: in shot 03 the ground neither dims nor blurs, and the vignette holds at 70% from the first frame to the cut to black; "behind" is said of what stands on the ground; layer by layer in §9.5 (ground `#09090b`; the amber light 13% at its centre, sharp; the grid 4.5%, sharp, drifting to the freeze; the vignette 70%), with five reasons and the three courses weighed for the vignette; a sentence and a new point in §9.5, shot 03's Seen and Motion lines, one new row in §21; 849 lines. So the ground step 1a built stands. Lane B, code: `COST_LINE` centred on x 960, y 553, line height 128 px (box y 489–617), comments in `tokens.ts` and `Opening.tsx` in line with §9.3; `shot03.png` is now `aa3c1e62bd9751406fdd976f3a75b9d5443d4bba`, the same on three renders; the other six stills byte-identical; ink x 400–1519, y 503–620, one pixel short of §9.3's "about y 621", not bent to fit. Checked by the main conversation: both diffs read; lane A's sums done again (19.9:1, 16.0:1 unrounded and 16.1:1 for `#28200e`, 6.6% under the blur, 75% and 80%); lint, the suite and the seven stills run again; the ink box counted again; caches deleted, nothing in the background. Film checklist: two items done, three new (lane A: §9.3's ink figures to the measured ones; lane A: §13.3's first look; lane B: the line's contrast on the lit ground, after step 2), the fourth point of shot 02's motion left unset marked answered; 193 of 388 (phase 4 78 of 148, phase 5 66 of 80). Next, when the owner says so: lane A, whether the `You:` row dims with the question; lane B, styleframe 03 step 1b, measuring | 817 | not committed |
| 117 | 2026-11-30 | Launch film: the `You:` row stays whole in shot 03, and the line's geometry measured (styleframe 03 step 1b part 1; no code changed) | At the owner's word ("Lane A is going to get the one you told, and style frame 03, step 1B, is going to Lane B"): one task each, to the same two agents. Step 1b held six measurements, a little too big for one task, so it was cut in the checklist before it went out: part 1 the geometry, part 2 the contrast and the hue, a new item. Lane A, brief only: in shot 03 `You:`, the caret and the chip are none of what dims and blurs; each keeps its full strength, sharp, in shot 02's place; the counter runs from `2.6s of silence` to `4.3s` at the freeze, the caret lit 0.4–0.9 s and from 1.4 s; at the still's 1.0 s the counter reads `3.6s of silence` and the caret is not drawn; reasons in a new paragraph of §9.3 (the counter is text to be read; at 30% it would be 1.9:1, by calculation); §9.5's sentence, shot 03's Seen, Motion and Text lines, one new row in §21; 852 lines. Lane B, measuring only: size 119.9 px by the cap height between controls and a scratch still at Inter 700, 120 px, −0.045em byte-identical to `shot03.png`; stem 18.5–18.6 px; tracking −0.0450em; ink x 400–1519, y 503–620; box y 489–617, centre x 960, y 553; word gaps 29.0 and 29.1 px against the film's 28.80; safe area 400, 400, 503 and 459 px; four passes. Checked by the main conversation: lane A's text read, its times against `opening/silence.ts` and its ratios done again; lane B's ink box and gaps counted again, no file changed by its round, `shot03.png` still `aa3c1e62`, scratch folders gone, nothing in the background. Film checklist: two items done, two new (step 1b part 2; lane A, the drawn letters beside Inter's proportions), notes on five open items; 195 of 390 (phase 4 79 of 149, phase 5 67 of 81). The suite was not run again: no code changed since row 116. Next, when the owner says so: lane A, shot 03's blur and the fragments' 1 px line; lane B, step 1b part 2 | 817 | not committed |
| 118 | 2026-11-30 | Launch film: what shot 03's blur leaves of a fragment, and the line's contrast and hue measured (styleframe 03 step 1b part 2; no code changed) | At the owner's word ("Lane A is going to get blur and the fragments line and Lane B is going to get step 1B, part 2"): one task each, to the same two agents. Lane A, brief only: §9.3's figures at 30% (fill 1.04:1, line 1.14:1) are before the blur; in shot 03 the 1 px line keeps 6.6% at its middle, 0.72 of a level, and is gone, which is meant; the fill's edge is a slope about 24 px wide, its middle untouched (`#0e0f12`, 1.04:1), the words no letters; a fragment is a soft patch that may not be seen, and a line or ridge there is a fault; all by calculation, nothing measured; a sentence and a new paragraph in §9.3, a sentence in shot 03's Seen line, one new row in §21; 855 lines. Lane B, measuring only: contrast of the line's white against §17's 4.5:1, the ground told from the line by a scratch still without the line: 16.81:1 at the lightest ground beside the ink (`#1f1d1a`, a grid crossing), 16.43:1 under the ink, 19.90:1 at the darkest, 14.57:1 at the frame's lightest ground (`#302817`, x 1387, y 204, a grid crossing), 16.11:1 at the light's centre; hue: the amber light at 20–60°, the ground's own blue at 240°, and 6,611 pixels at the light's rim at 270° or 0°, all at the floor of 2 levels; both pass. Checked by the main conversation: lane A's text read and its sums done again; five of lane B's pixels read again and the frame's lightest ground searched again; no file changed by lane B's round, `shot03.png` still `aa3c1e62`, scratch folders gone, nothing in the background. Film checklist: two items done; six new (lane A: §9.5's lightest ground counts the grid; the rim's pixels; shot 04's fragments at 40%; lane B: what the blur leaves, measured after step 2b; and steps 2b and 2c, step 2 being cut before it is taken into 2a the question, 2b the fragments, 2c the label row); 197 of 396 (phase 4 80 of 152, phase 5 68 of 84). The suite was not run again: no code changed since row 116. Next, when the owner says so: lane A, how the label's dot and the waveform dim; lane B, step 2a | 817 | not committed |
| 119 | 2026-11-30 | Launch film: the label row steps back with the question in shot 03, and the question built behind the line (styleframe 03 step 2a) | At the owner's word ("how the labels.dot and waveform.dim are going to be assigned to lane A, and step 2A is going to lane B"): one task each, to the same two agents. Lane A, brief only: the label `CLIENT · LIVE CALL`, its dot with the glow and the flat waveform go with the question as one group, to 30% of what they have in shot 02 and blurred by 6 px; by calculation the dot is a soft amber spot about 36 px across (`#2a220e`, 1.24:1), the waveform a band at 1.03:1, the label a band with no letters; the reasons in a new paragraph of §9.3 (the block is one; the client's turn is what has been; the counter stays the one amber focal point); a sentence in §9.1's row `Amber`, §9.5's sentence, shot 03's Seen and Motion lines, one new row in §21; 858 lines. Lane B, code: `BehindLine` (one group, `opacity` 0.3 and `filter: blur(6px)`) and `BEHIND_LINE` in the tokens; `Opening`'s label optional, its row keeping its room; the question's words in the new `opening/words.ts`, shared by the stills of shots 02 and 03; `shot03.png` is now `613ccb5aad579e8c90bc271e3b50823cc48ed668`, the same on three renders; the other six stills byte-identical; the question's ink where shot 02 has it (x 436–1491, y 433–671 by a scratch render); the line's white pixels the same set. Checked by the main conversation: lane A's text read and its sums done again; lane B's diff read, four files and one new; lint, the suite and the seven stills run again; pixels of the ground and the line read again; the still looked at, the question grey and soft and still read; caches deleted, nothing in the background. Film checklist: two items done; six new (lane A: one group or each thing at 30%; the question still read at 30% and 6 px; the dim's curve; whether the label's dot pulses; lane B: the other words into `words.ts`; the label row measured after step 2c); step 2c is ready and goes before 2b, which waits for lane A; 199 of 402 (phase 4 81 of 156, phase 5 69 of 86). Next, when the owner says so: lane A, one group at 30% or each thing; lane B, step 2c, the label row | 817 | not committed |
| 120 | 2026-11-30 | Launch film: what is behind shot 03's line is one group, and the label row built in it (styleframe 03 step 2c) | At the owner's word ("one dimmed group, or each thing is going to Lane A, and Step 2C is going to Lane B"): one task each, to the same two agents. Lane A, brief only: what is behind the line is one group, T1's block and the three fragments at full strength inside it, the group at `opacity` 0.3 with one `blur(6px)`; a fragment has `opacity` 1 inside it and not shot 02's 0.8, so it ends at 30% and not 24%; at 1.0 s the choice changes no pixel, nothing overlapping or within 18 px (53 px, 101 px, 134 px, 145 px, 206 px, by calculation); a new paragraph in §9.3, a clause in shot 03's Motion line, one new row in §21; 861 lines. Lane B, code: `Styleframe03.tsx` gives `Opening` the label inside `BehindLine`; `LABEL` moved to `opening/words.ts`; nothing else touched; `shot03.png` is now `46b993f513af69f6259d7047ae3e5df813d24d2b`, the same on three renders; the other six stills byte-identical; 13,190 pixels changed, all in x 705–1203, y 341–383; the row's ink where shot 02 has it. On the still the dot is a soft amber spot (`#2c230e` at its lightest), the waveform next to nothing, and the label a row of faint smudges, one to a letter, where §9.3 has a band. Checked by the main conversation: lane A's text read, the tab's corners and three distances summed again; lane B's diff read; lint, the suite and the seven stills run again; pixels read again and the row looked at enlarged; caches deleted, nothing in the background. Film checklist: two items done; four new (lane A: the label as letter-smudges; a fragment's passage from 0.8 to 1; whether the fragments float in shot 03; lane B: `Opening`'s optional label has no user); step 2b is ready; 201 of 406 (phase 4 82 of 159, phase 5 70 of 87). Next, when the owner says so: lane A, whether the question may still be read at 30% and 6 px; lane B, step 2b, the three fragments | 817 | not committed |
| 121 | 2026-11-30 | Launch film: the question in shot 03 is still read and meant to be, and the three fragments built behind the line (styleframe 03 step 2b) | At the owner's word ("whether the question may stay readable is going to be assigned to Lane A and Step 2B is going to be assigned to Lane B"): one task each, to the same two agents. Lane A, brief only: the question at 30% and 6 px can still be read, and that is meant: it has stepped back and is still known, neither texture nor a text the frame gives to be read (it was whole for 4.0 s in shots 01 and 02, where §10.5 asks 2.3 s); the line answers it and shot 14 rests on its words; the 30% and 6 px stand and the still stands; the figures are the main conversation's count of a few pixels (the question's lightest about 2.5:1 and 2.6:1 over its ground, the line's white 6.7:1 and 7.2:1 over it); two faults named; a new paragraph in §9.3, a sentence in shot 03's Seen line, one new row in §21; 864 lines. Lane B, code: the tab and the two notes inside `BehindLine` before `Opening`, at shot 02's places and turns, at `FRAGMENT_STRENGTH.shot03` (1); their words moved to `opening/words.ts`; two comment lines in `Fragments.tsx`; `shot03.png` is now `cc5232dfe7e2ce869565a77b8912d22c15709a77`, the same on three renders; the other six stills byte-identical; pixels changed in the three fragments' boxes only, 24 levels at the most; no line and no ridge; the words are bands with a word's rhythm. Checked by the main conversation: lane A's text read; lane B's diff read; lint, the suite and the seven stills run again; pixels read again and the three patches looked at; caches deleted, nothing in the background. Film checklist: two items done; one new (lane A: the fragments' words keep a word's shape); notes on six open items; step 3 sized as one build and ready; 203 of 407 (phase 4 83 of 160, phase 5 71 of 87). Next, when the owner says so: lane A, the label as letter-smudges; lane B, step 3, the `You:` row and the counter | 817 | not committed |
| 122 | 2026-11-30 | The chat in checkout `alfred-video-v-lab` wrapped up (no code changed) | At the owner's request ("wrap up the chat. If there is any automation or scheduled task, then just delete them ... If there are any promises left unfulfilled, then fulfill them right away"). Rows 115 to 122 are this checkout's. Automations: none was made in this chat, and none is listed for it, so nothing was deleted. Promises: none is open. The Next lists were information and nothing in them was started unasked. Every point the two agents reported in the six rounds has its line in the film checklist. Run once more: 817 tests passed; lint clean; `npm run styleframes` wrote seven stills with the recorded sha1s, `shot02.png` `27b5b32b`, `shot03.png` `cc5232df`, `shot06.png` `8f8a23c3`, baseline `7959013c`, `shot07.png` `f3092eeb`, `shot08.png` `12f273e2`, `shot11.png` `d5fbe932`; the rough cut was rendered at the setup only (`52f3b022`) and nothing it is made of has changed since. Scratch folders and the bundle cache deleted. Documents against the code: the film checklist's counts add up, 203 done and 204 open of 407 (phase 4 83 of 160, phase 5 71 of 87), by the items and by the table; its tables say seven stills and `cc5232df`; the brief has 864 lines; `PREFERENCES.md` has 67 and was not edited in this chat. Shot 03's still as it stands: the ground, the line in the brief's box, and behind it in one group at 0.3 and 6 px the label row, the question and the three fragments; the `You:` row and the counter are not in it yet (step 3). Where the still and the brief differ, each with its open item: §9.3 has the blurred label and the fragments' words as bands with no letter, and the still shows letter-smudges and bands with a word's rhythm; §9.3's ink figures for the line (y 621, lowercase 530–597) against the measured 620 and 529–596; §9.5's lightest ground against the grid crossing `#302817`. Uncommitted on `fad4f07`, ten files: `PROJECT_JOURNAL.md`, both checklists, the brief; `saas-video/src/styleframes/Styleframe02.tsx`, `Styleframe03.tsx`, `opening/Fragments.tsx`, `opening/Opening.tsx`, `opening/tokens.ts`, and the new `opening/words.ts`. A new checkout has none of it unless the owner commits and syncs. Background, this chat only: no routine, no background task or monitor, no cron line for this folder, no process of this checkout but the chat itself; the two agents, `lane-a-brief` and `lane-b-code`, are finished and idle. Waiting for the owner: the commit; and whether "staging" stands as a kind of entry in the claims register (§6), asked once in checkout `alfred-video-v-work` and not asked again. Next, when the owner says so: lane A, the label as letter-smudges, with the fragments' words; lane B, styleframe 03 step 3, the `You:` row and the counter, then step 4 | 817 | not committed |

## 2026-11-28 — Launch film: D10 step 3c, and the baseline compared with the brief (no code changed)

- **A correction from the owner:** two rounds had started four agents, a new pair each time. The owner's limit is two agents in all. From this round the same two are reused and given their next item; the other two are finished and not used again.
- **3c, lane A:** section 14 of the brief. The social cut shows Quote before Hold: shot 09 for 4.5 s, then shot 10 with the end of 11 for 6.5 s, the total still 30 s. The teaser's close-up is shot 11. The stills are shot 09 at 4.5 s (inside the 3.8–5.3 s hold) and shot 11 at 1.3 s.
- **Styleframe step 2, lane B:** the baseline still read against shot 07, sections 6, 9 and 17 of the brief, and the application. Nine differences, all in the panel, written as a table into the film's checklist: the status row, the timer, the target badge's wording, a faded cue glow, leverage content that belongs to shot 08, the tilt, type sizes and weights, tab contrast (3.84:1 against 4.5:1), five colors outside the palette. Measured from the code and by decoding the PNG.
- **What followed from it:** step 3 (caption column) is closed with nothing to change, checked in `src/Captions.tsx`. Step 4 was too large for one turn and is now four items: a static rebuild of the still, then content, state and tilt, then type and color.
- **For the owner, recorded in the checklist:** the brief shortens four of the application's strings (the cue's ending, the leverage line, `● Listening`, `Negotiation •`); the 28 px reading rule can mean font size or glyph height; two small errors in the brief (`STATUS` should be `STATE_VIEWS`; the 45 s version in D7 comes to 50 s).
- **State:** 56 of 180. Next: lane A, step 3d (reasons to believe); lane B, styleframe 07 step 4a.
- **Not run:** pytest and the video's lint; no code changed in this round.

## 2026-11-28 — Launch film: D10 step 3b, and a way to render styleframes

- **Split first:** the first styleframe (layout T2, shot 07 at 3.8 s) became five items in the film's checklist: tooling and a baseline, a comparison with the brief, the caption column, the panel, the final still. The checklist now has 176 items.
- **3b, lane A:** section 13.3 of the brief. Row 09 is "the chip or segment being pressed" then "the range"; row 10 the lever and the rolling price; row 11 the gap between knob and floor, then the `$1,000 above your floor` figure. The old second look for the close-up, "the badge", named the `ABOVE FLOOR` badge that left in version 1.1. Row 12 unchanged.
- **Styleframe step 1, lane B:** `src/styleframes/Styleframes.tsx` registers still compositions in a Studio folder; `src/styleframes/Styleframe07Baseline.tsx` holds the rough cut at frame 396 with `<Freeze>`; `scripts/render-styleframes.mjs` renders every listed id to `out/styleframes/`; `package.json` gains `npm run styleframes`; `src/Root.tsx` adds the folder beside `AlfredPromo`.
- **Two things learned:** frame 396 and not 420, because the cursor fades in from 396 and the caption starts to leave at 436. And Remotion's `<Still>` cannot hold the rough cut: it forces one frame at 1 fps, the springs and the closing fade read both, and the picture comes out black; a `<Composition>` with the film's own length and rate is used.
- **Checked:** `npm run styleframes` wrote a 1920×1080 PNG, looked at in the main conversation (caption left, open panel right, cue complete, leverage card present); `npm run lint` clean; `AlfredPromo` frame 420 has the same sha256 before and after.
- **Not checked:** the application's pytest suite was not run; no Python changed and this checkout has no `.venv`. npm wrote its debug logs to `~/.npm/_logs`, outside the repository; `TMPDIR` does not move them.
- **State:** 53 of 176. Next: lane A, step 3c (cut-downs); lane B, styleframe 07 step 2 (compare the baseline with the brief).

## 2026-11-28 — Launch film: D10 steps 3a and 4a, done by two agents (no code changed)

- **How the work was shared:** the owner asked for two agents, one task each at a time. D10 steps 3 and 4 were split into six items (3a–3d, 4a, 4b). Lane A edits only the brief, lane B only the film's checklist, so the two never write the same file; the main conversation ticks the items and writes this journal.
- **3a, lane A:** section 6 of the brief. The quote row is now $8,000 – $10,400, then $13,000 – $16,900, then $16,250 – $21,125 with `Build $16,250`, no retainer and no support figure. A new row covers the live prices $18,500, $16,000 and $15,000, +$600 ARR, conceded $3,500 and $1,000 above the floor; the target row gains the maximum concession; the toast row names the film's exact toast. Figures taken from `quote()` and `negotiate()` run by the agent; the diff touches section 6 only.
- **4a, lane B:** in `saas-video/TODO_CHECKLIST.md`, the margin close-up styleframe is shot 11, phase 8 lists 09 Quote, 10 Hold, 11 Hold close, and improvement I8 points to shot 11. A search of the file found no other reference in the old numbering.
- **Found on the way, not fixed:** the application prints `+ $600 ARR` and `Conceded -$3,500`; the brief's shots write them without the space and the minus. The Deals form also shows `Send SOW with $18.5k Anchor` and `75% - In Negotiation`, unlisted in the claims register. Added to the film's checklist as one item.
- **State:** 51 of 172 items. Next: lane A, step 3b (attention map); lane B, phase 5's first styleframe, to be split into small items first.
- **Not run:** pytest and the video's lint, because only Markdown changed.

## 2026-11-28 — Launch film: D10 step 2, the script lines swapped (no code changed)

- **What:** in section 12 of the brief, V5 is now the quoter line, "Need a number? Services, timeline. The range is already there." (10 words, 4.0 s in the 5.5 s window 0:26.5–0:32.0, 73% fill), and V6 the negotiation line, wording unchanged (12 words, 4.8 s in the 7.5 s window 0:32.5–0:40.0, 64% fill). Both are under the 90% limit. The eyebrows are `02 SMART QUOTER` and `03 NEGOTIATION`.
- **Why the quoter line changed:** the quote is now made without a retainer, so "retainer" left the line. The negotiation line needed no change; "When they push on price" reads better after a quote than before one.
- **Totals:** 92 words (was 93), still about 37 seconds of speech. "Your floor holds." stays the sentence held for the close-up, now shot 11, so the note under the table names V4 and V6.
- **Also:** shots 09 and 10 quote their lines again; the temporary note above the script table is gone.
- **Left for steps 3 and 4:** the claims register, the attention map, the cut-downs, the reasons to believe in section 5, the shot numbers in the film's checklist, the version mark.
- **Not run:** pytest and the video's lint, because only Markdown changed.

## 2026-11-28 — Launch film: D10 step 1, the shots reordered (no code changed)

- **What:** in `saas-video/CREATIVE_BRIEF_AND_STORYBOARD.md`, shot 09 is now Quote (0:26.0–0:32.0), shot 10 Hold (0:32.0–0:37.0), shot 11 Hold close (0:37.0–0:40.0); shot 12 Save keeps its time. The fifteen shots still sum to 60.0 s on the 0.5 s grid (checked by script: lengths, frames and joins).
- **The story of the numbers:** three presses give $8,000 – $10,400, $13,000 – $16,900 and $16,250 – $21,125 with `Build $16,250` and no retainer; the pane then scrolls back to the margin card at $18,500, inside that range; the levers take it to $16,000 and $15,000, the third adds `+$600 ARR`; the deal is saved at $15,000. Every figure re-run through `quote()` and `negotiate()`.
- **Changes that follow from the order:** the tab press moves to the Quote shot, which shows the target for a moment before scrolling to the quoter; the Save shot is reached by pressing the `Deals CRM` tab, not `Log Deal to CRM & Pipeline` (the form's value follows the negotiation either way, `_show_negotiated_value` in `ui/notch.py`); the one allowed overlap of two large moves is gone, so the "one mover" criterion in section 17 has no exception. Shot numbers in sections 11.2, 17 and 18 updated.
- **Left for steps 2–4:** script lines V5 and V6 and the eyebrow numbers in section 12, the claims register, the attention map, the cut-downs, the reasons to believe in section 5, the shot numbers in the film's checklist, and the version mark. The brief says so at its head and above the script table.
- **For the owner:** the quote selects `FastAPI backend` and `Web application`, yet the first lever drops the 3D modeler. `FastAPI backend` with `3D rendering` gives the same range. Not changed; noted in the film's checklist.
- **Not run:** pytest and the video's lint, because only Markdown changed.

## 2026-11-28 — Guide to watching the video (no code changed)

- **Why:** the owner asked for a manual on how a viewer or a developer watches the video. The video's `README.md` had four command lines and nothing for someone who only wants to see it.
- **What:** `saas-video/HOW_TO_WATCH.md`, linked from that README: what exists to watch (rough cut v0.1 only), requirements, the render-and-open path, the Studio preview, single frames with a table of where each beat starts, what not to mistake for final, and a short troubleshooting table.
- **Checked in this checkout, which had no `node_modules` or `out/`:** `npm i`, `npm run render` (39.0 s, 1920×1080, 30 fps, H.264 with AAC, 17.6 MB), the Studio answering on its port, and a still of frame 320.
- **Not checked:** the Windows and Linux open commands, the silent render, and the no-network failure described in the troubleshooting table. Pytest and the video's lint were not run, because only Markdown changed; this checkout has no `.venv`.

## 2026-11-28 — Launch film: owner decisions settled (no code changed)

- **What:** the owner accepted the default for each of D1–D9 (no call to action, muted-first, temp music replaced in phase 9, platform claims held, build now and publish after a real call, 60 fps, 60 s, Inter and JetBrains Mono, deliverables A, D and E first) and the recommendation for D10. Review 2 is given, so phases 5–12 may start.
- **D10:** the Quote shot moves before the Hold shots and is quoted without a retainer. `quote()` for FastAPI backend and Web application at 4–6 weeks gives $16,250 – $21,125, so the $18,500 target sits inside the range; the scope and logo levers trade it to $15,000, which is the deal saved; the retainer arrives as the third lever. Figures re-derived from `core/quoter.py` by hand.
- **Recorded in:** `saas-video/TODO_CHECKLIST.md` (D1–D10 and Review 2 ticked, 47 of 167 items done) and section 18 of the brief. The brief's script and storyboard still show Hold before Quote; four steps in the checklist's phase 4 write the change in as version 1.2.
- **Left open:** Review 1 (proposition and audience) was not asked separately. Rough-cut findings F1–F16 and improvements I1–I18 are untouched; I4 is no longer blocked.
- **Not run:** pytest and the video's lint, because only Markdown changed; this checkout has no `.venv` and no `node_modules`.

## 2026-11-27 — Improvements for the rough cut recorded (no code changed)

- **What:** 18 improvements to the 39-second cut, I1–I18, written into `saas-video/TODO_CHECKLIST.md` in order of impact: true to the application, readable, stronger story, smoother motion, sound.
- **How they connect:** 10 of them close 11 findings from the check (F1–F7, F9, F10, F12, F13); the other 8 are parts of the 60-second plan brought forward or owner decisions (D2, D3, D6). I4 waits on decision D10.
- **Not covered by any of them:** F8, F11 and F14–F16.
- **State:** none started; the owner picks.

## 2026-11-27 — Check of the video project for bugs and errors (no source code changed)

- **Result:** nothing stops the film from rendering or playing. `npm run lint` is clean and the application's suite passes (817 tests, 8.5 s) in a new `.venv` at the repo root; this checkout had none before.
- **Rough cut v0.1:** 16 findings, 3 medium and 13 low, listed as F1–F16 in `saas-video/TODO_CHECKLIST.md` and not fixed. The medium ones: a deal list in the Deals pane that the application does not have; three lines on screen for under a second; and numbers that contradict each other as a story ($15,000 traded, $19,500 – $25,350 quoted, $15,000 saved).
- **The brief:** 8 errors, found by reading every label against `ui/tabs.py` and `ui/notch.py`. Seven are corrected in version 1.1 (its section 21): the invented deal list and `ABOVE FLOOR` badge are out, the save is confirmed by the application's real toast, and ⌘K is limited to the active window. The eighth, the contradicting numbers, is decision D10 and needs the owner.
- **How:** 80 frames on five contact sheets covering every transition; every on-screen string searched for in the application and the mockup; the file probed (H.264 High, yuv420p, BT.709, 1170 frames, index at the front); the soundtrack measured from the file.
- **A measurement that misled, and its correction:** the first audio pass resampled to 16 kHz mono and showed the clicks as buried under the music. Measured again at 48 kHz stereo they stand about 9 times above the surrounding level. The first reading was the resampling, not the mix. What is true: the effect files start with 120 to 150 ms of silence, so each sound lands a little late (F13).
- **Not checked:** nobody has watched or listened to the film; loudness in LUFS (the bundled ffmpeg lacks the filter; the level in F12 is an estimate from RMS).

## 2026-11-27 — Launch film planned: brief, script and storyboard (no code changed)

- **What:** `saas-video/CREATIVE_BRIEF_AND_STORYBOARD.md` (the plan for a 60-second, 60 fps launch film, working title "The Beat") and `saas-video/TODO_CHECKLIST.md` (127 items across 13 phases, 35 done, all of them planning or the earlier rough cut). No source file changed; the 39-second render is now called rough cut v0.1.
- **The idea:** the film opens inside the pause after "what would this cost us?", drops the pill in at 0:08 and never cuts away from it, shows three proofs (hear, hold, quote), and ends by replaying the opening question, answered.
- **Decisions the plan makes:** a claims register that gates every word on screen; time in seconds on a 0.5 s grid at 120 BPM; motion tokens (springs by duration and bounce, three curves); a reading-time rule; muted-first with optional voiceover (93 words).
- **What reading the code changed:** the idle pill reads `LIVE COPILOT`, and `LISTENING` only after Start Listening (v0.1 joins a call in progress and never shows the press); no response time may be shown, because audio goes out in 5-second chunks; "on your machine" may be said of deals and quotes only, because audio goes to Groq; platform and screen-share claims are held until Windows is checked.
- **Researched online:** Apple's spring guidance, Material Design motion tokens, launch-film planning, interface-animation technique, video length, muted viewing, vertical safe zones. Listed in the brief, section 20.
- **Open:** Reviews 1 and 2 by the owner, and nine decisions (call to action, voiceover, music licence, frame rate and others), each with a default.

## 2026-11-27 — Promo video in `saas-video/` (no application code changed)

- **What:** a 39-second, 1920×1080, 30 fps product video, rendered to `saas-video/out/alfred-promo.mp4` (17.5 MB, H.264 + AAC). Seven beats: the client's price question, the pill and wordmark, live copilot, trade levers, Smart Quoter, saving a deal, end card.
- **How:** a Remotion (React) project scaffolded with `create-video`; the notch is rebuilt in code and morphs from pill to panel. Built following the Remotion agent skills (`remotion-dev/skills`) and the storyboard advice in `akcodez/promo-video-skill`.
- **Truth to the app:** prices, levers and the quote formula are the ones in `core/quoter.py`; labels follow `ui/tabs.py`; colors follow `ui/theme.py`. The video claims nothing the app does not do: microphone only, a local database, no system audio, no cloud sync.
- **Checked:** `npm run lint` (eslint and tsc) clean; 13 still frames read by eye across every beat; the rendered file probed for length, streams and a non-silent, unclipped audio track.
- **Not checked:** the video was not watched or listened to end to end by a person. pytest was not run: no Python file changed and this checkout has no environment with pytest.
- **Open:** the music file has no stated license (checklist §5).

## 2026-11-27 — The model's price is a suggestion the owner can use (owner decision; replaces the "never displayed" step)

### A short answer read as a choice, and corrected

The entry below records that the owner's "okay go on" was taken as agreement to never display the model's figure. It was not agreement. The owner's next message asked to keep the other option if possible and to discuss first: the model is smart, it can judge a price where a static table cannot, and is the project not using retrieval over the agency's habits, so that it learns and prices better?

Nothing was edited in that turn. The answer given, from the code:

- **There is no retrieval yet.** `build_system_prompt()` pastes every `*.md` file in `context/` whole into the prompt, once, at launch. `context/context.md` is sample data with one fixed target ($18,500) and one floor ($14,000). No past deal and no meeting summary is given to the model, and nothing carries over from one call to the next. Those are open items in §2.8.
- **The caution was never about the model being weak.** It reads what the client says. "Our budget is nine thousand" can become the number on the owner's pill in the middle of a sentence.
- **A third design keeps the judgement and the control:** show the model's figure as its own labelled suggestion beside the agency's target when it is at or above the floor, and let one click make it the target.

The owner chose that design ("ur suggestion"). The standing pricing rule in the checklist was rewritten to match, with the old wording kept beside it.

### Step 3: the suggestion is shown, and moves nothing

`CopilotTab.set_suggestion()` (`ui/tabs.py`) puts "AI suggests $21k" in a neutral badge to the left of the green target badge. `apply_advice()` (`ui/notch.py`) shows it when the model's figure is at or above the floor and differs from the current target; hides it when the next advice has no figure; and refuses a figure below the floor exactly as before (toast, log line, no badge). The pill, the target badge and the matrix do not move.

| Decision | Chosen | Rejected | Why |
| :--- | :--- | :--- | :--- |
| How it looks | A neutral badge that names its source | The same green badge with a new number | Two numbers must not be confusable in a glance: green is the agency's, grey is the model's |
| How long it lasts | As long as the advice it came with | Until replaced | A figure from three exchanges ago beside a new cue would look as if it belonged to it |
| The same figure as the target | Not shown | Shown | There is nothing to suggest |
| The collapsed pill | Unchanged | A second figure on the pill | 380 pixels, read at a glance; the pill shows the target that is in force. Listed as not done |

All 10 tests failed first. Suite 809 passed. An offscreen render was looked at before going on.

### Step 4: Use

A `Use` button beside the suggestion calls `use_suggested_target()`. `NegotiationTab` now holds its target (`set_target()`), and `recalculate()` passes it to `quoter.negotiate()`, which always took a target and was only ever given the default. From that one call the matrix's target, the live quote and, through the existing `negotiation_changed` signal, the deal value follow; the window then sets the pill and the badge, hides the suggestion and says "Target set to $21,000". The floor does not move, so the margin warning still fires if the levers take an applied target under it.

**A new meeting goes back to the agency's target.** A target applied for one client must not be where the next client's quote starts, and there is no other control to change it back. That reset rewrites the deal value, which exposed an ordering problem with the fix made earlier today: the "is this form still the saved deal" check has to be made before the target is reset, or a saved form whose value has just been rewritten no longer matches and is carried over. `_start_clean()` now does the three resets in a fixed order (decide, reset the target, reset or restore the form, clear the live view). A deal value the user typed ahead of the call is put back; one that only mirrored the matrix follows it.

**The first render showed a word, not a button.** With the "link" style `Use` looked like plain text beside the badges. It was changed to the compact button style used by Stop Listening and rendered again. That made the row 6 pixels taller, so `set_suggestion()` now announces a content change and a test checks the panel's height with and without the button; with the announcement removed that test fails.

**Tests.** 8 more, 7 failing first: the button present only with a suggestion; one click moving all five places and nothing moving before it; levers trading from the applied target; the applied target becoming what later suggestions are compared with; a forced figure under the floor not applied; a new meeting back at the agency's target; a typed deal value surviving that; the panel's size. Removed in turn: the floor check in `use_suggested_target()` (1 fails), the target reset (2), the "typed" test (1), the refusal's `target = None` (4), the content-change announcement (1). Suite 817 passed. `main.py` started and quit with exit code 0.

### What this does not do

- It does not make the model's price better. With the sample context it will mostly return $18,500. The improvement the owner is after needs the agency's real numbers in `context/`, past deals with their outcomes, saved meeting summaries and retrieval over them: §2.8, all open.
- The system prompt still says to take prices only from the agency context. That is still right; a suggestion should be grounded in it.
- The suggestion is not on the collapsed pill.

### Status at the end of the session

- **Suite:** 817 passed, 0 failed, 0 skipped in about 8 seconds, offline.
- **Code changed in this entry:** `ui/notch.py` +20 net, `ui/tabs.py` +23 −2; `tests/test_target_guard.py` rewritten (8 to 18 tests).
- **Checklist totals:** 211 done and 164 open, of 375 (one new done line in §1.3). §4.1 stays at 6 of 22 fixed.
- **Decision recorded:** the pricing rule under "Standing project decisions", revised by the owner.
- **Not committed:** today's seven entries in this checkout, on top of `686eb20`.
- **Not verified:** unchanged; how the suggestion row looks on a real display.
- **Nothing left running:** no background task, routine or agent. Checked again at the owner's request after this entry: no background task or monitor in this chat, no routine in this chat or in the account, no agent, and no ALFRED or pytest process alive. Nothing had to be stopped or deleted; two smoke runs and one earlier install were the only background commands of the day and each had already exited.

## 2026-11-27 — One target everywhere, and a meeting that always gets its end (checklist §4.1 medium, both closed)

The owner said go on. The two second steps were taken in order.

### 1. The pill and the badge always show the matrix's target (model-target finding, step 2 of 2)

**The decision, and how it was reached.** Step 1 left a question for the owner: let a model target at or above the floor move the matrix, or never display a model figure. The last reply recommended the second and gave the reason, the standing decision that no price is ever invented by the model. The owner's answer was "okay go on". That is taken as agreement, the reply said so before any code was changed, and the change is one line to reverse (pass `target` to `set_cue` again in `apply_advice`). It is recorded here as assumed and not as stated.

**The fix** (`ui/notch.py`, net +1). `apply_advice()` calls `set_cue()` without a target. The pill, the cue badge, the Negotiation tab's "QUOTE TARGET" and the deal value now all come from `core/quoter.py`. A model figure under the floor still produces the toast and the log line from step 1: the figure is not shown, but the cue beside it may have been written around it, and the owner should know.

**What it costs.** The model's anchor price is no longer visible anywhere. The prompt still asks for it, and it now only feeds the below-floor warning. If the model's anchor is wanted on screen later, it needs its own label that does not look like the agency's target.

**Tests.** `tests/test_target_guard.py` went from 7 to 8: three targets at or above the floor, up to the parser's limit of 10,000,000, leave both badges at $18.5k; pill, badge and matrix show one figure. Four failed first; passing the target on again fails all 8. Two existing tests described the old behaviour: `test_apply_advice_drives_all_four_setters` looked for the model's "20" on the badge and now looks for the matrix's "18.5", and the "last client's secrets" in `tests/test_new_meeting_clean.py` lost their target, which can no longer be on screen. Suite 803 passed.

### 2. A meeting whose end could not be written is ended later (database-write finding, step 2 of 2)

**The bug.** `Session._finish()` tried `end_meeting` once. With the database locked at that moment, the meeting row kept an empty `ended_at` for ever; the error toast was the only trace.

**The fix** (`core/session.py` +23, `core/store.py` +3 −2). `_finish()` reads the wall clock before it tries. On failure it keeps the meeting id and that time in `_unended`. `_end_unended()` writes the kept ends, oldest first, and is called in three places: at the next `start()`, at the start of the next `_finish()`, and in a waiting `stop()` on a session that is not running, which is the call `main()` makes at quit. `Store.end_meeting()` takes an optional `ended_at`; its `WHERE ended_at IS NULL` already made the first end win.

| Decision | Chosen | Rejected | Why |
| :--- | :--- | :--- | :--- |
| When to retry | At the next start, stop and quit | A timer, or a loop with sleeps | A locked database is locked for longer than a sleep is worth, and SQLite has already waited 5 seconds inside the call. The next user action is a natural later moment and needs no thread |
| The end time | The time the meeting really ended, kept with the id | The time of the retry | A meeting retried an hour later would look an hour longer |
| A retry that fails | Logged, kept on the list | Announced again | It was announced when it happened; a second toast at the start of the next meeting says nothing new |
| The lock | Its own small lock, inside which nothing else is taken | `_lock` | `_finish()` runs on a helper thread. Holding `_lock` across a database write there would freeze a Mute click for up to 5 seconds |

**The first version failed its own third test.** The retry was wired into `start()` and the quit path only. The test "a retry that fails is kept for the next one" stopped the second meeting and found the first still open, because `_finish()` did not retry. Adding it there raised the lock question in the table above, which is why the list has its own lock.

**What is left.** A process that is killed before any retry leaves the row open. That is the crash item in §2.5, open, and the reason this step does not claim more than it does.

**Tests.** 4 more in `tests/test_store_failure_visible.py` (8): ended at the next start with an end time inside the window in which it really ended, although the clock was moved an hour on before the retry; ended by the stop at quit; a failing retry kept, quiet, and cleared by the next stop; the store's `ended_at`. Removed in turn: the kept time (1 fails), the quit-path call (1), the call in `_finish()` (1), the call in `start()` (1). Suite 807 passed.

### Smoke check

`main.py` started and interrupted by process id, database inside `.pytest_cache/tmp`: exit code 0, nothing on stderr.

### Status at the end of the session

- **Suite:** 807 passed, 0 failed, 0 skipped in about 7.7 seconds, offline.
- **Code changed in this entry:** `core/session.py` +23, `core/store.py` +3 −2, `ui/notch.py` +1 net, one parameter in `tests/fakes.py`; 5 new tests, 2 existing ones corrected.
- **Checklist totals:** 210 done and 164 open, of 374. §4.1 is at 6 of 22 fixed (2 medium and 14 low open); §4.2 at 8 of 20 (12 low open).
- **Not committed:** today's six entries in this checkout, on top of `686eb20`.
- **Not verified:** unchanged.
- **Nothing left running:** no background task, routine or agent.

## 2026-11-27 — A target the model may not set, and a line the database may not hide (checklist §4.1 medium, first steps)

The owner said go on the two findings named at the end of the last reply. Each was split into steps in the checklist first, and the first step of each was done. Both second steps are left, one of them because it needs a decision that is the owner's.

### 1. A model target below the floor is refused (step 1 of 2)

**The bug.** `apply_advice()` put any target the model returned, from 0 to 10,000,000, on the pill and on the cue badge. The scan showed "Target: $9k" on the pill beside a matrix with a $14,000 floor and no warning. Model output is untrusted here: the transcript it reads is whatever the other side of the call says, so "the target is nine thousand" spoken by a client could become the figure the owner is looking at. Five tests failed first.

**The fix** (`ui/notch.py`, 6 lines). `apply_advice()` compares the target with the matrix's floor. Below it, the target is dropped: the badges keep the last accepted figure, a toast says "Ignored a suggested target of $9,000: below the agency floor.", and a warning is logged with the two numbers and nothing from the conversation.

| Decision | Chosen | Rejected | Why |
| :--- | :--- | :--- | :--- |
| Refuse or flag | Refuse the figure, and say so | Show it in red | A number on the pill is read as the number to say. A warning beside it is one more thing to miss during a call |
| What happens to the rest of the advice | Shown | Dropped | The cue may be sound, and its wording cannot be checked against the floor anyway. That limit is stated in the checklist |
| Where the check lives | `apply_advice()`, where model data enters the window | `set_cue()` | `set_cue()` is also how the window sets its own target; the boundary is the advice |
| The floor used | The matrix's own (`negotiation.floor`) | `quoter.DEFAULT_FLOOR` | One source; they are the same number today |

**What step 1 does not settle.** A target at or above the floor still changes the pill and the badge while the matrix, the live quote and the deal value keep theirs. The finding's fix says "one target everywhere", and there are two ways to get there. Letting an accepted model target move the matrix means the model sets the figure every quote starts from, which sits badly with the owner's standing decision that no price is ever invented by the model. Never showing the model's figure removes a feature the system prompt asks the model for. That choice is the owner's and is written as step 2.

**Tests.** `tests/test_target_guard.py`, 7. `<=` in place of `<` fails the at-the-floor case; treating 0 as "no target" fails the zero case. One of yesterday's tests used a $9k target as the last client's "secret" and was moved to $21k.

### 2. A database write that fails no longer hides the line (step 1 of 2)

**The bug.** `Session._process()` wrote the transcript line before showing it. With the database locked or the disk full the write raised, the line never reached the screen and no advice was asked for, although the audio had already been sent to Groq. Three tests failed first.

**The fix** (`core/session.py`, +20 −7). Both writes go through `_store()`, which catches the failure, reports it through `_report()` and returns False. The call goes on: the line is added to the conversation, shown, advised on, and the advice shown. `_process()` returns whether every write worked.

**The part that took a second look.** The first run of the new window test failed: the pill went red and at once green again. Two rules written earlier today collided with the new behaviour. `step()` announced "recovered" after any `_process()` that returned, and the window cleared its mark on any transcript or advice; both assumed that a line on screen means the call worked. Now a line can be on screen and the write behind it failed. So `step()` announces recovery only when `_process()` says every write worked, and the window clears the mark on "recovered" alone. The session is the only place that knows, and the window no longer guesses. The test that said a transcript clears the mark was replaced by one that says it does not.

| Decision | Chosen | Rejected | Why |
| :--- | :--- | :--- | :--- |
| Show first or store first | Store first, and show even if it fails | Show first, store after | The order on screen and in the record stays the same as before; only the failure path changed |
| How the failure is reported | `_report()`, as any failed call | Only an error event | The back-off and the failure mark come with it, so a failing database is visible on the pill for as long as it fails |
| The unsaved line | Kept in the conversation given to the advisor | Left out | The advice should be about what was said, not about what was stored |

**What is lost, plainly.** The line or the advice is missing from the database. Nothing retries the write. And a failed `end_meeting` still leaves the meeting open: step 2.

**Tests.** `tests/test_store_failure_visible.py`, 4, with a real store whose method is made to raise "database is locked" once. Announcing recovery regardless fails 2; the old direct write fails 2.

### Smoke check

`main.py` started on the offscreen platform with the database inside `.pytest_cache/tmp` and interrupted by process id: exit code 0, nothing on stderr.

### Status at the end of the session

- **Suite:** 802 passed, 0 failed, 0 skipped in about 7.6 seconds, offline.
- **Code changed in this entry:** `core/session.py` +20 −7, `ui/notch.py` +6 −1 net; two new test files (11 tests), one test added and one replaced in `tests/test_call_failure_visible.py`, one value changed in `tests/test_new_meeting_clean.py`.
- **Checklist totals:** 208 done and 166 open, of 374 (the margin-guard item in §2.6 is done). §4.1 stays at 4 of 22 fixed: both findings are open with one step done.
- **Not committed:** today's five entries in this checkout, on top of `686eb20`.
- **Not verified:** unchanged. A really locked or full database was not produced; the tests make the store's method raise.
- **Nothing left running:** no background task, routine or agent.

## 2026-11-27 — One deal per form: the Save finding closed (checklist §4.2 medium, steps 2 and 3 of 3)

The owner said to go on. The two steps left under the Save finding were taken one after the other, each with its tests first and the whole suite after.

### Step 2: an unchanged form is saved once

**The bug.** Step 1 stopped a double-click. A second click a second later still wrote a second row, and the pipeline counted the deal twice. One test failed first.

**The plan changed on reading the code.** The checklist said step 2 "needs an update in `core/store.py`": update the row instead of inserting. But if the form has not changed, the row an update would write is the row already there, apart from its timestamp. So nothing is written at all, and the store is untouched.

**The fix** (`ui/notch.py`, 7 lines). `save_deal()` keeps `_saved_deal`, the form's values and the meeting id of the last deal it wrote. If the form and the meeting are both the same, it shows "Already saved · name · value" and returns. The values are remembered only after the store has returned, so a save that failed can be tried again.

| Decision | Chosen | Rejected | Cost |
| :--- | :--- | :--- | :--- |
| What "the same deal" means | The same five form values and the same meeting | The same name | Two deals for one client in one meeting stay possible, by changing any field |
| | | The same form in any meeting | The same placeholder form in two meetings is two real meetings |
| What a repeat does | Nothing, and says so | An `UPDATE` | None: the content is identical. The toast must differ from "Saved", or the user cannot tell |
| A corrected form | A new row | Updating the saved row | A typo fixed after saving leaves both rows. There is no list or edit screen yet (§1.5, open), so the window cannot ask which the user means. Accepted and written into the finding |

**Tests.** `tests/test_save_deal_once.py`, 7: the repeat from both buttons with one row, one `deal_saved` signal and the new toast; each of three fields changed; another meeting; a failed save; only the last save remembered. Comparing the form without the meeting fails 1, comparing the name alone fails 3, remembering before the write fails 1. One existing test, `test_each_save_emits_its_own_deal_id`, saved the same form twice and expected two rows: it described the bug. It now changes the name between the two saves. Suite 785 passed.

### Step 3: a saved form is not carried into the next meeting

**The bug.** After a meeting whose deal was saved, the form still held that client. "Save Deal" on the Live copilot tab of the next meeting stored it again, under the new meeting. Two tests failed first.

**The fix** (`ui/notch.py` 11 lines, `ui/tabs.py` 8). `start_listening()` calls `_drop_saved_deal_form()` beside `_clear_live_view()`, after the refusals and before `session.start()`. If the form still equals the last deal saved, `DealsTab.reset()` puts it back to what a first meeting shows: the session title, the negotiated value, an empty next action, the default probability and stage.

**The decision that mattered.** Resetting the form on every start would have been four lines shorter and would destroy what the user typed. Someone who fills in the next client's name before pressing Start Listening must not lose it, and neither must someone who typed a deal and has not saved it yet. So the form is reset only when it is provably the last meeting's saved deal. The cost: a form typed in the last meeting and never saved is still there in the next one, and can be saved under it. That is the user's own unsaved text, and losing it is the worse of the two.

**Tests.** 5 more: the form back to its fresh values; "Save Deal" in the next meeting storing nothing of the last client; an edited form kept; a never-saved form kept; a refused start keeping the form. Resetting unconditionally fails 2. Suite 790 passed.

### Smoke check

`main.py` started on the offscreen platform with the database inside `.pytest_cache/tmp`, interrupted by its process id after three seconds (lesson 117): exit code 0, nothing on stderr, nothing left running.

### Status at the end of the session

- **Suite:** 790 passed, 0 failed, 0 skipped in about 7.5 seconds, offline.
- **Code changed in this entry:** `ui/notch.py` +17 −1, `ui/tabs.py` +8; one new test file (12 tests), one existing test corrected.
- **Checklist totals:** 207 done and 167 open, of 374. §4.2 is at 8 of 20 fixed and has no medium finding left; §4.1 is at 4 of 22 with four medium findings open.
- **Not committed:** today's four entries in this checkout, on top of `686eb20`: `core/session.py`, `ui/bridge.py`, `ui/notch.py`, `ui/tabs.py`, `ui/widgets.py`, four new test files, three edited ones and the three living files.
- **Not verified:** unchanged (the manual double-click check, Windows, a real microphone, Groq).
- **Nothing left running:** no background task, routine or agent.

## 2026-11-27 — Follow-ups: the "recovered" event, and one deal per double-click

The owner asked for the next steps named at the end of the last reply to be carried out. There were three. Two could be done here and one cannot be done by an agent at all, so this entry is two small steps and one line that stays open.

### 1. Silence after a failed call no longer keeps "Error" on the pill (§4.1, the open line under the pill finding)

**The gap.** The window cleared its failure mark on a transcript or on advice. A call that works but hears no words sends neither, so one failed call followed by a quiet room left "Error" on the pill until someone spoke.

**The fix** (`core/session.py` 13 lines, `ui/bridge.py` 5, `ui/notch.py` 1). The session has a fifth event, `recovered`, with no arguments. `_report()` sets `_failing`; `step()` calls `_recovered(run)` after a `_process()` that did not raise, and that sends the event once and clears the flag. `start()` clears it too. The bridge carries it as a signal and the window's `_call_worked` is connected to it.

**Decisions.**

| Decision | Chosen | Rejected | Why |
| :--- | :--- | :--- | :--- |
| What to send | A new event, only after a failure, once | An event after every call that works | One event per five seconds for the whole meeting, crossing threads, to carry no news |
| | | Sending "state: listening" again | `_set_state()` sends only changes, by design; the state did not change |
| Where the flag lives | In the session, set and cleared under `_state_lock` | In the window alone | Only the session knows a silent call worked. The lock is the one `_report()` holds, so a failure and a recovery cannot interleave |
| What counts as "worked" | A `_process()` that returned, for the meeting still running | Any `step()` | A `step()` with no audio to send made no call; a call from an earlier meeting says nothing about this one (the same staleness test the transcript uses) |

**Tests.** 4 more in `tests/test_call_failure_visible.py` (13), all failing first: announced once and not twice; never without a failure and never without a call; not carried into a new meeting; and a real session in the window going red and back to green in silence. Removed in turn: the reset in `start()` (1 fails), the clearing in `_recovered()` (1), its condition (3), the connection in the window (1). Two existing tests named the old list of four events and were updated to five (`test_events_constant`, `test_bridge_exposes_the_five_signals`), and the test double gained the event. Suite 776 passed.

### 2. A double-click on Save stores one deal (§4.2 medium, step 1 of 3)

The Save finding has three parts, so it was split in the checklist before anything was written, and only the first was done. It is the part that the guard built an hour earlier already solves: `ClickGuard` on "Save Deal" and "Save to Deals Database & Pipeline" (`ui/tabs.py`, 2 lines). Two tests with a real store failed first with two rows and a pipeline count of 2. Suite 778 passed.

What this does not fix, and the checklist says so: a second click after the double-click interval still inserts a second row (step 2, which needs an update in the store), and the form of the last client can still be saved under a new meeting (step 3).

### 3. The manual double-click check

Not done and cannot be: it needs a person at a real mouse and trackpad on Windows and on a Mac display. The line is in §3 of the checklist with the exact things to press.

### Status at the end of the session

- **Suite:** 778 passed, 0 failed, 0 skipped in about 7.4 seconds, offline, run after each of the two changes.
- **Code changed in this entry:** `core/session.py` +13 −1, `ui/bridge.py` +5, `ui/notch.py` +1, `ui/tabs.py` +2; 6 new tests, 2 updated, one line in `tests/fakes.py`.
- **Checklist totals:** 206 done and 168 open, of 374; steps under a finding are not counted. §4.1 stays at 4 of 22 fixed, §4.2 at 7 of 20, with the Save finding at step 1 of 3.
- **Not committed:** this entry, the entry below and the setup entry, on top of `686eb20`.
- **Not verified:** unchanged, plus the manual check above.
- **Nothing left running:** no background task, routine or agent.

## 2026-11-27 — Three privacy fixes in an hour: double-click, a clean new meeting, a failure that stays visible

The owner said go on the list from the setup entry below, with security first, research allowed and one hour as the limit, and asked that it not become a heavy task. So the three ranked candidates were taken in order, each as its own small step with its tests written and seen failing first, and the session stopped there. All three are in `ui/`; `core/` was not touched.

### Research, and what was probed here

One web search on how Qt reports a double-click on a button, then two probes on this machine, because the answer decides the whole design:

- A window system sends a double-click as four events: press, release, **`MouseButtonDblClick`**, release. `QAbstractButton` treats the third like a press, so `clicked` fires twice. This is the finding in §4.2.
- The usual advice for telling a click from a double-click is to delay the single click with a timer until the double-click interval has passed (the Python wiki's PyQt page and the Qt forum both give it). Rejected: Mute and Stop are privacy actions and must act at once, not 400 ms later.
- `QApplication.doubleClickInterval()` is 400 ms on this machine.
- Probe 1: `QTest.mouseDClick()` sends **only** the `MouseButtonDblClick` event, no press or release around it, and a button that gets it alone emits no click. A test that uses it by itself proves nothing about a double-click. The tests here send the four events one by one.
- Probe 2: two `QTest.mouseClick()` calls are stamped 500 ms apart by QTest, so they are not a double-click either.

### Step 1: a double-click counts as one click (§4.2 medium)

**The bug, reproduced first.** Five tests failed on the old code: a double-click on Mute ended un-muted, on Stop ended with a new meeting started, and with a real `Session` the microphone was open again in both cases.

**The fix.** `ClickGuard` in `ui/widgets.py` (30 lines), an event filter installed on a button. It drops the `MouseButtonDblClick` event, and it drops a left press that comes within the double-click interval of the last press it let through. It is put on three buttons in `ui/tabs.py`: Start/Stop Listening, Mute, and the screen-share toggle (the same bug: a double-click hid the notch and showed it again).

**Decisions and what they cost.**

| Decision | Chosen | Rejected | Cost |
| :--- | :--- | :--- | :--- |
| Where to stop the second click | An event filter on the button, so only real mouse events are judged | A time check inside `toggle_listening()` and `set_muted()` | None found. The handlers stay plain, and `click()` in code and the keyboard are unaffected, so the 746 existing tests did not change |
| When to act | On the first click, at once | Waiting out the interval to see if a second click comes | None for privacy; this is the reason for the design |
| Which clicks to drop | Every click of the burst after the first, whatever it would do | Only clicks that would turn capture on | A deliberate Stop within 400 ms of a Start is dropped. Accepted: nobody reads "Stop Listening" and reacts in 400 ms, and the other rule makes a double-click on Start begin and end a meeting every time |
| Two rules, not one | The event type **and** a clock | The event type alone | Qt reports the third click of a burst as a plain press, so the type alone lets a triple click through. The clock is `time.monotonic`, replaceable on the guard for tests |
| A dropped click | Does not restart the interval | Restarting it | With a restart, a button that bounces could never be clicked |

**Tests.** `tests/test_double_click.py`, 11. Proof that each rule is needed: with the event-type rule removed 7 fail, with the clock rule removed 3 fail, with the accepted time never recorded 3 fail; with the guard taken off the screen-share toggle its test fails.

### Step 2: a new meeting opens clean (§4.2 medium)

**The bug, reproduced first.** After a meeting with a cue, a $9k target, leverage, a rationale with a source name and a transcript line, Start Listening left all of it on screen under "● Listening", and Enter copied the old cue to the clipboard. Three tests failed, one with a real `Session`.

**The fix** (`ui/notch.py`, 11 lines). The four placeholder lines in `_attach_session()` became `_clear_live_view()`, which also puts the target back to the matrix's own target on the cue badge and on the pill. `start_listening()` calls it after the two refusals ("not set up", "still ending the last meeting") and **before** `session.start()`.

**Decisions.** The view is cleared when the next meeting starts, not when the last one stops, so the last advice stays readable for the wrap-up; it is the "Listening" badge over another client's content that is the harm. It is cleared before `start()` and not after, so nothing the new meeting says can be wiped by the reset; a test makes the session speak during `start()` and fails with the two lines swapped. The cost: if the microphone then fails to start, the old content is already gone. The deal form is not reset; that belongs to the open Save finding in §4.2 and was left alone.

**Tests.** `tests/test_new_meeting_clean.py`, 6.

### Step 3: a failed call stays visible (§4.1 medium)

**The bug.** `Session._report()` sends "error", the error, and at once "listening" again, because the microphone is still on. The only lasting sign was a toast in the expanded panel, gone after 3.2 seconds. With a bad key the pill pulsed green for the whole meeting.

**The fix** (`ui/notch.py`, 24 lines). An error that arrives while a meeting is under way sets `_call_failed`. While it is set and the state is "listening", the pill reads "Error" with a steady red dot (the pulse means "listening and working") and the status line reads "Listening, but the last call failed". The header badge and the footer still say "● Listening" and "● Mic: On": the microphone **is** on, and saying otherwise would be the opposite untruth. The flag is cleared by the next transcript or advice, by a mute or un-mute click, and by a new meeting.

**What is left open, and why it was not done.** A call that works but hears no words sends no event, so after one failure followed by silence the pill keeps "Error" until someone speaks. That errs on the safe side, but it is not exact. The exact fix needs a new event from `Session.step()` through `ui/bridge.py` and the test double, which is a change to `core/` and was more than this session's limit allowed. It is an open line under the finding in the checklist.

**Tests.** `tests/test_call_failure_visible.py`, 9, one with a real `Session` whose first call fails and second works. Four one-line removals (the flag never shown, never cleared by a mute click, set outside a meeting, not cleared by advice) each fail one test.

### Smoke check, and a process that outlived it

`main.py` was started for real on the offscreen platform with `ALFRED_DB_PATH` inside `.pytest_cache/tmp`, and quit with SIGINT: exit code 0. The first attempt to send the signal used `pkill -f 'python main.py'` and matched nothing, because the `.venv` interpreter re-executes as the framework's `Python` (capital P); the app ran on for about a minute until it was found with `pgrep`, checked to have this repo as its working folder, and interrupted by process id. The database file was removed afterwards.

### Status at the end of the session

- **Suite:** 772 passed, 0 failed, 0 skipped in about 7.4 seconds, offline (`TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen .venv/bin/python -m pytest -q`), run after every change.
- **Code changed** (`git diff --numstat`): `ui/notch.py` +35 −6, `ui/widgets.py` +36 −2, `ui/tabs.py` +4 −1; three new test files, 26 tests.
- **Checklist totals:** 205 done and 169 open, of 374. §4.1 is at 4 of 22 fixed, §4.2 at 7 of 20. Two open lines were added: the silence case above, and a manual check of the double-click with a real mouse and trackpad.
- **Not committed:** everything in this entry and the setup entry below, on top of `686eb20`.
- **Not verified:** a real double-click on Windows or on a Mac display (the tests send Qt's own events on the offscreen platform), and everything in the standing list (Windows, a real microphone, Groq).
- **Nothing left running:** no background task, routine or agent; no ALFRED or pytest process.

## 2026-11-27 — New checkout set up (`alfred`), candidates for the next item (no code changed)

A setup session in a fresh checkout, `alfred` (origin `ashu-s1ngh/alfred`), with `main` at `686eb20` and a clean working tree. No code file was edited; the owner asked for the environment, a reading of the three living files and of the code, and a short list of what to do next.

- **What `686eb20` contains.** The seven entries below that end with "not committed": the closed-window fix (three steps), the session-state fix (three steps) and the second bug check with its five fixes (`git show --stat 686eb20`: `core/session.py`, `ui/notch.py`, `tests/test_close_ends_capture.py`, `tests/test_close_quits.py`, `tests/test_session_state_truth.py` and the three living files; 1,143 lines added, 46 removed). The checklist's status line, rows 16 to 22 of the timeline and Appendix A still said "not committed" and were corrected. Read against the code: `closeEvent` ends capture and quits in a `finally`, and `Session._report` takes `_state_lock`, as the entries say.
- **Dependency files.** `requirements.txt` (PyQt6 only), `requirements-dev.txt` (adds pytest and pytest-qt) and `pyproject.toml` (the same, plus the optional `ai`, `audio`, `hotkeys` and `live` extras, and the pytest settings). There is no `setup.py`. `requirements-dev.txt` was installed; the optional live-call packages were not, since no test needs them.
- **Environment.** A new `.venv` in the repo root with the walkthrough's recipe (`python3 -m venv`, `pip --isolated --no-cache-dir`, `TMPDIR` in a `.venv-tmp` folder inside the repo, deleted afterwards): Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0, the same versions as the last three checkouts.
- **Baseline.** `TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen .venv/bin/python -m pytest -q`: **746 passed, 0 failed, 0 skipped** in 7.6 seconds, offline. This matches the last recorded result.
- **Working rules restated by the owner.** The same four as before (concise offline tests with network, API and hardware calls mocked; `.venv` and `TMPDIR` inside the repo root; concise replies with no unsolicited offers; the three living files kept current in detail; any next step in its own named section at the end of a reply), with one made sharper: a large or multi-part task is never attempted in one turn. It is split into atomic subtasks in `TODO_CHECKLIST.md` and a turn completes only the immediate step.

### Candidates for the next item

No high finding is open. The ranking is the one the last setup session used: harm to the user first, then what can be finished offline. Privacy comes before data, and data before appearance. The owner chooses; nothing is started before that, and the chosen item is split into steps under its checklist line first.

| Rank | Candidate | Where | Why it is here | Can it be proven offline |
| :--- | :--- | :--- | :--- | :--- |
| 1 | A double-click on "Mute listening" or "Stop Listening" turns the microphone back on | §4.2 Medium; `toggle_listening` and `set_muted` in `ui/notch.py`, the mute button in `ui/tabs.py` | Privacy, and the easiest to hit by accident: the user believes capture is off while it is on. `toggle_listening` acts on whatever the state is at the second click | Yes, with two clicks through pytest-qt and the fake session |
| 2 | A new meeting opens showing the previous meeting's cue, target, leverage and transcript | §4.2 Medium; `start_listening` in `ui/notch.py` | Privacy between clients. Read in this session: `start_listening` calls `session.start()` and updates the state and the timer, and resets no label | Yes, with the fake session |
| 3 | A failing call is never shown while the notch is collapsed | §4.1 Medium; the pill in `ui/notch.py` | With a bad key or no network the pill shows a green "Listening" for the whole meeting while nothing is transcribed | Yes, with `fake_session.emit("error", …)` |
| 4 | The other open medium findings: a failed database write hiding the transcript (§4.1), every Save click writing another deal (§4.2), a model target on the pill unchecked (§4.1), a panel taller than the screen (§4.1) | §4.1, §4.2 | Data loss or something untrue on screen | Yes. The dropdown lists in screen shares (§4.1) need real Windows |
| 5 | The three missing guard tests (§3), and the decisions made and not built: the meeting title (§1.2), the system-font chain (§1.8), a way to quit (§1.1) | §1, §3 | Small, or already settled by the owner | Yes; fonts need a real display to judge |

### Status at the end of the session

- **Committed:** everything through the second bug check, as `686eb20`.
- **Not committed:** this entry and the matching corrections in `TODO_CHECKLIST.md` (status line, working rules) and `PROJECT_WALKTHROUGH_AND_LESSONS.md` (a ground rule, a line in the setup recipe, lesson 112).
- **Checklist totals:** unchanged, 202 done and 170 open, of 372.
- **Not verified:** unchanged (nothing on Windows, on a real display, with a microphone or against Groq).
- **Nothing left running:** no background task, routine or agent.

## 2026-11-27 — Second bug check: the two fixes reviewed, the rest hunted (checklist §4.2)

The owner asked for any promised work to be finished first and otherwise for a check for bugs. Nothing was promised and unfinished, so this entry is the check.

### How it was done

- **Two read-only agents in parallel**, the first two of this session (the cap is two at once and four in all). Each was told to stay inside the repo root, to change no tracked file, to prove every finding with a throwaway probe, to write its findings to a file under `.pytest_cache/tmp/` and to reply in at most three points.
  - **The reviewer** read `git diff 7edb4a5 -- core/session.py ui/notch.py` and the three new test files, with the intent of each fix written out for it. Besides looking for defects it tested the tests: in a scratch copy of the source under `.pytest_cache/tmp/` it changed one line of a fix at a time and ran the suite, to see whether any test noticed.
  - **The hunter** read everything else in `main.py`, `core/` and `ui/` in full, with this checklist's open items as the list of what not to report.
- **The lead** probed the two fixes itself while the agents ran (a failed un-mute followed by Stop and Start, a threaded meeting through a failed un-mute and a retry, a session with no audio source, a microphone that fails at Start, a close during an animation, a close whose clean-up raises), changed no source file until both agents had finished, and then re-ran a sample of the hunter's findings: the double-click on Mute, the stale content in a second meeting, the duplicate deal, `18.500`, the target `"18,5"` and the cue `true`. All agreed with the report. Every finding about the two fixes was turned into a test before it was fixed.
- **Two slips by the hunter against the rules**, reported by the agent itself, neither of which changed anything: one probe script was edited with the system `python3` instead of the repo's `.venv`, and one start-up probe passed `ALFRED_DB_PATH=/dev/null`, a path outside the repo (SQLite refused it; nothing was created). The next agent prompt should name both.
- **Limits.** Offscreen, macOS, Python 3.15.2, the suite's fakes. Two readers and a sample are not a proof.

### What was found: 20 items

| # | Where | Severity | Finding | Evidence | Now |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | the fixes | Medium (tests) | Nothing tested the `_audio_on` flag | Six one-line changes left 734 tests green; two showed "listening" over a closed, muted microphone | Fixed: 5 tests |
| 2 | the fixes | Low (tests) | The click-during-a-report test made its click after the state was chosen | A version choosing the state before the lock passed it and showed `state='listening' mic_open=False` | Fixed: the click is made where the state is chosen |
| 3 | the fixes | Low | After a failed un-mute, Stop and Start begins a muted meeting with no message | `start_listening()=True state='muted' badge='● Muted' mic_open=False` | Open |
| 4 | the fixes | Low | A clean-up that raises in `closeEvent` leaves the session listening | `window visible=False session state='listening' mic_open=True quit calls=0` | Fixed: `finally` |
| 5 | the fixes | Low | On quit the database can close before the stop helper has ended the meeting | Limits scaled down 50 times, a device taking 0.5 s to close: `ended_at set=False errors=['ProgrammingError']` | Open |
| 6 | the fixes | Low | A meeting started in the middle of an old failure's report is still shown "Error" | Forced interleaving: `states=['listening', 'error', 'listening'] errors=['TimeoutError']` | Fixed: the report is one locked action |
| 7 | the fixes | Low | A device that fails to close is shown as "Muted" or "Stopped" | `after Mute: state='muted' mic_open=True` | Open (not new) |
| 8 | the fixes | Low (tests) | The close tests closed only a listening window; the subprocess script's text replacement was unchecked | A `closeEvent` that ended capture only when "listening" passed everything | Fixed: two more states, one assert |
| 9 | rest | Medium | A double-click on Mute or Stop Listening turns the microphone back on | `double-click on Mute: muted False, mic open True`; Stop button disabled for 5 ms | Open |
| 10 | rest | Medium | A new meeting shows the previous meeting's cue, target and transcript | Meeting 2, nothing said: `cue='Hold at $9,000 for Acme.'` | Open |
| 11 | rest | Medium | Every Save click writes another deal | One double-click: two rows; pipeline `count 3, total 52500` for one deal | Open |
| 12 | rest | Low | A busy database freezes the window 5 seconds per click | `Save click blocked the GUI thread for 5.4s`; badge still "Deals DB Connected" | Open |
| 13 | rest | Low | Closing the terminal or `kill` leaves the meeting open | `SIGTERM -> status 143, ended False`; `SIGHUP -> 129, ended False` | Open |
| 14 | rest | Low | Amounts with a dot or comma are misread | `'18.500' -> 19`, target `"18,5" -> 185` | Open |
| 15 | rest | Low | JSON `true`, `false`, "null" shown as advice | `cue='True'`, `dir='null'` | Open |
| 16 | rest | Low | "High" beside "No leverage signal yet." | `badge: High, text: No leverage signal yet.` | Open |
| 17 | rest | Low | Pasted line breaks stored in the deal name | `stored: 'Acme\nCorp\tLtd\r\nline3'` | Open |
| 18 | rest | Low | A typed deal value is replaced without notice | `$20,000` becomes `$17,500` after ticking a lever | Open |
| 19 | rest | Low | "Log Deal to CRM & Pipeline" logs no deal | `deals rows: 3` before and after | Open |
| 20 | rest | Low | A misspelt `GROQ_API_KEY` in `.env` gives no warning | `groq_api_key=...`: key None, nothing logged | Open |

The reviewer's word on the fixes as a whole: no high finding; 4,000 random walks of 12 operations with one caller thread and 400 walks with a live worker and failing calls ended with the state, the microphone and the threads agreeing every time.

### What was fixed, and why only that

Findings 1, 2, 4, 6 and 8 are flaws in work done earlier today, so they are part of finishing that work. The other 15 are either the owner's call (3, 5, 7 change behaviour) or bugs that were there before today (9 to 20); they are in checklist §4.2 for the owner to pick from, one at a time.

**Finding 4, `closeEvent` (`ui/notch.py`).** `shutdown()` and the base class's `closeEvent` now sit in a `try`, and `_end_capture()` and `QApplication.quit()` in its `finally`. The exception is not swallowed: it still reaches the unhandled-error hook. Test first: a hotkey double whose `unregister_all()` raises; before the change the session's calls were `[]`.

**Finding 6, `Session._report` (`core/session.py`).** The whole report is now one action under `_state_lock`. Inside it, "is this call from an earlier meeting" and "is a meeting running" are read together under `_lock`; the "error" state is set only if a meeting was running; and the state is put back only if it still is (a subscriber may stop the session from its error callback). `stop()` needs the same lock to end a meeting, so neither a stop nor the start after it can land in the middle. `_set_state()` lost its `while_running` argument, which only `_report()` used.

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| How much of the report to lock | All of it, including the `error` callbacks | Only the state changes, as in step 3 | Error subscribers now run with the state lock held, as state subscribers always have. A subscriber that blocked on another thread waiting for a state change would deadlock; none does (the window's subscriber only emits a queued Qt signal). In return there is one rule instead of two locked islands with a gap between them. |
| A failure after Stop when a new meeting starts mid-report | No state change; the `error` event is still sent | Drop it | That event is the open §4 item about the toast after Stop; kept as it is so one change does one thing. |

**Findings 1, 2 and 8, the tests.** Nine tests added in `tests/test_session_state_truth.py` (7 to 16) and three in `tests/test_close_ends_capture.py` (4 to 7), plus one assert in `tests/test_close_quits.py`. Each was checked against the change it is meant to catch, by loading `core/session.py` with one line altered into a throwaway run of the suite:

| One-line change | Test that now fails |
| :--- | :--- |
| `_stop_audio` no longer clears `_audio_on` | a call that fails after a mute ends "muted" |
| `_start_audio` sets `_audio_on` although `start()` raised | the same, with a failed un-mute |
| `_capturing()` ignores `_audio_on` | a microphone that failed at start is never read |
| `_resting_state()` inferred from the mute flag | the three-row rule |
| `start()` sets `_audio_on` on a muted start | the flag compared with the microphone after each of six steps |
| the report not under the state lock | the click-during-a-report test |
| no check for an earlier meeting | the previous-meeting test |
| the state put back although a subscriber stopped the session | the subscriber test |
| "error" set although no meeting was running | the meeting-started-mid-report test |

The fifth row survived the first round of new tests; running the mutants, and not assuming, is what showed it.

### Status at the end of the session

- **Suite:** 746 passed, three runs (about 7 seconds on a quiet machine; 14 seconds during this session, with the machine's load average at 28 from other work). `main.py` started for real and quit with Ctrl+C: exit code 0.
- **Checklist totals:** 202 done and 170 open, of 372 (20 new lines in §4.2: 5 done, 15 open).
- **Code changed in this entry:** `core/session.py` (`_report`, `_set_state`), `ui/notch.py` (`closeEvent`), three test files. Since `7edb4a5` (`git diff --numstat`): `core/session.py` +48 −21, `ui/notch.py` +18 −2.
- **Not committed:** all of today's work in this checkout.
- **The agents' findings files** under `.pytest_cache/tmp/` were deleted after this entry and §4.2 were written; these two are the record.
- **Nothing left running** (checked at the owner's request at the end of the session): no background task or monitor, no scheduled routine in this chat or in the account, both agents finished, and no ALFRED or pytest process alive. None was ever created in this session apart from the two agents, so there was nothing to stop or delete.

## 2026-11-27 — A click during a failure keeps the last word (checklist §4.1 medium, step 3 of 3)

The third case, the one the scan could show only "with a forced interleaving": "muted" on screen while the microphone is live.

### How it happens

After a failed call, `_report()` put the state back in two moves: work out which state (`_resting_state()`), then set it (`_set_state()`, which takes the state lock). Between the two there was no lock. The worker thread makes the report; the GUI thread handles the mute button. If the click lands in the gap, the click runs to its end, microphone and state both, and then the worker sets the state it worked out *before* the click.

The gap is a few microseconds wide, so it was forced open in a test: `session._set_state` is wrapped so that, on the report's restoring call, a second thread makes the click and is given 0.1 seconds to finish before the real call goes on.

| The call failed while | The click | Before the fix | Truth |
| :--- | :--- | :--- | :--- |
| muted (the user muted during the call) | un-mute | state "muted", microphone open | "listening" |
| listening | mute | state "listening", microphone closed | "muted" |

The first row is the one the scan reported and the worse one: the user is told nothing is captured while it is. The second was found by running the same test the other way round.

### The fix (`core/session.py`, one `with` and a comment)

The two moves are made under `_state_lock`: `with self._state_lock: self._set_state(self._resting_state(), while_running=True)`. The lock is re-entrant, so `_set_state()` taking it again is fine.

Why that is enough, without also locking the mute button's side: `set_muted()` changes the microphone first and sets its own state last. So against the report's now indivisible "read and set", a click is either wholly earlier (the report reads the microphone the click left, and sets the true state) or its final `_set_state()` comes later (and overwrites the report with the true state). Every order of the remaining steps was written out:

| The report's read-and-set happens | The report sets | Then | Final state |
| :--- | :--- | :--- | :--- |
| before an un-mute starts the device | muted | the un-mute sets listening | listening, open |
| after the device started, before the un-mute sets its state | listening | the un-mute sets listening (no change) | listening, open |
| before a mute stops the device | listening (true at that instant) | the mute sets muted | muted, closed |
| after the device stopped, before the mute sets its state | muted | the mute sets muted (no change) | muted, closed |
| around a Stop | nothing after Stop (`while_running`); `stop()` clears "running" under the same lock | stopping, stopped | stopped |

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| What to lock | Only the report's read-and-set | The whole of `set_muted()` and `_report()` under one lock | A wider lock would hold the state lock while a device starts or stops, which can be slow, and every state change on other threads would wait for it. The narrow lock needs the argument in the table above to be right; it is written into the code as a comment. |
| How to test a gap of microseconds | Force it: wrap the private `_set_state` and make the click from a second thread at the exact spot | Run it many times and hope | The test knows about a private method and will need care if `_report()` is reshaped. In return it fails every time without the fix, and passes every time with it (15 runs of the file in a row). |

### Tests

One parametrized function in `tests/test_session_state_truth.py`, two cases (the two rows of the first table). It asserts that the click's mute flag, the microphone and the state all agree afterwards.

- **Fail-first check:** both cases failed before the `with` was added: `'muted' == 'listening'` and `'listening' == 'muted'`.
- **Suite:** 734 passed in about 7 seconds, three runs; the new file 15 more times, always 7 passed. `main.py` started for real and quit with Ctrl+C: exit code 0.

### What the three steps add up to

`core/session.py`: 37 lines added, 13 removed. The rule the finding asked for is now true in each part: the state after a failure comes **from the real microphone** (step 1), **only for the meeting the call belongs to** (step 2), **under the state lock** (step 3).

Noticed on the way and not fixed, each now an open item:

- a call that fails after Stop, with no new meeting begun, still shows a "Session error" toast (§4, already listed);
- `start()`, `stop()` and `set_muted()` are safe only with one calling thread (§2.5, new; by reading). All three are called from the GUI thread today.

### Status at the end of the session

- **Checklist totals:** 197 done and 155 open, of 352 (the finding ticked; one new open item). 3 of the scan's 22 findings are fixed; 19 are open, 5 medium and 14 low.
- **Suite:** 734 tests in 20 files.
- **Not committed:** `core/session.py`, `ui/notch.py`, `tests/test_close_ends_capture.py`, `tests/test_close_quits.py`, `tests/test_session_state_truth.py` and the three living files, on top of `7edb4a5`.
- **Not verified:** a real device that refuses to start or dies mid-meeting, and everything listed before (Windows, a real display, a microphone, Groq).

## 2026-11-27 — An old meeting's failure stays with the old meeting (checklist §4.1 medium, step 2 of 3)

The second case of the session-state finding: a call left over from the previous meeting puts the new one in "error".

### How it happens

Stop gives the worker 5 seconds to finish (`JOIN_TIMEOUT_SECONDS`). A network call can hang for 30 before it times out. So the user can press Stop, wait for "Stopped", press Start Listening for the next meeting, and only then does the first meeting's call fail. Its `except` in `step()` called `_report()`, and `_report()` asked one question, "is a meeting running?". One was: the new one.

Reproduced with a transcriber that hangs until released and then raises `TimeoutError`:

- new meeting listening: its states were `['listening', 'error', 'listening']` and it received one error (one "Session error" toast for a call it never made);
- new meeting muted: `['muted', 'error', 'muted']` and one error.

The state does come back, so this case is a false alarm and a flicker of the badge, not a lasting lie. It is still wrong, and step 3's case builds on the same code.

### The fix (`core/session.py`, 7 lines)

`step()` already remembers the stop event of the meeting it started in (`run = self._stop`; `start()` makes a new event for every meeting), and uses it to drop a transcript or advice that arrives late. It now hands the same `run` to `_report()`, and `_report()` returns at once, with a log line, when `run is not self._stop`.

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| How to tell an old call from a current one | The stop event the call started under | The meeting id, or a counter | The event is already the mark of a run for results; one mark for results and failures. No cost found. |
| What to do with the old failure | Log it at INFO with the exception's type only, and drop it | Send it as an `error` event anyway | The user is not told that the last meeting's final chunk was lost. That chunk was already discarded by Stop, so there is nothing they could do with the news. The type only, because an exception message is provider text. |
| How far to go | Only a failure from an *earlier* meeting | Also drop a failure that arrives after Stop when no new meeting has begun | The wider change was written first and one existing test failed: `test_a_call_that_fails_while_stopping_does_not_show_an_error_state` expects that `error` event. That behaviour is its own open item (§4, "A call that fails after Stop still shows a Session error toast"), so it was put back and left for that item. Cost: the toast after Stop is still there. |

`_report()` is also called by `_start_audio()` when the device will not start. That call passes no `run`: it is made by the current meeting by definition.

### Tests

Two more in `tests/test_session_state_truth.py`, sharing a helper that stops a meeting while its call hangs and returns a `fail_now()` to let it time out:

1. a new listening meeting: state "listening", the only state event is its own "listening", no error; the log has `TimeoutError` and not the message;
2. a new muted meeting: state "muted", no error.

- **Fail-first check:** both fail with step 2 taken out (done by wrapping `_report` so that it ignores `run`, which leaves step 1 in place).
- **Suite:** 732 passed in about 7 seconds, three runs.

### Status at the end of the step

- **Checklist totals:** unchanged, 196 done and 155 open, of 351 (a nested step ticked; the tests joined an existing done line).
- **Not committed:** as before, plus this step.
- **Still wrong:** step 3's case.

## 2026-11-27 — A failed un-mute tells the truth (checklist §4.1 medium, step 1 of 3)

With both high findings closed the owner picked the next most harmful one: after a failed call the session can show a microphone state that is not true. The scan had reproduced three cases, so the item was split into three steps, one per case, written into the checklist before any code. This entry is step 1. No agent was used.

| Step | Case | State |
| :--- | :--- | :--- |
| 1 | A failed un-mute ends up shown as "listening" with the microphone closed | Done in this entry |
| 2 | A call left over from the previous meeting puts the new meeting in "error" | Open |
| 3 | With a forced interleaving, "muted" is shown while the microphone is live | Open |

### The bug, reproduced first

A microphone double that knows whether it is open (`FlakyMic`, with a switch that makes `start()` raise), a running meeting, mute, then un-mute with the device refusing to start. Before the fix:

```
after failed un-mute:   state error      muted False   mic.open False
after one worker step:  state listening  mic.open False   reads of closed mic 1   errors 2
states ['listening', 'muted', 'error', 'listening']
second un-mute:         state listening  mic.open False
```

Three things are wrong in those four lines. The session says "listening" (green, pulsing dot) with the microphone closed. The worker keeps reading a closed device, one failure and one toast per second. And a second un-mute does nothing, so the user cannot recover without muting again first.

### The cause

Two assumptions in `core/session.py`:

1. `set_muted(False)` cleared `_muted` first and started the audio source second. When the start failed, the session was "not muted" with no microphone. `_capturing()` looked only at `_muted`, so the worker carried on, and the next `set_muted(False)` returned early because the flag already said un-muted.
2. After any failed call, `_report()` put the state back with `"muted" if self._muted else "listening"`. It inferred the microphone from the mute flag. Assumption 1 had just made that flag wrong.

### The fix (`core/session.py`, 26 lines added, 11 removed)

- **`_audio_on`**: one flag for "the source was started and not stopped since". `_start_audio()` sets it after a successful start, `_stop_audio()` clears it before it stops the device.
- **`_capturing()`** also requires `_audio_on`, so the worker never reads a source that is not open.
- **`set_muted(False)`** on a running meeting clears `_muted` only after the source has started. If it does not start, the session stays muted, the state is "error", and calling it again tries again.
- **`_resting_state()`**: what `_report()` returns to after a failure. "listening" only if `_audio_on`; otherwise "muted" if muted; otherwise it stays "error".

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| How the session knows the microphone is open | Its own flag, set and cleared where it starts and stops the source | Ask the audio source (`audio.is_open`) | The `AudioSource` interface has only `start`, `read_chunk` and `stop`; adding a method would touch the real source, the fakes and every double. Cost: the flag records what the session asked for, so a device that dies by itself (unplugged) still reads as open until a read fails. That is the open item "Device discovery, selection and disconnect handling" (§2.2). |
| What a failed un-mute leaves behind | Still muted, state "error" | Un-muted with state "error" (as before), or back to "muted" with only a toast | "Error" on the badge says something went wrong; the mute flag staying on keeps the Privacy tab's button on "Resume listening", so the same click retries. Cost: the mute flag is kept across meetings, so stopping after a failed un-mute and starting again begins the next meeting muted. It is shown as muted and one click resumes it. |
| Where to stop the worker reading a closed device | In `_capturing()` | In the worker loop | `_capturing()` is the one question "may audio be processed now", asked before a read and again after the slow call. No cost found. |
| When `_audio_on` is cleared | Before `audio.stop()` | After it | If `stop()` raises, the session must not go on reading. Cost: if a device refuses to close, the flag says closed while the device may still be open; the session reads nothing from it and the failure is sent as an `error` event, as before. |

With no audio source at all (no key configured) `_start_audio()` still sets the flag, so such a session keeps reporting "listening" for a running meeting as it did before; `_capturing()` is false there anyway because there is no source.

### Tests

`tests/test_session_state_truth.py`, 3 tests:

1. a failed un-mute, then three worker steps: the state is "error" and was never "listening" again, the session is still muted, one error was sent, and the closed device was read 0 times;
2. a failed un-mute, then a second one with the device working: the microphone is open, the session is not muted, the state goes "error" then "listening";
3. in the window with a real `Session`: mute, a failed un-mute (badge `● Error`, button still "Resume listening", microphone closed), then a click that works (badge `● Listening`, button "Mute listening", microphone open).

- **Fail-first check:** all 3 failed before the change, with the output above.
- **Suite:** 730 passed in about 7 seconds, four runs. No existing test had to change.
- **Not tested:** a real device that refuses to start. The double raises from `start()`; what `sounddevice` does when a microphone is taken by another application has not been seen.

### Status at the end of the step

- **Checklist totals:** 196 done and 155 open, of 351 (one done line for the new tests; the finding stays open until step 3).
- **Not committed:** `core/session.py`, `ui/notch.py`, three new test files and the three living files, on top of `7edb4a5`.
- **Still wrong:** the two other cases of this finding (steps 2 and 3).

## 2026-11-27 — A close that comes from the operating system (checklist §4.1, step 3 of 3)

Step 3 was written as a manual check: does Alt+F4 on Windows, or Quit from the macOS Dock, reach `closeEvent`? It cannot be done here. This machine's sessions have no display, and there is no Windows. So the step was cut once more, into what a test can show and what only a person at the keyboard can.

### What a test can show

Steps 1 and 2 were tested with `window.close()`, which is the window's own code asking. A request from outside arrives another way: the platform plugin hands Qt a close event for the native window, or a quit request for the whole application. Both can be sent by hand on the offscreen platform. A probe first, on a window with a fake session and `QApplication.quit` replaced by a counter:

```
close event to QWindow:  ['stop']  visible False  quits 1
QWindow.close():         ['stop']  visible False  quits 2
Quit event to app:       ['stop']  visible False  quits 3
```

All three end in `closeEvent`, so the fix covers them with no change to the code. The probe became one parametrized test, `test_a_close_from_the_window_system_stops_the_session_and_quits`, with three cases:

| Case | What it stands for | How it is sent |
| :--- | :--- | :--- |
| A close event to the native window | Alt+F4 on Windows, a window manager's Close | `QApplication.sendEvent(window.windowHandle(), QCloseEvent())` |
| The native window closed | The same, through `QWindow` | `window.windowHandle().close()` |
| A quit request to the application | The macOS Dock's Quit and `⌘Q`, a session ending | `QApplication.sendEvent(app, QEvent(QEvent.Type.Quit))`; Qt closes the windows before it quits |

Which system sends which request is from reading about Qt's platform plugins, not from seeing it; the right-hand column is what was run.

- **Fail-first check:** with the fix taken out by a reverse patch, all three cases fail.
- **Suite:** 727 passed in 6.5 seconds, twice.
- **No code changed** in `ui/` or `core/` in this step.

### What only a person can show

Whether Windows offers Alt+F4 to a frameless `Tool` window at all, and whether the Dock's Quit reaches a Python process started from a terminal. If either sends nothing, the notch simply stays on screen, which is safe: the user can still press Stop Listening. The check is written out step by step as an open item in checklist §3 (start, Start Listening, the key, then four things to look for: window gone, prompt back with exit code 0, no process left, `ended_at` filled).

*Added later the same day:* the owner asked what was left for them and whether any promised work was unfinished. None was: steps 1 to 3 are done, and this manual check is the only thing left of the item. One more route to doing the Mac half without the owner was tried, driving the owner's own screen through the computer-use tool, and it is closed too: no device is connected to it. The checklist item gained two practical lines (the button is disabled without a key, and a start command that keeps the database inside the repo).

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| How to finish a step that needs hardware nobody here has | Test the nearest thing that can be run, and write the rest as a manual item with exact steps | Tick it on the strength of the tests, or leave the whole step open | The nested step is ticked "as far as it can be" and a new open item says what is unproven. One more open line in the totals, and an honest one. |
| Where the new tests live | In `tests/test_close_quits.py`, as cases of one function | A new file | None; they share its `order` fixture. |

### Status at the end of the session

- **The closed-window finding is closed:** a close ends the meeting and quits, from the window's own code and from the three outside routes a test can reach.
- **Checklist totals:** 195 done and 155 open, of 350 (one new open manual check). 2 of the scan's 22 findings are fixed; the 20 open ones are 6 medium and 14 low.
- **Suite:** 727 tests in 19 files.
- **Not committed:** `ui/notch.py` (13 lines), `tests/test_close_ends_capture.py`, `tests/test_close_quits.py` and the three living files, on top of `7edb4a5`.
- **Not verified:** the manual check above, and everything listed before it (Windows, a real display, a microphone, Groq).

## 2026-11-27 — Closing the window quits ALFRED (checklist §4.1, step 2 of 3)

The owner read the report of step 1, which said what was still wrong (a process left alive with no window), and asked for that to be fixed and the remaining steps done, one at a time, with these files kept current. This entry is step 2. No agent was used.

### Probed before writing the code

`QApplication.quit()` from inside a close event raised four questions. A throwaway script (a frameless `Tool` window whose `closeEvent` calls `quit()`, offscreen, Qt 6.12.1) answered them:

```
1 nested loop after quit-with-no-loop: 0   timer ran True
1 app.exec after quit-with-no-loop:    0   ran for 0.15s
2 exec ended by close:                 0   after 0.05s   closes 1
2 second close:                            closes 1
3 exec ended by quit:                  0   after 0.05s   closes 1
4 exec with refusing window:           7   after 0.60s   closes 1
```

| # | Question | Answer |
| :--- | :--- | :--- |
| 1 | pytest-qt closes every window after a test, when no event loop runs. Does that `quit()` end the next loop early? | No. A later `QEventLoop` and a later `app.exec()` both ran their full time. |
| 2 | Does a close end `app.exec()`, and does the `notch.close()` in `run_app()`'s `finally` then run `closeEvent` a second time? | The loop ended 50 ms later with code 0. The second `close()` on the already closed window delivered no close event at all. |
| 3 | `app.quit()` in Qt 6 closes the windows first, so the window's `closeEvent` calls `quit()` inside a quit. Harmful? | No: one close event, exit code 0. |
| 4 | What if `closeEvent` refuses the close? | `app.quit()` is cancelled: the loop ran until a second timer forced `exit(7)`. Ctrl+C goes through `app.quit()`, so a refusing window would make Ctrl+C do nothing. |

Row 2 corrected two sentences in the step 1 entry below (see the note there).

### The fix (`ui/notch.py`, one call and a two-line comment)

`closeEvent` now ends with `QApplication.quit()`, after `shutdown()`, the base class and `_end_capture()`. From there the existing path does the rest: `app.exec()` returns in `run_app()`, its `finally` restores the hook and the signal handler, `main()`'s `finally` calls the waiting `session.stop()`, which joins the stop that `_end_capture()` started, and the `with` block closes the database.

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| How to end the app on a close | `QApplication.quit()` in `closeEvent` | `setQuitOnLastWindowClosed` with the `WA_QuitOnClose` attribute set on the window | The attribute route depends on Qt counting a `Tool` window, which is the thing that failed; an explicit call is one line and is the same call Ctrl+C makes, so there is one quit path to reason about. Cost: every `close()` of the notch now asks the whole application to quit, so the window can never be closed and reopened inside one run. Nothing does that today. |
| Quit at once, or ask first when a meeting is running | Quit at once | A confirmation | The open item §1.1 "Add a way to quit the app" says quitting during a meeting should ask first. That belongs to a quit control the user presses. A close request has no good place for a question: refusing it cancels `quit()` (row 4). Cost: a stray close ends the meeting without asking. |
| Stop before quit, or quit before stop | Stop, then quit | The other order | With `app.exec()` running, `quit()` only marks the loop to end, so either order would work in the app. Stopping first means the microphone is released even if something later in the close raises. |
| The preview | Same code | A separate branch | `python ui/notch.py` runs `run_app()` with no session; `_end_capture()` returns at once and `quit()` ends it. No cost. |

### Tests

`tests/test_close_quits.py`, 5 tests. The in-process ones replace `QApplication.quit` with a recorder, so the order of calls can be read and the test process is left alone.

1. a close on a window with a session records `["stop", "quit"]`, in that order;
2. a close on the preview window records `["quit"]`;
3. `run_app()` returns 0 when its window is closed from a timer; a 3-second safety timer never fires;
4. a close with the real `quit()` and no loop running does not end the next `QEventLoop` (probe row 1, kept as a test because the whole suite depends on it);
5. the real `main.py` in a subprocess, with a fake audio source: Start Listening, a close 100 ms later, then exit code 0, no traceback, and one meeting row with `ended_at` filled. The script is the existing Ctrl+C script with the signal swapped for `notch.close`.

- **Fail-first check:** 4 of the 5 failed before the change. Test 5 failed by timing out after 20 seconds: the process never exited, which is the bug itself. Test 4 is a guard and passed both times.
- **Suite:** 724 passed in 6.5 seconds, three runs. `main.py` and `ui/notch.py` were started for real and quit with Ctrl+C: exit code 0 both.
- **Not tested:** the same as step 1, the operating system's own close request (step 3).

### Status at the end of the step

- **Checklist totals:** 195 done and 154 open, of 349 (the finding ticked, and one done line for the new tests). 2 of the scan's 22 findings are fixed; no high one is open.
- **Not committed:** `ui/notch.py`, `tests/test_close_ends_capture.py`, `tests/test_close_quits.py` and the three living files, on top of `7edb4a5`.
- **Open from this item:** step 3.

## 2026-11-27 — Closing the window ends capture (checklist §4.1, step 1 of 3)

The owner picked the first candidate from the entry below, the closed window that keeps listening, and added a rule for it: if the item is long, split it into steps in the checklist, do one, and leave the rest for later. It was split into three and only step 1 was done. No agent was used.

### The split

| Step | What it does | State |
| :--- | :--- | :--- |
| 1 | A close request ends capture: the microphone is released and the meeting row is ended | Done in this entry |
| 2 | A close request also quits the application, in `main.py` and in the preview, with a real start, close and exit in a subprocess | Open |
| 3 | Manual check that the operating system's own close request (Alt+F4, the Dock's Quit) reaches `closeEvent` | Open, needs real Windows and a real display |

The cut is between harm and tidiness. The harm in the finding is a microphone that stays open with nothing on screen to stop it; step 1 removes that by itself. What step 1 leaves is a process with no window that does nothing until Ctrl+C, which is untidy but captures nothing. Quitting touches more (`QApplication.quit()` from inside a close, the close that `run_app()` itself makes on the way out, the preview), so it gets its own step and its own tests.

### The bug, reproduced first

The three new tests were written and run before the code was touched. With the old `closeEvent`:

- a `FakeSession` in the "listening" state had `calls == []` after `window.close()`;
- a real `Session` over a recording audio source stayed "listening", with 0 audio stops and `ended_at` empty in the database, and the suite's own guard reported its worker thread as leaked;
- nothing was logged when the session could not be stopped, because nothing tried.

### The cause

`closeEvent` called `shutdown()`, and `shutdown()` cleans up the window only: timers, the animation, the screen signals, the pulse, the bridge and the hotkeys. The session is stopped in one other place, `main()`'s `finally` after `run_app()` returns, and `run_app()` returns only when the event loop ends. A `Tool` window does not end the loop when it closes, so a close reached neither place.

### The fix (`ui/notch.py`, 10 lines)

`NotchWindow._end_capture()` calls `session.stop(wait=False)` when a session is attached, and logs an exception instead of raising it. `closeEvent` now runs `shutdown()`, the base class's `closeEvent`, then `_end_capture()`.

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| Refuse the close, or end the meeting | End the meeting | `event.ignore()` and keep the window | The checklist offered both. A refused close leaves the user with a window they asked to be rid of, and `run_app()` closes the window itself on the way out, so a refusal would have to tell those apart. Cost: a meeting ended by a stray close cannot be resumed; Start Listening would begin a new one, and after step 1 there is no window to press it in. |
| Where to stop the session | In `closeEvent` | In `shutdown()` | `shutdown()` also runs on `aboutToQuit`, where `main()` already stops the session with the waiting form. Keeping it in `closeEvent` leaves `shutdown()` as "clean up the window" and nothing else. Cost: two places stop the session (the close, and `main()` after the loop), which the next row makes harmless. |
| Wait for the stop or not | `stop(wait=False)` | `stop()` | The waiting form can hold the GUI thread for up to 5 seconds while a Groq call is in flight. Without waiting, the microphone is released and the meeting row ended on the `alfred-session-stop` helper thread. Cost: on a quit during a meeting (Ctrl+C), `app.quit()` closes the window, so the stop now starts on the helper thread and `main()`'s waiting `stop()` joins it, where before `main()` did the work itself. The existing test `test_ctrl_c_while_listening_quits_cleanly_and_ends_the_meeting` covers that path and still passes. |
| A session that fails to stop | Log it and let the close go on | Show a toast, or refuse the close | The window is on its way out, so a toast would not be seen. Cost: the failure is visible only in the log, and logging is still not configured (§2.1), so it reaches stderr through Python's last-resort handler. |
| Order inside `closeEvent` | `shutdown()` first, then the stop | Stop first | `shutdown()` stops the bridge, so the "stopping" and "stopped" events from the session are not drawn into a window that is closing. No cost found. |

A second close does no harm. Qt delivers no close event for the `close()` that `run_app()` makes on a window that is already closed (measured in step 2's probe), and if `stop(wait=False)` were called again it would be a no-op on a real `Session`: nothing is running, so no thread is started and no state is emitted.

*Corrected the same day, after step 2's probe:* this paragraph and the "Wait for the stop or not" row first said that `run_app()`'s final `close()` runs `closeEvent` again. It does not; on Ctrl+C the close event comes from `app.quit()` closing the windows.

### Tests

`tests/test_close_ends_capture.py`, 4 tests, all offline with the suite's fakes:

1. a close stops a listening `FakeSession` once, with `wait=False`, and the window is hidden;
2. with a real `Session`, a recording audio source and a real database, a close after Start Listening leaves the state "stopping" or "stopped", reaches "stopped", stops the audio source and fills `ended_at`;
3. a `stop()` that raises `RuntimeError` does not stop the close, and the error is logged;
4. the preview window, which has no session, closes as before.

- **Fail-first check:** 3 of the 4 failed before the change (the fourth is a guard for the no-session path and passed both times).
- **Suite:** 719 passed in 6.1 seconds, three runs. `main.py` was started for real with a database inside the repo and quit with Ctrl+C: exit code 0.
- **Not tested:** the operating system's own close request. `window.close()` in a test sends the same `QCloseEvent`, but that Alt+F4 or the Dock delivers one to a frameless `Tool` window is still "by reading" (step 3).

### Status at the end of the session

- **Checklist totals:** 193 done and 155 open, of 348 (one done line for the new tests; the finding itself stays open until step 2, and the nested step lines are not counted).
- **Not committed:** `ui/notch.py`, `tests/test_close_ends_capture.py` and the three living files, on top of `7edb4a5`.
- **Still wrong:** after a close the process is alive with no window until Ctrl+C. It captures nothing.

## 2026-11-27 — New checkout set up, candidates for the next item (no code changed)

A setup session in a fresh checkout, `a.l.f.r.e.d-try`, with `main` at `7edb4a5` and a clean working tree. No code file was edited; the owner asked for the environment, a reading of the three living files and a list of what could be worked on next.

- **What `7edb4a5` contains.** The three entries below, which each end with "not committed": the notch following screen changes, the record of the scan and the panel-sizing fix (`git diff --stat 84cb282 7edb4a5`: `ui/notch.py` +45, `ui/widgets.py` +4, `tests/test_screen_changes.py`, `tests/test_panel_sizing.py` and the three living files). The checklist's status line, rows 12 to 14 of the timeline and Appendix A still said `84cb282` plus a working tree, and were corrected.
- **Environment.** A new `.venv` in the repo root with the walkthrough's recipe (`python3 -m venv`, `pip --no-cache-dir`, `TMPDIR` in a `.venv-tmp` folder inside the repo, deleted afterwards), this time with pip's `--isolated` as well, so pip reads no per-user configuration: Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0.
- **Baseline.** `TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen .venv/bin/python -m pytest -q`: **715 passed, 0 failed, 0 skipped** in 6.2 seconds, offline.
- **Working rules restated by the owner.** Concise offline pytest tests with network and audio mocked; `TMPDIR` and everything else inside the repo root; concise replies with no unsolicited offers; the three living files kept current in detail; and any next step a reply mentions in its own named section at the end.

### Candidates for the next item

Earlier setup sessions took the first unchecked item from the top that could be proven offline. With the scan's findings in §4.1 that order no longer fits: a defect that harms the user comes before a feature, so the candidates are ranked by harm first and by what can be finished offline second. The owner chooses; nothing is started before that.

| Rank | Candidate | Where | Why it is here | Can it be proven offline |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Closing the window leaves ALFRED running and listening | §4.1 High; `closeEvent` and `run_app()` in `ui/notch.py` | The only open high finding, and a privacy one: `closeEvent` calls `shutdown()`, which never touches the session, and `main()` stops the session only after `run_app()` returns | Yes, with `window.close()` and a fake session; the OS close event on Windows stays a manual check |
| 2 | One of the five medium findings that can be reproduced here: wrong session state after a failed call, a failed database write hiding the transcript, a failing call invisible while collapsed, a model target on the pill unchecked, a panel taller than the screen | §4.1 Medium | Each shows the user something untrue or loses what was said | Yes, each has a probe in the scan entry below. The sixth, dropdown lists in screen shares, needs real Windows |
| 3 | The three missing guard tests: no single `&` in a button label, the system prompt's two safety lines, a subscriber that raises | §3 | Small, tests only, no behaviour changes | Yes |
| 4 | A decision already made and not built: the timestamped, editable meeting title (§1.2), the system-font chain (§1.8), a way to quit (§1.1) | §1 | The owner settled these on 2026-11-26 | Yes; how the fonts look needs a real display |

One thing to know before choosing rank 1 or the first medium finding: the builder's notes say both were already fixed today in another checkout (`a.l.f.r.e.d-core`), the first as a local commit `93769d2` and the second in its working tree, and neither was pushed. This checkout was cloned from `origin/main` and has neither (`closeEvent` here is still two lines). That checkout is outside this repo root and was not looked at, so this is from the notes, not verified.

### Status at the end of the session

- **Committed:** everything through the panel-sizing fix, as `7edb4a5`.
- **Not committed:** this entry and the matching corrections in `TODO_CHECKLIST.md` and `PROJECT_WALKTHROUGH_AND_LESSONS.md` (a ground rule, a line in the setup recipe, lesson 89).
- **Checklist totals:** unchanged, 192 done and 155 open, of 347.
- **Not verified:** unchanged (nothing on Windows, on a real display, with a microphone or against Groq).

## 2026-11-27 — The open panel fits new text at once (checklist §4.1)

The first of the scan's two high-severity findings, chosen by the owner. Done by the lead alone: the owner capped agents at four, and four had been used (two for the screen-change work, two for the scan).

### The bug, reproduced first

A probe opened the panel, changed one thing at a time, waited 600 ms each time and compared the panel's height with what its content needs:

```
idle:            panel 551 needs 551
long cue:        panel 551 needs 605   CueText 35px tall, needs 89
long transcript: panel 605 needs 650   CueText 53/89, TranscriptText 66/75
short cue:       panel 650 needs 578
details shown:   panel 624 needs 624
details hidden:  panel 684 needs 578
expanded before first show: 562, after show needs 551
```

Every row but "details shown" is one step behind: the panel has the height the previous content needed.

### The cause

`set_cue()` calls `setText()` and emits `content_changed`; `ExpandedView.refresh_size()` then calls `content_height()`, which sums `natural_height()` over the header, the tab bar, the current page and the footer. `natural_height()` invalidated every `QLayout` under the widget and asked `heightForWidth()`. That is not enough. A layout keeps, for each child widget, a cached size in the child's layout item. The label's own item is dropped by `setText()`, but the card around the label keeps its cached height until the card's `LayoutRequest` event is delivered, which happens a turn of the event loop later. The page therefore added up the card's old height. "Show details" worked only because showing a widget takes a different path.

### The fix (`ui/widgets.py`, 4 lines)

Before invalidating the layouts, `natural_height()` calls `updateGeometry()` on every widget under the one it measures. `updateGeometry()` drops that widget's cached size in its parent's layout, so the next `heightForWidth()` is computed from the current content.

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| How to get a fresh height | `updateGeometry()` on each descendant, then measure | `QCoreApplication.sendPostedEvents(None, QEvent.Type.LayoutRequest)` before measuring | A walk over the panel's widgets on every measurement (36 on the Live copilot tab; the function already walked the layouts). The other way delivers queued layout events for the whole application in the middle of a setter, which can run resize handlers re-entrantly, and it left a panel expanded before its first show 11px too tall. |
| When to measure | In the same turn as the change | Measure again on the next turn with a zero timer | None found. A second measurement would resize twice and leave the text cut off for one frame. |
| Where to fix | In `natural_height()`, the one function that measures | In each setter of `CopilotTab` | None; every caller, including the toast and the Negotiation tab, gets the fix. |

Both candidates were tried against the probe before choosing; with the chosen one every row reads "panel N needs N" and no label is shorter than its text.

### Tests

`tests/test_panel_sizing.py`, 8 tests: each of the four text setters (cue, transcript, leverage, rationale with the details open) makes the resize animation head for a taller panel in the same turn, and once it has finished the panel equals `content_height()` and no wrapped label is shorter than its text; shorter text shrinks the panel back; "Hide details" returns to the height before "Show details"; a window expanded before its first `show()` ends at the same height as one expanded after; and `natural_height()` on a page holding a card holding a label grows and shrinks with the label's text with no event-loop turn in between.

- **Revert check:** with the four lines taken out by a reverse patch, all 8 fail.
- **Why the old suite missed it:** the one resize test, `test_window_grows_when_the_content_does`, uses "Show details", the single case that measured correctly.
- **Suite:** 715 passed in 5.9 seconds. `main.py` and the preview were started for real and quit with Ctrl+C: exit code 0, nothing logged.

### Status at the end of the session

- **Checklist totals:** 192 done and 155 open, of 347 (the finding ticked, plus a done line for its tests). 21 of the scan's 22 findings remain open; the other high one is the closed window that keeps listening.
- **Not committed:** `ui/notch.py`, `ui/widgets.py`, `tests/test_screen_changes.py`, `tests/test_panel_sizing.py` and the three living files, on top of `84cb282`.
- **Not verified:** the panel on a real display with real advice arriving. The measurement is the same code offscreen and on screen, but fonts differ, so the manual check with a real microphone and key (checklist §3) should include a long cue.

## 2026-11-27 — Bug and vulnerability scan of the whole codebase (no code changed)

The owner asked for the codebase to be scanned for bugs and vulnerabilities and for whatever was found to be added to the checklist, not fixed. Nothing in `core/`, `ui/`, `tests/` or `main.py` was edited.

### How it was done

- **Two agents, read-only, in parallel.** One read every line of `main.py` and `core/` (about 1,500 lines), the other every line of `ui/` (about 1,580) plus the `core/` calls it makes. Each got the list of open checklist items so it would not report them again, was told to prove each candidate with a throwaway probe built on the suite's fakes, and wrote its findings to a file under `.pytest_cache/tmp/` (ignored by git, temporary).
- **The lead checked the findings.** `core/session.py` and `main.py` were read in full beforehand; eleven findings were re-run with fresh probes (start-up with `:memory:`, the two JSON cases, the sources, the `.env` cut and its timing, the context size, the stale panel height, the window attributes, the model target on the pill, mute in the preview, Enter with no cue), and the session findings were confirmed against the code. All agreed with the agents' reports. The rest are recorded with the agents' own probe output.
- **Limits.** Everything ran offscreen on macOS with Python 3.15.2. Four findings depend on real Windows behaviour and are marked "by reading" in the checklist. A scan by two readers is not a proof that nothing else is wrong.

### What was found: 22 items, none already listed

| # | Severity | Finding | Where | Evidence |
| :--- | :--- | :--- | :--- | :--- |
| 1 | High | The open panel is sized one update behind, so new advice is cut off | `natural_height()` in `ui/widgets.py` | After a long cue and a 1 s wait: panel 551, content needs 605; cue label 35px tall, needs 89 |
| 2 | High | Closing the window leaves the app running and listening | `closeEvent`, `run_app()` | `WA_QuitOnClose` is False on the `Tool` window; after `close()` the state stayed "listening" with 0 audio stops and no visible window |
| 3 | Medium | Session state wrong after a failed call | `Session._report` | `state=listening mic.open=False` after a failed un-mute; an old meeting's call put the new meeting in "error" |
| 4 | Medium | A failed database write hides the transcript and advice; a failed `end_meeting` is not retried | `Session._process`, `_finish` | With the write lock held elsewhere: 1 transcriber call, 0 advisor calls, no transcript event, `ended_at=None` after stop |
| 5 | Medium | Screen-share hiding skips dropdown lists and tooltips | `toggle_screen_share` | Handles passed to `set_capture_excluded`: only the notch's; the combo list and the tooltip are separate top-level windows |
| 6 | Medium | A failing call is invisible while collapsed | `_show_session_error`, the toast | 4 failed transcriptions; the pill showed only ("Listening", emerald, pulsing) |
| 7 | Medium | A model target goes onto the pill unchecked | `apply_advice` | `Target: $9k` on the pill, `$18,500` in the matrix, no margin warning; target 0 gives `Target: $0` |
| 8 | Medium | The panel can be taller than the screen | `_target_rect`, `content_height` | 834px with the details open against 728 usable on a 1366×768 screen |
| 9 | Low | Three start-up failures print a traceback | `main.py` | `ALFRED_DB_PATH=:memory:` gives `ValueError` and exit code 1 |
| 10 | Low | Almost-JSON replies are shown raw | `_json_object` in `core/llm.py` | A trailing comma makes the whole reply the cue |
| 11 | Low | `.env`: slow on long whitespace, values cut at ` #` | `_parse_env_value` | 60,000 spaces: 3.2 s; `/data/Client #2/alfred.db` becomes `/data/Client` |
| 12 | Low | No cap on the number of context files; a missing folder is silent | `load_context` | 40 files: a prompt of 2,561,340 characters |
| 13 | Low | Stop helper thread failing to start leaves the microphone open | `Session.stop(wait=False)` | With `Thread.start` patched to raise: 0 audio stops, `start()` refuses for ever |
| 14 | Low | Model-named sources are not checked | `parse_advice` | `('signed_contract_2026.md', '/etc/passwd')` passed through |
| 15 | Low | Unreliable Windows error number in the log | `_last_error` | By reading |
| 16 | Low | Enter with no cue copies the placeholder | `copy_cue` | Clipboard became "Cues appear here once the conversation starts." |
| 17 | Low | Mouse wheel changes a closed dropdown on Windows | `ui/tabs.py` combo boxes | Fusion style: 75% became 50% with one wheel notch; unchanged on the macOS style |
| 18 | Low | Mute with nothing to mute shows "Muted" | `set_muted` | Preview: badge "● Muted", pill "Muted" |
| 19 | Low | Copy Quote Summary carries two unrelated prices | `quote_summary` | "Quote range: $8,000 – $10,400" and "Live quote: $18,500"; three clicks stored three rows |
| 20 | Low | Unbroken text is clipped | `label()` word wrap | A 400-character URL stays on one line, cut at the card's edge |
| 21 | Low | The length limit can split an emoji; the deal cannot be saved | `setMaxLength`, `save_deal` | Tail `'a\ud83d'`; the toast shows the codec error |
| 22 | Low | Holding Ctrl+K on Windows may flap the notch | global hotkey callback | By reading |

### Checked and found sound

SQL parameters, commits and lock order in the store; bad database files; file permissions (0600 and 0700); the key in `repr()`, logs and provider errors; hostile values in the configuration; the limits on model output; the quoter's arithmetic over all 63 combinations; bounded audio memory; stale results from a stopped meeting being dropped; no transcript or model text reaching a rich-text label, tooltip or the clipboard as HTML; worker callbacks reaching widgets only on the GUI thread; timers and animations stopped by `shutdown()`; and today's `reposition()` code, which ended at the right rectangle in 12,000 random steps once finding 1 was set aside.

### Status at the end of the session

- **Suite: 707 passed**, unchanged; no code file was touched.
- **Checklist totals:** 190 done and 156 open, of 346 (22 new open items in the new §4.1).
- **Not committed:** the screen-change work and the three living files, on top of `84cb282`.

## 2026-11-27 — The notch follows screen changes (checklist §1.1)

The owner confirmed the item proposed in the entry below and set two more working rules: at most two agents at a time, each replying in at most three points, and a heavy task is split into steps in the checklist instead of being done in one go. The item was split into four steps under its checklist line (window code, tests, verification, documents) and each was ticked as it finished.

### The problem

`_target_rect()` centres the notch at the top of `QApplication.primaryScreen().availableGeometry()`, but it ran only inside `update_geometry()`: on expand, collapse and a tab resize. Nothing listened to the screens. After a change of resolution, a monitor plugged in or removed, or a new primary screen, the notch stayed at its old coordinates, possibly off the visible area, until the user next expanded or collapsed it.

### What was built (`ui/notch.py`, 45 lines)

- **`reposition()`**: if the window has not been shut down, compute `_target_rect(current_state)`; if the geometry animation is running or the window is somewhere else, stop the animation and `setGeometry(target)` at once.
- **`_watch_screens()`**, called in `__init__` just before the first `update_geometry()`: connects the application's `primaryScreenChanged` and `screenRemoved` to `_on_screen_change(*_)`, `screenAdded` to `_on_screen_added(screen)`, and every existing screen's `availableGeometryChanged` through `_watch_screen(screen)`.
- **`_on_screen_added(screen)`** watches the new screen and repositions; **`_on_screen_change(*_)`** ignores what the signal carries and repositions.
- **`_unwatch_screens()`**, called from `shutdown()`: disconnects the three application signals and the live screens' signals, and tolerates `TypeError` (not connected) and `RuntimeError` (the screen object is already deleted).

### Decisions and what they cost

| Question | Chosen | Turned down | Cost of the choice |
| :--- | :--- | :--- | :--- |
| Which screens to watch | Every screen, and every signal recomputes from whatever the primary is now | Track "the screen I am on" and re-connect when it changes | A change on a non-primary screen calls `reposition()` for nothing (it compares two rectangles and returns). In return there is no state to keep and no disconnect from a `QScreen` that Qt has deleted. |
| Which signal on a screen | `availableGeometryChanged` | `geometryChanged` | None found: the available area is what `_target_rect()` reads, and it also changes when a menu bar, taskbar or dock changes size. |
| How to move | At once | With the 350 ms animation | No motion to soften the jump. A screen change is not a gesture by the user, and a slide from one monitor's coordinates to another's crosses the gap between them. |
| A screen change during an expand or collapse | Stop the animation and jump to its end size at the new place | Let it finish, then move | The last part of an opening animation is lost in that rare moment. Letting it finish would animate towards a position on the old screen. |
| Stopping at shutdown | Disconnect, and a `_shut_down` guard in `reposition()` as well | The guard alone | A helper of twelve lines. The `QApplication` outlives every window, and the suite builds hundreds of windows on one application, so connections left behind would pile up. |
| Which screen the notch belongs on | Still the primary screen | The screen under the pointer, or the one with the meeting window | Unchanged; it is the open decision in the checklist's multi-monitor item. |

### How the work was organised

The lead read the geometry code and wrote one contract (method names, what each does, what `shutdown()` must guarantee) into both prompts. One agent owned `ui/notch.py`, the other owned the new `tests/test_screen_changes.py`; both worked at once in the same tree and neither edited the other's file. The implementing agent finished first, with the suite at 672 because the test file did not exist yet; the test agent then ran its file against the finished code. The lead read both diffs, ran the suite and did the revert check below. No contract mismatch was found, and the one name outside the contract is `_unwatch_screens()`.

### Tests

`tests/test_screen_changes.py`: 9 functions, 35 tests after parametrizing over the four signals and the two states. A screen change is simulated by emitting Qt's own signals from the test (`qapp.primaryScreenChanged.emit(screen)`, `screen.availableGeometryChanged.emit(QRect(...))`), and a second monitor by patching `QApplication.primaryScreen` to return a stand-in whose `availableGeometry()` is `QRect(1920, 40, 1280, 720)`. They check: each signal re-centres a displaced window without an animation; the window lands on the new area with its size kept, collapsed and expanded; a running expand animation is cut short; no screen means no move and no error; a stub screen passed to `_on_screen_added` is connected and its signal re-centres; a window already in place is left alone; after `shutdown()` nothing moves and the application signals no longer reach the window; a second `shutdown()` is safe.

- **Revert check:** with the change to `ui/notch.py` taken out by a reverse patch, the file gives 23 failed and 12 passed. The 12 are the cases whose expected result is "nothing moves" (already in place, no screen), which are true of a window that follows nothing; they have value only next to the 23.
- **Mutations tried by the test agent** (in memory, nothing left behind): `reposition()` doing nothing, an animated move, no shutdown guard, no per-screen watch, no disconnect at shutdown. Each made tests fail.

### Smoke checks, and a check of these documents

Run after the work, at the owner's request, all on the offscreen platform:

- **Suite:** 707 passed in 5.7 seconds; all 37 Python files parse.
- **Real start and quit:** `main.py` (with `ALFRED_DB_PATH` pointing at a throwaway database inside the repo and no API key) and the `ui/notch.py` preview were each started as a process and sent Ctrl+C after 2 seconds. Both exited with code 0 and logged no error. The database file was created and then removed with the logs.
- **Screen follow in a real process:** a displaced window re-centred on `primaryScreenChanged`; expanded, it snapped to its target on `availableGeometryChanged` with the animation stopped; after `shutdown()` a `screenAdded` did not move it.
- **Documents against the tree:** the per-file test table in the checklist equals `pytest --collect-only` file by file (16 files, 707); the done and open counts equal the ticked and unticked lines (190 and 134); lessons run 1 to 81 without a gap. Three statements were stale and were corrected in the walkthrough: the list of what `shutdown()` stops (it lacked the screen connections), the "what happens when something fails" table (no row for a screen change, and the no-screen row did not say a returning screen re-centres the notch), and the no-screen trade-off that said the window waits for the next resize. The new working rules (one item at a time in steps, two agents at most) were added to the walkthrough's ground rules and to the checklist's standing decisions.

### Status at the end of the session

- **Suite: 707 passed, 0 failed, 0 skipped**, offline, in 5.8 seconds, after the last code change.
- **Not committed:** `ui/notch.py`, `tests/test_screen_changes.py` and the three living files, on top of `84cb282`.
- **Checklist totals:** 190 done and 134 open, of 324 (the item ticked, a done line for its tests and a new open manual check).
- **Not verified:** a real screen change. The tests prove the wiring from Qt's signals to the window. That macOS and Windows make Qt emit those signals, and that the new available area is already in place when they fire, has not been seen on hardware; it is a new manual-check item in checklist §3.

## 2026-11-27 — New checkout set up, next item proposed (no code changed)

A setup session in a fresh checkout, `a.l.f.r.e.d-base`, with `main` at `84cb282` and a clean working tree. No code file was edited.

- **What `84cb282` contains.** The pulse on the dot and the documentation audit, which the two entries below record as "not committed" (`git diff --stat 78dfc1f 84cb282`: `ui/notch.py`, `ui/theme.py`, `ui/widgets.py`, `tests/test_pulse_dot.py` and the three living files). The status line of `TODO_CHECKLIST.md` and the last bullet of Appendix A still said otherwise and were corrected.
- **Environment.** A new `.venv` in the repo root, built with the recipe in the walkthrough (`python3 -m venv`, `pip --no-cache-dir`, `TMPDIR` in a `.venv-tmp` folder inside the repo, deleted afterwards): Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0.
- **Baseline.** `TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen .venv/bin/python -m pytest -q`: **672 passed, 0 failed, 0 skipped** in 5.8 seconds, offline.
- **Working rules restated by the owner.** Concise offline pytest tests with network and audio mocked; nothing read or created outside the repo root; replies under five bullets with no offers; one checklist item at a time.

### Proposing the next item

Same rule as before: the first unchecked item, top to bottom, that can be finished and proven offline in this environment. One item only; the owner confirms before any code is edited.

| Order | Item (§1.1) | Verdict | Why |
| :--- | :--- | :--- | :--- |
| 1 | Check placement on real multi-monitor and high-DPI setups | Skipped | A manual check on real hardware, plus an owner decision on which screen the notch belongs on. |
| 2 | **Follow screen changes** | **Proposed** | Self-contained in `ui/notch.py`: `_target_rect()` reads `QApplication.primaryScreen()` only when `update_geometry()` runs (expand, collapse, tab resize), and no `QScreen` or `QGuiApplication` signal is connected. Testable offscreen by emitting the signals with a patched screen. |

Questions the item has to settle when it is built: which signals to follow (`primaryScreenChanged`, `screenAdded`, `screenRemoved`, and the primary screen's `availableGeometryChanged`), re-connecting to the new screen when the primary changes, moving at once or with the animation, not interrupting an expand or collapse that is running, and disconnecting on `shutdown()`.

### Status at the end of the session

- **Committed:** everything through the documentation audit, as `84cb282`.
- **Not committed:** this entry and the matching corrections in `TODO_CHECKLIST.md`. The walkthrough needed no change.
- **Not verified:** unchanged (nothing on Windows, on a real display, with a microphone or against Groq).

## 2026-11-27 — Documentation audit of the whole tree (no code changed)

The owner asked for the whole codebase to be read against the three living files, to catch everything that was missing or only summarised. No Python or test file was edited; the working tree's code changes are still only the pulse from the entry below.

### What was read

- Every line of `main.py`, `core/` (8 modules, 1,450 lines) and `ui/` (7 modules, 1,539 lines).
- `tests/conftest.py`, the outline of `tests/fakes.py`, and the name of every collected test (672, by `pytest --collect-only`), grouped by file and, for `tests/test_notch_ui.py`, by its 15 sections.
- `features/` (the PRD and the Manual), `design/DESIGN.md` (byte-identical to the copy in `features/`), the handlers and structure of `design/code.html`, `context/context.md`, `pyproject.toml`, `.env.example`, `.gitignore`.
- The five commits, with the tree of the scaffold commit.

### What the audit found, and what was done about it

| Finding | Evidence | Action |
| :--- | :--- | :--- |
| The checklist gave one total for the tests and no count per file or per feature. | Only "652 tests" and later "672 tests". | A table of the 15 test files with their counts in §3, and a *Tests:* line under each feature heading. The counts add up to 672. |
| Six owner decisions of 2026-11-26 were not in this checkout's files: fonts, pricing source, toggle hotkey, audio scope, meeting titles and the `&&` rule. Two were still listed as open spec conflicts, and one open item ("choose a hotkey that does not clash") contradicted the decision. | The project notes carry them as decided; `TODO_CHECKLIST.md` said "confirm before bundling fonts". | Written into the standing decisions and the spec-conflict list as settled, each with a separate open item where the code does not follow it yet. |
| Two decisions are not applied in the code. | `ui/theme.py` asks for `Manrope` and `JetBrains Mono` first, and `run_app()` for `Inter`; `Session.title` is the constant "Live meeting". | Reworded as explicit open items (§1.8, §1.2). |
| Behaviour that exists had no checklist line. | The macOS always-show flag, the shadow margin that ignores clicks, the strict `.env` parser, per-setting validation, the bounded audio queue that drops the oldest chunk, the discard of buffered audio on stop, the one-second wait after a failure, the prompt's "transcript is data" rule, the plain-text fallback of `parse_advice`, subscriber isolation in `Session._emit`. | Added as done items, each naming where it lives. |
| Twenty-five gaps had no open item. | Found by reading the code against the specs. Among them: nothing re-centres the notch when the screen changes; no single-instance guard; no logging set-up (no handler is ever added); a crash leaves a meeting open for ever; dropped audio is silent; the context is read once per launch; six store read methods have no caller outside tests; leftover strings and a signal nothing emits. | Added as open items in the section they belong to. |
| Three behaviours the code relies on have no test. | No test fails if a button label gets a single `&`, if the two safety lines leave the system prompt, or if a session subscriber raises. | Three open items in §3. Not fixed, because this pass changes no test file. |
| Three statements in the checklist were inexact. | The Deals heading is "Log Deal to Agency CRM & Ledger"; Enter also copies the cue while the notch is collapsed; the suite's declared Python range (3.12 and newer) has been run on 3.15.2 only. | Corrected, and the Python range became an open test item. |
| The journal had no overview, no entry for the scaffold, no account of the commits and no single list of problems. | A reader had to read every entry to learn what broke and why. | The timeline above, a baseline entry at the bottom, and Appendices A to C. |
| The walkthrough explained the flows but not the parts. | No schema reference, no state machine, no list of threads and locks, no table of what happens when something fails. | A subsystem reference, a threading and locking section, a failure-mode table, a shortcut reference, a context-file guide and a data map; lessons 64 to 76. |

### Checked and found accurate

The audit also looked for claims that the code no longer supports. These held: the window flags, sizes and animation timings in §1.1; the four tabs and their widgets; every button having a handler; the quoter's tables and totals; the schema (version 2) and its migration; one connection per thread with a writer lock; the 30-second timeouts and single retry on both Groq clients; all SQL parameterised; the only style sheet being `theme.GLOBAL_STYLE`; no `ctypes` or `keyboard` use in `ui/`; `main()` never starting the session.

### Verification

- **Counts:** `pytest --collect-only` gives 672 tests; the per-file numbers in the checklist sum to 672 and the 15 section counts of `tests/test_notch_ui.py` sum to 186.
- **History:** `git diff 9deec14 c37c6be` is empty, so the merge added nothing to the phase 4 tree.
- **Suite:** run again after the documents were written; the result is in the status below.
- **Limits of this audit:** it is one careful reading by one reader. Nothing was run on Windows, on a real display, with a microphone or against Groq, and the 25 new open items are what was noticed, not a proof that nothing else is missing.

### Status at the end of the session

- **Suite: 672 passed, 0 failed, 0 skipped**, offline, after the last edit.
- **Not committed:** the pulse (`ui/notch.py`, `ui/widgets.py`, `ui/theme.py`, `tests/test_pulse_dot.py`) and the three living files.
- **Checklist totals:** 188 done and 134 open, of 322 (165 and 112 at `78dfc1f`; 167 and 115 after the pulse).

## 2026-11-27 — Pulse on the pill's listening dot (checklist §1.1)

One checklist item, the one chosen in the entry below. The Template gives every status dot Tailwind's `animate-pulse`; the pill's dot was a static `●` character. Work ran in the `a.l.f.r.e.d-lab` checkout on `78dfc1f`.

| Before | After |
| :--- | :--- |
| `PillDot` was a `QLabel("●")`, coloured by the style sheet rule `QLabel[signal=…]`. | `PillDot` is a `StatusDot` (`ui/widgets.py`): an 8px circle it paints itself, in a colour looked up in `theme.SIGNAL_COLORS`, with an `opacity` property. |
| Nothing on the pill moved. | `CollapsedView.pulse`, a `QPropertyAnimation` on that opacity: 1.0 down to 0.5 and back in 2 seconds, looping. `NotchWindow._show_session_state()` switches it on for the states in `PULSE_STATES`, which is "listening" only. |
| | The pulse stops, and the dot returns to full opacity, when the state changes, when the pill is hidden behind the expanded panel or the window is hidden, and at `shutdown()`. |

### Decisions and what they cost

- **Only "listening" pulses.** The Template pulses always, but it is a still picture of a live call. Here a moving dot means "audio is being captured now" and a steady one means it is not; "muted", "error", "idle", "stopped" and the no-session "demo" are steady in their own colour. This follows the ground rule that the UI states only what the code does. Cost: the demo preview shows no motion.
- **Same numbers as the Template.** `animate-pulse` is opacity 1 → 0.5 → 1 over 2 seconds. `PULSE_MS = 2000`, `PULSE_MIN_OPACITY = 0.5`.
- **One loop that returns to its start.** `QEasingCurve.Type.SineCurve` maps progress 0 → 1 → 0 across one loop (checked: 0, 0.5, 1, 0.5, 0 at the quarter points), so the animation goes from the start value to the end value and back inside each loop. The alternatives were three key frames with a linear ramp (a visible corner at the dimmest point) or two animations chained in a group (more objects for the same curve).
- **It runs only while it can be seen.** `CollapsedView.showEvent` and `hideEvent` call `_sync_pulse()`, which starts the animation only if pulsing is wanted and the pill is visible. Otherwise Qt's animation timer would wake the process about 60 times a second to redraw a hidden widget.
- **`start()` is not a restart.** A session error goes "error" and straight back to "listening"; a repeated "listening" state must not snap the dot back to full brightness mid-fade. `QAbstractAnimation.start()` does nothing on a running animation, and a test holds that.
- **Cost measured.** In an offscreen event loop the pulsing pill used about 38 ms of CPU per 4 seconds (about 1% of one core); steady, about 2 ms. Offscreen has no real compositor, so this is an order of magnitude, not a battery figure.

### A bug found on the way: the opacity effect lost the dot

The first version kept the `QLabel` and put a `QGraphicsOpacityEffect` on it, the usual Qt way to fade a widget, with the animation on the effect's `opacity`. All 14 tests written for it passed, and 13 deliberate breakages of the code were each caught. Then two offscreen renders of the pill were saved to look at them, one at full opacity and one at the dimmest point. The full-opacity picture had **no dot at all**.

How it was narrowed down:

1. The pixel test in the suite did the same thing (pause, go to time 0, `grab()`) and passed, so the difference had to be in what came before the grab.
2. A probe that grabbed the pill in over a dozen situations always found the dot. The one thing the failing run had and the probe did not: the event loop had run, so the window had really been painted while the dot was partly faded.
3. A four-line reproduction confirmed it. Pause the pulse at a quarter of the cycle, call `QApplication.processEvents()` once, go to time 0, grab: the brightest green in the dot's rectangle was 10 (the pill's background) instead of 211. Without the `processEvents()` it was 211.

Cause, as far as Qt's behaviour shows it: below full opacity the effect renders the label into a pixmap and remembers it together with its offset on the device it was drawn for. At exactly full opacity it takes a shortcut and replays that remembered pixmap instead of painting the label. A change of opacity alone does not throw the pixmap away, because the label's content has not changed. After an on-screen paint the remembered offset belongs to the window (the pill sits 20px in, inside the shadow margin); replayed into a `grab()` of the pill it lands outside the dot's clip, and nothing is drawn. The live window was not seen to fail, since there the device and the offset stay the same, but the saved picture was wrong, this project compares such pictures with the Mockup, and anything that later moves the pill inside its window could meet the same stale offset.

Fix: no effect at all. `StatusDot` paints one ellipse with `QPainter.setOpacity()`, so there is nothing cached and every paint is computed from the current tone and opacity. It also draws the dot as the Template does, a real 8px circle, where the glyph's size and shape depended on the font. Cost: the dot's colour is no longer chosen by the style sheet, so `theme.SIGNAL_COLORS` repeats the four `signal` colours for widgets that paint themselves. The rule `#PillDot { font-size: 10px; }` was removed with the label.

The pixel test now paints the window for real mid-fade before it checks the full-opacity picture, which is the sequence that failed.

### Tests

20 new tests in `tests/test_pulse_dot.py`: the dot pulses while listening and loops for ever; the opacity at 0, ¼, ½ and ¾ of the cycle; the drawn pixel at the dot's centre is the theme colour at full opacity and halfway to the pill's background at the dimmest point; the drawn colour in four states; a change of opacity or tone repaints the dot on screen; six other states stop the pulse and restore full opacity, and "listening" starts it again; a repeated "listening" does not restart it; no pulse without a session, also after mute and unmute; the pulse stops while the panel is expanded or the window hidden and resumes afterwards; a state that arrives while expanded is applied on collapse; and `shutdown()` stops it for good.

Each of 17 deliberate breakages of `ui/notch.py`, `ui/widgets.py` and `ui/theme.py` makes at least one test fail. Two of them first survived (no repaint after a change of opacity, no repaint after a change of tone), because a `grab()` always paints afresh; the repaint test, which counts real paint events on the shown window, was added for them. The file was run 20 times in a row without a failure.

**Suite: 672 passed, 0 failed, 0 skipped** in about 5.5 seconds, offline (`TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen .venv/bin/python -m pytest -q`). The UI-only preview was also started for real and quit with Ctrl+C: exit code 0. Offscreen renders of the pill in five states were looked at: a clean circle in emerald, dimmed emerald, amber, red and grey.

### Also recorded, not built

At the owner's request the checklist has a new open item in §1.1: **drag to move the island**, press and hold it and drag it like a tab or a window. Nothing was implemented. The item lists what has to be settled first: the distance that turns a press into a drag (a click must still expand the pill), which part of the expanded panel is the handle, whether the position is remembered, how to get back to the top centre, and keeping the island on screen. Two smaller open items came out of this task: the dot inside the header's `Listening` badge does not pulse (it is a character in the badge text), and the pulse does not yet honour the system's reduce-motion setting.

### Status at the end of the session

- **Committed:** everything through the documentation audit, as `78dfc1f`.
- **Not committed:** `ui/notch.py`, `ui/widgets.py`, `ui/theme.py`, `tests/test_pulse_dot.py` and the three living files.
- **Not verified:** the pulse on a real display (smoothness, and whether it distracts during a call), and anything on Windows. Both are manual-check items.

## 2026-11-27 — New checkout set up, next task chosen (no code changed)

A setup session in a fresh checkout, `a.l.f.r.e.d-lab`, with `main` at `78dfc1f` and a clean working tree. No code file was edited.

- **What `78dfc1f` contains.** The toggle shortcut and the documentation audit that the two entries below record as "not committed" are now committed in it (`ui/notch.py`, `core/store.py`, the two test files and the three living files). The status line at the top of `TODO_CHECKLIST.md` still said otherwise and was corrected.
- **Environment.** A new `.venv` in the repo root: Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0. Built with `python3 -m venv` and `pip --no-cache-dir`, with `TMPDIR` pointing at a `.venv-tmp` folder inside the repo that was deleted afterwards, so pip wrote nothing outside the repo root. `uv` is installed on this machine but was not used, because its cache lives in the home folder.
- **Baseline.** `TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen .venv/bin/python -m pytest -q`: **652 passed, 0 failed, 0 skipped** in 5.6 seconds, offline. This matches the last recorded result, so the checkout and the environment are sound before any change.
- **Working rules restated by the owner.** Concise offline pytest tests with network and audio mocked; `TMPDIR` and everything else inside the repo root; short replies with no unasked offers; the three living files kept current in detail; and any promised follow-up in its own named section at the end of a reply.

### Choosing the next task

The rule used: take the first unchecked item in `TODO_CHECKLIST.md`, top to bottom, that can be finished and proven in this environment (offline, no display, no Windows machine, no microphone). One item only.

| Order | Item (§1.1) | Verdict | Why |
| :--- | :--- | :--- | :--- |
| 1 | Check placement on real multi-monitor and high-DPI setups | Skipped | A manual check on real hardware, plus an owner decision on which screen the notch belongs on. An agent session has no display at all (`primaryScreen()` is `None` on the native platform). |
| 2 | Expand automatically on voice activity | Skipped | Needs voice-activity detection, which is itself an open item (§2.2). Building it first would be two tasks. |
| 3 | **Pulse animation on the listening dot** | **Chosen** | Self-contained in `ui/notch.py` and `ui/theme.py`, testable offscreen, and it closes a visible gap with the Template, whose dots all carry `animate-pulse`. |

What was read to scope it, without editing: the pill dot is `CollapsedView.dot`, a `QLabel("●")` named `PillDot` whose colour comes from a `signal` style property set by `show_tone()`; `_show_session_state()` is the one place that sets it. The Template pulses four dots (`design/code.html` lines 92, 111, 672, 840). Questions the task has to settle when it is built: which states pulse (only "listening", or "demo" too), how to animate a style-sheet-coloured label (an opacity effect driven by a `QPropertyAnimation`, or a timer), and how the animation stops on shutdown so the suite's leak checks stay green.

### Status at the end of the session

- **Committed:** everything through the documentation audit, as `78dfc1f`.
- **Not committed:** this entry and the matching edits to the other two living files.
- **Not verified:** unchanged from the entry below (nothing on Windows, on a real display, with a microphone or against Groq).

## 2026-11-27 — Audit against the official Python, Qt and SQLite documentation

`core/` and `ui/` were read against the current official documentation and the checklist, looking for real bugs, leaks and small gaps. Four things were fixed, each with a test that fails on the old code. Sources read: [sqlite.org WAL](https://www.sqlite.org/wal.html), Python 3.15 [`sqlite3`](https://docs.python.org/3/library/sqlite3.html) and [`signal`](https://docs.python.org/3/library/signal.html), Qt 6.12 [Threads and QObjects](https://doc.qt.io/qt-6/threads-qobject.html) and [QGuiApplication](https://doc.qt.io/qt-6/qguiapplication.html), PyQt6 6.12 [signals and slots](https://www.riverbankcomputing.com/static/Docs/PyQt6/signals_slots.html) and [things to be aware of](https://www.riverbankcomputing.com/static/Docs/PyQt6/gotchas.html), and Riverbank's note on [unhandled Python exceptions](https://www.riverbankcomputing.com/static/Docs/PyQt5/incompatibilities.html).

| Finding | What the documentation says | Fix |
| :--- | :--- | :--- |
| An exception escaping any Qt slot aborted the process (exit 134 in a probe), skipping the end of the meeting and the database close. | PyQt calls `qFatal()` on an unhandled Python exception unless `sys.excepthook` has been replaced. | `run_app()` installs `NotchWindow.report_unhandled` for the life of the event loop: it logs the traceback and shows a toast with the error type only. The previous hook is restored afterwards. |
| Ctrl+C did nothing in the UI-only preview until another event woke Python (3.0 s in a probe, the length of its safety timer). | Python runs a signal handler only between bytecodes; the C-level handler just sets a flag. Qt's event loop is C++. | A 200 ms no-op `QTimer` in `run_app()` (`SIGNAL_POLL_MS`). The real preview now quits 0.14 s after SIGINT. Closes the open §1.1 item. |
| `NotchWindow()` raised `AttributeError` when no screen was attached; it happened in this session on the native platform. | `QGuiApplication::primaryScreen()` is a pointer and was `None` here. | `_target_rect()` keeps the window's position and only applies the size when there is no screen. |
| The worker thread and the GUI thread each write through their own connection, the pattern of SQLite's WAL-reset bug. | Fixed in SQLite 3.51.3 (backports 3.44.6, 3.50.7); needs two connections that write or checkpoint at the same instant. | `Store._write_lock` lets one thread write at a time; reads are not blocked. A packaging item asks for a fixed SQLite, since the lock cannot cover a second process. |

- **Checked and left as it is.** WAL plus `foreign_keys=ON` set on every connection in autocommit mode, then `autocommit=False` (the value the Python docs recommend); a rollback after every read so no snapshot is pinned and checkpoints are not starved; `synchronous` left at FULL for durability; one connection per thread, all closed by `Store.close()`; session callbacks reaching widgets only through queued signals in `ui/bridge.py`; every `QObject` created after the `QApplication`; clean-up on `aboutToQuit`; 30-second timeouts on both Groq clients.
- **Trade-offs.** The wake-up timer costs five tiny wake-ups a second; `signal.set_wakeup_fd()` with a socket notifier would cost none but needs a socket pair on Windows. The writer lock makes a second writer wait in Python instead of in SQLite's busy handler, with the same result. The exception hook keeps the app running after an unknown error, which is right during a live call but means the log, not a crash, is where the error shows.
- **Scheduled check.** At the owner's request an hourly Ink routine (at minute 7) runs `TMPDIR="$PWD/.pytest_cache/tmp" ./.venv/bin/pytest tests/test_best_practice_audit.py -q`. It was set to stay silent when the tests pass and report failures only; the run by hand passed (5 tests, 0.77 s). The routine was deleted later the same day, before its first scheduled run, and the routine list was confirmed empty for this chat and for the account. The full suite then passed once more (652 tests).
- **Found, not fixed.** The Groq clients are never closed explicitly (one per provider, released at exit); now a checklist item. This machine's SQLite is 3.54.1, so the WAL-reset bug could not occur here either way.

### Tests

5 new tests in `tests/test_best_practice_audit.py`: the window with no screen, Ctrl+C sent from outside a Qt slot, a failing slot under `run_app()`, the toast text of the hook, and a second writer waiting for the lock while a read goes through. All 5 fail with `ui/notch.py` and `core/store.py` reverted.

**Suite: 652 passed, 0 failed, 0 skipped** in about 5.7 seconds, offline (`TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen ./.venv/bin/python -m pytest -q`).

### Status at the end of the session

- **Not committed:** the toggle shortcut and this audit (`ui/notch.py`, `core/store.py`, `tests/test_notch_ui.py`, `tests/test_best_practice_audit.py` and the three living files).
- **Not verified:** anything on Windows or on a real display. The audit read `core/` and `ui/` once; it is not a proof that nothing else is wrong.

## 2026-11-27 — In-window toggle shortcut, ⌘K on macOS (checklist §2.10)

One checklist item. Until now the only keyboard toggle was the system-wide `Ctrl+K`, which needs the `keyboard` library and exists on Windows only, so on macOS the notch could be opened with the mouse alone. Work ran from a fresh `.venv` in the repo root of the `a.l.f.r.e.d-next` checkout (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0).

| Before | After |
| :--- | :--- |
| No keyboard toggle on macOS, or on Windows without `keyboard`. | `NotchWindow.shortcut_toggle`, a window-level `QShortcut` on `TOGGLE_SHORTCUT = "Ctrl+K"`, calls `toggle_expand()`. Qt maps Ctrl to the Command key on macOS, so the same line is `⌘K` there. |
| The result of `hotkeys.register()` was ignored. | When the system-wide hotkey registers, the window shortcut is disabled; otherwise it stays on. Exactly one of the two is live. |
| `keyPressEvent` handled Esc and Enter for a window that is not active. | It also handles the toggle key, under the same conditions as the shortcut (enabled, not an auto-repeat). |
| Nothing on screen named the key. | The pill's tooltip reads `Expand (⌘K)` on macOS and `Expand (Ctrl+K)` elsewhere, from `QKeySequence.toString(NativeText)`. |

- **Decision: one key sequence, no platform branch.** `QKeySequence("Ctrl+K")` already means `⌘K` on macOS. A `sys.platform == "darwin"` branch with `MetaModifier` would have bound the physical Control key instead, the opposite of the decision on record (Ctrl+K, ⌘K on macOS).
- **Decision: the window shortcut gives way to the global hotkey.** `keyboard.add_hotkey()` does not swallow the key by default, so on Windows the focused notch would get both the global callback and the window shortcut, and two toggles cancel out. The alternative, enabling the shortcut only on macOS, would have left Windows without `keyboard` with no toggle.
- **Decision: no auto-repeat.** Holding the keys must not open and close the notch several times a second.
- **Trade-off accepted.** A window shortcut fires only while the notch is the active window, so `⌘K` does not summon it from another application. A system-wide macOS hotkey needs a native API and is now its own checklist item. The footer hint stays `Esc to collapse`, as in the Mockup; the key is named in the pill's tooltip instead.
- **Known and left alone.** In a focused text field on Linux, Ctrl+K is the field's "delete to end of line", so the field keeps it; macOS and Windows are not affected and Linux is not a target. The checklist item "Handle a failed hotkey registration" stays open: the fallback now exists, but the user is still not told.

### Tests

9 new tests in `tests/test_notch_ui.py` (section "in-window toggle shortcut"): the key sequence and tooltip, the shortcut's `activated` signal, a real key press through `QTest.keyClick`, three other K combinations that must do nothing (plain K, physical Control on macOS, Ctrl+Shift+K), an auto-repeat press, and the shortcut being off with a registered global hotkey and on when registration fails. With the code change reverted, the 5 positive tests fail and the 4 "does nothing" tests pass, as expected.

**Suite: 647 passed, 0 failed, 0 skipped** in about 4.9 seconds, offline (`TMPDIR="$PWD/.pytest_cache/tmp" QT_QPA_PLATFORM=offscreen ./.venv/bin/python -m pytest -q`).

### Status at the end of the session

- **Committed:** everything up to the pill mode text, as `16f2d78` on `main`.
- **Not committed:** this change (`ui/notch.py`, `tests/test_notch_ui.py` and the three living files).
- **Not verified:** a real `⌘K` press on a Mac display. The session had no display (`QApplication.primaryScreen()` returned `None` on the native platform), so only the offscreen platform was exercised. Nothing was run on Windows.

## 2026-11-26 — Pill mode text follows the session (checklist §1.1)

One checklist item, chosen as the smallest of three candidates, done with tests and an independent review. Work ran from a `.venv` inside the repo root (Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0).

| Before | After |
| :--- | :--- |
| The collapsed pill always read `Live Copilot`; the label was created inline and nothing could reach it. | `CollapsedView.sub_label` (`PillSub`) is set by `show_mode()`, called from `NotchWindow._show_session_state()` next to `show_tone()`. |
| Only the dot colour and the target followed the session. | `PILL_MODES` in `ui/notch.py` gives `Listening`, `Muted`, `Stopping`, `Error` and `Demo`; idle, stopped and unknown states show `Live Copilot`. |

- **Review.** A separate reviewer traced every caller of `_show_session_state()`, the layout, the threads and the specs in `features/` and `design/`, and asked for no code fix. It found one untested path, mute with no session attached, which now has a test.
- **Known and left alone.** The `Target` badge sits after the mode text, so it moves left by up to 35px with shorter text; nothing clips. A recoverable error returns to "listening" at once, so `Error` stays on the pill only when the session stays in error. An older queued state from the worker can still land after a newer one set on the GUI thread; that predates this change and affects the badge and footer too.
- **Scheduled check.** At the owner's request an hourly routine ran `tests/test_pill_mode_text.py`. It was deleted the same day, and the routine list is empty.

### Tests

10 new tests in `tests/test_pill_mode_text.py`: each state through `fake_session.emit("state", …)`, the reset to `Live Copilot` after a meeting, `Demo` with no session, and mute without a session. Temp folders stay inside the repo with `TMPDIR="$PWD/.pytest_cache/tmp"`.

**Suite: 638 passed, 0 failed, 0 skipped** in about 4.6 seconds, offline (`TMPDIR="$PWD/.pytest_cache/tmp" ./.venv/bin/pytest -q`).

### Status at the end of the session

- **Committed:** the phase 4 tree, as `c37c6be` on `main`.
- **Not committed:** this change (`ui/notch.py`, `tests/test_pill_mode_text.py` and the three living files).

## 2026-11-26 — Phase 4: non-blocking Stop, `.env` paths, quote de-duplication, packaging research

Three items left open by phase 3 were approved by the owner and done, each with tests. A packaging comparison was researched; nothing was built.

### Stop Listening no longer blocks the window

| Before | After |
| :--- | :--- |
| `NotchWindow.stop_listening()` called `Session.stop()`, which stopped the audio device, joined the worker thread (up to 5 seconds while a Groq call was in flight) and wrote the meeting's end, all on the GUI thread | It calls `Session.stop(wait=False)`, which returns at once |
| The window froze until the join finished | A helper thread (`alfred-session-stop`) releases the device, waits for the worker and ends the meeting row; the session is in a new "stopping" state until then |
| | The button reads "Stopping…" and is disabled, the badge reads "● Stopping", and "stopped" arrives through the bridge like any other state |

Decisions:

- **Nothing more is captured or stored from the click.** `stop()` clears the running flag and freezes the elapsed time before it returns, so a result that arrives afterwards is dropped exactly as before. The device itself is released first thing on the helper thread.
- **`start()` raises `RuntimeError` while a stop is under way** rather than waiting. Both would share the one audio device, and a silent wait would bring the freeze back. `start_listening()` checks for "stopping" first and shows a toast.
- **`stop()` with no argument still waits**, and also waits for a stop already under way. `main()` uses it on quit, so the meeting is ended before the database closes.
- **State changes are delivered in order.** A lock is held while a state is set and announced, so "stopping" always reaches subscribers before the helper's "stopped", and an "error" from the worker cannot land after "stopping".
- **The footer says "● Mic: Stopping"**, not "Off", until the device is actually released.

Remaining limit: quitting while a call is in flight keeps the process alive for up to 5 seconds after the window has closed. A late failure after Stop still shows a toast.

### Relative paths in `.env`

A relative `ALFRED_DB_PATH` or `ALFRED_CONTEXT_DIR` written in the env file is now joined to that file's folder, so `ALFRED_DB_PATH=data/alfred.db` means the same database wherever the app is launched from. Absolute and `~` paths are unchanged. A relative value from the real environment is left as written, relative to the launch folder, as a shell would treat it. A symlinked env file anchors to the folder the link is in. `.env.example` says so.

### Repeated services in `quote()`

A service named more than once is charged once. Unknown names are still rejected first. The UI could not produce a repeat (the services are checkboxes), so no visible behaviour changed.

### Packaging research

PyInstaller and Nuitka were compared from their own documentation, PyPI, and Apple's and Microsoft's signing pages. The summary and sources are in `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Outcome: PyInstaller in one-folder mode, built separately on each OS. Three things it turned up need the owner: PyQt6's licence (GPL v3 or commercial) constrains how a build may be distributed, a packaged app should not read `.env` from beside its code, and neither tool cross-compiles, so a Windows build needs a Windows machine or CI runner.

### Licence decision

The owner chose to **keep PyQt6 and distribute ALFRED under GPL v3**. A Riverbank commercial licence and a move to PySide6 were the alternatives. It is recorded under the standing decisions in `TODO_CHECKLIST.md`. Not done yet: the `LICENSE` file, the licence field in `pyproject.toml`, and a check that every bundled dependency is GPL v3-compatible.

### Scheduled test watch (trial, removed)

At the owner's request a helper script, `scripts/ci_watch.sh`, ran the full suite and appended one PASS or FAIL line to `ci_watch.log`, and an Ink routine ran it every 2 minutes. The script was first checked by hand against a throwaway log: PASS on the green suite, and FAIL with the test named when a deliberately failing test was added (and removed again). The routine then ran twice on schedule:

```
2026-11-26T12:12:10-0800 PASS exit=0 628 passed in 4.59s
2026-11-26T12:14:10-0800 PASS exit=0 628 passed in 4.58s
```

The owner then asked for it to be taken down. The routine was deleted (the routine list is empty), and the script, its `scripts/` folder and the log were removed, so nothing runs in the background. Real CI on macOS and Windows runners is still an open item.

### Tests

23 new tests: 13 in `tests/test_nonblocking_stop.py`, 7 for `.env` paths in `tests/test_config.py`, 1 in `tests/test_main.py` and 2 in `tests/test_quoter.py`. Four existing tests that asserted "stopped" immediately after a click now wait for it, and the `FakeSession` double's `stop()` gained the `wait` argument. Each change was removed in turn to confirm a test fails without it, and the thread tests were run 25 times in a row without a failure.

**Suite: 628 passed, 0 failed, 0 skipped** in about 4.7 seconds, offline, same environment as before.

### Status at the end of the session

- **Code:** the notch app is wired end to end (settings, SQLite store, session, UI); Stop Listening is non-blocking; `.env` paths are anchored; `quote()` de-duplicates services.
- **Tests:** 628 passing, offline, on macOS with the offscreen Qt platform.
- **Decisions on record:** pytest with everything external mocked; local-first SQLite; macOS and Windows; mockup palette; capture only from Start Listening; hidden from screen shares by default on Windows; GPL v3 with PyQt6.
- **Not verified:** anything on real Windows, a real microphone, real Groq calls, and any packaged build.
- **Not committed:** everything since `c88a452` is in the working tree only.
- **Next, in the order the checklist suggests:** commit; add the GPL v3 `LICENSE`; a manual run with a real key and microphone; a Windows check of screen-share hiding and the hotkey; CI; the PyInstaller build; the dashboard.

## 2026-11-26 — Phase 3: owner decisions and independent review

### Owner decisions

- **Explicit Start Listening.** Audio capture must not begin until the user asks for it.
- **Screen shares.** The notch stays hidden from screen shares by default on Windows (`ALFRED_HIDE_FROM_SCREEN_SHARE=1`).
- **Context7.** The unused documentation MCP server entry was removed from the Ink account. It never connected.

### Start Listening

| Before | After |
| :--- | :--- |
| `main()` called `session.start()` at launch whenever the session had an audio source | `main()` never starts the session |
| No way to start or stop a meeting from the UI | `StartListeningBtn` on the Live copilot tab calls `NotchWindow.start_listening()` / `stop_listening()`; it reads "Start Listening" or "Stop Listening" from the session state |
| Nothing said what pressing start would do | The button's tooltip says that microphone audio, the transcript and context files go to Groq |
| | With no audio source (no key or packages) the button is disabled and says why; `start_listening()` refuses and shows a toast |

Stopping ends the meeting row; starting again creates a new meeting. A failing `start()` or `stop()` is logged and shown as a toast. Covered by `tests/test_listening_consent.py` (11 tests), including one with a real `Session` and database that shows no meeting row, no audio start and no transcript exist before the button is pressed.

Suite after this change: 557 passed.

### Independent review

A second agent on a different model (Opus 5.5), with no knowledge of how the code was written, cross-checked the changed files and the 557 tests against `TODO_CHECKLIST.md` and the `features/` specs. It was told to distrust the passing suite, fix only what was validly wrong, and add a test for each fix. The coordinator then read every change, re-ran the suite and dealt with what the reviewer had found but left alone.

Bugs the reviewer fixed (tests in `tests/test_review_fixes.py`):

| Bug | Where | Fix |
| :--- | :--- | :--- |
| A call that failed after Stop moved the session from "stopped" to "error"; the button then read "Stop Listening" and did nothing, so listening could never be started again | `Session._report()` | The state changes to "error" only while the session is running |
| A chunk transcribed during Stop and restart was saved into the new meeting | `Session.step()` / `_process()` | Each cycle carries the stop event of its own run and drops its result if that run has ended |
| Quitting while listening logged two tracebacks | `SessionBridge._forward()` | The signal lookup moved inside the guard that handles a deleted Qt object |
| Mute pressed before Start Listening was not shown and could not be undone; listening then began muted | `NotchWindow._show_session_state()` | The mute button also follows `session.muted` |
| Ctrl+C in the terminal aborted the process (exit code -6), leaving the meeting open and the store unclosed | `run_app()` | A `SIGINT` handler quits through Qt and the previous handler is restored afterwards |
| A database path that is a folder, read-only, not SQLite or from a newer version gave a traceback | `main.main()` | One line on stderr and exit code 2 |
| Text containing `{}` after the model's JSON reply made the whole reply appear as the cue | `core/llm.py` `_json_object()` | `raw_decode` reads the first JSON object and ignores what follows |

The reviewer also seeded 25 deliberate bugs into a scratch copy. Thirteen were not noticed by the 557 tests, including removing the audio stop from mute and the 64-bit window-handle declaration for the Windows call. It added tests until all 25 were caught.

Fixed by the coordinator from the reviewer's "found, not fixed" list, each with a test:

- **A microphone that fails to start** left a meeting row and a button reading "Stop Listening". `NotchWindow.start_listening()` now ends the meeting again and says so.
- **An empty `choices` list from Groq** raised `IndexError`. `GroqAdvisor.advise()` treats it as no advice.
- **`money_short(1_000_000)`** returned "$1000k"; it now returns "$1M".
- **`parse_money()`** rounded halves to even and accepted `1,,2`. It now uses `Decimal`, rounds halves up and accepts commas only as thousands separators.
- **Transcript text had no length limit on screen.** The label shows at most 600 characters; the database keeps the full text.

Left open (now in `TODO_CHECKLIST.md`): Stop and quit can freeze the window for up to 5 seconds while a call is in flight; a late failure after Stop still shows a toast; Ctrl+C is not handled promptly in the UI-only preview; relative paths in `.env` resolve against the launch folder; `quote()` charges a repeated service twice.

Corrections the reviewer asked for in the living documents were made: the margin-guard warning cannot trigger with today's fixed numbers; screen-share hiding by default applies only when started through `main.py`; private file modes apply only to newly created files; the claim that a dropped connection "cannot freeze the UI" was too strong.

**Suite after the review: 605 passed, 0 failed, 0 skipped** in about 4.3 seconds, offline, on the same environment as before. A real offscreen run of `main.main()` exits with code 0 and creates no meeting row at launch.


## 2026-11-26 — Phase 2: parallel implementation

First code changes since the scaffold commit `c88a452`. The static notch prototype becomes a wired application: the UI reads and writes through `core`, and a `Session` drives the audio → transcript → advice pipeline. Without an API key or the optional packages the app runs with an idle session and no network use.

This entry was drafted from the phase contract while the code was landing, then corrected against the files in the tree. Its author did not run the tests. Full-suite result after the combine step:

**546 passed, 0 failed, 0 skipped** in about 3.5 seconds: `QT_QPA_PLATFORM=offscreen .venv/bin/python -m pytest -q` on Python 3.15.2, PyQt6 6.12.1, pytest 9.2.0 and pytest-qt 4.5.0, macOS, offscreen platform. The app was also started for real through `main.main()` and through `python ui/notch.py`; both quit with exit code 0, where the prototype aborted with 134. Nothing was run on Windows, against Groq or against a microphone.

### How the work was organised

1. **Contract first.** One written interface contract fixed the package layout, every module's public names and signatures, the widget object names that tests look up, file ownership and the owner's standing rules.
2. **Five agents in parallel, one working tree, disjoint files.**

| Agent | Owns |
| :--- | :--- |
| Frontend | `ui/notch.py`, `ui/__init__.py`, and the new `ui/tabs.py`, `ui/widgets.py`, `ui/theme.py`, `ui/formatting.py`, `ui/bridge.py` |
| Backend and database | `core/store.py`, `core/quoter.py`, `core/audio.py`, `core/stt.py`, `core/llm.py`, `core/session.py`, `core/__init__.py`, `main.py`, `context/*.md` |
| Testing | `pyproject.toml`, `requirements.txt`, `requirements-dev.txt`, `tests/` |
| Security and code quality | `core/config.py`, `core/platform_support.py`, `.env.example`, `.gitignore` |
| Journaling | `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md` |

3. **Shared-tree rules.** Edit only your own files. Ask for a change to someone else's file in your report instead of making it. No git command that changes state. No database or scratch files in the repo.
4. **Combine step.** The coordinator collects the five reports, applies cross-owner change requests, runs the full suite and updates `TODO_CHECKLIST.md`, which no agent edits.

### Architecture changes

- **Packages.** `core/` and `ui/` each have an `__init__.py`. Everything imports from the repo root (`from core.store import Store`, `from ui.notch import NotchWindow`). pytest gets the root through `pythonpath = ["."]` in `pyproject.toml`.
- **Entry point.** `main.py`: `main()` calls `load_settings()`, opens `Store(settings.db_path)` as a context manager, calls `build_session()`, starts the session only if it has an audio source, then hands store, session and settings to `ui.notch.run_app()`. The session is stopped and the store closed on the way out. Importing `main` has no side effects; PyQt is imported inside `main()`. A bad setting prints one line and returns exit code 2.
- **Dependency injection.** `NotchWindow(store=None, session=None, settings=None, hotkeys=None)`. With nothing injected the window shows the mockup's demo text and touches no disk, network or OS hook. `run_app()` is the only place that creates a real `HotkeyManager`.
- **`core/` is free of Qt.** `ui/` imports `core`; never the reverse.
- **UI split by role.** `ui/notch.py` keeps the window, the two views and the wiring. The four pages moved to `ui/tabs.py`; they own widgets and emit signals, and `NotchWindow._connect_views()` connects them. `ui/widgets.py` has the small factories (`label`, `button`, `card`, `row`), `ui/formatting.py` has `money`, `money_short`, `parse_money` and `clock`.
- **Settings from the environment.** `core/config.py`: a frozen `Settings` dataclass built by `load_settings(env, env_file)`. Real environment variables win over the `.env` file. `repr()` shows the key as `'***'`. Invalid values raise `ValueError` that names the variable and never echoes the value.
- **One guarded home for Windows-only calls.** `core/platform_support.py`: `set_capture_excluded(hwnd, excluded)` and `HotkeyManager`. `ctypes.windll` and the `keyboard` package are touched only inside functions and only when `sys.platform == "win32"`, read at call time. `ui/` no longer mentions `ctypes` or `keyboard`.
- **Pluggable providers.** Three `Protocol` interfaces, each with a fake and a real implementation whose optional package is imported inside a method:

| Interface | Fake | Real | Optional package |
| :--- | :--- | :--- | :--- |
| `AudioSource` (`core/audio.py`) | `FakeAudioSource` | `SoundDeviceAudioSource` | `sounddevice` |
| `Transcriber` (`core/stt.py`) | `FakeTranscriber` | `GroqTranscriber` | `groq` |
| `Advisor` (`core/llm.py`) | `FakeAdvisor` | `GroqAdvisor` | `groq` |

- **Groq classes.** Both accept an injected `client`, and both strip the API key from any exception message before re-raising.
- **`Session` orchestrator** (`core/session.py`, no Qt). `subscribe(event, callback)` for `transcript`, `advice`, `state` and `error`. `start()` creates the meeting row and, when there is an audio source, a daemon worker thread named `alfred-session`. `step()` runs one synchronous cycle: read chunk, transcribe, store, advise, store, callbacks. `set_muted()` stops the audio source, so nothing said while muted is captured. `stop()` joins the worker and ends the meeting; it is idempotent. Provider errors are caught, sent to `error` subscribers and do not kill the worker. `build_session(settings, store)` returns a plain `Session(store)` with no audio when the key, `groq` or `sounddevice` is missing; it does not raise.
- **UI bridge.** `ui/bridge.py`: `SessionBridge(QObject)` subscribes to the four events and re-emits each as a Qt signal (`transcript(str, str)`, `advice(object)`, `state(str)`, `error(str)`). The callbacks may arrive on the worker thread; the slots run on the GUI thread. `SessionBridge.stop()` drops later callbacks, because `Session` has no unsubscribe.
- **Theme.** `ui/theme.py` holds the palette tokens and builds `GLOBAL_STYLE` from them. Widgets pick a style through properties (`role`, `tone`, `variant`, `card`) instead of inline style strings.
- **Sizing and placement.** The hard-coded `TAB_HEIGHTS` table is gone. `ExpandedView.content_height()` adds up the header, tab bar, current page, toast and footer with `natural_height()`. The window is centred on `availableGeometry()` including the screen's x and y offset.
- **Negotiation model.** `core/quoter.py` gained `SERVICES`, `TIMELINES`, `RETAINERS`, `LEVERS`, and `negotiate(applied, target, floor)` returning a frozen `Negotiation` (current price, concession, headroom, ARR bonus, `below_floor`). Prices are unchanged.
- **Store schema.** Version 2 adds `meetings` and `deals` tables and a `meeting_id` column on `transcripts`, `advice` and `quotes`. New methods: `start_meeting`, `end_meeting`, `list_meetings`, `log_quote`, `recent_transcripts`, `latest_advice`, `list_quotes`, `save_deal`, `list_deals`, `pipeline_summary`, `schema_version`, `close`.
- **Context.** `context/context.md` now holds sample services, pricing rules and negotiation limits copied from `core/quoter.py` and the mockup. `build_system_prompt()` puts every `*.md` file in the folder into the system prompt.
- **Project files.** `pyproject.toml` (project metadata, optional extras, pytest settings), `requirements.txt` (PyQt6 only), `requirements-dev.txt` (adds pytest and pytest-qt), `.env.example`, and a wider `.gitignore` (SQLite sidecar files, audio captures, key material, logs, caches).

### Bugs fixed

| Bug | Cause | Fix |
| :--- | :--- | :--- |
| Process abort on quit, exit code 134 | `app.aboutToQuit.connect(notch.closeEvent)` called `closeEvent()` with no event. That raised `TypeError`, and PyQt6 turns an unhandled exception in a slot into a process abort. | `NotchWindow.shutdown()` takes no arguments and is idempotent: it stops the timers and the animation, stops the bridge and unregisters hotkeys. `run_app()` connects `aboutToQuit` to `shutdown`; `closeEvent(event)` calls it too. |
| Four dead buttons | `Open Matrix`, `Negotiate & Estimate`, `Save Deal` and `Save to Deals Database & Pipeline` were drawn but never connected. | `OpenMatrixBtn` and `EstimateBtn` call `open_negotiation()`, which is `show_tab(TAB_NEGOTIATION)`. `SaveDealBtn` and `CommitDealBtn` call `save_deal()`: read the form, `store.save_deal()`, emit `deal_saved(id)`, show a toast. |
| Screen-share toggle could say "hidden" while visible | `toggle_screen_share()` wrapped the Windows call in `except Exception: pass` and ignored its return value. | `set_capture_excluded()` returns `True` only when `SetWindowDisplayAffinity` reported success, and `False` off Windows. `toggle_screen_share()` returns the real state. On failure the toggle is unchecked again and `ScreenShareStatus` reads "Hiding is unavailable on this platform." |
| Hotkey setup removed other hooks | `keyboard.unhook_all()` removes every hook in the process, not only ALFRED's. A system-wide `esc` hook also fired on every Esc press in any application. | `HotkeyManager.unregister_all()` removes only the hotkeys that manager added. The only global hotkey registered is `ctrl+k`. Esc is an in-app `QShortcut` with a `keyPressEvent` fallback. |
| Store unusable from a second thread, never closed | One `sqlite3` connection made in `__init__`; with the default `check_same_thread=True` any other thread gets `ProgrammingError`. There was no `close()`. | One connection per thread, kept in `threading.local`. `Store.close()` closes all of them and is idempotent; `Store` is a context manager. |
| `quotes` table had no writer | Only `log_transcript()` and `log_advice()` existed. | `Store.log_quote()` and `list_quotes()` exist. `NotchWindow._record_quote()` calls `log_quote()` when the user acts on a quote (`LogDealBtn` or `CopyQuoteBtn`); this was added in the combine step. |
| `quote()` raised `KeyError` and priced unknown services at $0 | `WEEK[timeline]` and `RET[retainer]` were bare lookups; `BASE.get(s, 0)` hid unknown services. | An unknown service, timeline or retainer raises `ValueError` naming the bad value. An empty selection is valid and returns `(0, 0, 0, 0)`. |

### SQLite decisions

Each decision answers a gotcha that was confirmed by running it here (Python 3.15.2, SQLite 3.54.1) during the phase 1 research.

| Gotcha | What `core/store.py` does |
| :--- | :--- |
| With `autocommit=False` a transaction is open from the moment of connecting. `PRAGMA journal_mode=WAL` then raises `OperationalError`, and `PRAGMA foreign_keys=ON` is silently ignored. | `_open()` connects with `autocommit=True`, issues both PRAGMAs, runs the migration, and only then sets `conn.autocommit = False`. |
| A schema created with `executescript` under `autocommit=False` is lost unless it is committed. | The store no longer uses `executescript`. `_migrate()` runs each statement inside an explicit `BEGIN IMMEDIATE` … `COMMIT` while still in autocommit mode, and rolls back on any error. |
| The default connection raises `ProgrammingError` when used from another thread. | One connection per thread. The session worker and the GUI thread each get their own. They are opened with `check_same_thread=False` only so that `close()` can close them from any thread; each is still used by one thread, behind a per-connection lock. |
| `with conn:` commits or rolls back. It does not close. | `_write()` wraps every write in `with conn:`. Closing is separate: `Store.close()`, plus cleanup of connections whose thread has ended. |
| The schema will keep changing. | `PRAGMA user_version` holds the schema version (`SCHEMA_VERSION` is 2) and is set in the same transaction as each migration step. A database from the scaffold code is version 0 with the three old tables; it gets the new tables and columns in place. A database newer than the app is refused with `RuntimeError`. |

Two more choices in the same file: reads end with `conn.rollback()`, so the next read on that connection sees fresh data; and `Store(":memory:")` raises `ValueError`, because an in-memory database is private to one connection.

### Technical decisions and why

- **Contract-first parallel work.** Code, tests and docs were written at the same time. They only fit together if names and signatures are fixed beforehand.
- **Local-first SQLite.** The owner's rule. No server and no login, and it works offline. WAL lets a future dashboard read while the notch writes. The default database location is the per-user data folder, not the working directory.
- **Platform guards behind `sys.platform == "win32"`.** A guard here is an explicit platform check plus a truthful return value. The app no longer depends on swallowed exceptions to run on macOS, and a failed call on Windows is reported to the user.
- **No new runtime dependency beyond PyQt6.** `keyboard`, `sounddevice` and `groq` are optional and imported inside functions. Missing packages lead to an idle session, not an import error at startup. The `.env` reader is a small built-in parser instead of `python-dotenv`.
- **Fakes instead of real services.** `FakeAudioSource`, `FakeTranscriber` and `FakeAdvisor` ship in `core`, and the Groq classes take an injected client, so tests need no API key, microphone or network.
- **Mockup palette as the single theme.** `design/screen.png` and `design/code.html` win over `DESIGN.md`. Colours are named once in `ui/theme.py`.
- **Secrets stay out of output.** The key is read only from the environment or `.env`, masked in `repr()`, left out of error messages and stripped from provider exceptions.

### Checked against the tree

Read at 11:21 PST, after the other four agents' files had stopped changing: `ui/*.py`, `core/*.py`, `main.py`, `tests/`, `pyproject.toml`, `requirements*.txt`, `.env.example`, `.gitignore` and `context/context.md`. Every module, function, signal and widget object name in the contract was found. The coordinator's later edits are listed under "Combine step".

Where the code differs from the contract:

- `ui/` has three more modules than planned: `tabs.py`, `widgets.py`, `formatting.py`.
- `main()` reads `.env` from the folder that holds `main.py`, not from the working directory.
- `core/store.py` avoids `executescript` altogether and opens connections with `check_same_thread=False` (see "SQLite decisions").
- `SoundDeviceAudioSource` takes an extra `source` argument; `FakeTranscriber` and `FakeAdvisor` also accept exceptions to raise.

Verified only through test doubles:

- **Windows and live-service behaviour.** `SetWindowDisplayAffinity`, the `keyboard` hotkey, `sounddevice` capture and the Groq calls exist in code and are exercised only through doubles.

### Combine step

Done by the coordinator after all five agents reported.

- **One agent had to be resumed.** The testing agent stopped part-way on a tool error (a file write with a malformed escape), with three files written. It was resumed with its remaining list and finished the suite.
- **State before any coordinator change:** 505 tests passing.
- **Contract deviations accepted:** `requires-python` is `>=3.12`, because `sqlite3.connect(autocommit=...)` needs it; `run_app()` creates the real `HotkeyManager`; `Settings` fields have defaults; an unknown `meeting_id` raises `sqlite3.IntegrityError`.
- **Security audit:** no hard-coded secrets or key-shaped strings in the tree or in git history. Thirteen findings, none of which the auditing agent could fix itself because they were in other owners' files.

Fixed in the combine step, each with a regression test in `tests/test_hardening.py` (41 tests):

| Finding | Fix |
| :--- | :--- |
| Every `QLabel` used Qt's auto-detected rich text, so HTML in a transcript, in model output or in an error message would be rendered | `ui/widgets.py` `label()` sets `Qt.TextFormat.PlainText` on every label |
| `parse_advice()` had no limits: an injected 20,000-character cue made the panel 6,139 px tall, and any `target` or `leverage` text reached the screen | `core/llm.py` caps the cue (400 characters), each item (240) and each list (6 items); `leverage` must be High, Medium or Low; a `target` above $10,000,000 or below zero is dropped |
| "Copy Quote Summary" put the internal target, floor and concession on the clipboard | `NegotiationTab.quote_summary()` now carries only the quote range and the live quote |
| The UI said "Mic + system" while only the microphone is captured, and never said where audio goes | Session status reads "Mic: On/Muted/Off"; a window with no session shows "● Demo" and "Sample content · not listening"; the Privacy tab shows "System audio: Not captured yet" and a `PrivacyDisclosure` line naming Groq and local storage |
| "Deals CRM [Sync]" promised a sync that does not exist | The tab is titled "Deals CRM" |
| The database and its `-wal` and `-shm` files were created world-readable | `Store` creates its folder with mode 0700 and the file with 0600 on POSIX; SQLite gives the sidecar files the same mode |
| `.env` was read from the working directory, so the launch folder could swap the configuration | `main.ENV_FILE` is the `.env` beside `main.py` |
| A `Tool` window hides on macOS when another application is active | `WA_MacAlwaysShowToolWindow` is set on the notch |
| Huge deal values raised `OverflowError` | `parse_money()` and `Store.save_deal()` reject amounts above 10**12; the deal inputs are limited to 120 characters |
| A session error was shown in full in the toast; context files had no size limit | The toast shows at most 160 characters of the error; `load_context()` reads at most 64,000 characters per file |
| The `quotes` table still had no writer in the running app | `NotchWindow._record_quote()`, as described above |

`TODO_CHECKLIST.md` was then brought up to date: 144 items done, 105 open.

Audit findings left open, now in `TODO_CHECKLIST.md`:

- **Consent.** `main()` starts capture at launch whenever a key and the audio packages are present. There is no explicit "start listening" step. This is a product decision for the owner.
- **Retention.** No method deletes a meeting or purges old transcripts.
- **LLM request limits.** `GroqAdvisor` sends no token limit and does not ask for JSON mode; the parameter names need checking against Groq's current API.
- **Hotkey.** The result of `HotkeyManager.register()` is ignored, and `ctrl+k` clashes with shortcuts in common applications.
- **Model targets and the margin guard.** A model-suggested target below the deal's floor is still displayed; the floor is per deal, and nothing connects the two yet.
- **Duplicate helper.** `_without_secret()` exists in both `core/stt.py` and `core/llm.py`.

### Open items and known limits

The full list is in `TODO_CHECKLIST.md`. These follow directly from this phase:

- **Not run on Windows.** Screen-share exclusion and the global `ctrl+k` hotkey are covered only by doubles. Both need a manual check on a real Windows machine.
- **macOS has no screen-share hiding and no global hotkey.** The Privacy tab says hiding is unavailable; Esc and Enter work only while the notch has focus.
- **The live path has not been exercised with real services.** No Groq key or audio device was used. The default model IDs (`whisper-large-v3-turbo`, `llama-3.3-70b-versatile`) were not checked against what Groq serves today.
- **Microphone only.** `build_session()` creates one `SoundDeviceAudioSource` on the default input with `source="mic"`, so every line is labelled "you". System-audio loopback needs a loopback device passed with `source="system"`; nothing does that yet.
- **Without a key the session is never started.** `main()` skips `session.start()` when there is no audio source: no meeting row, the timer stays at `00:00`, and deals are saved with no `meeting_id`. There is no control in the UI to start or stop a meeting.
- **Quotes are stored only when acted on.** Changing the Smart Quoter controls updates `QuoteRangeLabel`; a row is written only on `LogDealBtn` or `CopyQuoteBtn`.
- **Advice is requested for every transcribed chunk.** There is no debounce or rate limiting yet.
- **Prices live in two places.** `core/quoter.py` and `context/context.md` hold the same sample numbers and must be kept in step by hand.
- **Still missing:** `ui/dashboard.py` (stub), a way to quit from the frameless window, real device names on the Privacy tab, bundled fonts, README, CI and linting.

## 2026-11-26 — Phase 1: audit, decisions and research

### Repository audit

- Read every file in `features/` and `design/` and compared them with the code at commit `c88a452` (the only commit).
- Result: `ui/notch.py` is a static notch prototype; `core/quoter.py` and `core/store.py` work but are unused; audio, transcription, LLM, session and dashboard are stubs. No tests, dependency manifest or README.
- Wrote `TODO_CHECKLIST.md` (39 items done, 163 open at the time).
- Checked by running the notch offscreen with PyQt6 on macOS and calling `quote()` and `Store` directly. Windows-only behavior was not run.

### Problems found

- The app aborts on quit (exit code 134): `aboutToQuit` is connected to `closeEvent`, which needs an event argument.
- Four buttons have no handlers: `Open Matrix`, `Negotiate & Estimate`, `Save Deal`, `Save to Deals Database & Pipeline`.
- The screen-share toggle hides failures, so the UI can say "hidden" when it is not.
- The `quotes` table has no writer; unknown services are silently priced at $0.

### Decisions made by the project owner

- **Testing:** pytest for everything. External LLM, audio and OS-specific calls are mocked, so no API keys, microphones or logins are ever needed. Run the full suite after every code change.
- **Architecture:** local-first with SQLite through `core/store.py`.
- **Platforms:** macOS and Windows. Windows-only APIs (screen-share hiding, global hotkeys) go behind `sys.platform == "win32"` with fallbacks.
- **Design:** follow the primary mockup's palette and theme across the whole UI.
- **Docs:** keep `TODO_CHECKLIST.md`, `PROJECT_JOURNAL.md` and `PROJECT_WALKTHROUGH_AND_LESSONS.md` current at the repo root.

### Follow-up

- Updated `TODO_CHECKLIST.md` for these decisions: three spec conflicts closed (platform, colors, database), new items added for platform guards and mocked test fixtures.
- Created this journal and `PROJECT_WALKTHROUGH_AND_LESSONS.md`.
- No code changed today.

### Documentation lookup and research

- Added the Context7 documentation server (`https://mcp.context7.com/mcp`) to the Ink account. Ink could not connect to it ("error sending request", four attempts), so the same server was queried directly over HTTP from this machine instead.
- Looked up pytest-qt, the Python `sqlite3` module and SQLite's own docs, then confirmed the key points by running them here: Python 3.15.2, SQLite 3.54.1, PyQt6 6.12.1, pytest 9.2.0, pytest-qt 4.5.0, macOS, offscreen platform.
- A seven-test trial against the real `ui/notch.py` (kept outside the repo) showed pytest-qt reports the quit-crash `TypeError` as a normal test failure instead of aborting the run.
- Findings are written up in `PROJECT_WALKTHROUGH_AND_LESSONS.md` under "Researched practices"; the checklist's database and testing items were tightened to match.

## 2026-11-26 — Baseline: the scaffold commit `c88a452`

Written on 2026-11-27 from the commit itself, so that the journal starts where the code did. `c88a452` ("Initialize ALFRED project scaffold") holds 16 files and 2,356 lines, most of them specification:

| Part | Files | State in the scaffold |
| :--- | :--- | :--- |
| Specs | `features/agency_copilot_prd (1).md`, `features/alfred_feature_architecture_manual.md`, `features/DESIGN.md`, `design/DESIGN.md` (the same file twice), `design/code.html` (1,045 lines), `design/screen.png` | Complete, and in conflict with each other on platform, colours, fonts and database |
| Notch | `ui/notch.py`, 635 lines | A static prototype: the window, the pill, four tabs of sample text, inline style strings, a table of hard-coded tab heights, `ctypes` and `keyboard` calls inside `try/except: pass`, four buttons with no handler, and `aboutToQuit` connected to `closeEvent` |
| Store | `core/store.py`, 20 lines | One `sqlite3` connection made in `__init__`, three tables created with `executescript`, `log_transcript()` and `log_advice()` only, no `close()` |
| Quoter | `core/quoter.py`, 10 lines | The three price tables and `quote()`, with `BASE.get(s, 0)` and bare dictionary lookups |
| Stubs | `core/audio.py`, `core/stt.py`, `core/llm.py`, `core/session.py`, `ui/dashboard.py` | One line each |
| Other | `context/context.md` (3 lines), `.gitignore` (8 lines) | No tests, no `main.py`, no dependency list, no README |

What ran: `python ui/notch.py` showed the notch and aborted on quit with exit code 134. Nothing else was connected to anything. Every later entry is measured against this.

## Appendix A — Repository history

| Commit | Commit clock (+05:30) | Pacific time | Parents | Subject | Contents |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `c88a452` | 2026-11-26 22:14 | 2026-11-26 08:44 | none | Initialize ALFRED project scaffold | The baseline above: 16 files, 2,356 lines |
| `9deec14` | 2026-11-27 04:39 | 2026-11-26 15:09 | none | Add current ALFRED project files | The whole phase 4 tree in one commit: 48 files, 11,494 lines, 628 tests |
| `c37c6be` | 2026-11-27 04:39 | 2026-11-26 15:09 | `9deec14`, `c88a452` | Merge GitHub scaffold into current ALFRED project | Nothing new: its tree is identical to `9deec14` |
| `16f2d78` | 2026-11-27 06:09 | 2026-11-26 16:39 | `c37c6be` | Sync collapsed pill mode label with session state (§1.1) | `ui/notch.py`, `tests/test_pill_mode_text.py`, the three living files; 638 tests |
| `78dfc1f` | 2026-11-27 15:39 | 2026-11-27 02:09 | `16f2d78` | Sync A.L.F.R.E.D. updates from a.l.f.r.e.d-next | The toggle shortcut and the documentation-audit fixes: `ui/notch.py`, `core/store.py`, two test files, the three living files; 652 tests |
| `84cb282` | 2026-11-27 16:58 | 2026-11-27 03:28 | `78dfc1f` | Sync A.L.F.R.E.D. updates from a.l.f.r.e.d-lab | The pulse on the listening dot and the documentation audit: `ui/notch.py`, `ui/theme.py`, `ui/widgets.py`, `tests/test_pulse_dot.py`, the three living files; 672 tests |
| `7edb4a5` | 2026-11-27 18:32 | 2026-11-27 05:02 | `84cb282` | Sync A.L.F.R.E.D. updates from a.l.f.r.e.d-base | The notch following screen changes, the record of the scan and the panel-sizing fix: `ui/notch.py`, `ui/widgets.py`, `tests/test_screen_changes.py`, `tests/test_panel_sizing.py`, the three living files; 715 tests |
| `686eb20` | 2026-11-28 01:07 | 2026-11-27 11:37 | `7edb4a5` | Sync A.L.F.R.E.D. updates from a.l.f.r.e.d-try | The closed-window fix, the session-state fix and the second bug check: `core/session.py`, `ui/notch.py`, `tests/test_close_ends_capture.py`, `tests/test_close_quits.py`, `tests/test_session_state_truth.py`, the three living files; 746 tests |

Things a reader of `git log` should know:

- **Phases 1 to 4 have no commits of their own.** The work was done in the working tree on top of `c88a452` and committed once, as `9deec14`. The journal entries, not the history, are the record of those phases.
- **`9deec14` has no parent.** It was created as a new root and then joined to the scaffold by the merge `c37c6be`. The merge kept the phase 4 side for every file, so `git diff 9deec14 c37c6be` prints nothing. The cost is a history that cannot show, file by file, how the scaffold became the application.
- **The entries below this point were written before the commits existed**, which is why several end with "not committed". Those lines were true when written; this table is where to look for what is committed now.
- **The pulse and the documentation audit are committed as `84cb282`** (corrected 2026-11-27; this bullet used to say they were in the working tree only).
- **The screen-change work, the scan record and the panel-sizing fix are committed as `7edb4a5`** (checked 2026-11-27 in the `a.l.f.r.e.d-try` checkout; their entries still end with "not committed", which was true when they were written).
- **The closed-window fix, the session-state fix and the second bug check are committed as `686eb20`** (checked 2026-11-27 in the `alfred` checkout; the same holds for their entries).

## Appendix B — Every problem, with its cause, its fix and its proof

In the order they were found. "Proof" names the test that fails when the fix is taken out, or the check that was run. Test files are in `tests/`.

### Bugs in the prototype (found in phase 1, fixed in phase 2)

| # | Problem | Root cause | Fix | Proof |
| :--- | :--- | :--- | :--- | :--- |
| 1 | The app aborted on quit, exit code 134 | `aboutToQuit`, a signal with no arguments, was connected to `closeEvent(event)`. The call raised `TypeError`, and PyQt6 turns an unhandled exception in a slot into `qFatal()` | `NotchWindow.shutdown()`: no arguments, safe to call twice; `aboutToQuit` and `closeEvent` both call it | `test_notch_ui.py`: `test_about_to_quit_is_never_connected_to_close_event`, the two `test_quit_regression_…` tests, `test_run_app_starts_and_quits_cleanly`; `test_main.py`: `test_the_real_app_starts_and_quits_cleanly` (a real process) |
| 2 | Four buttons did nothing | They were created and never connected | `_connect_views()` wires every button; pages emit, the window connects | `test_every_button_has_a_handler`, `test_clicking_every_button_raises_nothing` |
| 3 | The screen-share toggle could say "hidden" while the window was visible | The Windows call sat in `try/except: pass` and its return value was ignored | `set_capture_excluded()` returns `True` only when Windows reported success; the toggle shows the real state and reverts on failure | `test_toggle_reverts_when_the_platform_refuses`, `test_toggle_always_matches_the_true_state_at_startup`; `test_platform_support.py`: `test_a_refused_call_returns_false` |
| 4 | Setting up hotkeys removed other programs' hooks, and Esc was hooked system-wide | `keyboard.unhook_all()` clears every hook in the process; a global `esc` hook fires in every application | `HotkeyManager` removes only what it added; Esc is a window shortcut | `test_unregister_all_removes_only_this_managers_hotkeys`, `test_two_managers_do_not_touch_each_others_hotkeys` |
| 5 | The store failed on a second thread and was never closed | One connection, and `sqlite3` refuses a connection used from another thread; no `close()` | One connection per thread; `close()` closes them all; `Store` is a context manager | `test_store.py`: `test_a_second_thread_can_write_and_read`, `test_concurrent_writers_lose_no_rows`, `test_close_releases_the_connections_of_every_thread` |
| 6 | Quotes were never stored | The table existed; no method wrote to it | `Store.log_quote()`, called when the user acts on a quote | `test_hardening.py`: `test_acting_on_a_quote_records_it`, `test_quote_reaches_a_real_database` |
| 7 | `quote()` raised `KeyError`, and priced an unknown service at $0 | Bare dictionary lookups, and `BASE.get(s, 0)` | Unknown names raise `ValueError` naming the value | `test_quoter.py`: the three `test_unknown_…_raises_value_error_naming_it` tests, `test_bad_inputs_are_not_reported_as_key_errors` |

### SQLite traps (found by experiment in phase 1, designed around in phase 2)

| # | Problem | Root cause | Fix | Proof |
| :--- | :--- | :--- | :--- | :--- |
| 8 | WAL was refused and foreign keys were silently off | With `autocommit=False` a transaction is already open when the PRAGMAs run | Open in autocommit mode, run the PRAGMAs and the migration, then switch | `test_wal_mode_is_active`, `test_foreign_keys_are_enforced`, `test_foreign_keys_are_enforced_on_a_second_threads_connection` |
| 9 | A schema made with `executescript` could vanish | Under `autocommit=False` it is never committed | No `executescript`; each migration step runs inside `BEGIN IMMEDIATE` … `COMMIT` with its version number | `test_creates_the_database_file_and_tables`, `test_reopening_keeps_data_and_version`, `test_prototype_rows_survive_the_upgrade` |

### Findings of the security audit (phase 2, combine step)

| # | Problem | Root cause | Fix | Proof (`test_hardening.py`) |
| :--- | :--- | :--- | :--- | :--- |
| 10 | HTML in a transcript or in model output would be rendered | `QLabel` detects rich text by itself | One label factory forces plain text | `test_every_label_in_the_window_is_plain_text`, `test_markup_in_transcript_and_advice_is_shown_literally` |
| 11 | A 20,000-character cue made the panel 6,139px tall; any target or leverage text reached the screen | `parse_advice()` had no limits | Caps on lengths and list sizes, a fixed set of leverage levels, a target range | `test_parse_advice_caps_lengths_and_counts`, and the leverage (10) and target (9) cases |
| 12 | "Copy Quote Summary" put the floor and the concession on the clipboard | The summary was built from the internal negotiation numbers | A client-safe summary: range, live quote, levers | `test_quote_summary_leaves_out_target_floor_and_concession` |
| 13 | The UI claimed things the app does not do ("Mic + system", "[Sync]") | Text copied from the Mockup | Wording changed to what the code does; a disclosure line on the Privacy tab | `test_session_status_does_not_claim_system_audio`, `test_deals_tab_title_does_not_promise_a_sync`, `test_privacy_tab_discloses_where_audio_goes` |
| 14 | The database was readable by other users | Default file mode | Folder 0700 and file 0600 when created, on macOS and Linux | `test_database_files_are_private_to_the_user` |
| 15 | The launch folder could swap the configuration | `.env` was read from the working directory | `main.ENV_FILE` is the `.env` beside `main.py` | `test_env_file_is_beside_main_not_in_the_working_directory` |
| 16 | The notch vanished on macOS when another app was active | That is what a `Tool` window does there | `WA_MacAlwaysShowToolWindow` | `test_notch_stays_visible_when_another_mac_app_is_active` |
| 17 | A huge deal value raised `OverflowError` | No upper limit before SQLite's 64-bit integer | Amounts capped at 10**12 in the form and in the store; inputs limited to 120 characters | `test_deal_inputs_are_length_limited_and_huge_values_save_nothing`, `test_store_rejects_deal_values_above_the_cap` |
| 18 | An error toast could be arbitrarily long; a context file had no size limit | No limits | 160 characters of the error; 64,000 characters per file | `test_session_error_toast_is_truncated`, `test_load_context_caps_each_file` |

### Bugs found by the independent review (phase 3)

| # | Problem | Root cause | Fix | Proof (`test_review_fixes.py`) |
| :--- | :--- | :--- | :--- | :--- |
| 19 | After a late failure the button read "Stop Listening" and did nothing, for good | `_report()` set the state to "error" even after `stop()` | The error state is set only while the session is running | `test_a_call_that_fails_after_stop_does_not_lock_the_listen_button` |
| 20 | Words from one meeting were saved into the next | A cycle that began before Stop finished after the restart | Each cycle carries the stop event of its own run and drops its result when that is no longer the current one | `test_a_chunk_heard_before_stop_is_not_logged_into_the_next_meeting`, `test_advice_that_arrives_after_stop_is_dropped` |
| 21 | Quitting while listening logged two tracebacks | The bridge looked the signal up on a deleted Qt object before its guard | The lookup moved inside the `try` | `test_session_events_after_the_window_is_deleted_log_no_errors` |
| 22 | Mute before Start Listening was not shown and could not be undone | The mute button followed only the state, and the state was still "idle" | The button also follows `session.muted` | `test_mute_pressed_before_start_listening_shows_and_can_be_undone` |
| 23 | Ctrl+C aborted the process (exit code -6) with the meeting open | `KeyboardInterrupt` raised inside a Qt slot | A SIGINT handler that calls `app.quit()`, restored afterwards | `test_run_app_quits_on_ctrl_c_and_restores_the_previous_handler`, `test_ctrl_c_while_listening_quits_cleanly_and_ends_the_meeting` |
| 24 | A bad database path gave a traceback | `Store()` errors were not caught in `main()` | One line on stderr, exit code 2 | `test_main_reports_an_unusable_database_without_a_traceback` (3 cases) |
| 25 | Text with braces after the model's JSON showed the whole reply as the cue | The reply counted as JSON only when nothing followed the object; otherwise the plain-text fallback used the whole reply | `raw_decode` reads the first object and stops | `test_parse_advice_ignores_text_after_the_json_object` |
| 26 | A microphone that failed to start left a meeting row and a "Stop" button | `start()` had already created the meeting | The window ends the meeting again and says so | `test_a_microphone_that_fails_to_start_leaves_no_half_started_meeting` |
| 27 | An empty `choices` list raised `IndexError` | `choices[0]` without a check | Treated as no advice | `test_an_empty_model_reply_is_no_advice_not_a_crash` |
| 28 | `money_short(1_000_000)` gave "$1000k" | No millions unit | "$1M" | `test_money_short_switches_to_millions` (9 cases) |
| 29 | `$2.50` became $2, and `1,,2` was accepted | `round()` on a float rounds halves to even; a loose pattern | `Decimal` with half-up rounding; commas only as thousands separators | `test_parse_money_accepts_amounts_and_rounds_halves_up` (6), `test_parse_money_rejects_misplaced_commas_and_junk` (9) |
| 30 | A very long transcript line stretched the panel | No limit on screen | 600 characters on screen; the database keeps everything | `test_a_very_long_transcript_is_shortened_on_screen_but_not_in_the_database` |

The same review seeded 25 bugs; 13 survived the suite and now have tests, among them `test_mute_stops_the_audio_source_and_unmute_restarts_it`, `test_capture_exclusion_declares_the_64_bit_safe_signature`, `test_end_meeting_keeps_the_first_end_time`, `test_the_worker_backs_off_after_each_error` and `test_stopping_the_microphone_discards_buffered_audio`.

### Problems fixed in phase 4 and after

| # | Problem | Root cause | Fix | Proof |
| :--- | :--- | :--- | :--- | :--- |
| 31 | Stop Listening froze the window for up to 5 seconds | `stop()` joined the worker on the GUI thread while a network call was in flight | `stop(wait=False)`: flags set at once, the rest on a helper thread, a "stopping" state in between | `test_nonblocking_stop.py` (13), for example `test_stop_button_does_not_wait_for_a_slow_call` |
| 32 | "stopped" could arrive before "stopping" and leave the button disabled | Two threads announced states with nothing ordering them | `_state_lock` is held while a state is set and announced | `test_stopping_is_always_reported_before_stopped` |
| 33 | A relative path in `.env` meant a different database from each launch folder | It was resolved against the working directory | Anchored to the folder of `.env`; paths from the real environment stay relative to the launch folder | Seven tests in `test_config.py`, for example `test_relative_paths_in_the_env_file_are_anchored_to_its_folder`; `test_main.py`: `test_a_relative_database_path_in_the_env_file_is_beside_the_env_file` |
| 34 | A service named twice was charged twice | `quote()` summed the list as given | Duplicates removed, order kept | `test_a_repeated_service_is_charged_once` |
| 35 | The pill always read "Live Copilot" | Its label was created inline, so nothing could reach it | `CollapsedView.sub_label` and `show_mode()` | `test_pill_mode_text.py` (10) |
| 36 | No keyboard toggle on macOS; with two listeners one press would toggle twice | The only toggle was the Windows global hook, which does not swallow the key | A window shortcut that is switched off when the global hotkey registered | The 9 tests of the in-window toggle section, for example `test_registered_global_hotkey_turns_the_window_shortcut_off` |
| 37 | An exception escaping any slot aborted the process | PyQt6 calls `qFatal()` unless `sys.excepthook` was replaced | `run_app()` installs `NotchWindow.report_unhandled` | `test_an_error_in_a_slot_is_logged_and_the_app_keeps_running` |
| 38 | Ctrl+C did nothing in the preview until some other event woke Python (3.0 seconds in a probe) | Python runs signal handlers between bytecodes, and an idle Qt loop runs none | A 200 ms no-op timer | `test_ctrl_c_quits_while_no_python_code_is_running` |
| 39 | The window raised `AttributeError` with no screen attached | `primaryScreen()` returned `None` | `_target_rect()` keeps the position | `test_window_survives_having_no_screen` |
| 40 | Two of the app's connections could write at the same instant, the trigger of SQLite's WAL-reset bug before 3.51.3 | The worker and the GUI thread each write through their own connection | `Store._write_lock` | `test_writes_wait_for_the_single_writer_lock_and_reads_do_not` |
| 41 | The pulsing dot vanished from a saved render at full opacity | `QGraphicsOpacityEffect` replays a pixmap cached from the last on-screen paint, at that paint's offset | No effect: `StatusDot` paints itself | `test_pulse_is_visible_in_the_drawn_pill`, which paints the window mid-fade first |
| 52 | The notch stayed at its old coordinates after a resolution change, a monitor plugged in or removed, or a new primary screen | The position was computed only on expand, collapse and tab resize; no screen signal was connected | `reposition()` connected to `primaryScreenChanged`, `screenAdded`, `screenRemoved` and each screen's `availableGeometryChanged`; disconnected in `shutdown()` | `test_screen_changes.py` (35); 23 fail without the change |
| 53 | The open panel was sized for the previous content: a longer cue was cut off, "Hide details" left a gap | `natural_height()` invalidated layouts but not the cached size each parent layout keeps for a child widget, which Qt drops only when that child's `LayoutRequest` is delivered a turn later | `natural_height()` calls `updateGeometry()` on every descendant before measuring | `test_panel_sizing.py` (8); all fail without the change |
| 54 | Closing the window left the session capturing, with nothing on screen to stop it and the meeting row never ended (step 1 of the fix) | `closeEvent` ran `shutdown()`, which cleans up the window only; the session is stopped only after the event loop ends, and closing a `Tool` window does not end it | `closeEvent` calls `_end_capture()`, which runs `session.stop(wait=False)` and logs a failure | `test_close_ends_capture.py` (4); 3 fail without the change |
| 55 | After a close the process stayed alive with no window and no way to reach it but Ctrl+C (step 2 of the same fix) | A `Tool` window is left out of Qt's quit-on-last-window-closed, so closing it never ended the event loop | `closeEvent` ends with `QApplication.quit()`; the close is never refused, because that cancels `quit()` | `test_close_quits.py` (8 after step 3 added three window-system cases); 7 fail without the change, the subprocess one by timing out |
| 56 | After an un-mute whose device would not start, the session showed "listening" with the microphone closed, read the closed device once a second, and ignored a second un-mute | `set_muted(False)` cleared the mute flag before the source had started, and `_report()` inferred "listening" from that flag | An `_audio_on` flag kept by `_start_audio()` and `_stop_audio()`; `_capturing()` requires it; the mute is cleared only after a successful start; the state after a failure comes from `_resting_state()` | `test_session_state_truth.py` (3); all fail without the change |
| 57 | A network call from the previous meeting that failed after the next meeting had started put the new meeting in "error" and showed it a toast | `_report()` asked only whether a meeting was running, not whether the failed call belonged to it | `step()` passes its run's stop event to `_report()`, which logs and drops a failure from an earlier run | `test_session_state_truth.py` (2 more); both fail without the change |
| 58 | A mute or un-mute clicked at the instant a failed call was being reported could be overwritten: "muted" shown with the microphone live, or "listening" with it closed | `_report()` chose the state to return to and then set it, with no lock across the two | The choice and the set are one action under `_state_lock` | `test_session_state_truth.py` (2 more, the gap forced open with a second thread); both fail without the change |
| 59 | An exception in the window's clean-up during a close left the session listening behind a hidden window (found by review of fix 54/55; no real trigger today) | `_end_capture()` and `QApplication.quit()` came after `shutdown()` with nothing to guarantee they ran | Both moved into a `finally` | `test_a_clean_up_that_raises_still_ends_capture_and_quits`; fails without the change |
| 60 | A meeting started at the instant a previous meeting's failure was being reported was shown "Error" for a moment (found by review of fix 57; forced interleaving only) | The staleness check and the state change in `_report()` were separate actions | The whole report is one action under `_state_lock`; "stale" and "running" are read together | `test_a_meeting_started_while_an_old_failure_is_being_reported_is_left_alone`; fails without the change |
| 61 | Tests that passed with the fix half removed (found by changing one line at a time in a scratch copy) | The first tests of the session-state fix exercised the mute flag, not the new microphone flag; the race test clicked after the choice it was meant to race | 12 tests added or reshaped, each run against the one-line change it is for | Nine one-line changes, each now failing a named test |
| 62 | A double-click on Mute, on Stop or on the screen-share toggle undid itself: the microphone came back on, or the notch was shown to the call again | Qt delivers a double-click as two clicks, and all three buttons toggle | `ClickGuard`, an event filter on the three buttons: the `MouseButtonDblClick` event and any left press within the double-click interval of the last accepted press are dropped | `test_double_click.py` (11); 5 failed before the fix, and each of the guard's rules removed in turn fails 3 to 7 |
| 63 | A new meeting opened on the previous client's cue, target, leverage, rationale and transcript, under a green "Listening" badge; Enter copied the old cue | `start_listening()` started the session and reset no label | `_clear_live_view()` called just before `session.start()` | `test_new_meeting_clean.py` (6); 3 fail without the change, 1 more with the reset moved after `start()` |
| 64 | With a bad key or no network the pill pulsed a green "Listening" for the whole meeting while nothing was transcribed | The session returns to "listening" at once after a failed call, since the microphone is still on, and the only lasting sign was a 3-second toast in the expanded panel | A `_call_failed` flag in the window: red "Error" on the pill and a status line until a transcript, advice, a mute click or a new meeting clears it | `test_call_failure_visible.py` (9); four one-line removals each fail one. Silence after one failure kept the mark: problem 67 |
| 67 | After one failed call followed by a quiet room the pill kept "Error" until someone spoke | A call that works but hears no words sent no event, so the window could not know | A fifth session event, `recovered`, sent once by `step()` when a call of the current meeting works after a failure; carried by the bridge to `_call_worked` | 4 more tests in `test_call_failure_visible.py`; all failed first, and four one-line removals fail 1 to 3 each |
| 68 | A double-click on either Save button stored the deal twice and the pipeline counted it twice (step 1 of 3 of the Save finding) | Two clicks, and every save is an `INSERT` | `ClickGuard` on both buttons. A slow second click still inserts: problem 69 | 2 more tests in `test_double_click.py` with a real store; both failed first |
| 69 | A second click on Save, however slow, wrote the same deal again (step 2) | Every save is an `INSERT`, and nothing remembered what had been saved | The window keeps the form and meeting of the last deal written; the same again writes nothing and says "Already saved" | `test_save_deal_once.py` (7); 1 failed first, three weaker comparisons fail 1 to 3 |
| 70 | "Save Deal" in a new meeting stored the previous client's saved deal under it (step 3) | The deal form was filled once, when the session was attached, and never again | A form still equal to the last saved deal is reset when a meeting starts; an edited or unsaved form is kept | 5 more tests in `test_save_deal_once.py`; 2 failed first, an unconditional reset fails 2 |
| 71 | Any target the model returned was shown on the pill and the cue badge, down to $0, beside a matrix with a $14,000 floor | `apply_advice()` passed the target on unchecked | A target below the matrix's floor is refused, with a toast and a log line; the last accepted target stays (step 1; targets above the floor still differ from the matrix: open) | `test_target_guard.py` (7); 5 failed first |
| 72 | With the database locked, a transcribed line never reached the screen and no advice was asked for | `_process()` wrote before it showed, and the write raised | Writes go through `_store()`, which reports the failure and lets the call go on (step 1; a failed `end_meeting` is open) | `test_store_failure_visible.py` (4); 3 failed first |
| 73 | The first version of fix 72 turned the pill red and at once green | Two rules from earlier the same day took "a line on screen" to mean "the call worked": `step()` announced recovery after any call that returned, and the window cleared its mark on any transcript | Recovery is announced only when every write worked; the window clears on "recovered" alone | `test_a_step_whose_write_failed_is_not_announced_as_recovered`, `test_a_line_or_advice_alone_does_not_clear_it` |
| 74 | A model target at or above the floor replaced the figure on the pill and the cue badge while the matrix kept its own (step 2 of fix 71) | `apply_advice()` passed the model's target to `set_cue()` | It passes none: one target everywhere, from `core/quoter.py` | `test_target_guard.py` (8); 4 failed first, and passing it on again fails all 8 |
| 75 | A meeting whose `end_meeting` failed kept an empty end time for ever (step 2 of fix 72) | `_finish()` tried once and only announced the failure | The id and the real end time are kept and written at the next start, stop or quit; `Store.end_meeting(ended_at=)` | 4 more tests in `test_store_failure_visible.py`; all failed first, four removals fail 1 each |
| 77 | Resetting the target for a new meeting made a saved deal form look edited, so it would have been carried into the next meeting (caught while writing the reset, before any test failed) | The reset rewrites the deal value, and the "still the saved deal" check ran after it | `_start_clean()` decides first, then resets the target, then resets or restores the form | `test_a_new_meeting_goes_back_to_the_agency_target`, and the step 3 tests in `test_save_deal_once.py`, which fail with the target reset removed |

### Problems with tools and process

| # | Problem | Cause | What was done |
| :--- | :--- | :--- | :--- |
| 42 | The documentation server (Context7) never connected from Ink | "error sending request" on four attempts | Queried over HTTP directly for phase 1; the unused entry was removed in phase 3 |
| 43 | The testing agent stopped part-way through phase 2 | A file write with a malformed escape | Resumed with its remaining list; later agents were told to write in smaller pieces |
| 44 | The security agent could fix none of its 13 findings | Every one was in a file another agent owned | A combine step in which the coordinator applied them, each with a test |
| 45 | Passing tests gave false confidence twice | 557 green tests hid seven bugs; 14 green tests hid the missing dot | An independent review with seeded bugs; looking at rendered pictures |
| 46 | pytest's temp folders landed outside the repo | Python ignores a `TMPDIR` that does not exist | Create `.pytest_cache/tmp` first, then point `TMPDIR` at it |
| 47 | A key press sent by a test did not fire the `QShortcut` | On the offscreen platform `QTest.keyClick` reaches `keyPressEvent`, not the shortcut map | `keyPressEvent` applies the same rule, and tests cover both routes |
| 48 | The native Qt platform had no screen in an agent session | No display is attached | Real-display checks are listed as manual; it also exposed problem 39 |
| 49 | Reverting a file with `git stash` to prove new tests also removed other uncommitted work | A stash takes the whole file | Reverse a patch of just the change, or patch the file in memory and restore it |
| 50 | A status line said work was uncommitted after it had been committed | The line was written before `78dfc1f` and never revisited | Corrected; statements about git are now checked against `git log` |
| 51 | A recurring test routine was set up and removed three times | A local schedule has no owner and keeps costing | Removed each time; hosted CI is the open item |
| 65 | `QTest.mouseDClick()` looked like the way to test a double-click and tests nothing of the kind | It sends the `MouseButtonDblClick` event alone; a button needs the press and release before it and the release after | Probed first; the tests send the four events one by one |
| 66 | A smoke run of `main.py` was left running for about a minute | `pkill -f 'python main.py'` matched nothing: the `.venv` interpreter re-executes as the framework's `Python` | Found with `pgrep`, its working folder checked, interrupted by process id. Keep the process id when starting it |
| 76 | A product decision was built on the owner's "okay go on", and was not what the owner wanted | A reply to a message that held both a question with two options and a list of next steps was read as answering the question | The change was small and uncommitted and was replaced a turn later. A question that is the owner's to answer now waits for an answer that names an option |

## Appendix C — How the suite grew

| After | Tests | Added | New test files |
| :--- | ---: | ---: | :--- |
| Scaffold and phase 1 | 0 | | |
| Phase 2, five agents | 505 | 505 | `conftest.py`, `fakes.py`, `test_quoter.py`, `test_store.py`, `test_config.py`, `test_platform_support.py`, `test_providers.py`, `test_session.py`, `test_notch_ui.py`, `test_main.py` |
| Phase 2, combine step | 546 | 41 | `test_hardening.py` |
| Phase 3, Start Listening | 557 | 11 | `test_listening_consent.py` |
| Phase 3, independent review | 605 | 48 | `test_review_fixes.py` |
| Phase 4 | 628 | 23 | `test_nonblocking_stop.py` (13), plus 10 in existing files |
| Pill mode text | 638 | 10 | `test_pill_mode_text.py` |
| In-window toggle | 647 | 9 | none (`test_notch_ui.py`) |
| Audit against the official documentation | 652 | 5 | `test_best_practice_audit.py` |
| Pulse on the dot | 672 | 20 | `test_pulse_dot.py` |
| Following screen changes | 707 | 35 | `test_screen_changes.py` |
| Panel-sizing fix | 715 | 8 | `test_panel_sizing.py` |
| Closed-window fix, step 1 | 719 | 4 | `test_close_ends_capture.py` |
| Closed-window fix, step 2 | 724 | 5 | `test_close_quits.py` |
| Closed-window fix, step 3 | 727 | 3 | none (`test_close_quits.py`) |
| Session-state fix, step 1 | 730 | 3 | `test_session_state_truth.py` |
| Session-state fix, step 2 | 732 | 2 | none (`test_session_state_truth.py`) |
| Session-state fix, step 3 | 734 | 2 | none (`test_session_state_truth.py`) |
| Second bug check: follow-ups to the two fixes | 746 | 12 | none (9 in `test_session_state_truth.py`, 3 in `test_close_ends_capture.py`) |
| Double-click guard | 757 | 11 | `test_double_click.py` |
| A clean new meeting | 763 | 6 | `test_new_meeting_clean.py` |
| A failed call stays visible | 772 | 9 | `test_call_failure_visible.py` |
| The "recovered" event | 776 | 4 | none (`test_call_failure_visible.py`) |
| One deal per double-click | 778 | 2 | none (`test_double_click.py`) |
| An unchanged form is saved once | 785 | 7 | `test_save_deal_once.py` |
| A saved form is not carried over | 790 | 5 | none (`test_save_deal_once.py`) |
| Target guard | 797 | 7 | `test_target_guard.py` |
| A failed write does not hide the line | 802 | 5 | `test_store_failure_visible.py` (4), plus 1 in `test_call_failure_visible.py` |
| One target everywhere | 803 | 1 | none (`test_target_guard.py`: 2 added, 1 removed) |
| A failed meeting end is retried | 807 | 4 | none (`test_store_failure_visible.py`) |
| The model's price as a suggestion | 809 | 2 | none (`test_target_guard.py` rewritten: 8 to 10) |
| The Use button | 817 | 8 | none (`test_target_guard.py`) |

The run time stayed between 3.5 and 7.5 seconds throughout, because nothing waits on a network, a device or a fixed sleep.
