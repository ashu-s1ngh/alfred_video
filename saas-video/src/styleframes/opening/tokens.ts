import {C} from '../../theme';

// The film's opening, shots 01 to 03 (0:00-0:08): layout T1, centered type,
// in the amber act. The brief sets the words, the hero line's row and the
// label's row of its type table (section 9.2), the amber (9.1) and the
// block's center, y 520 (9.3). Every other measure here is the still's, most
// of them the rough cut's opening (src/Hook.tsx), in px of the 1080p frame.

/** The ground under the opening (shot 01: "one amber light, upper right"). */
export const OPENING_GROUND = {
  // The film's frame at shot 02's 2.5 s (0:05.5 at 30 fps): the grid's drift.
  drift: 165,
  // The palette's amber. The rough cut's light is `#f59e0b`, which the
  // palette does not have.
  mood: C.amber,
  // The right end of the path the rough cut's first light drifts on (x 960 ±
  // 420), at that path's middle height. Its size (1500 px across) and its
  // strength (13%) are that light's, as Ground draws it.
  moodAt: {x: 960 + 420, y: 180},
  // One light: neither the blue one nor the white one of the later acts.
  moodAlone: true,
} as const;

/** The line the block of label and question is centered on (layout T1). */
export const OPENING_CENTER = {x: 960, y: 520};

/** The row over the question: a dot, the label and the waveform, centered as one. */
export const CALL_LABEL = {
  /** The row's height: the waveform's when it speaks, in the rough cut. */
  h: 30,
  /** Between the dot and the label, and between the label and the waveform. */
  gap: 16,
  dot: {
    size: 11,
    color: C.amber,
    // A still shows a dot at the top of its pulse, as the panel's is shown.
    glow: 16,
  },
  // Section 9.2, `Eyebrow and labels`: JetBrains Mono 500, 22-23 px,
  // uppercase, tracking 0.16em. 23 px, as the eyebrow and shot 11's tag are
  // built; muted, as the rough cut's label is.
  type: {size: 23, weight: 500, tracking: '0.16em', color: C.muted},
  // The rough cut's sixteen bars with nothing spoken: each as high as it is
  // wide, at the strength its least height has there (0.45 + 0.55 x 0.12).
  wave: {bars: 16, bar: 4, gap: 4, color: C.amber, opacity: 0.516},
} as const;

/** The question (section 9.2, `Hero line (centered)`: Inter 700, 120-132 px, -0.045em, two lines). */
export const QUESTION = {
  /** From the label's row down to the first line's box. */
  gap: 36,
  // 132 px is shot 01's. The lines are 140 px apart: the rough cut's 1.06,
  // to the whole pixel.
  type: {size: 132, weight: 700, lineHeight: 140, tracking: '-0.045em', color: C.strong},
} as const;
