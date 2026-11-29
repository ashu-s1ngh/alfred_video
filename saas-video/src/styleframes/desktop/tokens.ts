import {C} from '../../theme';

// The simplified desktop of layout T4 (brief sections 9.3 and 9.4): a thin
// menu bar and a call window with two tiles. Its sizes and positions are
// section 9.3's. Every measure is in px of the 1080p frame as shot 06 has it
// after its pull-back: the desktop is the film's own drawing and this is its
// full size, while the panel in that frame is drawn at 0.7 of its layout
// (658 x 588 px at x 631, y 48, top center).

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
 * The call window (section 9.3). Its left edge is the caption column's of
 * layout T2 (x 100) and its right edge (x 1012) stays left of the panel's
 * (x 1289), so the right of the frame is free for the caption. 912 x 512 in
 * the lower left, no taller than its strip and its tiles, down to 104 px
 * over the frame's bottom edge: the ground over it is left empty, not a
 * band inside it.
 */
export const CALL_WINDOW = {
  x: 100,
  y: 464,
  w: 912,
  h: 512,
  radius: 24,
  /** The strip at its top, with a line under it. */
  titleH: 44,
  /** The three window buttons, as plain dots: no colors of any system. */
  dot: {size: 12, gap: 8, inset: 20},
} as const;

/**
 * The two tiles, side by side under the title strip: x 124 and x 568, y 532,
 * with 24 px between them and on every side (section 9.3). The panel opens
 * over the window, from x 631 down to y 636: the first tile stays 87 px
 * clear of it, it crosses the second 63 px in, and both discs stay below it.
 */
export const TILE = {
  w: 420,
  h: 420,
  gap: 24,
  /** From the window's sides, its bottom edge and its title strip. */
  inset: 24,
  // The panel's cards have this radius.
  radius: 18,
} as const;

/**
 * A tile whose speaker is talking (shot 06, the client's from 3.0 s): its
 * 1 px line turns emerald and a faint emerald glow stands around it. The
 * glow is a shadow of the tile's own shape with no offset. It has to end
 * inside the 24 px the tile has on every side, short of the other tile and
 * of the window's edge and strip line: at this blur and strength its last
 * changed pixel is 18 px out on the still. Both measures are under the cue card's lit glow in the
 * panel (60 px, 16%), because the tile is the shot's context.
 */
export const TILE_LIT = {
  glow: {blur: 20, strength: 0.12},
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
 * Section 9.2's row `Tile marks (desktop)`: Inter 600 at 36 px, over the
 * 28 px that text to be read needs, in muted, because the desktop is the
 * shot's context and not its subject.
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
  // Emerald at 38%: the line of a tile that is lit.
  tileLitLine: C.emeraldLine,
  /** The glow of a lit tile at that strength (0 to 1): the palette's emerald. */
  tileGlow: (strength: number) => `rgba(52,211,153,${strength})`,
  disc: C.cardRaised,
  discLine: C.lineStrong,
  mark: C.muted,
} as const;
