# ALFRED promo video

A 39-second, 1920×1080, 30 fps product video for ALFRED, built with [Remotion](https://www.remotion.dev). Every frame is React code; nothing here touches the Python app.

## Plan for the full film

The render described below is rough cut v0.1. The plan for the 60-second launch film is in [`CREATIVE_BRIEF_AND_STORYBOARD.md`](CREATIVE_BRIEF_AND_STORYBOARD.md): brief, claims register, script, storyboard, motion and sound direction, production phases. Progress is tracked in [`TODO_CHECKLIST.md`](TODO_CHECKLIST.md). Building it has not started.

## Commands

Step-by-step instructions for watching and previewing are in [`HOW_TO_WATCH.md`](HOW_TO_WATCH.md).

```console
npm i            # install
npm run dev      # open Remotion Studio to preview and scrub
npm run render   # write out/alfred-promo.mp4
npm run lint     # eslint + tsc
npm run styleframes   # write the launch film's stills to out/styleframes/
```

To render without sound: `npx remotion render AlfredPromo out/silent.mp4 --props='{"audio":false}' --jpeg-quality=95 --crf=16`.

## Storyboard

| Seconds | Beat | What happens |
| ---: | :--- | :--- |
| 0–3.5 | Hook | The client asks what it will cost; a silence counter runs |
| 3.5–7 | Reveal | The notch pill drops in over the ALFRED wordmark |
| 7–15 | Live copilot | The pill opens into the panel; the transcript types, the cue appears |
| 15–22.5 | Negotiation | Three trade levers take the price from $18,500 to $15,000, above the $14,000 floor |
| 22.5–29 | Smart quoter | Two services, 4–6 weeks, 3-month retainer: $19,500 – $25,350 |
| 29–34.5 | Deals | The deal is saved to the local database |
| 34.5–39 | End card | The panel folds back into the pill; wordmark and tagline |

## Layout

| File | What it holds |
| :--- | :--- |
| `src/timeline.ts` | Every beat in frames, plus the panel geometry. Change timing here |
| `src/Video.tsx` | The composition: background, hook, brand cards, captions, the tilted stage |
| `src/Notch.tsx` | The pill-to-panel morph, header, tabs and pane transitions |
| `src/panes/` | The three panel pages: copilot, negotiation and quoter, deals |
| `src/Cursor.tsx` | Cursor path and click ripples, in panel coordinates |
| `src/Captions.tsx` | The left-hand headlines and the progress bar |
| `src/Soundtrack.tsx` | Music and sound effects, timed from `timeline.ts` |

## Where the content comes from

Prices, levers and the quote formula are the ones in `core/quoter.py`; labels and demo text follow `ui/tabs.py`; colors follow `ui/theme.py`. Known departures from the application are listed as findings F1–F7 in `TODO_CHECKLIST.md`: among them, the deal list in the Deals pane and its two extra deals are not in the application.

## Sources and credits

- Built following the [Remotion agent skills](https://github.com/remotion-dev/skills) (`remotion-best-practices`) and the storyboard advice in [akcodez/promo-video-skill](https://github.com/akcodez/promo-video-skill).
- Sound effects in `public/audio/*.wav` are from `remotion.media`, as listed in the Remotion skills.
- `public/audio/music.mp3` is `inspired-ambient-141686.mp3` from the promo-video-skill repository. That repository states no license for it; the file name matches a Pixabay track. Confirm the license or replace the file before publishing the video.
- Fonts: Inter and JetBrains Mono, loaded from Google Fonts at render time (needs network).
- Remotion is free for individuals and teams of up to three; larger companies need a [license](https://www.remotion.dev/docs/license).
