import {C} from '../../theme';

// The film's opening, shots 01 to 03 (0:00-0:08): layout T1, centered type,
// in the amber act, and what shot 14, which repeats its frame, adds to it:
// its grid's drift, its answer's color and the pill. The brief sets the words, the hero line's row and the
// label's row of its type table (section 9.2), the amber (9.1), the
// block's center, y 520, and the `You:` row under the block (9.3). Every
// other measure here is the still's, most of them the rough cut's opening
// (src/Hook.tsx), in px of the 1080p frame.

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

/** The grid's drift in shot 03's still: the film's frame at that shot's 1.0 s (0:07.0 at 30 fps). */
export const OPENING_DRIFT_SHOT03 = 210;

/** The grid's drift in shot 14's still: the film's frame at that shot's 4.0 s (0:52.0 at 30 fps). */
export const OPENING_DRIFT_SHOT14 = 1560;

/** The line the block of label and question is centered on (layout T1). */
export const OPENING_CENTER = {x: 960, y: 520};

/**
 * The pill at rest in layout T1 (sections 9.1 and 9.3), at the film's full
 * scale: a capsule whose ends are half circles, opaque, with a closed 1 px
 * line of the stronger hairline inside its box. Its box is x 800-1120,
 * y 236-296. The rough cut's shadow, glow and inner top line are not the
 * film's.
 */
export const PILL = {
  x: OPENING_CENTER.x,
  top: 236,
  w: 320,
  h: 60,
  radius: 30,
  fill: C.pill,
  line: C.lineStrong,
} as const;

/** The row over the question: a dot, the label and the waveform, centered as one. */
export const CALL_LABEL = {
  /** The row's height: the waveform's when it speaks, in the rough cut. */
  h: 30,
  /** Between the dot and the label, and between the label and the waveform. */
  gap: 16,
  /** The row's color in the amber act: the dot's, its glow's and the waveform's bars'. */
  color: C.amber,
  dot: {
    size: 11,
    // A still shows a dot at the top of its pulse, as the panel's is shown.
    glow: 16,
  },
  // Section 9.2, `Eyebrow and labels`: JetBrains Mono 500, 22-23 px,
  // uppercase, tracking 0.16em. 23 px, as the eyebrow and shot 11's tag are
  // built; muted, as the rough cut's label is.
  type: {size: 23, weight: 500, tracking: '0.16em', color: C.muted},
  // The rough cut's sixteen bars with nothing spoken: each as high as it is
  // wide, at the strength its least height has there (0.45 + 0.55 x 0.12).
  wave: {bars: 16, bar: 4, gap: 4, opacity: 0.516},
} as const;

/** The question (section 9.2, `Hero line (centered)`: Inter 700, 120-132 px, -0.045em, two lines). */
export const QUESTION = {
  /** From the label's row down to the first line's box. */
  gap: 36,
  // 132 px is shot 01's. The lines are 140 px apart: the rough cut's 1.06,
  // to the whole pixel.
  type: {size: 132, weight: 700, lineHeight: 140, tracking: '-0.045em', color: C.strong},
} as const;

/**
 * What stands behind shot 03's line (sections 9.3 and 9.5; shot 03's Seen
 * and Motion lines): at 30% of its full strength over what is behind it,
 * and blurred by 6 px, the blur's standard deviation as CSS has it. The
 * ground is none of it, and the `You:` row is none of it.
 */
export const BEHIND_LINE = {strength: 0.3, blur: 6} as const;

/**
 * Shot 03's line (section 9.2, `Hero line (centered)`: Inter 700, 120-132 px,
 * -0.045em), on one line. Its place and its box are the brief's (section
 * 9.3): it stands in front of the block and is no part of it, placed in the
 * frame by its box and not by its ink, as the block is.
 */
export const COST_LINE = {
  /**
   * The center of its box: x 960, and y 553, the middle of the question's
   * two lines (y 413-693), not the block's y 520 or the frame's 540.
   */
  at: {x: OPENING_CENTER.x, y: 553},
  // 120 px is shot 03's. Its box is 128 px high, y 489-617: the question's
  // 140 to 132 would be 127.3 px here, and an even height puts the box's
  // edges and its center on whole pixels. One line, so the height sets
  // nothing else.
  type: {size: 120, weight: 700, lineHeight: 128, tracking: '-0.045em', color: C.strong},
} as const;

/**
 * The row under the block (section 9.3, the `You:` row): `You:`, the caret
 * and the counter chip, centered as one row on x 960. It is placed in the
 * frame and is no part of the block, which does not move when it arrives:
 * y 749-805, 56 px under the question's box, its middle line y 777.
 */
export const YOU_ROW = {
  x: OPENING_CENTER.x,
  y: 749,
  /** The type's line, and the most the chip may have. */
  h: 56,
  // Section 9.2, `Supporting line`: Inter 400 at 36 px, tracking -0.015em;
  // muted, as section 9.3 has it.
  type: {size: 36, weight: 400, tracking: '-0.015em', color: C.muted},
  /**
   * From `You:` to the caret: a word space, to the whole pixel. In shot 14
   * the answer's box begins there, where the caret stood.
   */
  caretGap: 10,
  /** From the caret to the chip: the label row's 16 px and half as much again. */
  chipGap: 24,
  // A bar with square ends, y 757-797, in the question's color.
  caret: {w: 4, h: 40, color: C.strong},
  // Shot 14's answer has the row's type and not its muted: the seller's
  // own speech, in the question's color.
  answerColor: C.strong,
} as const;

/**
 * The tick after shot 14's answer (section 9.3): one stroke of two straight
 * legs that meet at a right angle, each at 45 degrees to the line. `short`
 * and `long` are what each leg runs, across and up or down alike, along the
 * stroke's middle; the stroke's round ends and corner add half its width on
 * every side, so the ink is 30 px by 22 px. Flat, at full strength.
 */
export const TICK = {
  short: 8,
  long: 18,
  stroke: 4,
  color: C.emerald,
  /**
   * From the right edge of the answer's box to the tick's ink: the 16 px
   * from the closing mark's last ink to the tick's first, and what the face
   * leaves after the mark, which is nothing to the pixel: as painted, the
   * box ends where the mark's ink does.
   */
  afterAnswer: 16,
} as const;

/**
 * The counter chip (section 9.3): the film's own, y 753-801, with no dot
 * and no icon. Its width is set and does not follow its text. Its amber has
 * the strengths of the emerald badge (section 9.1): text at 100%, fill at
 * 12%, a 1 px line at 38% inside the box.
 */
export const COUNTER_CHIP = {
  w: 288,
  h: 48,
  radius: 12,
  fill: 'rgba(251,191,36,0.12)',
  line: 'rgba(251,191,36,0.38)',
  // Section 9.2, `Counter (opening)`: JetBrains Mono 500 at 28 px, set as
  // written, with no tracking.
  type: {size: 28, weight: 500, color: C.amber},
} as const;

/**
 * What the three fragments share (section 9.3): an opaque plate in the
 * raised card's color with a closed 1 px line of the stronger hairline
 * inside its box. Section 9.2, `Fragments (opening)`: the words at 22 px,
 * weight 500, muted, set as written, with no tracking; the face is the
 * shape's.
 */
export const FRAGMENT = {
  fill: C.cardRaised,
  line: C.lineStrong,
  type: {size: 22, weight: 500, color: C.muted},
} as const;

/**
 * The tab (section 9.3): 40 px high, its upper corners rounded and its lower
 * ones square, its name 14 px inside the box at either end. `at` is where
 * the centre of its box rests; `turn` is its angle about that centre, in
 * degrees, clockwise on the screen, so a negative one lifts its right end.
 */
export const FRAGMENT_TAB = {
  at: {x: 470, y: 832},
  turn: -3,
  h: 40,
  radius: 10,
  pad: 14,
} as const;

/**
 * A note (section 9.3): a slip of paper with corners of 3 px and its lower
 * right corner cut off by a diagonal that takes `cut` of each of its two
 * edges. Its words are left-aligned on lines 30 px high, 18 px inside the
 * box at the left and right and 16 px at the top and bottom.
 */
export const FRAGMENT_NOTE = {
  radius: 3,
  cut: 14,
  padX: 18,
  padY: 16,
  lineHeight: 30,
} as const;

/** Where the centre of each note's box rests (section 9.3). */
export const FRAGMENT_NOTE_AT = {
  long: {x: 1440, y: 868},
  short: {x: 742, y: 916},
} as const;

/** Each note's turn about that centre, in degrees, clockwise on the screen (section 9.3). */
export const FRAGMENT_NOTE_TURN = {
  long: -5,
  short: 6,
} as const;

/**
 * How strongly a shot shows the fragments, each as a whole, as a share of
 * full strength, which is the plate as it is set above (section 9.3).
 * Shot 02 has the three "soft": at 80%, with no blur. Shot 03 has them at
 * full strength inside the group behind its line, which is at 0.3
 * (`BEHIND_LINE`), so that they end at 30% of full strength and not at a
 * share of shot 02's share.
 */
export const FRAGMENT_STRENGTH = {
  shot02: 0.8,
  shot03: 1,
} as const;
