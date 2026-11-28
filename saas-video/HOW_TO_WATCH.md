# How to watch the ALFRED video

For anyone who wants to see the video, and for developers who want to preview it while editing. Checked on 2026-11-28 (macOS, Node 26, npm 11): install, render, Studio and a single still all worked as written here.

## What there is to watch

| Video | State | Where |
| :--- | :--- | :--- |
| Rough cut v0.1: 39 s, 1920×1080, 30 fps, with sound | Built | Rendered on your machine to `out/alfred-promo.mp4` |
| Launch film: 60 s, 60 fps | Planned only, nothing to watch yet | [`CREATIVE_BRIEF_AND_STORYBOARD.md`](CREATIVE_BRIEF_AND_STORYBOARD.md) |

The video file is not stored in Git (`out/` is ignored), so every fresh checkout has to render it once.

## Before you start

- Node.js 20.19+, 22.13+ or 24+ (`node -v`). Nothing else: no ffmpeg, no Python, no API keys.
- A network connection. The install downloads packages, the first render downloads a headless browser, and the fonts load from Google Fonts on every render and preview.
- Run every command from the `saas-video/` folder.

## To just watch it

```console
cd saas-video
npm i              # once per checkout
npm run render     # about a minute; writes out/alfred-promo.mp4
open out/alfred-promo.mp4          # macOS
```

On Windows use `start out\alfred-promo.mp4`, on Linux `xdg-open out/alfred-promo.mp4`, or open the file in any player or browser. Watch it with the sound on at least once: music and click sounds are part of the cut.

## To preview while developing

```console
npm run dev        # Remotion Studio at http://localhost:3000
```

- Pick the `AlfredPromo` composition on the left.
- Space plays and pauses; the left and right arrows step one frame; drag the timeline to scrub. Press `?` for the full shortcut list.
- Saving a file under `src/` reloads the preview. Nothing needs to be rendered to see a change.
- Setting `audio` to `false` in the Props panel on the right switches the sound off.
- Stop the Studio with Ctrl+C in its terminal.

## To check one frame or a silent copy

```console
npx remotion still AlfredPromo out/frame.jpg --frame=320
npx remotion render AlfredPromo out/silent.mp4 --props='{"audio":false}' --jpeg-quality=95 --crf=16
```

A frame number is seconds × 30. Where each beat starts:

| Beat | Seconds | First frame |
| :--- | ---: | ---: |
| Hook | 0 | 0 |
| Reveal | 3.5 | 112 |
| Live copilot | 7 | 206 |
| Negotiation | 15 | 450 |
| Smart quoter | 22.5 | 680 |
| Deals | 29 | 880 |
| End card | 34.5 | 1040 |

The video has 1,170 frames, numbered 0 to 1169, so the last one is `--frame=1169`. Exact timings are in `src/timeline.ts`.

## What to keep in mind while watching

- This is a rough cut, not for publishing. The music licence is unconfirmed.
- It departs from the real application in known ways (a deal list the app does not have, the idle pill label, numbers that do not add up as a story). They are listed as findings F1–F16 in [`TODO_CHECKLIST.md`](TODO_CHECKLIST.md); report anything not on that list.

## If something goes wrong

| Symptom | Fix |
| :--- | :--- |
| `npm i` complains about the engine | Update Node to a version listed above |
| `out/alfred-promo.mp4` is missing | Run `npm run render`; the file is never in Git |
| The render fails at the start, or text appears in a fallback font | Check the network: the fonts and the first-run browser download need it |
| Port 3000 is taken | `npx remotion studio --port=3001` |
| `npm run lint` fails after experiments | Delete scratch files; `tsc` checks the whole folder |
