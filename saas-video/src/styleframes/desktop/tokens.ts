import {C} from '../../theme';

// The simplified desktop of layout T4 (brief sections 9.3 and 9.4): a thin
// menu bar and a call window with two tiles. The brief gives it no sizes or
// positions; these are the still's. Every measure is in px of the 1080p
// frame as shot 06 has it after its pull-back: the desktop is the film's own
// drawing and this is its full size, while the panel in that frame is drawn
// at 0.7 of its layout (658 x 588 px, top center).

/** The menu bar: a strip across the top of the frame, with a line under it. */
export const MENU_BAR = {
  // Thin: 3% of the frame's height, so the pill can hang under it.
  h: 32,
  // Bars for menu titles (left) and status items (right), not text: the
  // safe area keeps text 100 px from the edge, and a word would be a brand.
  mark: {h: 8, gap: 20, inset: 28},
  /** Widths of the bars from the left edge, in px. */
  left: [12, 44, 32, 40, 36],
  /** Widths of the bars up to the right edge, in px. */
  right: [20, 20, 44],
} as const;

/**
 * The call window. Its left edge is the caption column's of layout T2 (x
 * 100) and its right edge stays left of the panel's (x 1289), so the right
 * of the frame is free for the caption. 1024 x 768, a 4:3 window, down to
 * 104 px over the frame's bottom edge.
 */
export const CALL_WINDOW = {
  x: 100,
  y: 208,
  w: 1024,
  h: 768,
  radius: 24,
  /** The strip at its top, with a line under it. */
  titleH: 44,
  /** The three window buttons, as plain dots: no colors of any system. */
  dot: {size: 12, gap: 8, inset: 20},
} as const;

/**
 * The two tiles, side by side at the foot of the window. The room over them
 * is for the panel, which opens over the window: hung top center under the
 * menu bar it would reach left to x 631 and down to about y 636, so the
 * first tile stays clear of it (27 px) and both marks stay below it.
 */
export const TILE = {
  w: 480,
  h: 420,
  gap: 16,
  /** From the window's sides and bottom edge. */
  inset: 24,
  // The panel's cards have this radius.
  radius: 18,
} as const;

/** The tile of that place in the row (0 is the left one), in the frame. */
export const tileBox = (place: number) => ({
  x: CALL_WINDOW.x + TILE.inset + place * (TILE.w + TILE.gap),
  y: CALL_WINDOW.y + CALL_WINDOW.h - TILE.inset - TILE.h,
  w: TILE.w,
  h: TILE.h,
});

/**
 * A tile's mark: initials on a disc in its middle, where a face would be.
 * The brief's type table has no row for it: the size is the supporting
 * line's, over the 28 px that text to be read needs, in the interface's 600.
 */
export const MARK = {
  disc: 128,
  size: 36,
  weight: 600,
  tracking: '-0.01em',
} as const;

// The palette of section 9.1 and nothing else. The stronger hairline is for
// edges that have the frame's ground behind them, as the panel's edge has.
export const DESKTOP_COLOR = {
  bar: C.panel,
  barLine: C.lineStrong,
  barMark: C.lineStrong,
  window: C.panel,
  windowLine: C.lineStrong,
  titleLine: C.line,
  dot: C.lineStrong,
  tile: C.card,
  tileLine: C.line,
  disc: C.cardRaised,
  discLine: C.lineStrong,
  mark: C.text,
} as const;
