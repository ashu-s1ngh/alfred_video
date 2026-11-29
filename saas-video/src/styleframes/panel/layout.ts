// The open panel's box and inner grid, copied from the rough cut
// (src/timeline.ts) so a styleframe can move away from it.
export const PANEL = {x: 880, y: 120, w: 940, h: 840};
export const PAD = 28;
export const INNER_W = PANEL.w - PAD * 2;
export const CONTENT_TOP = 180;
export const CONTENT_H = PANEL.h - CONTENT_TOP - PAD;

// The copilot pane's rows from the top: status row, cue card, leverage card,
// transcript card, buttons, each ROW_GAP below the one before.
export const ROW_GAP = 14;
export const STATUS_H = 36;
export const CUE_H = 236;
export const LEVERAGE_H = 104;
export const TRANSCRIPT_H = 132;

// LEVERAGE_H is the card with its sentence on one line. A sentence that does
// not fit beside the button wraps, and the card grows by one line of the
// sentence for each line more (brief section 9.4). The line is Inter's own
// at the sentence's 19 px, 23 px, written out so the growth is a whole
// number of px in any face.
export const LEVERAGE_LINE_H = 23;

/**
 * The leverage card's height with its sentence on `lines` lines. A browser's
 * layout cannot be read back into these measures, so the count comes with
 * the panel's content, and the pane checks it against what it draws.
 */
export const leverageH = (lines: number) => LEVERAGE_H + (lines - 1) * LEVERAGE_LINE_H;

// The pane's top left corner in the frame. The panel's 1 px border moves its
// layout 1 px down; sideways StaticPanel takes that pixel back.
const PANE = {x: PANEL.x + PAD, y: PANEL.y + 1 + CONTENT_TOP};

/** The cue card in the frame, before any tilt or push-in. */
export const CUE_CARD = {x: PANE.x, y: PANE.y + STATUS_H + ROW_GAP, w: INNER_W, h: CUE_H};

/**
 * The leverage card in the frame, before any tilt or push-in, with its
 * sentence on `lines` lines. The rows under it start that much lower.
 */
export const leverageCard = (lines: number) => ({
  x: PANE.x,
  y: CUE_CARD.y + CUE_H + ROW_GAP,
  w: INNER_W,
  h: leverageH(lines),
});

// The negotiation pane's rows from the top: title, margin card, the levers'
// heading and the three levers. They fill the pane's height to the pixel.
export const TITLE_H = 34;
export const MARGIN_H = 234;
export const LEVERS_HEAD_H = 24;
export const LEVERS_HEAD_GAP = 10;
export const LEVER_H = 94;
export const LEVER_GAP = 10;

// The margin card's own rows inside its border and padding: the caption row,
// the three figures, the bar and the live price, with the gaps under each.
export const MARGIN_PAD = 24;
export const MARGIN_ROWS = {
  caption: 22,
  captionGap: 14,
  figures: 62,
  figuresGap: 16,
  bar: 10,
  barGap: 16,
  live: 44,
};

/** The margin card in the frame, before any tilt or push-in. */
export const MARGIN_CARD = {x: PANE.x, y: PANE.y + TITLE_H + ROW_GAP, w: INNER_W, h: MARGIN_H};

/**
 * The margin bar in the frame, before any tilt or push-in. Its left end is
 * the floor and its right end the target.
 */
export const MARGIN_BAR = {
  x: MARGIN_CARD.x + 1 + MARGIN_PAD,
  y:
    MARGIN_CARD.y +
    1 +
    MARGIN_PAD +
    MARGIN_ROWS.caption +
    MARGIN_ROWS.captionGap +
    MARGIN_ROWS.figures +
    MARGIN_ROWS.figuresGap,
  w: INNER_W - 2 - MARGIN_PAD * 2,
  h: MARGIN_ROWS.bar,
};

/** The x in the frame of a price `share` of the way from the floor (0) to the target (1). */
export const marginBarX = (share: number) => MARGIN_BAR.x + MARGIN_BAR.w * share;

/** The three lever rows in the frame, before any tilt or push-in. */
export const LEVER_CARDS = [0, 1, 2].map((i) => ({
  x: PANE.x,
  y:
    MARGIN_CARD.y +
    MARGIN_H +
    ROW_GAP +
    LEVERS_HEAD_H +
    LEVERS_HEAD_GAP +
    i * (LEVER_H + LEVER_GAP),
  w: INNER_W,
  h: LEVER_H,
}));
