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
| Phase | Phases 0–4 of 0–12 are written: discovery, strategy, script, art direction, storyboard. Review 2 was given on 2026-11-28, so building may start. Decisions D11 (the 28 px rule is a font size) and D12 (the quote selects `3D rendering`, not `Web application`) were settled the same day and are in the brief. Decision D10 is settled and written into the script, the shot list, shots 09–12, the claims register, the attention map, the cut-downs and the reasons to believe (§5); the brief is marked version 1.2 (§21 lists the changes; the version 1.1 list is left as it stood). Phase 5 has started: stills can be rendered, the baseline is compared with the brief, and the shot 07 still is finished and measured |
| Waiting on | Nothing that blocks. Review 1 (proposition and audience) was not asked separately and stays open |
| Next item | Lane A: shot 08's underline has no draw time, then the four other small brief items (phase 4). Lane B: D13 stills, step 3, the shot 08 still measured again, then the shot 07 still's comments at 4.0 s (phase 5) |
| Last check | 2026-11-28: the video code checked for bugs by two agents; 11 new items B1–B11 (4 on screen, 7 project faults and cleanups), B1, B2, B3, B5 and B6 fixed; lint, render, stills and bundle run clean. 2026-11-27: 16 findings in rough cut v0.1 (3 medium, 13 low; F10 and F13 fixed); 8 errors in the brief (7 corrected, 1 open as D10) |
| Built so far | Rough cut v0.1: 39 s, 30 fps, `out/alfred-promo.mp4` (re-rendered 2026-11-28 with fixes B1, B2, B3, F10 and F13). Four stills (`npm run styleframes`): `shot11.png`, the panel on its Negotiation tab after shot 10's three levers, pushed in on the margin card at 2.0×, the bar without a knob, the two film annotations under the card, the card alone in focus, the super "Your floor holds." bottom left and the ground behind the labels and the super (the amount `$1,000` at 56 px, as the brief sets it), final and measured; `shot08.png`, the same panel pushed in on the cue card at 1.8×, in its state at 1.5 s, with everything but the two cards blurred and dim and the super "Ready to say out loud." bottom left, with the application's full cue and leverage sentence (D13) and to be measured again; `out/styleframes/shot07-baseline.png`, the rough cut held at frame 396, and `shot07.png`, a static panel set by props whose status row, timer and target badge follow the application whose state and tilt are shot 07 at 3.8 s, and whose type and colors follow §9.1 and §9.2 |
| Implementation of the brief | Started 2026-11-28 with the styleframe tooling; nothing of the new look is built yet |

| Phase | Items | Done |
| :--- | ---: | ---: |
| Rough cut v0.1 | 6 | 6 |
| Findings from the check of 2026-11-27 | 16 | 2 |
| Bugs found in the check of 2026-11-28 | 11 | 5 |
| Improvements for the rough cut | 18 | 0 |
| 0 Discovery | 6 | 6 |
| 1 Strategy | 5 | 4 |
| 2 Script | 6 | 6 |
| 3 Art direction | 7 | 7 |
| 4 Storyboard | 38 | 33 |
| Owner decisions | 13 | 13 |
| 5 Styleframes | 30 | 21 |
| 6 Animatic | 8 | 0 |
| 7 Build system | 13 | 0 |
| 8 Animation | 17 | 0 |
| 9 Sound | 11 | 0 |
| 10 Polish | 7 | 0 |
| 11 Versions | 7 | 0 |
| 12 Delivery and upkeep | 8 | 0 |
| **Total** | **227** | **103** |

---

## Rough cut v0.1 (done 2026-11-27)

- [x] Remotion project scaffolded in `saas-video/`
- [x] Look established: palette, type, background, panel, tilt
- [x] Pill-to-panel morph, three panes, cursor with click ripples
- [x] Seven beats cut to 39 s with temp music and effects
- [x] Rendered to `out/alfred-promo.mp4`; lint clean; 13 frames checked by eye; audio track present and unclipped
- [x] Known gaps recorded: not watched end to end by a person; music licence unconfirmed; the film never shows the Start Listening press (the brief adds it, shot 06)

## Check of 2026-11-27: findings in rough cut v0.1 (F10 and F13 fixed)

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
- [x] **F10** (fixed 2026-11-28, with B1) Each tab change passed through an empty panel for about 3 frames (449–452, 879–882): the old pane had gone before the new one appeared. `src/Notch.tsx` (`Pane`): the two panes now overlap. Carries over: no longer
- [ ] **F11** About 5 empty frames between the hook leaving and the pill arriving (109–114). Carries over: no (the brief makes this a deliberate cut to black)

**Low: sound**

- [ ] **F12** The mix is quiet: about −21 dBFS RMS with a peak of −3.9 dBFS, an estimated 6 dB under the usual online level. Carries over: yes (phase 9 measures it)
- [x] **F13** (fixed 2026-11-28) The effect files begin with silence that the timing did not allow for: each click sounded about 2 frames after the press, the ding about 8 frames after the save click. `src/Soundtrack.tsx` cuts the measured lead-in with `trimBefore` (click 122 ms, switch 100 ms, ding 142 ms) and places each click on its press frame. Measured on the rendered sound at 48 kHz: clicks start on their frame (+0.00), the switches +0.09 frames, the ding +0.21 frames after its frame. The whoosh has no silence, it fades in, and is left. Carries over: yes (phase 9 trims the new effects the same way)

**Low: project**

- [ ] **F14** `prettier --check src` fails on 17 files (formatting only); `npm run lint` does not run prettier, so nothing reports it
- [ ] **F15** `@remotion/transitions` is installed and never imported
- [ ] **F16** `tsc` checks every `.ts` and `.tsx` in the folder, including scratch files under `out/`, because `tsconfig.json` has no `include`

**Already known, still open:** music licence unconfirmed; fonts load from the network at render time; the live pipeline has not run on a real call (D5).

## Check of 2026-11-28: bugs in the video code

Asked by the owner: check the code for bugs and fix them. Two agents checked, changing nothing: one read all 17 files of the rough cut and confirmed suspicions on rendered frames; the other ran lint, the full render, the stills, the bundle and the Studio (all exit 0, no warnings), probed the file (h264 High, yuv420p, 1920×1080, 1,170 frames at 30 fps, 39.000 s; AAC stereo 48 kHz, 39.019 s), and read the styleframe code, the script, the configuration and the two guides. Nothing found in: timeline constants, interpolation ranges and clamping, springs, determinism, hooks and keys, cursor coordinates, audio start frames, assets and fonts.

Fixed one item per agent per turn. B1–B4 are faults on screen; B5–B11 are project faults and cleanups.

- [x] **B1** (fixed 2026-11-28, with F10) A pressed button was hidden by its pane leaving: the exit started 7 frames before `T.negotiate` and `T.deals`, a frame before the click. `Pane` in `src/Notch.tsx` now leaves from `to` on for 8 frames and stays mounted that long, and the arriving pane starts 3 frames behind it, so the two cross over blurred. At the dip peaks (449, 877) the pane is opaque and sharp; no frame of either change has an empty panel; the closing (1040–1060) is pixel-identical; `timeline.ts` untouched
- [x] **B2** (fixed 2026-11-28) Centred text sat left of centre: every word, the last on a line too, carried a right margin of 0.24em. `src/Words.tsx` gives the last word of a line none. Text centre against x = 960: tagline −7.5 px before, −0.5 px after (frames 190 and 1140); the question's second line −15.0 to +1.0 px, its first line −11.5 to +4.5 px (frame 70; the rest is not the margin and was not isolated). The left-aligned captions do not move by a pixel; the baseline still is byte-identical
- [x] **B3** (fixed 2026-11-28) `$0 – $0` and `BUILD $0` were drawn over "Select a service" around frames 724–726: the three counters started at 0. `Quoter` in `src/panes/NegotiationPane.tsx` starts them at the first quote, and the placeholder is gone (4 frames) before the range appears. Frames 722–724 show the placeholder only, 725 on the range reading `$8,000 – $10,400`; from frame 742 the film is pixel-identical to before
- [ ] **B4** The new deal row's wrapper is 50 px for a 46 px row, so its gap is 8 px against 4 px (frame 960). `src/panes/DealsPane.tsx` 150. Goes away with F1
- [x] **B5** (fixed 2026-11-28) `saas-video/.gitignore` re-included only `public/audio/*.mp3` and `*.wav`. It now re-includes the six audio types the repo root ignores (`wav`, `mp3`, `m4a`, `flac`, `ogg`, `webm`) at any depth under `public/`, and nothing else: `public/.env`, `*.pem`, `*.db` and audio outside `public/` stay ignored (checked with `git check-ignore`). A folder under `public/` named `build`, `logs`, `dist`, `out` or `venv` would still be ignored whole
- [x] **B6** (fixed 2026-11-28) `HOW_TO_WATCH.md` said the video ends at frame 1170; it now says 1,170 frames numbered 0 to 1169 (`--frame=1170` fails, 1169 renders). Its silent-render command, and the same one in `README.md`, carry `--jpeg-quality=95 --crf=16`; run once: 1,170 frames, no audio stream
- [ ] **B7** `scripts/render-styleframes.mjs` and `remotion.config.ts` are outside lint and the type check; `eslint scripts` gives 4 `no-undef` errors
- [ ] **B8** Styleframe code: `timerPlace: 'header'` is dead; the comment in `Styleframes.tsx` 11–12 blames springs where `<Freeze>` clamping is the cause; `cueAccent` matches whole words with their punctuation (done with step 5: it colors the named text only); the comment in `Super.tsx` still says §9.2 has no row for supers (found in styleframe 11 step 4). Done with step 4d: the "Step 4b"/"Step 4c" comments are gone, and `ROUGH_CUT_LOOK` again names what it holds now that the film has `FILM_LOOK`
- [ ] **B9** Unused: JetBrains Mono 600 (`src/theme.ts`), `drop` in what `useNotch` returns, the `pulse` prop of `Dot`, the `color` prop of `Arrow`, the `AlfredPromoProps` export; no caller passes `duration` to `Words`
- [ ] **B10** Panel strings that differ from the application, same kind as F4: `Max concession $4,500` (the application prints `-$4,500`), lever effects `−$2,500` and `+$600 ARR` (the application prints `- $2,500` and `+ $600 ARR`)
- [ ] **B11** The styleframe script bundles the project again for every still

Causes found for earlier findings, for whoever fixes them: **F9** `Notch.tsx` 230–231, the pill's face reaches 0 at `wide ≥ 0.3125` (frame 209) and the panel appears only at `tall > 0.45` (frame 217), `tall` starting 6 frames later (line 29); closing, empty from 1045 to 1053. **F10** `Notch.tsx` 49–50, the exit ends at `to + 1` and the enter starts at `from = to`, so the windows touch and do not overlap. **F11** `Hook.tsx` 17 fades the hook to 0 by frame 112; `Notch.tsx` 34 starts the pill at y = −90, on screen only from 114. **F13** `Soundtrack.tsx` 25–33 has no `trimBefore`; lead-ins measured: click 123 ms, ding 146 ms, switch 101–120 ms, whoosh 46 ms. **F14** now 25 files, the six styleframe files among them.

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
- [ ] **I8** Add a close-up of the margin bar (brief, shot 11)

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

- [x] Ten voiceover lines written, 93 words (92 since D10 step 2)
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

- [x] D10 step 1 (done 2026-11-28): shot list (§13.1) and shots 09–12 (§13.2) reordered to Quote (0:26–0:32), Hold (0:32–0:37), Hold close (0:37–0:40), Save; the quote shown without a retainer; the retainer arrives as the third lever. Shot references in §11.2, §17 and §18 follow
- [x] D10 step 2 (done 2026-11-28): script (§12) lines V5 and V6 swapped. V5 is the quoter line, rewritten without the retainer (10 words, 0:26.5–0:32.0, 73% fill); V6 is the negotiation line, wording kept (12 words, 0:32.5–0:40.0, 64% fill). Eyebrows `02 SMART QUOTER` and `03 NEGOTIATION`. 92 words in all

Steps 3 and 4 split into small items on 2026-11-28 and shared between two agents, one item each per turn. Lane A works only in the brief. Lane B worked in this checklist for step 4a and works in `src/` from phase 5 on. The main conversation ticks the items and keeps the counts.

- [x] D10 step 3a (lane A, done 2026-11-28): claims register (§6) carries the new quote, $16,250 – $21,125 with no retainer, and every figure shots 09–12 show: the two ranges on the way, the three live prices, +$600 ARR, conceded $3,500, $1,000 above the floor, and the toast
- [x] D10 step 3b (lane A, done 2026-11-28): attention map (§13.3) rows 09–12 in the new order; the second look of shot 11 is the `$1,000 above your floor` figure, since the badge it named left in version 1.1
- [x] D10 step 3c (lane A, done 2026-11-28): cut-downs (§14) use the new shot numbers and times. Social cut: shot 09 for 4.5 s (13–17.5), then 10 with the end of 11 for 6.5 s (17.5–24), still 30 s. Teaser: the close-up is shot 11. Stills: shot 09 at 4.5 s and shot 11 at 1.3 s
- [x] D10 step 3d (lane A, done 2026-11-28): reasons to believe (§5) in the order Hear, Quote, Hold, Keep; the Quote line reads "Services and timeline in; a price range out.", as shot 09's caption has it. The State row and the D10 row in §18 say so
- [x] D10 step 4a (lane B, done 2026-11-28): shot numbers in this checklist follow the new order: phase 5 (the margin close-up is shot 11), phase 8 (09 Quote, 10 Hold, 11 Hold close) and improvement I8
- [x] D10 step 4b (lane A, done 2026-11-28): brief marked version 1.2 with the changes listed in §21, D11 and D12 included. §21 is now "Corrections since version 1.0": the version 1.1 list stands as it was written, and a version 1.2 table of 15 rows follows it, one row saying which three wordings of the 1.1 list are no longer current (`STATUS`, `Conceded $3,500`, "to be written"). The State row says building has started and D13 is open; §18 lists D13 as not settled
Found in step 3a and in styleframe step 2: strings the brief writes differently from the application. Split into three small items on 2026-11-28.

- [x] Exact strings, part 1 (lane A, done 2026-11-28): the brief writes the two margin-card figures as the application prints them, `+ $600 ARR` and `Conceded -$3,500`, wherever it quotes the panel: shot 10's motion line and shot 11's seen and text lines; §6 already quoted them, and §13.3, §14 and shot 12 do not name them. Amounts in running prose keep their form. §21 still shows the old `Conceded $3,500`, left for step 4b
- [x] Exact strings, part 2 (owner, settled as D13 on 2026-11-28: the application's text, with the film's setting kept for the header badge and the tab): six more strings. The Deals form shows `Send SOW with $18.5k Anchor` and `75% - In Negotiation`, which the claims register does not list and which sit oddly beside a $15,000 deal. The application's cue ends "first before finalizing scoping."; its leverage line begins "Client has firm 6-week launch."; its header badge reads `● Listening`; its tab reads `Negotiation •`. The brief shortens or restyles the last four. The owner decides which are simplifications (§9.4) and which must be the application's text (§6)
- [x] Exact strings, part 3 (lane A, done 2026-11-28): D13 written into the brief. The cue and the leverage sentence are the application's in full, `DEMO_CUE` and `DEMO_LEVERAGE` in `ui/tabs.py` (§6, §12, shots 07 and 08); the Deals form is as the application fills it, with its five values, `75% - In Negotiation` and `Send SOW with $18.5k Anchor` among them, the next action set as form texture that the film does not point at (§6, shot 12); the badge `LISTENING` is setting, and the tab `Negotiation` without the application's `•` is recorded as a removal, not setting (§9.4). The version line, the State row and §18 say D1–D13 are settled and no decision is open. Four rows added to the version 1.2 table in §21; the row that says D13 is open is left as written
- [x] The full cue's reading time (lane A, done 2026-11-28; found in part 3; design, so decided with the reason written down). No shot time moves. §10.5 says the reading rule binds text the viewer must read, and the cue of shots 07 and 08 is held to it in part: its first sentence, "A six-week MVP is completely achievable at $18,500.", 8 words, needs 2.9 s and is held 4.7 s (whole 3.3 s into shot 07, to 0:26.0). It is the must-read part because it answers the client's two questions, ends on the emerald focal point of both shots and is the one shot 14's answer comes from; the second sentence is shown whole because the words are the application's (D13), and the film does not rely on it. The numbers, checked again by the main conversation from the 45 ms a word and the 400 ms rise: the 20 words need 6.5 s; the last begins at 3.46 s and the cue is whole from 3.86 s of shot 07 to 0:26.0, which is 4.1 s (this item said about 4.5 s), and it is on screen 5.4 s from its first word. The cue cannot start sooner without showing a response time (§6), and the missing 2.4 s would have to come out of another shot; the animatic (phase 6) is the test, and shot 13 is the first to give its time. Shot 07's hold is 3.9–4.4 s (it said 3.6–4.4 s); §17's Readability row names the first sentence; one row added to the version 1.2 table in §21. The stills are unchanged: at 3.8 s the last word is 99.7% of the way in. The owner may overrule
- [ ] Timings found with the cue's reading time (lane A; found in that item; design, so decided with the reason written down; three points, to be split if they do not fit one turn): §14's social cut has no shot 08, so the cue's first sentence holds about 2.2 s there against the 2.9 s it needs; the push-in runs from 4.4 s of shot 07 to 0.8 s of shot 08, 1.4 s, against §10.3's 800 ms; shot 07's headline may hold under the 3.2 s its words need (not checked)
- [x] Shot 11's rows as measured at 56 px (lane A, done 2026-11-28; found in "Styleframe 11, the amount at 56 px"). Shot 11's "Seen" line (§13.2) gives what the still has: the amount's line is ink x 142–543, y 794–851 on the baseline y 841 (the `$` to y 794, 22 px clear of the bracket; the comma to y 851; the words from x 330, 10 px after the amount; the line ends 47 px past the bracket); the tag is ink x 142–361, y 869–893, 17 px clear of the comma; the labels' text begins at x 140 and their first ink is at x 142; the ground is whole from y 794. The marker and the bracket are given by where they stand, x 126 and x 126–497, because the bracket is defined by the marker and the fill's end, and their ink is stated beside it (marker x 126–127, y 754–889; bracket x 128–496, y 770–771). No size, color or rule changed. One row added to the version 1.2 table in §21; "about y 793" stands in the earlier row as written. §9.2's paragraph gives sizes only and is unchanged
- [ ] Small corrections, round 5 (lane A; found in styleframe 11 step 5 and in the item above): the bracket's 8 px upturned leg at the fill's end (x 495–496, y 762–769) is in the still and not in the brief; shot 11's Text line lists `+ $600 ARR` and `Conceded -$3,500` with the text of the shot, though both are texture at 17 px as set; the labels' first ink is given as x 142, where the tag has a faint column at x 141 (level 34 of 255 against 163), so the brief should say what counts as ink. Added 2026-11-28 from round 6 and D13 stills step 2 (five points now, to be split if they do not fit one turn): the application's button reads `Open Matrix →` (`ui/tabs.py` 115), the brief writes `Open Matrix`, and the stills draw the arrow; §9.2 gives the tilt's text scale as 0.978 at the left edge and 1.012 at the right, where the shot 07 still measures 0.975–0.993 down the left text edge and 1.007–1.025 down the right, in height
- [x] Found in styleframe step 4c (done 2026-11-28): shot 07's motion line no longer has "the header waveform is tall while it types"; the application has no waveform. The other waveforms in the brief are the caller's in shots 01, 02 and 14, not the panel's
- [x] Small corrections found on the way (lane A, done 2026-11-28): shot 06 names `STATE_VIEWS` in `ui/notch.py`, not `STATUS`; decision D7 says a 50 s version drops shots 08, 11 and 13, which are 10 s together; the one-paragraph summary (§1) names the proofs as hear, quote, hold; the comma after "negotiation line)" is in the State row. Left for step 4b: §21 still says `STATUS`. Noticed: the idle badge in `STATE_VIEWS` is `● Idle`, the brief writes `Idle` (same kind as the header badge in D13)
- [x] Small corrections, round 2 (lane A, done 2026-11-28; found in step 4b): §19 names the close-ups as shots 08 and 11; §11.2's odometer row names shots 09 and 10, where the range and the live price roll (shot 11 has no rolling figure); §15 says Review 2 was given on 2026-11-28 and Review 1 was not asked for separately and stays open. Three rows added to the version 1.2 table in §21; the version 1.1 list is unchanged
- [x] T3's width rule against shot 08 (lane A, done 2026-11-28; found in styleframe 08 step 1; design, so decided with the reason written down): §9.3 said the card fills 70–80% of the frame's width at 1.7–2.0×, and the two figures disagreed: the 884 px card is 78.3% at 1.7×, 82.9% at 1.8× (shot 08) and 92.1% at 2.0× (shot 11). The scales stay, because shot 08's 55 px cue is what the close-up is for, and the width now reads 78–92%. At 2.0× the card's edge is 76 px from the frame's edge and its 24 px padding keeps text 124 px in, inside the safe area. One row added to the version 1.2 table in §21. The owner may overrule
- [ ] Shot 08's underline has no draw time (lane A; found in styleframe 08 step 2): the motion line says it starts at 1.3 s and the hold at 1.5 s; the still takes 200 ms
- [x] Rules the shot 07 still showed to be loose (lane A, done 2026-11-28; found in styleframe step 5; design, so decided with the reason written down): §9.2 has a row `Panel labels`, JetBrains Mono 500 at 17 px, for the header badge, the target badge, the timer and the captions, with the case and tracking of each; the accent rule (§9.1, §17) names one emerald focal point, in shots 07 and 08 the cue's `$18,500`, and limits other emerald text to 23 px or less, because both badges are emerald in the application; `#000000` is in §9.1 as text on white (`ON_PRIMARY` in `ui/theme.py`); the 17 px floor is a font size as set, as D11 has it for 28 px, so the five texts that are 16.6–16.9 px on screen under the tilt pass. Four rows added to the version 1.2 table in §21; the version 1.1 list is unchanged. The owner may overrule. Noticed and left: no focal point is named for shots 09–15; the logo letter is Inter 800, outside the 500–600 row; badge tints use `#34d399` where the application's fills use `rgba(16, 185, 129, …)`
- [x] Rules the shot 08 still showed to be loose (lane A, done 2026-11-28; found in styleframe 08 step 3; design, so decided with the reason written down): §9.2 has a row `Super (close-ups)`, Inter 400 at 36 px in `#ffffff`, one line, 100 px from the left and the bottom, and shot 11's "Your floor holds." fits it; §9.4 and §10.3 both say 55% brightness, because at 55% opacity the background would show through the panel; §10.3's 6 px blur is measured in the frame, after the camera's scale, so every close-up is equally soft; a super has no box, and the frame's ground color comes up behind it only where something readable would cross its line (§9.2); §9.1's 1 px border is the width as set, before the camera's scale, as D11 reads font sizes. Five rows added to the version 1.2 table in §21; the version 1.1 list is unchanged. The owner may overrule
- [x] Small corrections, round 3 (lane A, done 2026-11-28; found in styleframe 08 step 4): §9.2 gives the super's ground as 90% and its contrast as 18.9:1, as the final still has them (the §21 row that says 80% is left as written, and a new row states the correction); §9.1's list of accents names the `High Power` badge, emerald in the application (`_leverage_tone` in `ui/tabs.py`) and set at 17 px; §9.4 and §10.3 say one card is the subject and a card that belongs to it may stay in focus, as the leverage card does in shot 08, while shot 11 keeps the margin card alone. Three rows added to the version 1.2 table in §21
- [ ] Small corrections, round 4 (lane A; found in round 3): §16's Camera row still says "a named card"; §9.1's limit on emerald text still reads "from shot 07 as built", though shot 08 is measured too; shot 09 speaks of "segmented controls" where the application has combo boxes
- [x] Shots 10 and 11's panel against the application (lane A, done 2026-11-28; found in styleframe 11 step 1; design, so decided with the reason written down). §9.4 now states the rule: the film may change how the interface is set, not what it shows. The knob is removed and the bar's fill shortens instead, because a knob reads as a slider the application does not have (§9.4, §10.1, §10.2, shots 10 and 11, §13.3); the two concession figures stay in body text `#e5e1e4`, not the application's amber, because amber there is emphasis and would pull the eye from the floor (§9.1); `+ $600 ARR` is plain emerald text that rises in with `ease.enter` over 400 ms, not a badge that pops (shot 10); the live price is Inter 600 at 31 px, because both shots are read by it; the levers stay three tinted cards with a drawn tick, because the box is still a ticked tick box. Five rows added to the version 1.2 table in §21. The owner may overrule; the knob and the amber are the likeliest
- [x] Shot 11's annotation labels (lane A, done 2026-11-28; found while placing them; design, so decided with the reason written down). §9.2 has a row `Annotation labels (close-ups)` and a paragraph of reasons: `$1,000` is Inter 600 at 56 px in emerald (the still has 36 px), "above your floor" Inter 500 at 28 px in white, lower case, on one baseline; `FLOOR $14,000` stays in the eyebrow's setting at 23 px, uppercase, muted `#a3a3a3`. The amount grows because it is the shot's second look and was the smallest figure in the frame: at 56 px it stands with the card's figures (54 px as drawn), under the live price (62 px), and matches the cue's `$18,500` in shot 08. The words keep 28 px, the least for text to be read (D11). `$1,000` is named shot 11's emerald focal point, one place with the fill and the bracket; `+ $600 ARR` is 17 px as set. The tag is a label that need not be read, because the marker, the words, the super and the card's `AGENCY FLOOR $14,000` carry the floor. Shot 11 (§13) gives the rows by baselines, y 841 and y 890: the digits begin at y 800, the `$` rises to about y 793, where the ground is whole; the tag's ink is y 869–893, so the super's line is 47 px under its baseline and 43 px clear of its ink. One row added to the version 1.2 table in §21 and one sentence to its opening paragraph; no earlier row edited. The 56 px positions are scaled from the 36 px still, not rendered: the still follows in the item "Styleframe 11, the amount at 56 px" (phase 5). The owner may overrule
- [x] Shot 11's focal point in §9.1 and §17 (lane A, done 2026-11-28; found in the annotation-labels item). §9.1's accent discipline and §17's Accent row name shot 11's focal point as §9.2 has it: the film's `$1,000`, one place with the bar's fill, which it measures, and the bracket that joins the two. §9.1 lists `+ $600 ARR` (17 px as set) among the small accents and gives `$1,000` at 56 px beside the cue's 31 px as a focal point set larger than any other emerald text. No focal point is invented for a shot without a finished still: each is named when its still is made, and until then the 23 px limit binds it. §9.2's paragraph gives the cue's `$18,500` in shot 08 as drawn at 55.8 px (it said 55 px). The rule itself is unchanged. One row added to the version 1.2 table in §21
- [x] Small corrections, round 6 (lane A, done 2026-11-28; found in the focal-point item and in D13 stills step 1; design where it decides, with the reason written down). Shot 08's Text line gives the cue as drawn at 55.8 px, 31 px at 1.8× (it said 55 px on screen). The still of shot 07 is at 4.0 s (§14), inside the 3.9–4.4 s hold: a still is taken where nothing is arriving, and 4.0 s and not 3.9 s because the cue is then whole even if a word's rise takes the 500 ms `ease.enter` allows; the picture is the same, the timer reads `00:05` from 0:21.8 to 0:22.8. The leverage sentence is one line with at least the card's 20 px gap before `Open Matrix` (§9.4); if it does not fit it wraps at a word space, as the application's label does, and the card grows; it is never made smaller, tightened, cut or run under the button. The cue's curly apostrophe is setting, a third case beside the badge and the tab (§9.4, and the cue's row in §6): the word and the mark are the application's and only the mark's form follows the application's own curly quotation marks; the rule covers the form of apostrophes and quotation marks only. Four rows added to the version 1.2 table in §21; the earlier rows that say 55 px and 3.8 s are left as written. Checked by the main conversation: the 20 px gap (`StaticCopilotPane.tsx`), `wrap=True` (`ui/tabs.py` 114) and `ease.enter`'s 400–500 ms (§10) are as cited. For lane B: comments only, the item "The shot 07 still is at 4.0 s" in phase 5. The owner may overrule
- [x] Shot 11's annotations against the framing (lane A, done 2026-11-28; design, so decided with the reason written down). Both annotations sit under the card and in line with the bar, because the card's lower edge is 170 px from the bar and its upper edge 278 px: the marker line at x 126 drops from the card's lower edge (y 754 to 890) and draws downward; the bracket is at y 770 from x 126 to 497, as wide as the fill; both labels are left-aligned from x 140 and never centred, `$1,000 above your floor` from y 800 and `FLOOR $14,000` under it; the super's line is 47 px clear. §17's safe area binds the film's text and interface text in focus, and out-of-focus text is texture, so shot 08 passes; §9.2 gives annotation labels the super's ground; §6 says what "outside the panel" means in a close-up. Four rows added to the version 1.2 table in §21. What was found: the brief puts the marker line at the bar's left end and the bracket over the emerald span, but annotations outside the card cannot reach the bar, since a line inside the card would cross `$18,500` or `Live quoted`; at the chosen framing both fit under the card (marker from the card's lower edge, bracket x 126–497, labels left-aligned), over the blurred levers heading; the bar's floor end is 126 px from the frame's edge, not about 120; the title and the levers heading begin at x 76, inside the safe area, and are texture once blurred
- [ ] Supers and the leverage sentence (lane A; found in styleframe 08 steps 3 and 4; design, so decided with the reason written down): neither super (shots 08 and 11) has an arrival time; the teaser's "three supers" are not named; the leverage sentence is set at 19 px, so it is texture under the 28 px rule, while the attention map names the `High Power` badge as shot 08's second look

Settled as D12 on 2026-11-28 and written into the brief (§6 and shot 09): the quote selects `FastAPI backend` and `3D rendering`, not `Web application`, so the first lever, "Trade scope: Drop 3D modeler", follows from the quote. The ranges are unchanged: $8,000 – $10,400, $13,000 – $16,900, $16,250 – $21,125.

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
- [x] **D11** Whether the 28 px legibility rule means font size or letter height. Settled: font size (brief §9.2 and §17), so the 31 px cue passes as set
- [x] **D12** The quote selected `Web application` while the first lever drops a 3D modeler. Settled: the quote selects `FastAPI backend` and `3D rendering`; same ranges (brief §6 and shot 09)
- [x] **D13** Six strings differ between the brief and the application. Settled 2026-11-28, the recommendation accepted: the film shows the application's text. The cue and the leverage sentence are the application's in full (the cue ends "first before finalizing scoping.", the leverage line begins "Client has firm 6-week launch."); the Deals form is shown as the application fills it (`Send SOW with $18.5k Anchor`, `75% - In Negotiation`); the header badge `LISTENING` and the tab `Negotiation` keep the film's setting, as styling and not wording. To be written into the brief (phase 4, exact strings part 3) and then into the stills of shots 07 and 08

---

## Phase 5. Styleframes (started 2026-11-28)

One finished still per layout and per new element, rendered to `out/styleframes/`. No motion.

T2 split layout, shot 07 at 3.8 s (also re-checks type sizes against §9.2). Split into five small items on 2026-11-28, lane B, one per turn. New code goes in `src/styleframes/`; the rough cut `AlfredPromo` must keep rendering as it does.

- [x] Styleframe 07, step 1 (done 2026-11-28): a way to render stills (`npm run styleframes` to `out/styleframes/`, list in `scripts/render-styleframes.mjs`, compositions in `src/styleframes/`), proven with `shot07-baseline.png`, rough cut v0.1 held at frame 396. Lint clean; `AlfredPromo` renders byte for byte as before
- [x] Styleframe 07, step 2 (done 2026-11-28): the baseline compared with the brief (shot 07, §6, §9, §17) and with the application. No file changed. Result: the caption column already matches; every difference is in the panel.

  | # | In the panel | Baseline has | Required | Goes to |
  | :--- | :--- | :--- | :--- | :--- |
  | 1 | Status row | Waveform, status text, `MICROPHONE` (`CopilotPane.tsx` 74–77) | The application's row: status text, timer, `Stop Listening` (`ui/tabs.py` 74–79; shot 06 leaves it so) | 4b |
  | 2 | Timer | `01:29 elapsed` in the header (`Notch.tsx` 151) | In the status row; listening began in shot 06, so about `00:05` | 4b |
  | 3 | Target badge | `TARGET $18.5K` | `Target $18.5k` (`ui/tabs.py` 98) | 4b |
  | 4 | Cue glow | Faded to 40% (`CopilotPane.tsx` 67) | "Border and glow rise", and held | 4c |
  | 5 | Leverage badge and sentence | Shown | Shot 08 brings them in at 0.9 s, so not yet there in shot 07 at 3.8 s | 4c |
  | 6 | Tilt | Yaw −6.56°, pitch 2.25°, 3.5 px of sway (`Video.tsx` 24–26) | §9.5: about −5° and 1.6°; no sway named | 4c |
  | 7 | Sizes and weights | Text of 12–16 px; weights 400, 700, 800 | §9.2: Inter 500–600, 17–31 px | 4d |
  | 8 | Inactive tabs | `#737373` on `#15151a`, contrast 3.84:1 | §17: 4.5:1 | 4d |
  | 9 | Colors outside the palette | `#8b8b94`, `#0b0b0e`, `#c4c7c8`, `#15151a`, `#2a2a31` | §9.1 | 4d |

  Chosen where the brief is silent, the owner may overrule: the leverage card stays in shot 07 as an empty card with its caption (default for 5); stills have no sway (default for 6). Settled as D11 on 2026-11-28: the 28 px rule is a font size, so the 31 px cue passes (its digits are 23–24 px tall). Left open: whether the 20 px transcript is text the viewer must read; taken as texture under §9.2 unless the owner says otherwise. Later items, not differences to fix now: grain is absent, the light behind the panel does not follow it, and a blue light (`Background.tsx` 46) sits beside the "only accent" rule.
- [x] Styleframe 07, step 3 (closed 2026-11-28, nothing to change): the caption column is already as the brief has it. Checked in `src/Captions.tsx`: eyebrow mono 500 at 23 px with 0.16em tracking, headline Inter 700 at 86 px in three lines, supporting line Inter 400 at 36 px, four-part bar, x 100–840, all three texts
- [x] Styleframe 07, step 4a (lane B, done 2026-11-28): `Styleframe07` renders `shot07.png`, the same picture as the baseline, from static parts in `src/styleframes/panel/` (`StaticPanel` takes `content`, `state` and `look`; `Tilt` takes yaw, pitch and sway), so the next steps change props and not the rough cut. Measured against the baseline: 10,450 of 2,073,600 pixels differ, 9,625 of them by one level and 825 in the `High Power` badge, because the still shows the leverage card fully landed and the cue words without the rough cut's zero blur; with those two put back the difference was 0 pixels. Lint clean; the rough cut's files are untouched. Notes for 4b: `Styleframe07` must stay a `<Composition>`; line heights and letter spacing are not yet in `look`
- [x] Styleframe 07, step 4b (lane B, done 2026-11-28): panel content follows the application (rows 1–3 of the table). Status row: a drawn microphone icon for the application's 🎤, `Listening to client discussion`, `00:05 elapsed`, and the `Stop Listening` button (`LISTEN_TEXT[True]`); the header's right side is empty; the badge reads `Target $18.5k` (the stylesheet does not uppercase it). The timer is 0:21.8 less the press at 0:16.8 in shot 06, exactly 5.0 s, so a frame earlier reads `00:04`. `ui/theme.py` has no rule for this button, so it takes the secondary button's colors at 17 px / 500. The row keeps its 36 px, nothing else moved. Baseline still byte-identical; lint clean
- [x] Styleframe 07, step 4c (lane B, done 2026-11-28): panel state at 3.8 s and the tilt (rows 4–6). The cue glow is risen and held (`cueGlow: 1`); the leverage card shows only `LEVERAGE DETECTED` and `Open Matrix`, at its full size, the badge and the sentence wait for shot 08 (`leverageShown: false`); the tilt is yaw −5°, pitch 1.6°, no float; the status dot is fully lit. No frame arithmetic is left in `Styleframe07.tsx`. The panel is inside the frame: 84 px to the right edge, 111 px to the bottom, 115 px to the top. Baseline still byte-identical; lint clean
- [x] Styleframe 07, step 4d (done 2026-11-28): panel type, contrast and colors (rows 7–9). `FILM_LOOK` in `src/styleframes/panel/look.ts`: every text is 17 px or more (captions, badges and the timer were 12–16 px) in weight 500 or 600 (the logo letter stays 800, as a mark); inactive tabs are `#a3a3a3` on `#141418`, 7.28:1 (was 3.84:1); the five colors outside the palette are replaced: caption and transcript `#a3a3a3`, transcript card `#09090b`, tab track `#141418`, active tab `#1b1c22`. Lowest text contrast in the panel is 7.28:1. Italic 500 is loaded in `src/theme.ts` for the transcript; the rough cut does not use it and the baseline still is byte-identical. Nothing overflows; no height changed. The 28 px rule is a font size (D11): only the cue (31 px) is must-read text; the 20 px transcript is taken as texture. Lint clean
- [x] Styleframe 07, step 5 (lane B, done 2026-11-28): final still rendered, measured and looked at. Passes: font sizes 17–31 px in Inter 500–600; the cue 31 px (30.5–31.4 px on screen); lowest contrast 6.94:1 (`Target $18.5k`); text inside the 100 px safe area (left 100, right 135, top 162, bottom 173); every border 1 px; no red or amber pixel; tilt −5° and 1.6°. Two fixes in `src/styleframes/`: the full stop after `$18,500` is no longer emerald (`cueAccent` colors the named text, not the whole word), and the panel's edge is the palette's 16% hairline (`panelLine`), it was 11%. Looked at whole and in three crops: nothing clipped or misaligned. Left for the brief: the four loose rules listed in phase 4. Baseline still byte-identical (`7959013c`); lint clean
T3 close-up, shot 08 at 1.5 s (cue card at 1.8× with focus blur). Split into four small items on 2026-11-28, lane B, one per turn. It reuses the static panel of shot 07; `shot07.png` and the baseline must stay byte-identical.

- [x] Styleframe 08, step 1 (lane B, done 2026-11-28): `Styleframe08` renders `shot08.png` from the same static panel, square to the lens (tilt 0°) at 1.8×, with the leverage card beneath the cue card; no caption column. Listed in `scripts/render-styleframes.mjs` and in the Studio folder. The panel's words and hold state are now in `src/styleframes/hear.ts`, shared by both stills; `PushIn` (scale, focus, place) is in `panel/StaticPanel.tsx`, the card positions in `panel/layout.ts`. Measured: cue card x 164–1756, 1,591 px wide, 82.9% of the frame; cue type 55.8 px; both cards whole, centred across and on y 520, 241 px left below for the super. The 70–80% rule would need 1.52–1.74×; 1.8× is kept, as the shot's own text says (item in phase 4). Outside the frame: header and buttons; the tabs are cut by the top edge, the transcript card is 91% in. `shot07.png` and the baseline byte-identical; lint clean
- [x] Styleframe 08, step 2 (lane B, done 2026-11-28): the panel's state at 1.5 s. The `High Power` badge and the leverage sentence are in (they arrive at 0.9 s; `spring.pop` is 350 ms and text arrives in 400–500 ms), and the thin emerald underline under `$18,500` is whole (it starts at 1.3 s; the brief names no draw time, 200 ms is taken); the timer reads `00:07` (0:24.5 less the press at 0:16.8 is 7.7 s, and `clock()` drops the fraction). The underline is a state value, `cueUnderline` 0 to 1 from the left, with its thickness and offset in `look.ts`: on screen 4 px thick, 14 px under the baseline, under the figure only, 14 px clear of the next line. The sentence fits the card (61 of 102 px high). Against step 1 the still differs only in the timer digit, the underline and the leverage card; `shot07.png` and the baseline byte-identical; lint clean
- [x] Styleframe 08, step 3 (lane B, done 2026-11-28): focus and the super. Everything but the cue card and the leverage card is blurred by 6 px of the frame and dimmed to 55% brightness (`PUSH_IN_FOCUS` in `panel/look.ts`, from §10.3); `StaticPanel` takes `focus` (amount 0 to 1, the cards, blur, dim), so the animation can drive it, and without it the output is unchanged. The cue's glow dims with the panel, and the background is softened too. "Ready to say out loud." is in the new `src/styleframes/Super.tsx`: Inter 400 at 36 px, white, 100 px from the left and the bottom, over a dark ground that rises from below the leverage card, because blurred transcript words crossed the line; contrast 17.6:1. Inside the two cards every pixel is as in step 2. `shot07.png` and the baseline are byte-identical; lint clean. `PushIn`'s `focus` point is now called `target`
- [x] Styleframe 08, step 4 (lane B, done 2026-11-28): final still measured against §9.2, §9.3 and §17 and looked at. Passes: sharp text set at 17–31 px in Inter 500–600 and JetBrains Mono 500, drawn 30.6–55.8 px (the cue 55.8 px, capitals 41 px); 1.8×, cue card 82.9% of the frame's width, both cards whole; panel text at least 209 px from every edge, the super 100 px from the left and the bottom; lowest contrast 6.94:1 (`Target $18.5k`), the super 18.9:1; `$18,500` is the one emerald focal point at 31 px, other emerald text 17 px; no red or amber pixel; blur measured 5.5–5.8 px for the 6 px set, dim 0.55, card edges crisp, no halo. One fix: the ground behind the super is 90% (`GROUND.strength` in `src/styleframes/Super.tsx`, was 80%), because the blurred `Client:` showed as a smudge under the super's first two words; pixels changed only below the cards. The dimmed glow is kept. `shot07.png` and the baseline are byte-identical; lint clean
T3 close-up, shot 11 at 1.3 s (margin card at 2.0× with the two film annotations outside it). Split into five small items on 2026-11-28, lane B, one per turn. It reuses the static panel, `PushIn`, `focus` and `Super` of shots 07 and 08; the three earlier stills must stay byte-identical.

- [x] Styleframe 11, step 1 (lane B, done 2026-11-28): a static Negotiation pane, `src/styleframes/panel/StaticNegotiationPane.tsx`, drawn in the same `StaticPanel` (a `negotiation` prop), flat at 1.0× with no push-in. `Styleframe11` renders `shot11.png`: the title `Negotiation Matrix & Margin Guard`; the margin card in the application's order (`MARGIN GUARD · SPREAD` and `USD`; `QUOTE TARGET $18,500`, `AGENCY FLOOR $14,000`, `MAX CONCESSION -$4,500`; the bar filled 1,000 of 4,500 with the knob at its end; `Live quoted $15,000`, `+ $600 ARR`, `Conceded -$3,500`); `TACTICAL TRADE LEVERS` and `Apply give-to-gets`; three ticked levers with effects `- $2,500`, `- $1,000`, `+ $600 ARR`. Labels are those of `ui/tabs.py`, figures those of `negotiate()` in `core/quoter.py`; content and state are in `src/styleframes/hold.ts`. `layout.ts` exports the margin card's box, the bar's box, `marginBarX(share)` and the lever cards for steps 2 and 3; `focus` accepts `'margin'` and `'levers'`. The three earlier stills are byte-identical; lint clean. Where the application draws the tab differently is listed as an item for lane A in phase 4
- [x] Styleframe 11, step 2 (lane B, done 2026-11-28): the framing. Pushed in at 2.0× on the margin card, square to the lens, the card's centre on (960, 520) as in shot 08, which leaves 326 px under the card for the film's text and keeps the header out of frame. Measured: card x 76–1844, 92.1% of the frame's width, y 286–754, its text 126 px from both sides; live price drawn 62 px, the three figures 54 px, mono labels 34 px; bar x 126–1794, y 564–584, the fill's end at x 497; above the card the tabs and the title are whole; below it the levers heading and lever 1 are whole and 22 px of lever 2 show. Lever 1's note and tick box cross the super's line, so the super needs its ground. Only `Styleframe11.tsx` changed; the three earlier stills are byte-identical; lint clean
Stills of shots 07 and 08 with the application's full cue and leverage sentence (lane B; D13, written into the brief on 2026-11-28): both stills change, so their sha1s are recorded anew and their measurements are taken again. Split into three small items on 2026-11-28, one per turn. The two stills share one panel text (`src/styleframes/hear.ts`), so the words change in both at once and the split is by kind of work, not by shot.

- [x] D13 stills, step 1 (lane B, done 2026-11-28): `src/styleframes/hear.ts` has the application's cue and leverage sentence in full, compared with `DEMO_CUE` and `DEMO_LEVERAGE` in `ui/tabs.py` by the main conversation: identical but for the apostrophe of "Let's", curly here as before and straight in the application. No layout changed. The cue is still three lines at 31 px as set in both stills (55.8 px drawn in shot 08); only its third line changed, to "first before finalizing scoping.”, and 14 panel px are left under it, so a fourth line would not fit. The cue card is unchanged: in shot 08 x 164–1756, y 201–626, 82.9% of the frame's width; in shot 07 about x 911–1803, y 351–587 under the tilt. The leverage sentence is one line in shot 08, ink x 211–1375, 48 px before `Open Matrix`, about 7 panel px more than the set gap; the leverage card is whole (y 651–838); the underline, the super and its ground are unchanged. Shot 07 at 3.8 s does not show the sentence yet. The hold comment in `hear.ts` says 3.9–4.4 s. `shot07.png` is sha1 `f3092eeb` and `shot08.png` `12f273e2`; `shot07-baseline.png` (`7959013c`) and `shot11.png` (`d5fbe932`) are byte-identical; lint clean; rendered again and both stills looked at by the main conversation. The two stills are not final until steps 2 and 3
- [x] D13 stills, step 2 (lane B, done 2026-11-28): the shot 07 still measured again with the full cue against §9.2, §9.3 and §17 and looked at whole and in three crops. Every check passes and no file changed. Against the previous final still (sha1 `75f0fbfb`, rendered again from the old strings as scratch): 5,767 px differ, all in x 992–1375, y 514–544, the cue's third line; nothing else moved. Type: panel text 17–31 px as set in Inter 500–600 and JetBrains Mono 500, the logo letter 800 (as in step 5); the cue 31 px as set, 30.4–31.4 px on screen, three lines (ink y 430–460, 471–502, 514–544) with 14 px as set left under the third (new); the 28 px rule holds for the cue and the caption column's 86 and 36 px. Layout: caption column ink x 100–658; the panel whole at x 882–1836, y 115–969 (as before). Checks: text at least 100 px from the left, 135 from the right, 162 from the top, 173 from the bottom; lowest contrast 6.94:1 at `Target $18.5k` (as before), the supporting line 7.05:1 (new); `$18,500` the one emerald focal point, other emerald text 23 px or less as set; no red or amber; borders 1 px as set; tilt −5° and 1.6°. All four sha1s unchanged (`shot07.png` `f3092eeb`), lint clean; rendered again by the main conversation. The shot 07 still is final again, as the still of shot 07 at 4.0 s once its comments follow
- [ ] The shot 07 still is at 4.0 s (lane B; decided in the brief on 2026-11-28, §14; comments only, no pixel changes): `Styleframe07.tsx` line 9 and `hear.ts` line 18 say 3.8 s and 0:21.8, and should say 4.0 s and 0:22.0; the timer still reads `00:05`. All four stills must stay byte-identical
- [ ] D13 stills, step 3: the shot 08 still measured again with the full cue and leverage sentence against §9.2, §9.3 and §17 (the checks of styleframe 08 step 4)
- [x] Styleframe 11, the knob removed (lane B, done 2026-11-28; decided in the brief the same day): `knob: 0` in `FILM_LOOK`, so the bar is the application's, a track and a fill with a round end (radius half the bar's height, as the application's chunk has). The fill used to end on a whole panel pixel, at x 496.0 on screen; it is now cut to the exact share and ends at x 496.67, where `marginBarX` puts it. `shot11.png` changed only where the knob and its shadow were (x 453–538, y 535–620); the rough cut's look keeps its knob; the three earlier stills are byte-identical; lint clean
- [x] Styleframe 11, step 3 (lane B, done 2026-11-28): the two film annotations under the card, in their state at 1.3 s, in the new `src/styleframes/FloorAnnotations.tsx` (draw values `marker` and `bracket`, 0 to 1). Their positions come from the card and the bar through the same push-in the still uses (`Camera` and `pushedIn()` in `panel/StaticPanel.tsx`), and their figures from `HOLD`. On screen: the marker line 2 px, muted, at x 126 from y 754 to 889; the bracket emerald, 2 px, at y 770 from x 128 to 497 with an 8 px leg at the fill's end; `$1,000 above your floor` at y 795–832 and `FLOOR $14,000` at y 869–893, both from x 141. Emerald: the bracket and `$1,000` only. `shot11.png` changed only in x 126–496, y 754–893; the three earlier stills are byte-identical; lint clean. Until step 4 the labels lie over the sharp levers heading; the ground has to be whole by y 795. The earlier note here said the label must not be centred on the marker; the brief has it so
- [x] Styleframe 11, step 4 (lane B, done 2026-11-28): focus and the super. The margin card alone is in focus (`PUSH_IN_FOCUS`: 6 px of the frame, set as 3 px in the panel at 2.0×, measured about 5.7 px; 55% brightness); the tabs, the title, the levers and the background are soft and dim; the card is pixel-identical to step 3 but for its corner arcs, and the annotations' ink boxes are unchanged. "Your floor holds." is bottom left in the super's setting: ink x 101–368, y 943–970, line box y 937–980, contrast at least 18.7:1. The ground starts at the card's lower edge, y 754, and is whole (90%) from y 795, the top of the `$` of `$1,000`, to the bottom, so it lies behind both labels and the annotations are drawn over it. `Super` takes an optional `labelsFrom` (without it the output is unchanged, as shot 08 shows); `FloorAnnotations.tsx` exports `floorLabelsTop(camera)`; `Styleframe11.tsx` sets the focus and the super. `shot11.png` is sha1 `7a42d647`; the three earlier stills are byte-identical (`7959013c`, `75f0fbfb`, `840970e0`); lint clean; rendered again and looked at by the main conversation. For step 5 to judge: lever 1's tick box shows as a faint green smudge behind "Yo" of the super (level 20 of 255)
- [x] Styleframe 11, the amount at 56 px (lane B, done 2026-11-28; decided in the brief the same day, §9.2 `Annotation labels (close-ups)`). In `src/styleframes/FloorAnnotations.tsx` the amount is 56 px (was 36), the line's baseline 87 px under the card (was 72), y 841, and its ascent 47 as rendered (the brief's scaled figure was 48), so the ground is whole from y 794, the top of the `$`; the words, the gap and the tag are unchanged. Measured: `$1,000` x 142–319, y 794–851 (digits from y 800, the comma to y 851); "above your floor" x 330–543, y 819–846, 10 px after the amount; `FLOOR $14,000` x 142–361, y 869–893, baseline y 890; the line ends 47 px past the bracket's end (x 496), as the brief allows; 17 px clear between the comma and the tag, 22 px between the bracket (y 770–771) and the `$`. Outside the annotations only the ground's gradient rows (y 759–794) changed, by one level. `shot11.png` is sha1 `d5fbe932`; the three earlier stills are byte-identical; lint clean; rendered again and looked at by the main conversation. Differences from the brief's rows are the lane A item "Shot 11's rows as measured at 56 px"
- [x] Styleframe 11, step 5 (lane B, done 2026-11-28): final still measured against §9.2, §9.3 and §17 and looked at whole and in five crops. Every check passes and no file changed. Type: card text Inter 600 at 27 px (drawn 54) and 31 px (drawn 62), JetBrains Mono 500 at 17 px (drawn 34), nothing set under 17 px; text to be read is 28 px or more (live price 31, `$1,000` 56, its words 28, the super 36); the annotation labels are 56, 28 and 23 px, amount and words on one baseline, y 841; the super is Inter 400 at 36 px, white, one line, ink x 100–368, y 943–971. Layout: 2.0×, the card 1,768 px, 92.1% of the frame's width, whole (y 286–754); the super bottom left. Checks: card text at least 126 px from the sides, the annotations from x 141, the super 100 px from the left and its line box 100 px from the bottom; lowest contrast 7.28:1 (`#a3a3a3` captions on the card); on the ground the tag 7.8:1, `$1,000` 10.0:1, its words 19.7:1, the super 18.7:1; emerald only in the fill, `+ $600 ARR` (17 px as set), `$1,000` and the bracket, so one focal point; no red or amber; blur 5.7 px for the 6 px set, dim 0.55. Judged: lever 1's tick box stays as a faint smudge behind "Yo" of the super, (11, 20, 19) on (8, 8, 10), 1.07:1 and no readable shape, because removing it would change the 90% ground shots 08 and 11 share or hide the application's tick box; nothing but the card, the annotations and the super is sharp (largest step between neighbours elsewhere 8 levels, against 241 when sharp). `shot11.png` stays sha1 `d5fbe932`, the three earlier stills byte-identical, lint clean; rendered again by the main conversation, which read the same levels from the PNG (the `$` from y 794, first full ink at x 142, the smudge at (11, 20, 18)). The shot 11 still is final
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
- [ ] Shot 09 Quote
- [ ] Shot 10 Hold
- [ ] Shot 11 Hold, close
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
