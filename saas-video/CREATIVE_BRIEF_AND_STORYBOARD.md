# ALFRED launch film: creative brief, script and storyboard

| | |
| :--- | :--- |
| Document | Creative brief, script, storyboard, motion and sound direction, production plan |
| Version | 1.2, 2026-11-28. Written as 1.0 on 2026-11-27 and corrected to 1.1 the same day after a check against the application; 1.2 writes in decisions D10, D11, D12 and D13 and the corrections found on the way (section 21) |
| State | Planning complete. Building started on 2026-11-28 with phase 5, the styleframes; progress is in the tracker. The owner settled decisions D1–D13 on 2026-11-28 (section 18); D10 is written into the shot list and shots 09–12 (sections 13.1 and 13.2: Quote, Hold, Hold close, Save). The script (section 12: V5 is the quoter line, V6 the negotiation line), the claims register (section 6), the attention map (section 13.3) and the cut-downs (section 14) follow. Section 5 follows too: its reasons to believe run Hear, Quote, Hold, Keep. Decision D13 was settled last and is written in too: the film shows the application's text (sections 6, 9.4 and 12, shots 07, 08 and 12). No decision is open |
| Progress tracker | `TODO_CHECKLIST.md` in this folder |
| What exists today | Rough cut v0.1: `out/alfred-promo.mp4`, 39 s, 1920×1080, 30 fps. It proves the look and the pill-to-panel morph. This plan replaces its structure; section 19 lists what carries over |

How to read it: sections 1–6 say what the film must do and what it may claim. Sections 7–11 fix the look, the motion and the sound. Sections 12–14 are the script and the storyboard, shot by shot. Sections 15–18 are the production lifecycle, the build approach, the acceptance tests and the open decisions. Sources are in section 20.

---

## 1. The film in one paragraph

Every agency sales call reaches the same moment: the client asks what it will cost, and the person selling goes quiet while they do the sums. The film opens inside that silence, lets it run long enough to hurt, then drops ALFRED's pill into the frame and never lets it leave. One continuous object opens into the panel and shows three proofs, one at a time: it hears the question and hands you the next line, it produces a price range on the spot, and it holds your floor while you trade scope. The film ends by replaying the opening question, this time answered without a pause.

**Working title:** "The Beat". **Length:** 60 seconds. **Feeling:** calm, exact, quietly confident.

## 2. Background

- **Product.** ALFRED is a desktop copilot for agency sales calls. A small always-on-top notch at the top of the screen listens to the meeting, transcribes it, and shows short negotiation cues and price quotes. Quotes and deals are saved to a local SQLite database.
- **State of the product (2026-11-27).** The notch, the four tabs, the pricing engine and the local store work and are covered by 817 offline tests. The audio, transcription and advice pipeline is written and tested with stand-ins; it has not yet run against a real microphone or the Groq service. Nothing has been checked on Windows. This limits what the film may claim (section 6) and when it may be published (decision D5).
- **Why a film.** Software is hard to film: a screen recording is flat and the value, a calmer and better-priced call, is invisible. Rebuilding the interface as simplified, animated shapes makes one task readable in seconds and stays valid longer as the product changes (Motionimo, source 3).

## 3. Objective and measures

| | |
| :--- | :--- |
| Business objective | Make an agency owner want to try ALFRED on their next client call |
| Communication objective | After one viewing the viewer can say: "it listens to my sales call and tells me what to say and what to charge" |
| The one thing to remember | You will never freeze on the price question again |
| Primary measure | Share of viewers who reach the product reveal at 0:08 and the end card at 0:54 (retention at those two marks) |
| Secondary measures | Click-through on the call to action, once one exists (decision D1); replays of the 6-second loop on the README |

Length is set by the objective. For brand awareness and social, videos under a minute hold viewers best: about half of the running time is watched on average (Wistia, source 5). Launch films for software usually run 45 to 90 seconds (source 3). Sixty seconds gives three proofs room without padding.

## 4. Audience

| | Who | What they feel on a call | What they need from the film |
| :--- | :--- | :--- | :--- |
| Primary | Owner or lead of a small digital agency (1–15 people) who sells and scopes their own projects | Exposed when asked for a number; afraid of underpricing, or of sounding unsure | To recognise the moment, then see it handled |
| Secondary | Freelance developers and studio leads who quote custom work | The same, with less pricing discipline | To see that floor and levers are set up for them |
| Not for | Enterprise sales teams with a deal desk and a CRM administrator | | |

**Insight.** The price question is not hard because the seller lacks a price. It is hard because the answer has to be produced live, while being watched. The enemy is the pause.

## 5. Proposition, proof and tone

- **Single-minded proposition:** ALFRED gives you the next line and the right number while the client is still on the call.
- **Reasons to believe (one per act):**
  1. *Hear.* A live transcript in, a ready-to-say cue out.
  2. *Quote.* Services and timeline in; a price range out.
  3. *Hold.* Trade levers with a price on each, measured against your target and your floor.
  4. *Keep.* The deal is saved on your own computer; you decide when it listens.
- **Tone of voice:** a senior colleague at your shoulder. Short declarative sentences. No hype words, no exclamation marks, no "revolutionary", "AI-powered" or "10x". The product is named once at the reveal and once at the end.
- **Tagline (existing, from the mockup):** "Your agency. In sync."
- **Descriptor:** "The live copilot for agency sales calls."

## 6. Claims register

Everything shown or said must be traceable to the repository. This table is the gate: a line that is not here does not go in the film.

| Claim in the film | Basis | Status |
| :--- | :--- | :--- |
| Sits at the top of the screen as a pill that opens into a panel | `ui/notch.py` | Allowed |
| Idle pill reads "Live Copilot"; while capturing it reads "Listening" and its dot pulses | `PILL_MODE`, `PILL_MODES` in `ui/notch.py` | Allowed; the film must show these exact states |
| Listening starts only when the user presses Start Listening | Standing decision "Consent"; `CopilotTab.LISTEN_TEXT` | Allowed |
| Transcribes the call and shows a short cue to say next | `core/session.py`, `core/stt.py`, `core/llm.py` | Allowed to show. Proven with stand-ins only; see D5 |
| Leverage badge and "Why this suggestion" | `ui/tabs.py` | Allowed |
| The cue reads "A six-week MVP is completely achievable at $18,500. Let's confirm your core workflows and API integrations first before finalizing scoping." The leverage card reads `High Power` and "Client has firm 6-week launch. Hold target price; trade scope if pushed." | `DEMO_CUE` and `DEMO_LEVERAGE` in `ui/tabs.py`, each in full (D13) | Allowed; sample data. This is the application's demo content: a listening session starts with placeholders, and the model then writes the cue (`_clear_live_view` and `apply_advice` in `ui/notch.py`; D5). The cue's own curly quotation marks are shown; its straight apostrophe is set curly, which is setting and not a changed word (section 9.4) |
| Target $18,500, floor $14,000, maximum concession −$4,500, three levers (−$2,500, −$1,000, +$600 ARR) | `core/quoter.py`, `context/context.md` | Allowed; sample data. Lever three's note in `LEVERS` names `$1,200/mo`; that figure appears nowhere else in the film |
| Live price $18,500, then $16,000, then $15,000; the retainer lock leaves the price and adds +$600 ARR; conceded $3,500; $1,000 above the floor | `negotiate()` in `core/quoter.py` with the levers `scope`, `logo` and `retainer` applied in that order (`current`, `arr_bonus`, `concession`, `headroom`). The panel prints `+ $600 ARR` and `Conceded -$3,500` (`recalculate()` in `ui/tabs.py`) | Allowed; sample data. `FLOOR $14,000` and `$1,000 above your floor` are film annotations, drawn outside the panel |
| "Your floor holds" | The floor is a fixed input; the panel warns when a quote falls below it (`margin_warning`, `below_floor`) | Allowed. Do not say ALFRED *prevents* a price below the floor |
| Quote range $8,000 – $10,400, then $13,000 – $16,900, then $16,250 – $21,125 with the detail line `Build $16,250`. No retainer and no support figure | `quote()` in `core/quoter.py`: `FastAPI backend`; then `3D rendering` added (D12); then `4–6 weeks`; retainer `None` throughout. Result card text from `requote()` in `ui/tabs.py` | Allowed; sample data. The $18,500 target lies inside the final range |
| Deals and quotes are saved on your machine | `core/store.py`; Privacy tab disclosure | Allowed |
| A saved deal is confirmed by a toast: "Saved to Deals DB · name · value". In the film: `Saved to Deals DB · Acme · SaaS MVP Build & Retainer · $15,000` | `save_deal()` in `ui/notch.py`. The name is `DEMO_DEAL_NAME` in `ui/tabs.py`; the expected value follows the negotiated price (`_show_negotiated_value` in `ui/notch.py`) | Allowed; this is the confirmation the film shows. Sample data |
| The Deals form as the application fills it: `Acme · SaaS MVP Build & Retainer`, expected value $15,000, `75% - In Negotiation`, `Negotiation / Scoping`, next action `Send SOW with $18.5k Anchor` | `DEMO_DEAL_NAME`, `PROBABILITIES` with `DEFAULT_PROBABILITY`, `STAGES` and `DEMO_DEAL_ACTION` in `ui/tabs.py`; the value follows the negotiated price (`_show_negotiated_value` in `ui/notch.py`) | Allowed; sample data (D13). The next action names the $18.5k target beside a $15,000 deal: it is the application's demo text, shown as texture in the form, and the film makes no claim of it. A listening session starts with that field empty (`_attach_session` in `ui/notch.py`) |
| A list of saved deals inside the notch | The Deals tab holds a form and a save button only; a deal list exists only in the dashboard mockup, which is not built | **Not allowed** |
| Mute listening; ⌘K / Ctrl+K toggles the panel | `PrivacyTab`; `TOGGLE_SHORTCUT` in `ui/notch.py`; checklist §2.10 | Allowed, shown only while the notch is the active window. The shortcut does not fire from another application; the global hotkey is Windows-only and unchecked |
| Works on macOS and Windows | Windows code exists but has never run on Windows | **Held** until checked (D4) |
| Hidden from screen shares | Windows only, unverified | **Held** until checked (D4) |
| Any response time ("in 0.4 s", "instantly" about the cue) | Audio is sent in 5-second chunks by default (`DEFAULT_CHUNK_SECONDS`) | **Not allowed.** Film time may be compressed, but no latency figure is shown or spoken. "Instantly" may describe the quoter only, which is a local calculation |
| "Private", "offline", "nothing leaves your computer" | While listening, audio, transcript and context files go to Groq | **Not allowed.** Say "saved on your machine" about deals and quotes only |
| System audio capture, calendar titles, CRM sync, dashboard | Not built | **Not allowed** |
| Customer numbers, testimonials, logos, statistics | None exist | **Not allowed** |

Acme is the demo client throughout. No other client appears: the film shows no deal list.

**Interface text and film text.** Text inside the panel is the application's own (`ui/tabs.py`, `ui/notch.py`). Anything the film adds to explain the interface (the floor marker beneath the margin bar, a figure such as "$1,000 above your floor") is drawn outside the panel in the caption typeface, so it reads as the film speaking and not as a label the application has. In a close-up the panel fills the frame, so there "outside the panel" means outside the card in focus, on the film's own layer over the blurred interface (shot 11).

## 7. Deliverables and specifications

| ID | Deliverable | Format | Length | Use | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A | Hero film | 16:9, 1920×1080, 60 fps, H.264 + AAC stereo 48 kHz, `.mp4` | 60 s | Website, README, YouTube | 1 |
| A2 | Hero film, 4K | 3840×2160, same source rendered at scale 2 | 60 s | Archive, large screens | 3 |
| B | Social cut | 9:16, 1080×1920, 60 fps | 30 s | Reels, Shorts, TikTok | 2 |
| C | Teaser | 16:9 and 9:16 | 15 s | Ads, posts, email | 2 |
| D | Loop | 16:9, 1280×720, no sound, `.mp4` and `.webm` | 6 s, seamless | README, changelog | 1 |
| E | Stills | 1920×1080 `.png`: one poster frame, three feature frames | | Thumbnails, posts | 1 |
| F | Captions | `.srt` and `.vtt` of the voiceover, per language | | Accessibility, muted viewing | 1 if there is voiceover |

Rules that apply to all of them:

- **Muted-first.** Most social viewing is silent: 69% of people surveyed watch with the sound off in public places (Verizon Media and Publicis, source 6). Every idea in the voiceover also appears as on-screen text. The film must make sense with no sound at all.
- **Safe areas.** 16:9: key text at least 100 px from every edge. 9:16: platform buttons and captions cover the top and bottom; as a starting point keep text out of the top 270 px and the bottom 670 px of a 1080×1920 frame (source 7), and check each platform's current overlay before delivery.
- **Frame rate.** 60 fps for interface motion (decision D6). All timing in this document is in seconds and milliseconds; frame numbers in section 13 assume 60 fps.
- **Loudness.** Target about −14 LUFS integrated and a true peak at or below −1 dBTP, the level commonly used for online video. Confirm each platform's current figure at delivery.

## 8. Creative concept

**"The Beat."** The film is built around one unit of time: the pause after the price question.

1. **A clock for the problem.** A counter of silence runs on screen in the opening. It is the only "statistic" in the film and it is honest, because the viewer is living it.
2. **One object, one take.** From its arrival at 0:08 the notch never leaves the frame. It is a pill, a panel, a pill again. Scenes change inside it and around it; the film never cuts away from it. This is the product truth (it is always there) turned into film grammar.
3. **A color script that resolves.** Amber for the question and the silence. Black for one held breath. Emerald from the moment ALFRED lands, and for the rest of the film.
4. **A callback instead of a summary.** The last scene replays the first, same framing and same words, and resolves it. The viewer measures the product against their own memory of the opening.

**Creative pillars** (used to judge every shot): *Recognition before explanation. One idea per shot. The interface is the hero. Calm beats clever.*

## 9. Visual identity

### 9.1 Color

From `ui/theme.py` and the "Obsidian Kinetic" system in `design/DESIGN.md`.

| Role | Value | Use |
| :--- | :--- | :--- |
| Ground | `#09090b` | Frame background |
| Panel | `#0e0e11` | Notch body |
| Card / raised card | `#141418` / `#1b1c22` | Surfaces inside the panel |
| Hairline | white at 8% and 16% | Borders; no drop borders heavier than 1 px at 1080p. The 1 px is the width as set, before the camera's scale: at 1.8× a hairline is 1.8 px on screen, and it passes |
| Text | `#ffffff`, `#e5e1e4`, `#a3a3a3`, `#737373` | Strong, body, muted, faint |
| Text on white | `#000000` | The logo letter and the primary button's label, both on a `#ffffff` fill. `ON_PRIMARY` in `ui/theme.py` |
| Emerald | `#34d399` | The only accent after 0:08: live state, selected, money that is safe |
| Amber | `#fbbf24` | Tension, 0:00–0:08. One exception: the `MUTED` badge in shot 13, which is amber in the application. The two concession figures in shots 10 and 11, `-$4,500` and `-$3,500`, are amber in the application too and are not an exception: the film sets them in the body text color, `#e5e1e4` |
| Red | `#f87171` | Not used in the film. The floor is never crossed on screen |

Accent discipline: at most one emerald focal point per frame, the one place where emerald is meant to draw the eye. In shots 07 and 08 it is the cue's `$18,500`. In shot 11 it is the film's `$1,000`, which is one place with the bar's fill, which it measures, and the bracket that joins the two (section 9.2). These are the shots with a finished still; a focal point is named for each other shot when its still is made, and until then only the limit below binds it. Other emerald is a small accent and must not compete with it: the caption's eyebrow and progress bar, the header badge, the target badge, the `High Power` badge in shot 08, the status dot, and `+ $600 ARR` in shot 11 (17 px as set). The limit, from shot 07 as built: emerald text that is not the focal point is set at a font size of 23 px or less (the eyebrow is the largest), and a focal point that is text is set larger than any of it (the cue is 31 px, `$1,000` is 56 px). Emerald light is not counted: the background light, a card's glow and border, a badge's fill and border. If two emerald things compete for the eye, one of them is wrong.

### 9.2 Type

| Role | Face | Size at 1920×1080 | Notes |
| :--- | :--- | :--- | :--- |
| Wordmark | Inter 800 | 250 px | Tracking −0.055em, white-to-grey vertical gradient |
| Hero line (centred) | Inter 700 | 120–132 px | Tracking −0.045em, two lines at most |
| Headline (split layout) | Inter 700 | 86 px | Three lines at most, 15 characters a line |
| Supporting line | Inter 400 | 36 px | Two lines at most |
| Super (close-ups) | Inter 400 | 36 px | The supporting line's size, weight and tracking (−0.015em), in `#ffffff`. One line, bottom left, 100 px from the left and the bottom edge |
| Annotation labels (close-ups) | Inter 600 and 500; JetBrains Mono 500 | 56 px and 28 px; 23 px | The film's labels on its own marks under a card in focus (shot 11). Sizes are in px of the frame: the film's layer is not scaled by the camera. The figure's line stands on one baseline: the amount in Inter 600 at 56 px, emerald, tracking −0.02em, then its words in Inter 500 at 28 px, `#ffffff`, tracking −0.01em, in lower case as written, with no full stop. The tag at a marker's foot is in the eyebrow's setting: uppercase at 23 px, tracking 0.16em, in muted `#a3a3a3` |
| Eyebrow and labels | JetBrains Mono 500 | 22–23 px | Uppercase, tracking 0.16em |
| Interface text | Inter 500–600 | 17–31 px in the panel | A font size of at least 28 px on a 1080p frame for anything the viewer must read (D11); smaller text is texture and must not carry meaning |
| Panel labels | JetBrains Mono 500 | 17 px in the panel | The header badge, the target badge, the timer, the cue's caption and the card captions, and the Negotiation tab's readouts: `Live quoted`, `Conceded`, the amounts beside them and each lever's effect. Captions are uppercase with tracking 0.09em; the two badges are set as written, with tracking 0.06em; the timer and the readouts are set as written and have no tracking. The 28 px rule of the row above holds for them too |
| Tile marks (desktop) | Inter 600 | 36 px | The initials on the call window's two tiles in shot 06, `AC` and `You`, each on a 128 px disc. Sizes are in px of the frame: the desktop is not scaled by the camera (section 9.3). Tracking −0.01em, in muted `#a3a3a3`, 6.7:1 on the disc. They are text to be read, so 28 px or more (D11): `You` puts the viewer in the call and `AC` is the client. Muted and not the body color, because the desktop is the shot's context and the pill and the panel are its subject |

The 17 px at the low end of the two panel rows is a floor, and like the 28 px rule (D11) it is a font size: no text in the panel is set smaller than 17 px. It is measured as set, not as drawn. The tilt of section 9.5 draws panel text at 0.978 of its size at the panel's left edge and at 1.012 at its right, so in shot 07 five texts set at 17 px are 16.6–16.9 px on screen, and they pass.

Shot 06 draws the pill and the panel at 0.7× (section 9.3), so panel text set at 17 px is 11.9 px on screen and the largest, set at 31 px, is 21.7 px. Both rules are sizes as set and hold there as in every shot: nothing is set smaller. But the set size is not what the viewer gets at 0.7×, so in shot 06 no text of the pill or the panel counts as text the viewer must read, whatever its set size, `Start Listening` and `LISTENING` included. The shot is read by the caption and the tile marks, which are in px of the frame. The press is shown by the cursor, the button's change, the badge's change and the dot's pulse, and the caption's second line and the voiceover say what it means.

A super has no box. Where text or another readable part of the picture would cross its line, and only there, the frame's ground color (`#09090b`, section 9.1) comes up behind it: from nothing at the lower edge of the lowest card in focus to 90% at the top of the super's line, and 90% from there to the bottom of the frame. In shot 08 the blurred transcript would cross the line, so the ground is there, and the super's contrast is 18.9:1. An annotation's label under a card in focus is treated the same way and has no box either: where there is one, the ground reaches its 90% at the top of the highest label and not at the super's line. In shot 11 that is the top of `$1,000 above your floor`, because the blurred levers heading would cross it.

Shot 11's annotation labels are sized against the card they explain, as the camera draws it at 2.0×: its three figures at 54 px, its live price at 62 px, its mono readouts at 34 px. The amount `$1,000` is the shot's second look (section 13.3), so at 56 px it stands with the card's figures and under its live price, and it is as large as the cue's `$18,500` in shot 08 (drawn at 55.8 px). At 36 px it would be the smallest figure in the frame. The words "above your floor" are at 28 px, the least that text to be read may have (D11) and half the amount, so the amount leads. `$1,000` is shot 11's emerald focal point (section 9.1): it is one place with the bar's fill, which it measures, and the bracket that joins the two. The frame's other emerald text, `+ $600 ARR`, is set at 17 px and drawn at 34 px, so it is smaller both as set and on screen. The tag `FLOOR $14,000` is a label, like the eyebrow whose setting it has, and not text the viewer must read: the marker is the floor, the words and the super name it at 28 px or more, and the card has `AGENCY FLOOR $14,000` in focus. It is muted because the marker and the card's own floor figure are.

Minimums follow the Remotion layout rule scaled to this width: a main headline of about 150 px and supporting text of about 78 px would be the strict reading for a 1920 px frame with nothing else in it; in split layouts the panel shares the frame, so the headline is 86 px and is held longer instead (section 10.5).

No arrows or ticks typed as characters: Inter's Latin subset lacks them. They are drawn as vector shapes.

### 9.3 Layout templates

Four templates cover every shot. Positions are for 1920×1080.

```
T1  CENTRED TYPE                      T2  SPLIT: CAPTION + PANEL
+----------------------------------+  +----------------------------------+
|                                  |  |                 +--------------+ |
|          (pill, y 236)           |  | 01 -- LABEL     | header       | |
|                                  |  | Headline        | tabs         | |
|        HERO LINE / WORDMARK      |  | headline        | content      | |
|          supporting line         |  | supporting      |              | |
|                                  |  | ====--- progress+--------------+ |
+----------------------------------+  +----------------------------------+
 text block centred on y 520           caption x 100-840, panel x 880-1820

T3  CLOSE-UP (camera pushed in)       T4  CONTEXT (desktop)
+----------------------------------+  +----------------------------------+
|  ..blurred panel edge..          |  |  menu bar      (pill)            |
|  +----------------------------+  |  |                                  |
|  |  ONE CARD, 1.7-2.0x        |  |  |  +- call window --+              |
|  |  the thing being proved    |  |  |  |  [AC]   [You]  |   caption    |
|  +----------------------------+  |  |  +----------------+              |
|  one short super, bottom left    |  |                                  |
+----------------------------------+  +----------------------------------+
 card fills 78-92% of frame width      simplified shapes, no real brands
```

T4's measures are in px of the 1080p frame as shot 06 has it once the camera has pulled back. The desktop is the film's own drawing and is given at its full size; the shot's 0.7× is the scale of the pill and of the panel it opens into, and of nothing else. One scale for both would give every measure of the desktop two values, and the desktop has a reveal of its own (shot 06). At 0.7× the pill is 224×42 px at x 848, y 48: top centre, 16 px under the menu bar's line. The application hangs it 5 px under the menu bar (`TOP_OFFSET` in `ui/notch.py`); the film gives the gap 16 px so that it is seen. The open panel is 658×588 px at x 631, y 48: it hangs from the pill's top edge, as the application's does, and is flat, because the desktop is. The tilt of section 9.5 comes with the camera's move to T2, which takes the panel to x 880–1820 at 1.0×.

The menu bar is y 0–31, with a hairline on its last row (section 9.4). The call window is 912×512 px at x 100, y 464, with a radius of 24 px: a title strip of 44 px with a hairline on its last row and three 12 px dots, and under it two tiles of 420×420 px, radius 18 px, at x 124 and x 568, y 532, with 24 px between them and on every side of them. Each tile has a 128 px disc in its middle with its mark (section 9.2). The colors are the palette's (section 9.1): the bar and the window in the panel's color, the tiles in the card's, the discs in the raised card's, and the lines, bars and dots in the hairlines.

The window stands in the lower left and is no taller than its strip and its tiles. Ground left empty over a window is a desktop; a band left empty inside a window reads as something missing. The panel then stands on the lit ground for its upper 416 px and crosses the window with its last 172 px, which is enough to show that it opens over the call: the window has the panel's own color, and a panel lying deep in it would be held apart from it by a hairline alone. The panel's left edge, at x 631, crosses the `You` tile 63 px from the tile's left edge, so the tile is seen to go on behind the panel and no sliver of it is left; the tile's disc begins 42 px under the panel's foot. The `AC` tile, whose border lights at 3.0 s, is 87 px clear of the panel. The caption's place in the right of the frame is not set yet.

### 9.4 Interface simplification rules

- Rebuild, never record. Keep the real labels and numbers; remove anything the shot does not need.
- The film may change how the interface is set, not what it shows. Labels, figures and what a control is and does are the application's (`ui/tabs.py`, `ui/theme.py`); size, weight, spacing and emphasis are the film's. In the Negotiation tab of shots 10 and 11 this means four things. The margin bar has no knob: the application's bar is a readout with an emerald fill, and a knob would read as a slider to drag. The live price is set in Inter 600 at 31 px, where the application sets it in its mono face at the size of its label, because it is the figure both shots are read by. The three levers are separate cards, a ticked lever's card is tinted emerald and its box has a drawn tick, where the application has untinted rows in one card and fills a ticked box with emerald and no tick: the box is still a tick box that is ticked. The two concession figures take the body text color (section 9.1).
- Two cases in the panel's header and tabs (D13). The header badge is set in capitals with the application's `●` drawn as a dot, so `● Listening` is `LISTENING` and `● Muted` is `MUTED`: case and a drawn glyph are setting, and the word is the application's. The tab `Negotiation •` is shown as `Negotiation`: that is not setting but a removal under the first rule, because the dot is part of the application's title and carries no state there, and beside one tab's name in the film it would read as a notification.
- A third case is the cue's apostrophe. The application's `DEMO_CUE` has curly quotation marks around the cue (U+201C, U+201D) and a straight apostrophe in "Let's" (U+0027). The film shows the quotation marks as they are and sets the apostrophe curly (U+2019). That is setting, like the badge's capitals: the word, its letters and the mark are the application's, and only the mark's form changes, to follow the application's own quotation marks, because at 55.8 px a straight tick between curly quotes reads as a fault of the film. The rule reaches no further than the form of an apostrophe or a quotation mark: no character of an application string is added or left out by it.
- The leverage sentence is one line, with at least the 20 px of the card's gap, in the panel, between its end and `Open Matrix`; shots 07 and 08 are laid out on that. If a rendering or a changed string does not fit, the sentence wraps at a word space, as the application's own label does (`wrap=True` in `ui/tabs.py`), and the card grows by that line and moves what is under it down. The sentence is never made smaller, tightened, cut or run under the button, because its words are the application's (D13) and its size is the same in every shot. A still in which it wraps is measured again.
- One card is the subject of each shot. Other cards dim to 55% brightness when the camera is close (the push-in, section 10.3), except a card that belongs to the subject, which may stay in focus with it. Shot 08 does this: the leverage card stays in focus beneath the cue card, because its badge and sentence arrive in that shot and the badge is its second look (section 13.3). In shot 11 the margin card is in focus alone. Brightness and not opacity, because the panel dims with them, and at 55% opacity the background would show through it.
- The call window in T4 is abstract: two rounded tiles with initials ("AC", "You"), no faces, no brand of meeting software.
- The menu bar in T4 is abstract too: a strip 32 px high, 3% of the frame, with 8 px rounded bars where a system has words and icons, five at the left and three at the right. Bars and not words, because a word in a menu bar is a system's or an application's name, which is a brand, and at any size that fits the strip it would be under 28 px: texture that asks to be read. The bars are not text, so they may stand inside the 100 px safe area. The window's three buttons are plain dots in the hairline's color, with no system's colors.
- The cursor is 46 px, white with a dark outline, and appears only when a click drives the story.

### 9.5 Background, light and texture

- Three soft radial lights drift on slow sine paths (period 8–14 s). One carries the mood color.
- A faint 96 px grid, masked to fade toward the edges, drifts diagonally at under 1 px per frame. It gives the eye a reference for camera moves.
- A vignette of 55% at the corners.
- New in v1.0: film grain at 3–4% opacity, and a soft emerald light on the ground behind the panel that follows it.
- Depth: the panel sits on a tilted plane (about −5° yaw, 1.6° pitch) with a slow float of ±6 px. Close-ups flatten the tilt to 0° so text is square to the lens.

## 10. Motion language

### 10.1 Principles

1. **One thing moves at a time.** The cursor travels, then the click lands, then the interface answers, then the label appears. Professional interface animation is sequenced; moving everything at once buries the product (source 4).
2. **Springs for objects, curves for text and camera.** Objects that have mass in the story (pill, panel, the margin bar's fill, tab highlight, badges) move on springs, which start and stop without a jump in speed and settle the way physical things do (Apple, source 1). Text and camera use deceleration curves.
3. **A spring does not have to bounce.** The default is no bounce. Bounce is a spice: about 15% reads as brisk, 30% as playful, and above 40% as exaggerated for interface elements (source 1). ALFRED is a serious tool; bounce is used in exactly two places.
4. **Never fully stop.** The next action begins 60–120 ms before the last one settles, and the background and float never rest. This overlap is what makes the film read as fluid rather than as a list of animations.
5. **Exits are quicker than entrances.** Leaving takes about 60% of the time of arriving.
6. **The camera moves once per shot,** never while a line of text is arriving.

### 10.2 Tokens

At 60 fps one frame is 16.7 ms. Springs are specified the way Apple specifies them, as a perceptual duration and a bounce (source 1), and converted to mass, stiffness and damping in code. Curves and duration bands follow Material Design 3 (source 2).

| Token | Definition | Used for |
| :--- | :--- | :--- |
| `spring.morph` | 550 ms, bounce 0 | Pill to panel and back; panel height changes |
| `spring.glide` | 450 ms, bounce 0 | Tab highlight, segmented control, the margin bar's fill, scroll |
| `spring.settle` | 500 ms, bounce 0.12 | Cards and rows arriving |
| `spring.pop` | 350 ms, bounce 0.25 | Pill drop at 0:08; badges. The only bouncy token |
| `ease.enter` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Text and panes arriving, 400–500 ms |
| `ease.exit` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Text and panes leaving, 200–300 ms |
| `ease.move` | `cubic-bezier(0.2, 0, 0, 1)` | Cursor travel 450–700 ms; camera moves 700–1000 ms |
| `linear` | | Typing, counters' clock, progress bar, a line that draws. Never for position |

| Duration band | Range | Examples |
| :--- | :--- | :--- |
| Micro | 100–200 ms | Button press, tick draw, a line that marks (the eyebrow's line, the underline), cursor press |
| Small | 250–350 ms | Chip select, badge, tab label color, a line that leads (the floor marker, the hairline of light) |
| Medium | 400–600 ms | Pane change, card arrival, morph |
| Large | 700–1000 ms | Camera push, scroll to the quoter |
| Ambient | 4–14 s | Background lights, float, grid drift |

| Stagger | Value |
| :--- | :--- |
| Words in a headline | 50 ms, total spread at most 400 ms |
| Words in the cue card | 45 ms |
| Cards or rows | 80 ms |
| Letters of the wordmark | 50 ms |

A line that draws is one whose place does not change while more of it is shown, from one end to the other. The shots name four: the eyebrow's line in shot 07, the underline of shot 08, the floor marker of shot 11 and the hairline of light in shot 14. Neither the springs nor the curves were written for them. Every one draws with `linear`, because a draw moves nothing: the line is in its place from the start and more of it is shown at a steady rate, as typing shows a sentence and the progress bar fills, so "never for position" holds. `ease.enter` would show nearly half the line in its first frame at 300 ms and more than half at 150 ms, so the line would appear and not draw; a spring's bounce would carry the line past its end. The time is one of two. A line that marks the text it stands by is taken in at a glance and draws in 150 ms, in the micro band: the eyebrow's line and the underline. A line that leads the eye from one thing to another draws in 300 ms, in the small band, so that the eye can follow it: the marker, from the card's edge to its tag, and the hairline, from the pill to the caret. The direction follows the same split: a line by text draws left to right, as the text is read, and a line that leads draws from the thing it comes from to the thing it points at. The underline of shot 08 draws from the left edge of the `$` to the right edge of the last `0`, so it ends under the figure that the cue's first sentence ends on (section 10.5). It has 150 ms and not the 200 ms that are free, because it starts at 1.3 s and is whole at 1.45 s, three frames before the hold and the poster still at 1.5 s (section 14), which is then a frame in which nothing is arriving; `ease.enter`'s own 400–500 ms and `spring.pop`'s 350 ms would both end after that hold begins. A tick is a line that draws as well, with a corner in it: the ticks of the chips in shot 09 and of the levers in shot 10, the toast's tick in shot 12 and the tick at the end of the answer in shot 14. It marks the text it stands by, so it draws with `linear` in 150 ms, as a hand makes it: from the upper end of the short leg down to the corner and up the long leg to its tip, at one rate along its length, so that it does not pause at the corner. A tick does not pop. No shot has one that does, and a bounce would carry the long leg past its tip and back, which in a mark this small reads as a tremble. A badge pops because it is an object that arrives whole (section 10.1); a tick is a stroke that is written.

### 10.3 Signature moves

| Move | Description |
| :--- | :--- |
| **The morph** | The pill widens first, then grows tall (height starts 100 ms after width); on the way back height leads. Corner radius goes from 30 px to 38 px. Contents fade in only after the panel passes 45% of its height |
| **Word rise** | Each word rises 0.4 em out of a 14 px blur to sharp. Used for every headline and for the cue |
| **Odometer** | Money changes digit by digit: each digit column rolls vertically with `spring.glide`, lowest digit first, 30 ms apart. Replaces the simple count-up of v0.1 |
| **Absorb** | Loose fragments are drawn into the pill on curved paths, shrinking and losing opacity as they arrive. Used once, at 0:08 |
| **Press** | The cursor shrinks to 84% for 150 ms, a ring grows from 14 to 96 px and fades, the target dips 3.5% |
| **Push-in** | Camera scales 1.0 to 1.7–2.0 toward one card over 800 ms; everything outside it, and outside a card kept in focus with it (section 9.4), blurs 6 px and dims to 55% brightness. The 6 px is measured in the 1080p frame, after the camera's scale (3.33 px of the panel at 1.8×), so every close-up and the background behind it are equally soft |

### 10.4 Transitions between shots

There are only three kinds, so each one means something.

| Kind | Where | Meaning |
| :--- | :--- | :--- |
| Hard cut to black, 2 frames of silence | 0:08 only | The breath before the answer |
| Continuous move (no cut) | Every change from 0:08 to 0:54 | It is one tool and one call |
| Match cut | 0:48, into the callback | "Here is that moment again" |

No wipes, flips, glitch effects or spinning 3D transitions.

### 10.5 Reading time

A line stays on screen, fully formed, for at least **0.3 s per word plus 0.5 s**. A number that changes holds its final value for at least 0.8 s. For a line that is typed, reading starts when typing starts, and the finished line must stay for at least half of that time. These are checked per shot in the acceptance tests (section 17).

The rule binds text the viewer must read: every line of the film's own, and the part of an interface text that its shot is read by. The cue of shots 07 and 08 is the one text held to it in part. It is the application's sentence in full (D13), 20 words, which the rule would hold for 6.5 s. Its last word begins 3.46 s into shot 07 and rises for 400 ms, so the cue is whole from 3.86 s (0:21.86) to the end of shot 08 (0:26.0): 4.1 s, and it is on screen 5.4 s from its first word. Its must-read part is the first sentence, "A six-week MVP is completely achievable at $18,500.": 8 words, 2.9 s by the rule, whole 3.3 s into shot 07 and held 4.7 s. That sentence answers both of the client's questions, ends on the emerald focal point of both shots, and is the one the answer in shot 14 comes from. The second sentence is shown because the cue is the application's and is not cut. It stays at full size and may be read, the film does not rely on it, and the voiceover and the super say what it is: "Ready to say out loud." No time is moved to make room for it. The cue cannot start sooner, because it waits for the client's sentence to be typed, and a cue that came before the question ended would show a response time (section 6); and the 2.4 s that are missing would have to come out of another shot. The animatic (phase 6) is the test of whether the first sentence is read; if it is not, shot 13 is the first to give its time (section 18).

### 10.6 Motion blur

At 60 fps most moves need none. Test motion blur only on the two fastest moves (pill drop, absorb). If it smears text, leave it off.

## 11. Sound

### 11.1 Music brief

| | |
| :--- | :--- |
| Role | Carries the arc: tension, release, steady confidence, resolve |
| Style | Minimal electronic. Warm analog pad, soft plucked or mallet pulse, restrained low end. No vocals, no risers that shout, no "corporate ukulele" |
| Tempo | 120 BPM, 4/4. One beat is 0.5 s and one bar is 2 s, so every shot boundary in section 13 lands on a beat and every act change lands on a bar line |
| Structure | 0:00–0:08 pad only, sparse, slightly unresolved · 0:08 downbeat after two frames of silence · 0:08–0:18 pulse enters · 0:18–0:44 full but light groove, small lift every 8 s · 0:44–0:48 thins · 0:48–0:54 breakdown to pad, echo of the opening · 0:54 resolve to the home chord, tail rings to 1:00 |
| Licence | Must have a written licence that covers commercial use online, kept in `public/audio/LICENSES.md`. The track in v0.1 has no stated licence and is temporary (decision D3) |

If a licensed track at another tempo is chosen, the shot grid in section 13 is re-timed to that tempo before animation starts.

### 11.2 Sound effects

Quiet, dry, close. Effects confirm what the eye already saw; none is louder than the voice.

| Event | Sound | Shots |
| :--- | :--- | :--- |
| Client speaking | Low, wordless voice-like murmur under the waveform (no intelligible words) | 01, 14 |
| Silence counter | One soft tick per 0.5 s, getting drier | 02, 03 |
| Cut to black | Everything stops for 2 frames | 03 to 04 |
| Pill lands | Soft low thud with a short bright tail | 04 |
| Absorb | Reverse-swell whisper, 400 ms | 04 |
| Morph open / close | Airy whoosh, 300 ms, pitch up to open and down to close | 07, 15 |
| Typing | Barely audible key ticks, randomised | 01, 07, 14 |
| Cue arrives | Two-note soft chime, rising | 07 |
| Click | Short mouse click | Every press |
| Tab or control slide | Soft switch | 09, 12, 13 |
| Odometer | Fine ratchet under each roll | 09, 10 |
| Floor holds | Low, short confirm tone | 11 |
| Saved | Single warm ding | 12 |
| Answer delivered | The rising chime from shot 07, resolved | 14 |

### 11.3 Voiceover direction

One narrator. Unhurried, warm, lower register, close to the microphone; the delivery of someone explaining a tool they use, not selling it. About 150 words a minute. Pauses are part of the script: the voice does not speak during the first second of the silence, during the cut to black, or during the first 0.8 s of the callback.

Voiceover is optional (decision D2). The film is complete without it.

### 11.4 Mix

| Layer | Level relative to voice |
| :--- | :--- |
| Voice | Reference |
| Music under voice | 14–16 dB below, ducked 300 ms before each line and released 500 ms after |
| Music with no voice | 8 dB below |
| Effects | 10–14 dB below; the ding and the pill thud may reach 6 dB below |

## 12. Script

Voiceover lines and the on-screen text that carries the same idea for muted viewing. Word counts assume 2.5 words a second; "Fill" is speaking time divided by the window, and must stay under 90%.

| Line | Window | Voiceover | Words | Speaks for | Fill | On-screen text |
| :--- | :--- | :--- | ---: | ---: | ---: | :--- |
| V1 | 0:04.0–0:08.0 | "Every call hits this moment. Silence is expensive." | 8 | 3.2 s | 80% | "So… what would this cost us?" · silence counter · "Silence is expensive." |
| V2 | 0:09.2–0:14.0 | "Meet ALFRED. The live copilot for agency sales calls." | 9 | 3.6 s | 75% | ALFRED · "Your agency. In sync." · THE LIVE COPILOT FOR AGENCY SALES CALLS |
| V3 | 0:14.3–0:18.0 | "It listens only when you say so." | 7 | 2.8 s | 76% | "Top of your screen." · "Listens only when you say so." |
| V4 | 0:18.8–0:26.0 | "It hears the question, and hands you the next line. Ready to say out loud." | 15 | 6.0 s | 83% | 01 LIVE COPILOT · "Hears the call. Tells you what to say next." |
| V5 | 0:26.5–0:32.0 | "Need a number? Services, timeline. The range is already there." | 10 | 4.0 s | 73% | 02 SMART QUOTER · "A quote before they finish asking." |
| V6 | 0:32.5–0:40.0 | "When they push on price, trade scope, not margin. Your floor holds." | 12 | 4.8 s | 64% | 03 NEGOTIATION · "Trade scope, not margin." · "Your floor holds." |
| V7 | 0:40.4–0:44.0 | "One click saves the deal, on your machine." | 8 | 3.2 s | 89% | 04 DEALS · "Every deal saved. On your machine." |
| V8 | 0:44.3–0:48.0 | "Mute it or tuck it away. One shortcut." | 8 | 3.2 s | 86% | "You stay in control." · MUTE · ⌘K |
| V9 | 0:48.8–0:54.0 | "Next time they ask what it costs, you already know." | 10 | 4.0 s | 77% | "So… what would this cost us?" · the answer, typed |
| V10 | 0:55.0–1:00.0 | "ALFRED. Your agency, in sync." | 5 | 2.0 s | 40% | ALFRED · "Your agency. In sync." · end line |

Total: 92 words, about 37 seconds of speech in 60, so the music and the interface have room. "Speaks for" excludes the pauses inside a line; V4 and V6 each hold their last sentence for the close-up that follows.

**Lines spoken by the interface** (typed on screen, never voiced):

- Client, shots 01 and 14: "So… what would this cost us?"
- Live transcript, shot 07: Client: "Could you build the platform in six weeks? And what kind of budget would we be looking at?"
- Cue, shots 07 and 08: "A six-week MVP is completely achievable at $18,500. Let's confirm your core workflows and API integrations first before finalizing scoping." The application's cue in full (D13).
- Leverage, shot 08: High Power. "Client has firm 6-week launch. Hold target price; trade scope if pushed." The application's sentence in full (D13).
- The answer, shot 14: You: "Six weeks, at $18,500. Let's confirm your core workflows first."

**End line** (bottom of the end card): `LIVE CUES · MARGIN GUARD · SMART QUOTER` until a call to action exists (decision D1), then the call to action replaces it.

## 13. Storyboard

Sixty seconds, fifteen shots, four acts. Frames are at 60 fps. Every boundary is on a 0.5 s beat; act changes are on even seconds.

### 13.1 Shot list

| # | Shot | In | Out | Length | Frames | Act | Layout |
| :--- | :--- | ---: | ---: | ---: | :--- | :--- | :--- |
| 01 | The question | 0:00.0 | 0:03.0 | 3.0 s | 0–180 | I. The beat | T1 |
| 02 | The silence | 0:03.0 | 0:06.0 | 3.0 s | 180–360 | I | T1 |
| 03 | The cost | 0:06.0 | 0:08.0 | 2.0 s | 360–480 | I | T1 |
| 04 | Arrival | 0:08.0 | 0:10.5 | 2.5 s | 480–630 | II. The arrival | T1 |
| 05 | Wordmark | 0:10.5 | 0:14.0 | 3.5 s | 630–840 | II | T1 |
| 06 | Where it lives | 0:14.0 | 0:18.0 | 4.0 s | 840–1080 | II | T4 |
| 07 | Hear | 0:18.0 | 0:23.0 | 5.0 s | 1080–1380 | III. Three proofs | T2 |
| 08 | Hear, close | 0:23.0 | 0:26.0 | 3.0 s | 1380–1560 | III | T3 |
| 09 | Quote | 0:26.0 | 0:32.0 | 6.0 s | 1560–1920 | III | T2 |
| 10 | Hold | 0:32.0 | 0:37.0 | 5.0 s | 1920–2220 | III | T2 |
| 11 | Hold, close | 0:37.0 | 0:40.0 | 3.0 s | 2220–2400 | III | T3 |
| 12 | Save | 0:40.0 | 0:44.0 | 4.0 s | 2400–2640 | III | T2 |
| 13 | Control | 0:44.0 | 0:48.0 | 4.0 s | 2640–2880 | III | T2 |
| 14 | Callback | 0:48.0 | 0:54.0 | 6.0 s | 2880–3240 | IV. The resolve | T1 |
| 15 | End card | 0:54.0 | 1:00.0 | 6.0 s | 3240–3600 | IV | T1 |

### 13.2 Shot by shot

Each shot lists what is seen, how it moves (times are from the start of the shot), text, sound, and why the shot exists.

#### Act I. The beat (0:00–0:08). Amber.

**Shot 01. The question.** 0:00.0–0:03.0

- **Seen:** Near-black frame with one amber light, upper right. Centre: a mono label `CLIENT · LIVE CALL` with an amber dot and a moving voice waveform. Below it the question, large.
- **Motion:** 0.0 s label fades up (300 ms). 0.2 s the waveform is already speaking. 0.3–2.0 s the question arrives by word rise over 1.7 s, slower than any other line in the film, so it lands as speech: "So…" then a 300 ms pause, then the rest. 2.0–3.0 s hold; the waveform's bars shorten toward the end of the sentence.
- **Text:** `CLIENT · LIVE CALL` · "So… what would this cost us?" (132 px, two lines).
- **Sound:** Pad only. Wordless voice murmur following the waveform. No voiceover.
- **Why:** Recognition in the first three seconds. No logo, no product. The opening has to earn the rest.

**Shot 02. The silence.** 0:03.0–0:06.0

- **Seen:** Same frame. The waveform is a flat line. Under the question: `You:` with a blinking caret, and an amber counter chip.
- **Motion:** 0.0 s waveform flattens (200 ms). 0.2 s `You:` and the caret rise in (`ease.enter`, 400 ms). 0.4 s the counter chip pops in and runs in real time from 0.0 s; it shows the film's own clock, so it reads 2.6 s at the end of the shot. 1.0 s onward, three small fragments drift up from the lower edge, one at a time, 600 ms apart, slightly rotated and soft: a spreadsheet tab `pricing-v7.xlsx`, a note `what did we quote last time?`, a note `margin??`. They jostle slowly. The light tightens: vignette deepens from 55% to 70%.
- **Text:** `You:` · `0.0s of silence` counting · the three fragments (texture; they need not be read in full).
- **Sound:** The murmur stops dead at 0.0 s. A soft tick every 0.5 s. One full second with no voice, then voiceover V1 at 0:04.0: "Every call hits this moment."
- **Why:** Make the pause physical. The counter is the film's one statistic and the viewer is living it.

**Shot 03. The cost.** 0:06.0–0:08.0

- **Seen:** The question and the fragments dim to 30%. One line arrives in front of them, centred.
- **Motion:** 0.0 s everything behind dims and blurs 6 px (300 ms) while the line arrives by word rise, complete by 0.5 s. The counter keeps running in the corner of the eye, past 2.6 s and climbing. 1.75 s all motion freezes for a quarter second with the counter at 4.3 s. 1.97 s hard cut to black.
- **Text:** "Silence is expensive." (120 px).
- **Sound:** Voiceover: "Silence is expensive." Ticks continue, drier. At the cut: total silence for 2 frames.
- **Why:** Name the enemy in three words, then take everything away so the arrival has somewhere to land.

#### Act II. The arrival (0:08–0:18). Amber turns emerald.

**Shot 04. Arrival.** 0:08.0–0:10.5

- **Seen:** Black. The pill drops in from above to top centre (y 236): black capsule, hairline border, a still emerald dot, `ALFRED`, and the mode label `LIVE COPILOT`. The fragments from shot 02 reappear at 40%, scattered, and are drawn into it.
- **Motion:** 0.0 s pill drops with `spring.pop`. 0.1 s the background light crossfades amber to emerald over 800 ms and the grid returns. 0.35–1.3 s absorb: the three fragments curve into the pill one after another, 150 ms apart, shrinking to nothing; the pill swells 4% as each lands and settles. 1.3–2.5 s the pill rests; a single slow emerald ring expands from it and fades.
- **Text:** Pill: `ALFRED` · `LIVE COPILOT`. The dot does **not** pulse: it is idle (claims register).
- **Sound:** Downbeat of the music on the landing, with a soft low thud. Reverse-swell whisper for each fragment. Voiceover V2 begins at 0:09.2: "Meet ALFRED."
- **Why:** The product enters as the answer to the mess, and takes the mess away. This is the only bouncy move in the film.

**Shot 05. Wordmark.** 0:10.5–0:14.0

- **Seen:** Pill at top centre. Under it the wordmark, the tagline, and the descriptor in mono.
- **Motion:** 0.0 s wordmark letters rise from behind a baseline mask, 50 ms apart, 430 ms each. 0.6 s the tagline arrives by word rise. 1.2 s the descriptor fades up with its dot. 1.6–3.0 s hold; the camera drifts in 3%. 3.0 s the wordmark block starts to leave: it slides 220 px left, blurs and fades (350 ms), handing the frame to shot 06.
- **Text:** `ALFRED` (250 px) · "Your agency. In sync." (58 px) · `THE LIVE COPILOT FOR AGENCY SALES CALLS`.
- **Sound:** Pulse enters the music. Voiceover: "The live copilot for agency sales calls."
- **Why:** Name, promise, category, once and clearly, at the point of highest attention.

**Shot 06. Where it lives.** 0:14.0–0:18.0

- **Seen:** The camera pulls back and the pill is revealed to be sitting at the top of a simplified desktop: a thin menu bar line, and a call window with two rounded tiles marked `AC` and `You` (layout T4; its measures are in section 9.3). Caption at the right. The cursor enters and clicks the pill, which opens into the panel over the call window; the cursor then presses `Start Listening`.
- **Motion:** 0.0–0.8 s camera pull-back to 0.7× (`ease.move`), which is the scale of the pill and the panel (section 9.3): the desktop elements fade and scale up from 92% as they are revealed. 0.5 s caption arrives by word rise. 1.1 s cursor enters from the lower right and travels to the pill (500 ms). 1.7 s press: the pill opens into the full panel (`spring.morph`), showing the copilot tab with its idle status line and the `Start Listening` button. 2.3 s cursor moves to the button (400 ms). 2.8 s press: the button changes to `Stop Listening`, the header badge changes to `LISTENING`, and the dot begins to pulse. 3.0 s the `AC` tile's border lights softly as the client starts to speak. 3.4–4.0 s the camera begins to move right and in, toward the T2 position.
- **Text:** Caption headline: "Top of your screen." Supporting line: "Listens only when you say so." Pill: `LIVE COPILOT`; header badge after the press: `LISTENING`. Idle wording from `STATE_VIEWS` in `ui/notch.py`: badge `Idle`, status line "Not listening". Tile marks: `AC` · `You`. At 0.7× the pill's and the panel's words are not text the viewer must read (section 9.2); the shot is read by the caption and the tile marks.
- **Sound:** Click, morph whoosh, click, soft switch. Voiceover V3: "It listens only when you say so."
- **Why:** Answers "where is it and is it always recording?" before the viewer asks. Consent is a product decision; showing it earns the trust the next three shots spend.

#### Act III. Three proofs (0:18–0:48). Emerald.

**Shot 07. Hear.** 0:18.0–0:23.0

- **Seen:** T2. The camera closes on the open panel until it stands on the right of the frame; the desktop falls away behind it. Left: eyebrow, headline, supporting line, and a four-part progress bar. In the panel: header, tabs, the cue card (empty, shimmering), the leverage card, the live transcript, two buttons.
- **Motion:** 0.0–0.8 s the camera move completes (`ease.move`) while the call window and menu bar fade and slide out left. 0.8 s the eyebrow's line draws left to right (150 ms, `linear`, section 10.2) and the headline arrives by word rise; supporting line 400 ms later. 1.0–2.4 s the transcript types the client's sentence at about 65 characters a second. 1.8 s the cue card's skeleton lines begin to shimmer. 2.6 s the cue resolves by word rise, 45 ms a word, `$18,500` in emerald; the card's border and glow rise with it; two-note chime. The cue's 20 words are whole at about 3.9 s: the last begins at 3.46 s and rises for 400 ms. 3.9–4.4 s hold. 4.4 s the camera begins the push-in for shot 08.
- **Text:** `01 LIVE COPILOT` · "Hears the call. Tells you what to say next." · "Live transcript in. A ready-to-say cue out." Panel text as in section 12: the application's cue in full (D13).
- **Sound:** Soft air on the camera move. Key ticks under the transcript. Chime on the cue. Voiceover V4: "It hears the question, and hands you the next line."
- **Why:** Proof one, and the centre of the film: question in, sentence out.

**Shot 08. Hear, close.** 0:23.0–0:26.0

- **Seen:** T3. The cue card fills most of the frame, square to the lens. The leverage card is visible beneath it; everything else is blurred and dim. The left caption has left the frame.
- **Motion:** 0.0–0.8 s push-in to 1.8×, tilt flattens to 0°. 0.9 s the leverage badge `High Power` pops (`spring.pop`) and its sentence rises in. 1.3 s, as the sentence's rise settles, a thin emerald underline draws under `$18,500`, left to right from the `$` to the last `0` (150 ms, `linear`, section 10.2); it is whole at 1.45 s. 1.5–2.5 s hold. 2.5 s pull back begins (500 ms), tilt returns.
- **Text:** The cue, now drawn at 55.8 px (31 px at 1.8×), and the leverage sentence on one line (section 9.4), both in full as in section 12 (D13). Super, bottom left: "Ready to say out loud."
- **Sound:** Music lifts slightly. Voiceover: "Ready to say out loud."
- **Why:** Lets the viewer actually read the product's best output. The wide shot shows that it works; the close shot shows that it is good.

**Shot 09. Quote.** 0:26.0–0:32.0

- **Seen:** T2. The tab highlight slides to `Negotiation`. The pane arrives with the margin card at its top, `QUOTE TARGET $18,500` readable for a moment, then scrolls on to the Smart Quoter: three service chips, two segmented controls (`TIMELINE`, and `RETAINER`, which stays at `None`), a large result card reading `Select a service`, two buttons. New caption on the left.
- **Motion:** 0.0 s cursor clicks `Negotiate & Estimate`; the tab highlight glides right, stretching 14% in transit; the copilot pane leaves left (250 ms) as the negotiation pane arrives from the right (450 ms). 0.3 s the old caption exits up; 0.5 s the new one arrives. 0.6–1.3 s the content scrolls to the Smart Quoter and settles (`spring.glide`). 1.6 s press `FastAPI backend`: the chip's tick draws from the press (150 ms, `linear`, section 10.2; the same on the second chip), the chip tints, the result card swaps to a range and rolls to $8,000 – $10,400. 2.4 s press `3D rendering`: $13,000 – $16,900. 3.3 s press `4–6 weeks`: the segment highlight glides; $16,250 – $21,125, the detail line reads `Build $16,250`, the card's border and glow rise. 3.8–5.3 s hold on the final range. 5.4 s the content begins to scroll back up to the margin card; the scroll settles in shot 10.
- **Text:** `02 SMART QUOTER` · "A quote before they finish asking." · "Services and timeline in. One price range out." Result card: `$16,250 – $21,125` · `Build $16,250`. No retainer is chosen and no support figure is shown.
- **Sound:** Switch on the tab. Clicks, a switch on the segment, a ratchet on each roll, slightly brighter each time. Voiceover V5: "Need a number? Services, timeline. The range is already there."
- **Why:** Proof two. Three clicks, three visible answers, one range big enough to read from across a room, and the $18,500 target sits inside it.

**Shot 10. Hold.** 0:32.0–0:37.0

- **Seen:** T2. The same tab, back at its top: the target, floor and maximum concession, the margin bar, the live price at $18,500, and three trade levers. New caption on the left.
- **Motion:** 0.0–0.6 s the scroll settles (`spring.glide`). 0.3 s the old caption exits up; 0.5 s the new one arrives. 1.2 s cursor to lever one, press at 1.5 s: the lever's tick draws from the press (150 ms, `linear`, section 10.2; the same on each of the three presses), row tints emerald, the price rolls by odometer from $18,500 to $16,000, the margin bar's fill shortens toward the floor (`spring.glide`). 2.5 s cursor to lever two, press at 2.8 s: $16,000 to $15,000. 3.8 s cursor to lever three, the retainer lock, press at 4.1 s: the price stays at $15,000 and `+ $600 ARR` rises in beside it (`ease.enter`, 400 ms): plain emerald text, as the application prints it, not a badge. 4.5 s the camera begins the push-in for shot 11.
- **Text:** `03 NEGOTIATION` · "Trade scope, not margin." · "Every concession has a price." Levers as in `core/quoter.py`.
- **Sound:** Soft air on the scroll. Click and a fine ratchet on each roll. Voiceover V6: "When they push on price, trade scope, not margin."
- **Why:** Proof three. The quote is on the table and the client pushes; each click is a trade, and the price visibly answers each one. The retainer enters here, as something gained in the trade, not as part of the first quote.

**Shot 11. Hold, close.** 0:37.0–0:40.0

- **Seen:** T3. The margin card as the application draws it: the bar with its emerald fill and no knob (section 9.4), `Live quoted $15,000`, `+ $600 ARR`, `Conceded -$3,500`. The film adds two annotations outside the card, in the caption typeface, both under it and in line with the bar: a fine marker line that drops from the card's lower edge directly beneath the bar's left end, which is the floor, with `FLOOR $14,000` at its foot, and a bracket just under the card's edge, as wide as the emerald fill and directly beneath it, reading `$1,000 above your floor`. Neither touches the bar, because a line drawn to it would cross the application's own text. Both labels are left-aligned just right of the marker line and are never centred on it: the bar's left end is 126 px from the frame's edge, so a centred label would leave the safe area. On screen at 2.0× the card's lower edge is y 754. The two lines are given by where they stand, and their ink is the pixels inside that. The marker stands at x 126 and runs from y 754 to y 890: a 2 px line, its ink x 126–127 and y 754–889. The bracket runs at y 770 from the marker at x 126 to the fill's end at x 497; its own ink is x 128–496 and y 770–771, because its first two columns are the marker's and a line that ends at x 497 has its last pixel in column 496. The labels are set as section 9.2 has them. Their text begins at x 140 and their first ink is at x 142. `$1,000 above your floor` stands on a baseline at y 841 and its ink is x 142–543, y 794–851: the digits begin at y 800, 46 px under the card, the round ones a pixel higher; the `$` rises over them to y 794, 22 px clear of the bracket; the comma goes under the baseline to y 851; the words begin at x 330, 10 px clear of the amount. The line is anchored at its left and ends 47 px past the bracket's right end. `FLOOR $14,000` stands on a baseline at y 890, which is the marker's foot; its ink is x 142–361, y 869–893, because its `$` is taller than a capital and the `$` and the comma go under the baseline, and it is 17 px clear of the comma above it. The ground of section 9.2 is behind them, whole from y 794, the top of the `$` of `$1,000`. The super's line (y 937–980) is 47 px under the tag's baseline and 43 px under its lowest ink: the 43 px is the clear room.
- **Motion:** 0.0–0.8 s push-in to 2.0×. 0.9 s the floor marker draws downward from the card's lower edge (300 ms, `linear`, section 10.2), `FLOOR $14,000` arriving at its foot, and a soft pulse runs along the remaining emerald span, from the floor to the end of the bar's fill. 1.1 s, 100 ms before the marker is whole, the bracket and its figure rise in together (`ease.enter`, 400 ms, the least the token allows, because the figure is read only until the fade); they are whole at 1.5 s. They do not start sooner, because the bracket is measured from the marker. 1.5–2.4 s hold. 2.4 s the annotations fade and the camera pulls back to T2 (500 ms); the tilt returns.
- **Text:** In the panel: `$15,000` · `+ $600 ARR` · `Conceded -$3,500`. Film annotations: `FLOOR $14,000` (23 px, uppercase, muted) · `$1,000 above your floor` (the amount 56 px in emerald, the words 28 px in white), set as section 9.2 has them. Super: "Your floor holds."
- **Sound:** Low confirm tone on the floor pulse. Voiceover: "Your floor holds."
- **Why:** The emotional payoff of the negotiation: there is still room, and you can see it.

**Shot 12. Save.** 0:40.0–0:44.0

- **Seen:** T2. Tab highlight on `Deals CRM`. The pane as the application draws it: the heading "Log Deal to Agency CRM & Ledger", the line "Saved to the local deals database and pipeline", a short form already filled as the application fills it (D13), and a wide save button. The form's five values are the name `Acme · SaaS MVP Build & Retainer`, the expected value $15,000 as the negotiation left it, `75% - In Negotiation`, `Negotiation / Scoping` and the next action `Send SOW with $18.5k Anchor`. The next action still names the $18.5k target: it is the application's sample text, set as form texture under 28 px, and the film does not point at it. The shot is read by the save button and the toast (section 13.3). After the press, the application's toast.
- **Motion:** 0.0 s cursor to the `Deals CRM` tab, press at 0.3 s: tab glide and pane change. 0.6 s caption change. 0.7 s the five field values slide in, 80 ms apart. 1.6 s cursor to the save button, press at 2.0 s: the button dips. 2.1 s the toast rises from the lower edge of the panel with `spring.settle`: a tick that draws itself, then `Saved to Deals DB · Acme · SaaS MVP Build & Retainer · $15,000`. 2.4 s the line "Saved to the local deals database and pipeline" under the heading brightens once. 2.5 s, 100 ms before the toast settles, the toast's tick draws (150 ms, `linear`, section 10.2); it is whole at 2.65 s. 2.7–4.0 s hold.
- **Text:** `04 DEALS` · "Every deal saved. On your machine." · "Quotes and deals go into a local database." Toast as above.
- **Sound:** Click, then one warm ding. Voiceover V7: "One click saves the deal, on your machine."
- **Why:** Closes the loop of the call and makes the one privacy statement the film is entitled to make.

**Shot 13. Control.** 0:44.0–0:48.0

- **Seen:** T2. Tab highlight on `Privacy`. The pane shows two controls, large: a `Mute listening` button and the audio source row. Then the panel folds to the pill and opens again.
- **Motion:** 0.0 s tab glide and pane change; caption change. 0.9 s cursor presses `Mute listening`: the button reads `Resume listening`, the header badge changes to `MUTED`, the dot stops pulsing. 1.6 s press again: `LISTENING`, pulse returns. 2.2 s a keycap pair `⌘` `K` rises into the lower left of the caption column and presses down (150 ms); the panel folds to the pill with `spring.morph`. 2.9 s the keycaps press again; the panel opens. 3.4 s the left caption exits; the camera begins to centre on the panel for the match cut.
- **Text:** "You stay in control." · "Mute it, or tuck it away with one shortcut." · keycaps `⌘ K`.
- **Sound:** Switch on each press, morph whooshes. Music thins. Voiceover V8: "Mute it or tuck it away. One shortcut."
- **Why:** A copilot that listens has to be easy to silence and dismiss. It also shows the morph twice more, quickly, which makes the pill-and-panel idea stick.

#### Act IV. The resolve (0:48–0:54 and 0:54–1:00). Emerald.

**Shot 14. Callback.** 0:48.0–0:54.0

- **Seen:** The framing of shot 01 exactly, now lit emerald, with the pill resting at top centre reading `LISTENING`. The same label, the same question. Under it `You:`, and this time an answer.
- **Motion:** 0.0 s match cut: the panel folds to the pill and travels to top centre while the centred text block of shot 01 fades up in the same position and size as before (500 ms). 0.2–1.6 s the question arrives exactly as in shot 01. 1.6 s the waveform flattens; `You:` and the caret appear as in shot 02. 1.9 s the pill's dot gives one brighter pulse and a hairline of light draws from the pill down to the caret (300 ms, `linear`, section 10.2). 2.1–3.6 s the answer types at a steady, human speed. No counter appears. 3.7 s a small emerald tick draws at the end of the line (150 ms, `linear`, section 10.2); it is whole at 3.85 s. 3.9–6.0 s hold.
- **Text:** `CLIENT · LIVE CALL` · "So… what would this cost us?" · You: "Six weeks, at $18,500. Let's confirm your core workflows first."
- **Sound:** Music breaks down to the pad of the opening, now in a major colour. Murmur under the question; key ticks under the answer; the cue chime from shot 07 resolves on the tick. Voiceover V9 begins at 0:48.8: "Next time they ask what it costs, you already know."
- **Why:** The whole argument in six seconds, measured against the viewer's memory of the opening. No latency figure is shown or implied by a counter (claims register); the point is the absence of the scramble, not a stopwatch.

**Shot 15. End card.** 0:54.0–1:00.0

- **Seen:** As shot 05: pill, wordmark, tagline, end line.
- **Motion:** 0.0 s the question and answer rise and fade (300 ms). 0.3 s wordmark letters rise as in shot 05; 0.9 s tagline; 1.5 s end line. 2.0–5.2 s hold with a 3% drift in; the pill's dot pulses slowly. 5.2–6.0 s fade to black; the music's tail rings out.
- **Text:** `ALFRED` · "Your agency. In sync." · end line or call to action.
- **Sound:** Resolve to the home chord at 0.0 s. Voiceover V10 at 0:55.0: "ALFRED. Your agency, in sync."
- **Why:** End on the name and one action, held long enough to act on.

### 13.3 Attention map

Where the eye should be, shot by shot. If a styleframe pulls the eye elsewhere, the frame is wrong.

| Shots | First look | Second look |
| :--- | :--- | :--- |
| 01–03 | The question | The counter |
| 04–05 | The pill | The wordmark |
| 06 | The pill in its place | The Start Listening press |
| 07 | The headline | The cue card resolving |
| 08 | `$18,500` | The leverage badge |
| 09 | The chip or segment being pressed | The range |
| 10 | The lever being pressed | The price rolling |
| 11 | The bar's fill left above the floor | `$1,000 above your floor` |
| 12 | The save button | The toast |
| 13 | The mute button | The keycaps |
| 14 | The question | The answer |
| 15 | The wordmark | The end line |

## 14. Cut-downs

All are assembled from the hero film's shots; none needs new design, only re-timing and the layout for the aspect ratio.

| Deliverable | Length | Shots used | Notes |
| :--- | :--- | :--- | :--- |
| B. Social cut, 9:16 | 30 s | 01+02 (0–4 s) · 04+05 (4–7.5) · 07 (7.5–13) · 09 (13–17.5) · 10 with the end of 11 (17.5–24) · 14 shortened (24–27) · 15 (27–30) | Caption above, panel below at full width. Text inside the safe area of section 7. The question appears in the first second. Quote comes before Hold, as in the hero film. Shot 09 runs from 0.9 s to 5.4 s: its three presses and the full hold on the final range. The Hold keeps 6.5 s for three lever presses and the floor annotations |
| C. Teaser | 15 s | 01 (0–2.5) · 04 (2.5–4.5) · 08 (4.5–8) · 11 (8–11) · 15 (11–15) | Two close-ups carry it. No voiceover; three supers |
| D. Loop | 6 s | Pill at rest (0–0.8) · morph open (0.8–1.4) · cue resolves (1.4–4.0) · morph closed (4.4–5.0) · rest (5.0–6.0) | First and last frames identical. No sound, no text outside the panel |
| E. Stills | | Poster: shot 08 at 1.5 s. Features: shot 07 at 4.0 s (inside its 3.9–4.4 s hold, with the cue whole), shot 09 at 4.5 s (the final range, inside its 3.8–5.3 s hold), shot 11 at 2.0 s (inside its 1.5–2.4 s hold, with the figure whole) | Rendered as PNG from the same source |

## 15. Production lifecycle

Thirteen phases. Each has an output, and a gate that must be passed before the next one starts. The owner approves at the gates marked **Review**. Changes are cheapest in phases 2–5 and most expensive after phase 7, so decisions are pulled forward.

| # | Phase | What happens | Output | Gate to pass |
| :--- | :--- | :--- | :--- | :--- |
| 0 | Discovery | Read the product, its state and its rules. Collect facts and limits. Study references | Background, audience, claims register (sections 2–6) | Every claim has a source |
| 1 | Strategy | Fix the objective, the audience, the single proposition and the measures | Sections 3–5 | **Review 1:** proposition agreed |
| 2 | Script | Write the voiceover and the on-screen text; time it; make it work muted | Section 12 | Every line under 90% fill; every line has a muted equivalent |
| 3 | Art direction | Fix color, type, layouts, motion tokens, sound direction | Sections 8–11 | Tokens complete enough to build from |
| 4 | Storyboard | Break the script into shots: framing, motion, text, sound, purpose | Sections 13–14 | **Review 2:** storyboard and open decisions (section 18) signed off |
| 5 | Styleframes | Build one finished still for each of the four layouts and each new element (desktop, close-up, keycaps, fragments) | 8 stills in `out/styleframes/` | **Review 3:** the look is approved on stills, before anything moves |
| 6 | Animatic | Block all fifteen shots at final timing with static frames and simple moves, a scratch voice and the temp music | A 60 s animatic | **Review 4:** timing, order and readability approved. The script is locked here |
| 7 | Build system | Refactor the project for the plan: time in seconds, 60 fps, tokens, camera, odometer, layout context for aspect ratios, one file per shot | Working scaffolding; the animatic runs on it | Lint clean; duration check passes |
| 8 | Animation | Animate shot by shot, in story order, each to finished motion | Fifteen finished shots | Each shot passes its acceptance checks (section 17) |
| 9 | Sound | Licensed music fitted to the grid; effects placed; final voice recorded or generated; mix; captions written | Final soundtrack, `.srt`, licence file | Loudness in range; sync within 2 frames |
| 10 | Polish | Grain, light, close-up focus, motion blur test, color check on a phone and a laptop | Picture lock | **Review 5:** final picture and sound approved |
| 11 | Versions | Build the social cut, the teaser, the loop and the stills from the locked shots | Deliverables B–E | Each passes the format checks |
| 12 | Delivery and upkeep | Render masters, verify files, write the release notes, archive the source. Record what must change when the interface changes | Files in `out/`, a delivery table, an upkeep note | **Review 6:** release approved (decision D5 satisfied) |

Reviews 1 and 2 were requested with this document; Review 2 was given on 2026-11-28, and Review 1 was not asked for separately and stays open. Reviews 3 to 6 each produce something to look at before more work is spent.

**Upkeep after release.** The film is code, so it can follow the product. When a label, price or tab changes in the application, the matching text in `src/panes/` changes and the film is re-rendered. The claims register is re-read before every re-render.

## 16. Build approach

A plan for phase 7; nothing here is built yet.

| Area | Approach |
| :--- | :--- |
| Tool | Remotion 4 (React), already set up in this folder. Free for individuals and teams of up to three |
| Time | All timing written in seconds and converted with the composition's frame rate, so 60 and 30 fps both render correctly. v0.1 is written in frames at 30 fps and is converted |
| Structure | `src/shots/Shot01…Shot15.tsx`, one file per shot, each reading its window from `timeline.ts`. The notch, the cursor and the camera stay in one persistent layer above the shots, because the notch must never be cut |
| Tokens | `src/motion.ts` holds the springs, curves, bands and staggers of section 10.2, with the duration-and-bounce conversion. No shot defines its own easing |
| Camera | One `Camera` wrapper with keyframed position, scale and tilt, plus a focus setting that blurs and dims everything outside a named card |
| New components | `Odometer`, `Desktop` (menu bar and call window), `Keycaps`, `Fragments`, `Grain`, `PrivacyPane` |
| Aspect ratios | A layout context gives every shot the frame size and orientation, so the same shots render at 16:9 and 9:16 |
| Sound | `Soundtrack.tsx` reads the same timeline. Loudness needs a full ffmpeg build; the one bundled with Remotion lacks the filters, so `ffmpeg-static` is added as a development dependency inside this folder |
| Checks | `npm run lint`; a script that fails if the shots do not sum to 60 s or a voiceover line exceeds 90% fill; a script that renders one still per shot into a contact sheet for review |
| Renders | `npm run render` for the hero; one script per deliverable |

## 17. Acceptance criteria

A shot, and then the film, is done when all of these are true.

| Area | Test |
| :--- | :--- |
| Truth | Every word and number on screen appears in the claims register as Allowed |
| Readability | Every line the viewer must read holds, whole, for at least 0.3 s a word plus 0.5 s; for the cue of shots 07 and 08 that is its first sentence (section 10.5); every final number holds 0.8 s |
| Legibility | Anything the viewer must read is set at a font size of at least 28 px on a 1080p frame (D11); no text in the panel is set at a font size below 17 px (section 9.2); in shot 06, where the pill and the panel are drawn at 0.7×, none of their text counts as text the viewer must read (section 9.2); text contrast is at least 4.5:1 against what is behind it |
| Safe area | No key text within 100 px of the edge at 16:9, or inside the platform zones at 9:16. Key text is the film's own text and interface text in focus. Text that a close-up leaves out of focus, blurred and dim, is texture: it may run to the frame's edge or be cut by it |
| One mover | At no moment are two unrelated primary elements in motion |
| Tokens | No easing or duration outside section 10.2 |
| Accent | At most one emerald focal point per frame (in shots 07 and 08 the cue's `$18,500`; in shot 11 `$1,000`, with the fill it measures and the bracket between them; named for each other shot when its still is made); any other emerald text is set at a font size of 23 px or less, and a focal point that is text is set larger (section 9.1); no red anywhere |
| Muted | The film is understood with the sound off (checked by watching it that way) |
| Sync | Every effect lands within 2 frames of its picture event; act changes land on bar lines |
| Loudness | About −14 LUFS integrated, true peak at or below −1 dBTP, no clipping |
| Comfort | No full-frame flash; nothing blinks faster than three times a second |
| Files | Resolution, frame rate, codec, length and audio format match section 7, checked with ffprobe |
| Licences | Every audio file and font has an entry in `public/audio/LICENSES.md` |
| Human check | The finished film has been watched and heard from start to finish by the owner on a laptop and on a phone |

## 18. Open decisions and risks

Settled on 2026-11-28: the owner accepted the default for each of D1–D9 and the recommendations for D10, D11, D12 and D13. No decision is open.

| ID | Decision | Default | Affects |
| :--- | :--- | :--- | :--- |
| D1 | Call to action and address for the end card | None. The end line lists the three features; a slot is ready | Shot 15, measures |
| D2 | Voiceover: none, generated, or recorded; which voice | Muted-first, no final voice. A scratch voice from the Mac's built-in speech is used for timing only and never shipped | Phases 6 and 9, deliverable F |
| D3 | Music track and its licence | The v0.1 track is treated as temporary. A track with a written licence is chosen in phase 9; its tempo may re-time the grid | Section 11, phase 9 |
| D4 | Platform and screen-share claims | Held out of the film until checked on real Windows | Claims register |
| D5 | Publishing before the live pipeline has run on a real call | Build the film now; do not publish until one real call has run end to end | Review 6 |
| D6 | Frame rate | 60 fps | Section 7, render time |
| D7 | Length of the hero film | 60 s. A 50 s version would drop shots 08, 11 and 13 | Section 13 |
| D8 | Typeface | Inter and JetBrains Mono in the film, although the application uses system fonts | Section 9.2 |
| D9 | Which deliverables | A, D and E first; B and C after picture lock; A2 on request | Section 7, phase 11 |
| D10 | The numbers in version 1.1 do not tell one story: the price is traded from $18,500 to $15,000 (then shot 09), then the quoter shows $19,500 – $25,350 (then shot 11), then the deal is saved at $15,000 (shot 12). Each figure is what the application computes, but the quote sits above both the target and the saved deal | **Settled 2026-11-28. Written into sections 5, 6, 12, 13.1–13.3 and 14.** Put Quote before Hold and quote without a retainer, which gives $16,250 – $21,125. The $18,500 target then sits inside the range, the levers trade it down to $15,000 by cutting scope, and the retainer arrives as the third lever. Quote is now shot 09, Hold 10 and Hold close 11; V5 and V6 change with them | Shots 09–12, script, cut-downs |
| D11 | Whether the 28 px legibility rule measures the font size or the height of the letters. The cue is set at 31 px and its digits are 23–24 px tall, so it passes one reading and fails the other | **Settled 2026-11-28.** Font size. The cue passes as set, and shot 08 shows it at 1.8× | Sections 9.2 and 17, styleframes |
| D12 | The quote selected `FastAPI backend` and `Web application`, yet the first lever in shot 10 is "Trade scope: Drop 3D modeler", for work that was never quoted | **Settled 2026-11-28. Written into section 6 and shot 09.** Select `FastAPI backend` and `3D rendering`. Both second services cost $5,000 in `core/quoter.py`, so every range stays as it was, ending at $16,250 – $21,125 | Shot 09, claims register |
| D13 | Six strings differed between the brief and the application. The application's Deals form shows `Send SOW with $18.5k Anchor` and `75% - In Negotiation`; section 6 did not list them, and they sit oddly beside a $15,000 deal. The application's cue ends "first before finalizing scoping." and its leverage line begins "Client has firm 6-week launch."; section 12 shortened both. Its header badge reads `● Listening` and its tab reads `Negotiation •`; the brief writes `LISTENING` and `Negotiation` | **Settled 2026-11-28. Written into sections 6, 9.4 and 12 and shots 07, 08 and 12.** The film shows the application's text. The cue and the leverage sentence are the application's in full. The Deals form is shown as the application fills it, with both strings, as texture in the form. `LISTENING` and `Negotiation` keep the film's form: the first is setting (capitals, the dot drawn), the second leaves out the application's `•` and is recorded as a removal (section 9.4) | Shots 06–09, 12 and 13, script, claims register |

| Risk | Likelihood | Effect | Response |
| :--- | :--- | :--- | :--- |
| The film shows the live cue before the pipeline has run for real | Certain today | A claim that cannot yet be demonstrated | D5: hold publication; the film itself is unaffected |
| Music licence unclear | Certain for the temp track | Cannot publish | D3: replace in phase 9; keep the licence file |
| The interface changes after picture lock | Likely | The film shows old labels | The film is code; upkeep rule in section 15 |
| 60 fps doubles render time and file size | Certain | Slower reviews | Review renders at 30 fps and half scale; masters at 60 |
| Small interface text is unreadable on a phone | Likely | Proofs are missed | The two close-up shots exist for this; the 28 px rule |
| The product first appears at 0:08, later than source 3 advises | Certain by design | Some viewers leave before the reveal | The opening shows a call the audience recognises; the animatic tests retention of attention; the fallback is a 5 s Act I (shot 03 shortened to its line and the cut). The social cut reveals at 0:04 and the teaser at 0:02.5 |
| Too many ideas for 60 s | Possible | Rushed reading | The animatic is the test; shot 13 is the first to go |
| Nobody has watched the result | Certain until done | Motion feel and mix unjudged | The human check in section 17 is a gate, not a courtesy |

## 19. What carries over from rough cut v0.1

| v0.1 | In this plan |
| :--- | :--- |
| Look: palette, type, background, panel, tilt | Kept; grain and the following light added |
| Pill-to-panel morph | Kept; respecified with the tokens of section 10.2 |
| Panes: copilot, negotiation and quoter, deals | Kept; a privacy pane is added |
| Cursor path and press | Kept; travel and press re-timed to tokens |
| Hook with the question and the counter | Kept and extended into shots 01–03, with the fragments and the cut to black |
| Pill reading `LISTENING` at the reveal (v0.1 joins a call already in progress, so this is not false) | Changed: the film now shows the idle pill, `LIVE COPILOT`, and the Start Listening press before anything is heard |
| Deal list in the Deals pane, the `ABOVE FLOOR` badge, the button that turns into "Saved" | Removed: none of them is in the application (section 21). Replaced by the real toast and by annotations outside the panel |
| Count-up numbers | Replaced by the odometer |
| 30 fps, frames as the unit | 60 fps, seconds as the unit |
| Missing | Desktop context and consent (06), both close-ups (08, 11), control (13), callback (14), voiceover, captions, cut-downs |

## 20. Sources

Read for this brief on 2026-11-27.

1. Apple, "Animate with springs", WWDC 2023. Springs keep position and speed continuous; duration and bounce as the two parameters; bounce 0 as the default, about 0.15 as brisk, 0.3 as noticeably bouncy, above 0.4 as too much for interface elements. https://developer.apple.com/videos/play/wwdc2023/10158/
2. Google, Material Design 3, "Easing and duration: tokens and specs". The emphasized decelerate and accelerate curves and the short, medium, long and extra-long duration bands used in section 10.2. The page notes that Material's newer expressive system uses springs. https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
3. Motionimo, "SaaS Launch Videos: Product Animation Examples and How to Plan One" (2026). Four styles of launch film; script before style; simplify the interface; styleframes then animatic; plan every format; 45 to 90 seconds; show the product early; end on the name and one action. https://motionimo.xyz/blog/saas-launch-video-examples
4. Earnedits, "How SaaS UI Animations Are Built" (2026). Six techniques (mockup stage, cursor choreography, micro-interactions, eased camera, flows, polish) and the rule that one element moves at a time. https://earnedits.com/how-saas-ui-animations-are-built/
5. Wistia, "How to Choose the Right Marketing Video Length for Any Goal" (2025), from its State of Video analysis of over 13 million videos. Under one minute for awareness and social; about 52% average engagement for videos under a minute. https://wistia.com/blog/optimal-video-length
6. Forbes, "Verizon Media Says 69 Percent Of Consumers Watching Video With Sound Off" (2019), reporting the Verizon Media and Publicis Media survey. https://www.forbes.com/sites/tjmccue/2019/07/31/verizon-media-says-69-percent-of-consumers-watching-video-with-sound-off/
7. bundle.social, safe-zone checker for Reels, TikTok and Shorts. Source of the starting margins for 1080×1920; platform overlays change, so these are re-checked at delivery. https://bundle.social/tools/safe-zone-checker
8. Remotion agent skills (`remotion-best-practices`): layout minimums for video, timing in seconds from the frame rate, transitions. https://github.com/remotion-dev/skills
9. akcodez, `promo-video-skill`: narrative templates and the two-format layout pattern. https://github.com/akcodez/promo-video-skill

Films named in source 3 as examples of the product-interface style, to watch during phase 5 (not viewed for this brief): Zenflow promo by Anyway Studio, n8n product video by Giovane Alencar, Weavy timeline by MO MO.

Not verified from a primary source: the −14 LUFS loudness target (common practice for online platforms) and the 150-words-a-minute narration pace (a planning assumption, replaced by the measured scratch voice in phase 6).

## 21. Corrections since version 1.0

### Version 1.1 (2026-11-27)

A check of this document against the application on 2026-11-27 found these errors in version 1.0. All are corrected above except the last, which is a decision.

| Error in 1.0 | Correction |
| :--- | :--- |
| Shot 12 showed a list of saved deals inside the notch, although section 6 rules the dashboard out. The Deals tab has no list | Shot 12 now ends on the application's toast; the claims register names the list as not allowed |
| Shot 10 put `$1,000 ABOVE FLOOR` and a floor line inside the panel. The application shows `Conceded $3,500` there | The panel keeps its real labels; the floor marker and the figure are film annotations outside it. Section 6 states the rule |
| Section 6 said the two extra deals came from the mockup. The mockup's rows are "Forma Studio · 3D Design Suite, $24,000" and "Northstar · Enterprise Cloud Migration, $32,000", and they belong to the unbuilt dashboard | The rows are gone with the list |
| The ⌘K claim had no limit | It is allowed only while the notch is the active window |
| Section 19 called the `LISTENING` pill of v0.1 a mistake | v0.1 joins a call in progress, so it is not false; the plan changes it to show consent first |
| Shot 06 pointed to `ui/tabs.py` for the idle wording | It is `STATUS` in `ui/notch.py` |
| The color rule allowed amber only before 0:08, but the application's `MUTED` badge is amber | One exception written into section 9.1 |
| The quote range sits above the target and the saved deal | Decision D10, settled 2026-11-28 (Quote before Hold, no retainer); to be written into sections 6 and 12–14 as version 1.2 |

### Version 1.2 (2026-11-28)

The owner settled decisions D10, D11 and D12 on 2026-11-28 (section 18). Version 1.2 writes them into this document, with the corrections found on the way. All are made above except the last, which is an open decision. The version 1.1 list is a record and is left as it stood; the row before the last says which of its wordings are no longer current. Decision D13 was settled later on 2026-11-28 and is written in as well: the last row is left as it stood, and the four rows on D13 above the last two say what changed. In this paragraph "the last" is the row on the six strings; rows after it were added later on 2026-11-28 and are corrections like the others.

| In 1.1 | Change in 1.2 |
| :--- | :--- |
| Hold came before Quote: shots 09 and 10 were Hold and Hold close, and shot 11 was Quote. The quote took a three-month retainer and ended at $19,500 – $25,350, above the $18,500 target and the $15,000 saved deal | Decision D10. Quote is shot 09 (0:26.0–0:32.0), Hold is shot 10 (0:32.0–0:37.0) and Hold close is shot 11 (0:37.0–0:40.0). The quote takes no retainer and ends at $16,250 – $21,125; the retainer arrives as the third lever in shot 10. Shot 12 opens with its own press on the `Deals CRM` tab, and its form shows an expected value of $15,000. Sections 13.1 and 13.2 |
| V5 was the negotiation line and V6 the quoter line, which named the retainer. 93 words in all | V5 is the quoter line without the retainer, "Need a number? Services, timeline. The range is already there." (0:26.5–0:32.0, 10 words, 73% fill). V6 is the negotiation line, its wording kept (0:32.5–0:40.0, 64% fill). The eyebrows are `02 SMART QUOTER` and `03 NEGOTIATION`. 92 words in all. Section 12 |
| The claims register gave the quote as $19,500 – $25,350 with build $16,250 and support $1,200/mo, and did not list the figures the Hold shots show | The quote row gives the three ranges on the way to $16,250 – $21,125, with no retainer and no support figure. A new row lists the live prices ($18,500, $16,000, $15,000), the $600 of ARR, the $3,500 conceded and the $1,000 above the floor. The target row adds the maximum concession, −$4,500. The toast row gives the film's exact toast. Section 6 |
| The quote selected `FastAPI backend` and `Web application`, although the first lever drops a 3D modeler | Decision D12. The quote selects `FastAPI backend` and `3D rendering`. Both second services cost $5,000, so the ranges are unchanged. Section 6 and shot 09 |
| The legibility rule said "at least 28 px on screen" in section 9.2 and "at least 28 px tall" in section 17 | Decision D11. Both say a font size of at least 28 px on a 1080p frame. Sections 9.2 and 17 |
| The attention map followed the old order. The second look of the Hold close-up was "The badge", which left the film in version 1.1 | Rows 09–11 follow the new order. The second look of shot 11 is `$1,000 above your floor`. Section 13.3 |
| The cut-downs used the old shot numbers and times | Social cut: shot 09 (13–17.5 s), then shot 10 with the end of 11 (17.5–24 s); still 30 s. Teaser: the close-up is shot 11. Stills: shot 09 at 4.5 s and shot 11 at 1.3 s. Section 14 |
| The summary and the reasons to believe ran Hear, Hold, Quote. The Quote line read "Services, timeline and retainer in; a price range out." | Both run Hear, Quote, Hold; section 5 ends on Keep, as before. The Quote line reads "Services and timeline in; a price range out." Sections 1 and 5 |
| The effects table and the "One mover" test followed the old order. The test noted one exception, in the old shot 10, where a pull-back and a scroll began together | The tab slide is in shots 09, 12 and 13 and the floor tone in shot 11. The exception is removed, because that overlap is no longer in the film. Sections 11.2 and 17 |
| Decision D7 said a 45 s version would drop shots 08, 10 and 13. Those three shots were 10 s together | It says a 50 s version would drop shots 08, 11 and 13; the close-up is now shot 11. Section 18 |
| The brief quoted the two margin-card figures as `+$600 ARR` and `Conceded $3,500` | It quotes them as the application prints them, `+ $600 ARR` and `Conceded -$3,500`, wherever it quotes the panel. Amounts in running prose keep their form. Section 6, shots 10 and 11 |
| Shot 06 named `STATUS` in `ui/notch.py` as the source of the idle wording | The name in the code is `STATE_VIEWS`. Shot 06 |
| Shot 07's motion line had a header waveform that is tall while the transcript types | The application's panel has no waveform, so the phrase is removed. The waveforms that remain are the caller's, in shots 01, 02 and 14. Shot 07 |
| Section 19 named the two close-ups as shots 08 and 10 | Since D10 they are shots 08 and 11. Section 19 |
| The effects table put the odometer in shots 09, 10 and 11. The Hold close-up has no rolling figure, as shot 10 then or as shot 11 now | The row names shots 09 and 10, where the range and the live price roll. Section 11.2 |
| Section 15 said that Reviews 1 and 2 are requested with this document | It says that Review 2 was given on 2026-11-28, and that Review 1 was not asked for separately and stays open. Section 15 |
| Layout T3 said the card fills 70–80% of the frame's width at 1.7–2.0×. The two figures disagreed: a card that spans the panel is 884 px wide, so 70–80% needs 1.52–1.74×, and shot 08's 1.8× gives 83% | The width figure is 78–92%, which is what 1.7–2.0× gives. The scales stay, because shot 08's 55 px cue is built on 1.8×, and because at 2.0× text set 12 px or more inside the card is still 100 px from the frame's edge (section 17). Section 9.3 |
| Section 9.2 had no row for the panel's labels in JetBrains Mono. Its one mono row is the eyebrow's: 22–23 px, uppercase, tracking 0.16em. Shot 07's still sets five kinds of label in JetBrains Mono 500 at 17 px | A row `Panel labels` states them as built: the header badge, the target badge, the timer, the cue's caption and the card captions, with the case and tracking of each. It is a new row and not a wider eyebrow row, because size, case and tracking all differ. Section 9.2 |
| The accent rule read "at most one emerald focal point per frame. If two things are emerald, one of them is wrong". Shot 07's still has six emerald areas: the cue's `$18,500`, the eyebrow, the progress bar, two badges and the status dot | The focal point is the one place where emerald is meant to draw the eye, in shots 07 and 08 the cue's `$18,500`; the other five are accents. The limit is on text: an accent is set at 23 px or less, and a focal point that is text is set larger. Emerald light is not counted. The rule changed and not the still, because both badges are emerald in the application (`ui/notch.py`, `ui/tabs.py`) and the eyebrow and the bar are the caption column kept from the rough cut (section 19). Shapes have no size limit yet: the margin bar and the lever ticks of shots 10 and 11 are not built. Sections 9.1 and 17 |
| The palette had no color for text on a white fill. Shot 07's still sets the logo letter and the label of `Negotiate & Estimate` in `#000000` | A row `Text on white` adds `#000000`. The still was right and the palette short, because it is the application's `ON_PRIMARY` in `ui/theme.py`, used there for the same two things (`#Glyph` and the primary button). Section 9.1 |
| Section 9.2 gave panel text as 17–31 px without saying how the 17 px is measured. Under the tilt, five texts set at 17 px are 16.6–16.9 px on screen in shot 07 | The 17 px floor is a font size as set, read the same way as the 28 px rule (D11), because a set size is the same in every shot and can be read from the code, while the size on screen changes with the tilt and the camera. The five texts pass. Sections 9.2 and 17 |
| Section 9.2 had no row for supers. Layout T3 has "one short super, bottom left", and shots 08 and 11 each name one | A row `Super (close-ups)` states shot 08's as built: Inter 400 at 36 px with the supporting line's tracking, in `#ffffff`, one line, 100 px from the left and the bottom edge. It is a row of its own and not the supporting line's, because that line is muted grey in the caption column and one line here is the limit. "Your floor holds." in shot 11 fits the row; the teaser's three supers are not named yet. Section 9.2 |
| Section 9.4 said other cards "drop to 55% opacity"; section 10.3 said everything outside the card "dims to 55%" | Both say 55% brightness, which is what shot 08's still does, because the panel dims with its cards, and at 55% opacity the background would show through it. Sections 9.4 and 10.3 |
| Section 10.3 did not say where the push-in's 6 px blur is measured | In the 1080p frame, after the camera's scale: 3.33 px of the panel at 1.8×. The blur is the camera's and not the interface's, so it is measured where the viewer sees it, and every close-up and the background behind it are then equally soft. Section 10.3 |
| The brief had no ground behind a super. Shot 08's still has one, because the blurred transcript crossed the super's line | A super has no box. Only where text or another readable part of the picture would cross its line, the frame's ground color `#09090b` comes up behind it, to 80%. It is the palette's ground and not a new color, so it reads as the frame darkening and not as a plate. The super's contrast in shot 08 is 17.6:1. Section 9.2 |
| Section 9.1 limited borders to 1 px "at 1080p". At 1.8× the panel's hairlines are 1.8 px on screen | The 1 px is the width as set, before the camera's scale, read the same way as the font sizes (D11 and the 17 px floor), because a set width is the same in every shot and can be read from the code. Section 17 has no border test and is unchanged. Section 9.1 |
| The row above on the super's ground gives 80% and 17.6:1. Those are shot 08's still before it was final | The row is not edited. The final still has the ground at 90%, because at 80% the blurred `Client:` showed as a smudge under the super's first two words, and the super's contrast is 18.9:1. The paragraph in section 9.2 gives the final values. Section 9.2 |
| Section 9.1's list of emerald accents left out the `High Power` badge, which shot 08 shows in emerald text | The list names it. It is Inter 600 at 17 px, under the 23 px limit, and it is emerald because the application sets a high leverage in emerald (`_leverage_tone` in `ui/tabs.py`). Section 17's accent row states the limit and names no accents, so it is unchanged. Section 9.1 |
| Sections 9.4 and 10.3 said one card is the subject and everything outside it blurs and dims. Shot 08 keeps two cards in focus, the cue card and the leverage card beneath it, as its own text says | One card is still the subject, and a card that belongs to it may stay in focus with it. Shot 08 does this, because the leverage badge and its sentence arrive there and the badge is its second look (section 13.3); shot 11 keeps the margin card in focus alone. Sections 9.4 and 10.3 |
| Shots 10 and 11 gave the margin bar a knob, and shot 11 listed it among the things the application draws. The application's bar is a progress bar with a fill and no knob (`ui/tabs.py`, `ui/theme.py`) | The knob is gone. The bar's fill shortens toward the floor in shot 10, and shot 11's first look is the fill left above the floor. A knob would read as a slider to drag, which the application does not have, and section 6 already puts markers on the bar outside the panel. Sections 9.4, 10.1, 10.2, 13.2 (shots 10 and 11) and 13.3 |
| Section 9.1 kept amber to the first eight seconds, with the `MUTED` badge as the one exception. The application also prints `-$4,500` (maximum concession) and `-$3,500` (conceded) in amber | They are not a second exception: the film sets both in the body text color, `#e5e1e4`, with the application's labels and figures. The `MUTED` badge's amber is the state it shows; here amber is emphasis, which is the film's to choose, and in shot 11 it would pull the eye from the floor. Section 9.1 |
| Shot 10 called `+ $600 ARR` a badge that pops | It is plain emerald text in the application, with no fill and no border, so the brief says so, and it rises in with `ease.enter` over 400 ms as text does (section 10.1) and not with `spring.pop`. The `Panel labels` row takes in the tab's readouts, which the still sets the same way, in JetBrains Mono 500 at 17 px. Shot 10 and section 9.2 |
| The brief did not say that the live price is larger in the film than in the application, which sets it at the size of its label | It is set in Inter 600 at 31 px, the top of the interface row, because it is the figure shots 10 and 11 are read by and the 28 px rule asks for it; the figure and its label are the application's. Section 9.4 |
| Shot 10 has "tick draws, row tints emerald". The application's levers are untinted rows in one card, and a ticked box is filled with emerald and has no tick | The film keeps three separate cards, the emerald tint and the drawn tick, and section 9.4 says they are the film's emphasis: the box is still a tick box that is ticked, so what the control is and does is unchanged. Section 9.4 |
| Shot 11 put the marker line "at the left end of the bar" and the bracket "over the remaining emerald span", both outside the card, and drew the marker upward. Outside the card nothing can reach the bar: a line to it would cross `$18,500` or `Live quoted` | Both annotations sit under the card, in line with the bar: the marker drops from the card's lower edge beneath the bar's left end, and the bracket is as wide as the fill and directly beneath it. The marker draws downward. Under and not over, because the card's lower edge is 170 px from the bar and its upper edge 278 px, and the reading then runs down from the fill to the figure to the super. Section 6 says what "outside the panel" means in a close-up. Section 6 and shot 11 |
| A note for the still said the `FLOOR $14,000` label is about 120 px from the frame's edge and must not be centred on its marker. The brief had no rule | Both labels are left-aligned just right of the marker line, from x 140, and never centred on it, because the bar's left end is 126 px from the frame's edge as measured and a centred label wider than 52 px would leave the 100 px safe area. Shot 11 |
| Section 17's safe-area test did not say whether it binds text that is out of focus. At 2.0× the title and the levers heading of shot 11 begin at x 76, and shot 08's tabs and transcript are cut by the frame | Key text is the film's own text and interface text in focus. Text a close-up leaves out of focus is texture and may run to the edge or be cut by it, because the margin protects reading and blurred text is not there to be read. Shots 08 and 11 pass as built. Section 17 |
| The ground of section 9.2 was written for the super alone. In shot 11 the blurred levers heading lies under the card, where the annotations' labels go | A label under a card in focus has the same ground and no box, and the ground reaches its 90% at the top of the highest label, because a blurred word behind a label is the fault the ground was made for in shot 08. In shot 11 that is y 800, not the super's y 937. Section 9.2 |
| The last row of this table says six strings are open as decision D13, and the State row and section 18 said one decision was open | The last row is not edited. The owner settled D13 on 2026-11-28 by accepting the recommendation: the film shows the application's text. The State row, the version line and section 18 say so, and no decision is open. The three rows below say what changed in the film's text. Top table and section 18 |
| Section 12 shortened the cue to end "API integrations first." and the leverage sentence to begin "Firm 6-week launch." | Decision D13. Both are the application's in full: the cue ends "first before finalizing scoping." and the leverage sentence begins "Client has firm 6-week launch." (`DEMO_CUE` and `DEMO_LEVERAGE` in `ui/tabs.py`). The claims register has a row for them, as sample data. Sections 6 and 12, shots 07 and 08 |
| Shot 12 had "a short form already filled" and named only its expected value. Section 6 did not list the form's strings | Decision D13. The form is shown as the application fills it, with its five values, among them `75% - In Negotiation` and `Send SOW with $18.5k Anchor`. The next action names $18.5k beside a $15,000 deal, so it stays form texture under 28 px and the film makes no claim of it; the shot is read by the save button and the toast. Section 6 also says that a listening session starts with that field empty. Section 6 and shot 12 |
| The brief wrote the header badge as `LISTENING` and the tab as `Negotiation`, where the application has `● Listening` and `Negotiation •`, without saying what kind of change each is | Decision D13 keeps both. The badge is setting: capitals, with the `●` drawn as a dot. The tab is not setting, because a glyph is left out, so it is recorded as a removal: the dot carries no state in the application, and in the film it would read as a notification. Section 9.4 |
| Three rows of the version 1.1 list above carry wording that is no longer current | They are not edited here. In the shot 06 row, `STATUS` is superseded by `STATE_VIEWS`. In the shot 10 row, `Conceded $3,500` is superseded by `Conceded -$3,500`, and the shot it calls 10 is now shot 11. The last row read "Open as decision D10" in version 1.1 and was reworded on 2026-11-28, when D10 was settled; its "to be written" is done by this version, and D10 also reached sections 1, 5, 11.2, 17 and 18 |
| Six more strings differ between the brief and the application | Not changed in version 1.2. Open as decision D13 (section 18) |
| Shot 11's two annotation labels had no size, case or color: section 9.2 had a row for supers and none for them. Shot 11 gave their rows as "from y 800" and "ending at y 890" with the super's line 47 px below, and the row above on the labels' ground gives y 800 as the top of the highest label. The still set `$1,000` at 36 px, where the camera draws the card's figures at 54 px, its live price at 62 px and `+ $600 ARR` at 34 px | A row `Annotation labels (close-ups)` and a paragraph under the table state them. `$1,000` is Inter 600 at 56 px in emerald and "above your floor" Inter 500 at 28 px in white, lower case, on one baseline; `FLOOR $14,000` is in the eyebrow's setting at 23 px, uppercase, muted. The amount grows from 36 px because it is the shot's second look and was the smallest figure in the frame: at 56 px it stands with the card's figures, under the live price, and matches the cue's `$18,500` in shot 08. The words keep 28 px, the least for text to be read (D11). `$1,000` is named as shot 11's emerald focal point, one place with the fill and the bracket; `+ $600 ARR` is smaller as set and on screen. The tag stays at 23 px as a label that need not be read, because the marker, the words, the super and the card's `AGENCY FLOOR $14,000` carry the floor. The rows are given by baselines, y 841 and y 890: the digits begin at y 800, the `$` rises to about y 793, which is where the ground is whole, and not y 800; the tag's ink is y 869–893, so the super's line is 47 px under its baseline and 43 px under its ink. The earlier rows are not edited. Sections 9.2 and 13.2 (shot 11) |
| Since D13 the cue is the application's 20 words, which the reading rule would hold for 6.5 s. Shots 07 and 08 hold it whole for 4.1 s (from 3.86 s of shot 07 to 0:26.0) and show it for 5.4 s from its first word. Shot 07 still had "3.6–4.4 s hold", which the longer cue no longer reaches by 3.6 s | No shot time is moved. The reading rule binds text the viewer must read, and the cue is held to it in part: its first sentence, "A six-week MVP is completely achievable at $18,500.", 8 words, needs 2.9 s and is held 4.7 s. It is the must-read part because it answers the client's two questions, ends on the emerald focal point and is the one shot 14's answer comes from; the second sentence is shown whole because the words are the application's, and the film does not rely on it. The words are not cut (D13), the cue cannot start before the client's sentence is typed without showing a response time (section 6), and the missing 2.4 s would have to come out of another shot of a 60 s film. The animatic is the test. Shot 07's hold is 3.9–4.4 s; at 3.8 s, the still's time, the last word is 99.7% of the way in, so the still is right with the cue whole. Sections 10.5, 13.2 (shot 07) and 17 |
| Shot 11's positions for the 56 px amount were scaled from the 36 px still: the `$` to "about y 793", the comma to "about y 851", the first ink at x 141. The bracket was given as x 126–497 without saying whether that is the line or its ink, and the row above on the annotation labels has the ground whole from about y 793 | The still was built at 56 px and measured, and shot 11 gives what it has. The amount's line is ink x 142–543, y 794–851 on the baseline y 841: the `$` rises to y 794, 22 px clear of the bracket, the comma reaches y 851, the words begin at x 330, and the line ends 47 px past the bracket. The tag is ink x 142–361, y 869–893, 17 px clear of the comma. Both labels' first ink is at x 142; their text still begins at x 140. The ground is whole from y 794. The marker and the bracket are given by where they stand, because the bracket is defined by the marker and the fill's end, which it joins, and those do not change with how a line is drawn: x 126 to x 497. Their ink is stated beside it: the marker x 126–127, y 754–889, the bracket x 128–496, y 770–771. No size, color or rule changes, and the earlier rows are not edited. Section 13.2 (shot 11) |
| Sections 9.1 and 17 named an emerald focal point for shots 07 and 08 only, though section 9.2 names `$1,000` as shot 11's. Section 9.2's paragraph on the annotation labels gave the cue's `$18,500` in shot 08 as 55 px on screen | Both name shot 11's focal point as section 9.2 has it: `$1,000`, one place with the bar's fill, which it measures, and the bracket that joins the two. The final still has emerald only there and in `+ $600 ARR`, which section 9.1 lists among the accents: 17 px as set, under the 23 px limit, and `$1,000` at 56 px is set larger. No focal point is named for a shot without a finished still: each is named when its still is made, and until then the limit on other emerald text binds it. The rule itself is unchanged. In section 9.2 the cue's figure is 55.8 px, as shot 08's still draws it (31 px at 1.8×). Sections 9.1, 9.2 and 17 |
| Shot 08's text line gave the cue as "55 px on screen", and the row above on layout T3 speaks of shot 08's 55 px cue | The still draws it at 55.8 px, 31 px at 1.8×, and shot 08 says so. The T3 row is not edited. Section 13.2 (shot 08) |
| The stills row had shot 07 "at 3.8 s", and the row above on the cue's reading time says the still is right at 3.8 s because the last word is 99.7% of the way in. Since that item the cue is whole from 3.86 s and shot 07's hold is 3.9–4.4 s, so 3.8 s is outside the hold | The still is shot 07 at 4.0 s. A still is rendered from the film's source, so it is taken inside a hold, where nothing is arriving, as the other three are. 4.0 s and not 3.9 s, because the cue is then whole even if a word's rise takes the 500 ms that `ease.enter` allows, and the camera does not move until 4.4 s. The picture is the same: the timer reads `00:05` from 0:21.8 to 0:22.8. The earlier row is not edited. Section 14 |
| The brief had no rule for the room of the leverage sentence. In full (D13) it is one line in shot 08 and fits with about 7 px to spare, in the panel, beyond the card's gap before `Open Matrix` | It is one line with at least the card's 20 px gap before `Open Matrix`. If it does not fit, it wraps at a word space and the card grows by that line; it is never made smaller, tightened, cut or run under the button. Wrapping gives way and not the words or the size, because the words are the application's, the size is the same in every shot, and the application's own label wraps. Section 9.4 and shot 08 |
| The application's cue has curly quotation marks and a straight apostrophe in "Let's". The stills set the apostrophe curly, and the brief did not say whether that is setting or a changed string | It is setting, the third case beside the badge and the tab: the word and the mark are the application's and only the mark's form changes, to go with the application's own quotation marks, since a straight tick between curly quotes would read as the film's fault in a 55.8 px close-up. The rule covers the form of apostrophes and quotation marks only; no character is added or left out. The claims register says so in the cue's row. Sections 6 and 9.4 |
| Shot 08's motion line started the underline under `$18,500` at 1.3 s and the hold at 1.5 s, and gave the underline no duration, easing or direction. No token of section 10.2 named a line that draws. Shot 08's still, at 1.5 s, shows the line whole and took 200 ms for it | The underline draws left to right, from the `$` to the last `0`, over 150 ms with `linear`, and is whole at 1.45 s. Its start stays at 1.3 s, as the leverage sentence's rise settles. `linear` and no new token, because a draw moves nothing: the line stands where it will stay and more of it is shown at a steady rate, as typing and the progress bar are, so "never for position" holds. `ease.enter` would show more than half the line in its first frame and its 400–500 ms would end after 1.5 s; `spring.pop` takes 350 ms and would bounce past the figure. 150 ms is in the micro band, and not 200 ms, because the line is then whole three frames before the hold, and the poster still at 1.5 s (section 14) is a frame in which nothing is arriving, as the row above on shot 07's still asks. The still's picture is unchanged, since the line is whole in it either way. The `linear` row and the micro band name the underline, and a paragraph under the tables of section 10.2 gives the reason; no other line or tick that draws is set by it. Sections 10.2 and 13.2 (shot 08) |
| Shot 11's motion line had the bracket and its figure "rise in" at 1.1 s with no duration or easing, and the hold from 1.3 s. A rise is text arriving, which `ease.enter` gives 400–500 ms (section 10.2), so it ended at 1.5–1.6 s, inside that hold. The stills row took shot 11 at 1.3 s, and the row above on the cut-downs has the same time | The bracket and its figure rise in together with `ease.enter` over 400 ms, from 1.1 s, and are whole at 1.5 s. The hold is 1.5–2.4 s and the still is shot 11 at 2.0 s. The hold and the still move, and not the rise: a rise that ended by 1.3 s would last 200 ms, which `ease.enter` does not allow, or begin at 0.9 s with the marker, and the bracket is measured from the marker, so the marker goes first. The start stays at 1.1 s, 100 ms before the marker is whole, which is the overlap section 10.1 asks for. 400 ms and not 500 ms, as for `+ $600 ARR` in shot 10, because the figure is read only until the fade at 2.4 s. The still is at 2.0 s and not 1.5 s, as shot 07's is at 4.0 s: the figure is whole then even if a rise took 500 ms, and 2.0 s is 0.4 s after that and 0.4 s before the fade. The still's picture is unchanged, since everything in it is whole at both times. Reading time, as counted by section 10.5: the figure is whole from 1.5 s to 2.4 s, 0.9 s. The amount `$1,000`, the focal point, is one word, 0.8 s, and has it. The line's four words ask 1.7 s, and the shot has 1.6 s between the end of the push-in and the fade, so no order of arrivals gives it; the old line gave 1.1 s at most. Whether the line is held to the rule in part, as the cue is, or the shot is timed again is not settled by this row. The tag and the pulse have no times of their own yet and are over by the hold, now 1.5 s; the super's arrival is not set here. The earlier row is not edited. Sections 13.2 (shot 11) and 14 |
| The row above on shot 08's underline set that one line and said that no other line or tick that draws was set. Shot 07's eyebrow line had "draws" with no time or easing; shot 11's floor marker and shot 14's hairline of light had 300 ms and no easing. Section 10.2's `linear` row and micro band named the underline alone | One rule for a line that draws, in section 10.2's paragraph, which now covers the four lines the shots name. Every one draws with `linear`, for the reason given for the underline: a draw moves nothing, and `ease.enter` would show nearly half the line in its first frame at 300 ms and more than half at 150 ms. The time is one of two: 150 ms, in the micro band, for a line that marks the text it stands by (the eyebrow's line, the underline), and 300 ms, in the small band, for a line that leads the eye from one thing to another (the marker, the hairline), so that the eye can follow it. A line by text draws left to right; a line that leads draws from the thing it comes from to the thing it points at. Two times and not a speed, because the bands are how the brief gives time, and the 300 ms that two shots already had fit the second. So the eyebrow's line draws left to right in 150 ms from 0.8 s and is whole at 0.95 s; the marker keeps its 300 ms, downward, and is whole at 1.2 s, which is what the figure's start at 1.1 s was counted from; the hairline keeps its 300 ms, from the pill to the caret, 1.9–2.2 s, and its "runs" is now "draws". No hold or still moves: each line is whole before its shot's hold (3.9 s, 1.5 s and 3.8 s), and the stills of shots 07 and 11 are at 4.0 s and 2.0 s. What is said of shot 08's underline is unchanged. The ticks that draw (shots 10, 12 and 14) are not set here, and section 10.2 still names ticks under `spring.pop` and under the micro band. The earlier row is not edited. Sections 10.2 and 13.2 (shots 07, 11 and 14) |
| Section 10.2 named ticks twice: under `spring.pop` (350 ms, with a bounce) and as "tick draw" in the micro band (100–200 ms), and its paragraph on lines that draw left the ticks out. No shot has a tick that pops: shot 09 had "tick", shot 10 "tick draws", shot 12 "a tick that draws itself" and shot 14 "a small emerald tick draws", none with a time or an easing. Shot 12's tick had no start, and shot 14's started at 3.7 s with the hold at 3.8 s | A tick is a line that draws, with a corner in it, and takes the rule of section 10.2's paragraph: it marks the text it stands by, so it has `linear` and 150 ms, drawn as a hand makes it, from the upper end of the short leg down to the corner and up the long leg, at one rate. It does not pop, because a bounce would carry the long leg past its tip and back, which in a small mark reads as a tremble, and because a tick is a stroke that is written and not an object that arrives whole (section 10.1). The `spring.pop` row reads "Pill drop at 0:08; badges"; the micro band's "tick draw" was right and is kept. Shot 09's "tick" is a mark and not a sound: it is in the motion line beside "chip tints", as shot 10 has "tick draws, row tints", the shot's sound line calls a press a click, and the application's services are tick boxes (`ui/tabs.py`). Each chip's and each lever's tick draws from its press: it is whole at 1.75 s and 2.55 s in shot 09, before the hold at 3.8 s and the still at 4.5 s, and at 1.65 s, 2.95 s and 4.25 s in shot 10, before the camera moves at 4.5 s. In shot 12 the toast's tick draws from 2.5 s, 100 ms before the toast settles, which is the overlap section 10.1 asks for, and is whole at 2.65 s; sooner, it would draw on a toast in mid-rise and on top of the line that brightens at 2.4 s. In shot 14 the tick keeps its 3.7 s, a beat of 100 ms after the last letter is typed, and is whole at 3.85 s. In both the hold gives and not the tick, so that one time serves every tick and each keeps its place in its shot: shot 12's hold is 2.7–4.0 s and shot 14's 3.9–6.0 s, each three frames after its tick, as in shot 08. Neither shot is among section 14's stills, the time from the toast's rise and from the typed answer to the end of each shot is unchanged, and a still of shot 14 at 4.0 s is inside its hold. In shot 12, "a tick that draws itself, then" the toast's text is read as their order in the toast; the text's own arrival is not set here. The earlier rows are not edited. Sections 10.2 and 13.2 (shots 09, 10, 12 and 14) |
| The brief gave shot 06's desktop no sizes, positions, type or colors. Layout T4 was a diagram, with the call window high under the menu bar; section 9.4 had one line on the call window; shot 06 had "camera pull-back to 0.7×" without saying what is scaled. The first step of shot 06's still chose them: the desktop at full size and the panel to be drawn at 0.7; a 32 px menu bar carrying bars for words; a call window of 1024×768 at x 100, y 208, with two 480×420 tiles at its foot and an empty band of about 280 px over them; marks in Inter 600 at 36 px in the body color | Judged against sections 9.1–9.4 and written into section 9.3. What stands: 0.7× is the scale of the pill and the panel alone and the desktop is given at full size in px of the frame, because one scale for both would give each measure two values; the 32 px menu bar and its bars, because a word there is a system's or an application's name and would be under 28 px; the window's left edge at x 100, its strip and dots, the tiles' height, the discs, the palette's colors, and the marks at 36 px, which are text to be read and have a row in section 9.2. What changes: the window is 912×512 at x 100, y 464, and its tiles are 420×420 at x 124 and x 568, y 532, with 24 px on every side. The empty band goes, because a band left empty inside a window reads as something missing while empty ground over it is a desktop, and because the window has the panel's color, so the panel stands mostly on the ground and crosses the window with its last 172 px. The tiles are narrower because the panel's left edge, x 631, left an 11 px sliver of the `You` tile, which began at x 620; it now crosses that tile 63 px in. The marks are muted `#a3a3a3` (6.7:1) and not the body color (13.1:1), because the desktop is the shot's context and the pill and the panel its subject. New: at 0.7× the pill is 224×42 at x 848, y 48 and the panel 658×588 at x 631, y 48, flat, hung from the top as in the application; no text of the pill or the panel is text the viewer must read in shot 06, though the set sizes and both floors hold, and the shot is read by the caption and the marks. T4's diagram shows the window lower. Not set: the caption's place at the right. Sections 9.2, 9.3, 9.4, 13.2 (shot 06) and 17 |
