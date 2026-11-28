# ALFRED launch film: progress checklist

Tracks the plan in `CREATIVE_BRIEF_AND_STORYBOARD.md` ("the brief"). Phase numbers and gates are the ones in its section 15; shot numbers are the ones in its section 13.

**Rules for this file**

- One item at a time. An item is ticked only when its check has been run and has passed.
- A large item is split into steps under its line before work starts.
- Planning comes before building: nothing in phases 5–12 starts until Review 2 is given.
- Updated in the same change as the work it records. Dates are Pacific time.

## Where it stands (2026-11-28)

| | |
| :--- | :--- |
| Phase | Phases 0–4 of 0–12 are written: discovery, strategy, script, art direction, storyboard. Review 2 was given on 2026-11-28, so building may start. Decision D10 is settled but not yet written into the brief's script and storyboard |
| Waiting on | Nothing that blocks. Review 1 (proposition and audience) was not asked separately and stays open |
| Next item | Apply D10 to the brief, first step: the shot list and shots 09–12 (phase 4). After the four D10 steps: phase 5's first styleframe (layout T2, shot 07) |
| Last check | 2026-11-27: 16 findings in rough cut v0.1 (3 medium, 13 low, none fixed); 8 errors in the brief (7 corrected, 1 open as D10) |
| Built so far | Rough cut v0.1 only: 39 s, 30 fps, `out/alfred-promo.mp4` |
| Implementation of the brief | Not started |

| Phase | Items | Done |
| :--- | ---: | ---: |
| Rough cut v0.1 | 6 | 6 |
| Findings from the check of 2026-11-27 | 16 | 0 |
| Improvements for the rough cut | 18 | 0 |
| 0 Discovery | 6 | 6 |
| 1 Strategy | 5 | 4 |
| 2 Script | 6 | 6 |
| 3 Art direction | 7 | 7 |
| 4 Storyboard | 12 | 8 |
| Owner decisions | 10 | 10 |
| 5 Styleframes | 10 | 0 |
| 6 Animatic | 8 | 0 |
| 7 Build system | 13 | 0 |
| 8 Animation | 17 | 0 |
| 9 Sound | 11 | 0 |
| 10 Polish | 7 | 0 |
| 11 Versions | 7 | 0 |
| 12 Delivery and upkeep | 8 | 0 |
| **Total** | **167** | **47** |

---

## Rough cut v0.1 (done 2026-11-27)

- [x] Remotion project scaffolded in `saas-video/`
- [x] Look established: palette, type, background, panel, tilt
- [x] Pill-to-panel morph, three panes, cursor with click ripples
- [x] Seven beats cut to 39 s with temp music and effects
- [x] Rendered to `out/alfred-promo.mp4`; lint clean; 13 frames checked by eye; audio track present and unclipped
- [x] Known gaps recorded: not watched end to end by a person; music licence unconfirmed; the film never shows the Start Listening press (the brief adds it, shot 06)

## Check of 2026-11-27: findings in rough cut v0.1 (none fixed)

What was checked: lint and type-check (clean); the application's 817 tests (all pass); 80 frames of the film on contact sheets, including every transition; every label and number in the film against `ui/tabs.py`, `ui/notch.py`, `core/quoter.py` and the mockup; the rendered file's streams, color tags and web layout; the soundtrack's levels and the timing of each effect, measured from the file. Not checked: nobody has watched or listened to it; loudness in LUFS could not be measured with the bundled ffmpeg.

No finding stops the film from rendering or playing. "Carries over" marks a fault the 60-second build would repeat unless it is designed out.

**Medium**

- [ ] **F1** The Deals pane shows a list of deals (`DEALS · LOCAL DATABASE`, two rows becoming three). The application's Deals tab has only the form and the save button; a deal list exists only in the unbuilt dashboard mockup. `src/panes/DealsPane.tsx`. Carries over: no (removed from the brief, shot 12)
- [ ] **F2** Three lines are on screen too briefly to read. At the reveal the descriptor is complete for 0.5 s and the tagline for 0.7 s before the exit starts; on the end card the end line is complete for 0.9 s before the fade to black. The brief's rule asks for 2.3 to 2.6 s. `src/timeline.ts` (`brandOut`, `DURATION`). Carries over: no (shots 05 and 15 hold longer)
- [ ] **F3** The numbers contradict each other as a story: traded to $15,000, then quoted at $19,500 – $25,350, then saved at $15,000. Each is what `core/quoter.py` computes. Carries over: no, once D10 (settled 2026-11-28) is written into the brief

**Low: truth to the application**

- [ ] **F4** The `$1,000 ABOVE FLOOR` badge is not an application label; the application shows `Conceded $3,500`. `src/panes/NegotiationPane.tsx`
- [ ] **F5** After saving, the button turns into "Saved to deals database". The application shows a toast: "Saved to Deals DB · name · value". `src/panes/DealsPane.tsx`
- [ ] **F6** The caption "Your floor never moves." says more than the application does (it warns below the floor). The brief uses "Your floor holds." `src/Captions.tsx`
- [ ] **F7** The two extra deals are invented: the mockup has "Forma Studio · 3D Design Suite, $24,000" and "Northstar · Enterprise Cloud Migration, $32,000". Goes away with F1

**Low: picture**

- [ ] **F8** The first 8 frames are an empty dark frame, so the default thumbnail is blank. Carries over: yes (shot 01 opens on a fade; set a poster frame or start with the label visible)
- [ ] **F9** The notch is an empty black shape for about 8 frames while opening (209–216) and 12 while closing (1044–1056): the pill's face fades out before the panel's contents fade in. `src/Notch.tsx`. Carries over: yes (the morph is reused)
- [ ] **F10** Each tab change passes through an empty panel for about 3 frames (449–452, 879–882): the old pane has gone before the new one appears. `src/Notch.tsx` (`Pane`). Carries over: yes
- [ ] **F11** About 5 empty frames between the hook leaving and the pill arriving (109–114). Carries over: no (the brief makes this a deliberate cut to black)

**Low: sound**

- [ ] **F12** The mix is quiet: about −21 dBFS RMS with a peak of −3.9 dBFS, an estimated 6 dB under the usual online level. Carries over: yes (phase 9 measures it)
- [ ] **F13** The effect files begin with 120 to 150 ms of silence that the timing does not allow for: each click sounds about 2 frames after the press, the ding about 8 frames after the save click. `src/Soundtrack.tsx`. Carries over: yes

**Low: project**

- [ ] **F14** `prettier --check src` fails on 17 files (formatting only); `npm run lint` does not run prettier, so nothing reports it
- [ ] **F15** `@remotion/transitions` is installed and never imported
- [ ] **F16** `tsc` checks every `.ts` and `.tsx` in the folder, including scratch files under `out/`, because `tsconfig.json` has no `include`

**Already known, still open:** music licence unconfirmed; fonts load from the network at render time; the live pipeline has not run on a real call (D5).

## Improvements for rough cut v0.1, in order of impact (proposed 2026-11-27, none started)

For the 39-second cut as it stands. Doing an item closes the findings named beside it: tick both. Items marked "brief" are also planned for the 60-second film, so work done here carries forward.

**1. True to the application**

- [ ] **I1** Remove the deal list and its two invented deals from the Deals pane (closes F1, F7)
- [ ] **I2** Remove the `$1,000 ABOVE FLOOR` badge; show the application's `Conceded $3,500` (closes F4)
- [ ] **I3** Confirm the save with the application's toast, "Saved to Deals DB · name · value", instead of the button that turns into "Saved" (closes F5)
- [ ] **I4** Make the quote, the target and the saved deal agree (closes F3; D10 settled 2026-11-28: Quote before Hold, quoted without a retainer)
- [ ] **I5** Change the caption "Your floor never moves." to "Your floor holds." (closes F6)

**2. Readable**

- [ ] **I6** Hold the reveal and the end card about 2 seconds longer each (closes F2)
- [ ] **I7** Add a close-up of the cue card, so the suggested line can be read on a phone (brief, shot 08)
- [ ] **I8** Add a close-up of the margin bar (brief, shot 10)

**3. Stronger story**

- [ ] **I9** End by replaying the opening price question, this time answered (brief, shot 14)
- [ ] **I10** Show the Start Listening press, so it is clear ALFRED listens only when told (brief, shot 06)

**4. Smoother motion**

- [ ] **I11** Crossfade the pill's face and the panel's contents during the morph, so the notch is never an empty shape (closes F9)
- [ ] **I12** Crossfade tab changes, so the panel is never empty (closes F10)
- [ ] **I13** Roll prices digit by digit instead of counting up (brief, section 10.3, "Odometer")
- [ ] **I14** Render at 60 fps (decision D6)

**5. Sound**

- [ ] **I15** Replace the music with a track that has a written licence (decision D3)
- [ ] **I16** Raise the mix by about 6 dB, measured rather than estimated (closes F12)
- [ ] **I17** Start each effect earlier by its leading silence, so it lands on the click (closes F13)
- [ ] **I18** Voiceover, optional (decision D2)

Findings no improvement covers: F8 (blank first frame), F11 (empty frames before the pill), F14–F16 (project hygiene).

## Phase 0. Discovery (done 2026-11-27)

- [x] Product, state and standing decisions read from the repository's three living files
- [x] Real labels, prices and states collected from `core/quoter.py`, `ui/tabs.py`, `ui/notch.py`, `ui/theme.py`
- [x] Limits found: pipeline unproven on a real call; Windows unchecked; 5-second audio chunks; audio goes to Groq
- [x] References researched online: Apple springs, Material motion tokens, launch-film planning, interface animation technique, video length, muted viewing, vertical safe zones
- [x] Claims register written (brief §6)
- [x] Sources listed with what each was used for (brief §20)

## Phase 1. Strategy

- [x] Objective, measures and the one thing to remember (brief §3)
- [x] Audience and insight (brief §4)
- [x] Single-minded proposition, four reasons to believe, tone (brief §5)
- [x] Deliverables and specifications (brief §7)
- [ ] **Review 1:** the owner agrees the proposition and the audience

## Phase 2. Script (done 2026-11-27)

- [x] Ten voiceover lines written, 93 words
- [x] Each line timed against its window at 2.5 words a second; all at or under 89% fill
- [x] On-screen text written for every line, so the film works muted
- [x] Interface lines fixed: client question, transcript, cue, leverage, the answer
- [x] End line written, with a slot for a call to action
- [x] Every line checked against the claims register

## Phase 3. Art direction (done 2026-11-27)

- [x] Concept "The Beat" and four creative pillars (brief §8)
- [x] Color roles and the accent rule (brief §9.1)
- [x] Type scale and minimum sizes (brief §9.2)
- [x] Four layout templates (brief §9.3)
- [x] Interface simplification, background, light and texture rules (brief §9.4–9.5)
- [x] Motion language: six principles, tokens, six signature moves, three transition kinds, reading-time rule (brief §10)
- [x] Sound direction: music brief on a 120 BPM grid, effects map, voice direction, mix levels (brief §11)

## Phase 4. Storyboard

- [x] Fifteen shots on a 0.5 s grid, summing to 60.0 s, act changes on bar lines (brief §13.1)
- [x] Each shot written: seen, motion with times, text, sound, purpose (brief §13.2)
- [x] Attention map (brief §13.3)
- [x] Cut-downs planned: 30 s vertical, 15 s teaser, 6 s loop, four stills (brief §14)
- [x] Lifecycle, build approach, acceptance criteria, decisions and risks (brief §15–18)
- [x] What carries over from v0.1 (brief §19)
- [x] Brief checked against the application and corrected to version 1.1 (brief §21)
- [x] **Review 2** (given 2026-11-28): the owner accepted the defaults for D1–D9 and the recommendation for D10, and agreed to start phase 5

D10 written into the brief (version 1.2). One step at a time; the figures are `quote()` for two services, 4–6 weeks, no retainer: $16,250 – $21,125.

- [ ] D10 step 1: shot list (§13.1) and shots 09–12 (§13.2) reordered to Quote, Hold, Hold close, Save; the quote shown without a retainer; the retainer arrives as the third lever
- [ ] D10 step 2: script (§12) lines V5 and V6 swapped and rewritten, each refitted to its window under 90% fill
- [ ] D10 step 3: claims register (§6), attention map (§13.3) and cut-downs (§14) updated to the new order and figures
- [ ] D10 step 4: shot numbers in this checklist (phases 5 and 8) updated; brief marked version 1.2 with the change listed in §21

## Owner decisions (settled 2026-11-28; brief §18)

- [x] **D1** Call to action and address for the end card. Default accepted: none
- [x] **D2** Voiceover: none, generated or recorded, and which voice. Default accepted: muted-first, scratch voice for timing only
- [x] **D3** Music track and written licence. Default accepted: v0.1 track is temporary; replaced in phase 9
- [x] **D4** Platform and screen-share claims. Default accepted: held until checked on real Windows
- [x] **D5** Publishing before a real call has run end to end. Default accepted: build now, publish after
- [x] **D6** Frame rate. Default accepted: 60 fps
- [x] **D7** Length. Default accepted: 60 s
- [x] **D8** Typeface. Default accepted: Inter and JetBrains Mono
- [x] **D9** Which deliverables. Default accepted: A, D, E first; B, C after picture lock
- [x] **D10** The quote range ($19,500 – $25,350) sits above the target ($18,500) and the saved deal ($15,000). Settled: Quote before Hold, quoted without a retainer ($16,250 – $21,125). Written into the brief by the four D10 steps in phase 4

---

## Phase 5. Styleframes (not started)

One finished still per layout and per new element, rendered to `out/styleframes/`. No motion.

- [ ] T2 split layout: shot 07 at 3.8 s (also re-checks type sizes against §9.2)
- [ ] T3 close-up: shot 08 at 1.5 s, cue card at 1.8× with focus blur
- [ ] T3 close-up: shot 10 at 1.3 s, margin card with the two film annotations outside it
- [ ] T4 context: shot 06 at 3.0 s, desktop, call window, open panel
- [ ] T1 opening: shot 02 at 2.5 s, question, counter, three fragments
- [ ] T1 line: shot 03 at 1.0 s, "Silence is expensive."
- [ ] T1 callback: shot 14 at 4.0 s, the answer typed
- [ ] Shot 13 at 2.4 s: privacy pane, keycaps
- [ ] Grain and following light applied to all eight and compared with and without
- [ ] **Review 3:** the owner approves the look on stills

## Phase 6. Animatic (not started)

- [ ] Timeline rewritten to the fifteen shot windows (seconds)
- [ ] Static frames placed for all fifteen shots with simple moves only
- [ ] Scratch voice generated for V1–V10 and each line's real length measured
- [ ] Lines over 90% fill rewritten; script table in the brief updated
- [ ] Temp music placed; grid re-timed if the tempo is not 120 BPM
- [ ] Reading-time rule checked on every line
- [ ] Animatic rendered at 30 fps, half scale
- [ ] **Review 4:** the owner approves timing, order and readability; script locked

## Phase 7. Build system (not started)

- [ ] Time helpers: seconds to frames from the composition's frame rate
- [ ] Composition set to 60 fps, 3600 frames; a 30 fps review composition alongside
- [ ] `src/motion.ts`: springs from duration and bounce, the three curves, bands, staggers
- [ ] v0.1 easing calls replaced by tokens
- [ ] `src/shots/` with one file per shot; notch, cursor and camera in a persistent layer
- [ ] `Camera`: position, scale, tilt, focus on a named card
- [ ] `Odometer` component
- [ ] `Desktop` component (menu bar, call window)
- [ ] `Keycaps`, `Fragments`, `Grain` components
- [ ] `PrivacyPane`; copilot pane gains the idle state and `Start Listening`
- [ ] Layout context for 16:9 and 9:16
- [ ] Check script: shots sum to 60 s; voiceover fill under 90%
- [ ] Contact-sheet script: one still per shot

## Phase 8. Animation (not started)

In story order. Each shot is done when it passes the per-shot checks in brief §17.

- [ ] Shot 01 The question
- [ ] Shot 02 The silence
- [ ] Shot 03 The cost, and the cut to black
- [ ] Shot 04 Arrival, with the absorb
- [ ] Shot 05 Wordmark
- [ ] Shot 06 Where it lives
- [ ] Shot 07 Hear
- [ ] Shot 08 Hear, close
- [ ] Shot 09 Hold
- [ ] Shot 10 Hold, close
- [ ] Shot 11 Quote
- [ ] Shot 12 Save
- [ ] Shot 13 Control
- [ ] Shot 14 Callback, with the match cut
- [ ] Shot 15 End card
- [ ] Joins between shots checked for continuous motion (no dead frames, no double movers)
- [ ] Full film watched at 60 fps against the attention map

## Phase 9. Sound (not started)

- [ ] Music chosen; licence saved to `public/audio/LICENSES.md` (D3)
- [ ] Music cut to the 60 s structure; downbeat on 0:08 after two silent frames
- [ ] Effects sourced with licences recorded
- [ ] Effects placed from the map in brief §11.2
- [ ] Final voice recorded or generated, if D2 says so
- [ ] Voice edited to the windows; music ducking set
- [ ] `ffmpeg-static` added; loudness measured
- [ ] Mix adjusted to about −14 LUFS, true peak at or below −1 dBTP
- [ ] Sync checked: every effect within 2 frames of its event
- [ ] Captions written as `.srt` and `.vtt`
- [ ] Film checked with the sound off

## Phase 10. Polish (not started)

- [ ] Grain level set
- [ ] Following light and close-up focus tuned
- [ ] Motion blur tested on the pill drop and the absorb; kept or dropped
- [ ] Accent rule checked on every shot: one emerald focal point, no red
- [ ] Legibility checked on a phone-sized render
- [ ] Every acceptance test in brief §17 run and recorded
- [ ] **Review 5:** the owner approves picture and sound; picture lock

## Phase 11. Versions (not started)

- [ ] B: 30 s social cut, 9:16, re-laid out and re-timed
- [ ] B: safe zones checked against each platform's current overlay
- [ ] C: 15 s teaser, 16:9
- [ ] C: 15 s teaser, 9:16
- [ ] D: 6 s seamless loop, `.mp4` and `.webm`
- [ ] E: poster and three feature stills
- [ ] A2: 4K render, if asked for (D9)

## Phase 12. Delivery and upkeep (not started)

- [ ] Masters rendered for every deliverable in scope
- [ ] Each file checked with ffprobe against brief §7
- [ ] Delivery table written: file, size, length, format, checksum
- [ ] The owner has watched and heard the hero film start to finish on a laptop and on a phone
- [ ] D5 satisfied: one real call has run end to end, or the owner accepts publishing without it
- [ ] **Review 6:** release approved
- [ ] Upkeep note written: which source lines follow which application labels
- [ ] Root living files updated with the release
