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

// The pane's top left corner in the frame. The panel's 1 px border moves its
// layout 1 px down; sideways StaticPanel takes that pixel back.
const PANE = {x: PANEL.x + PAD, y: PANEL.y + 1 + CONTENT_TOP};

/** The cue card in the frame, before any tilt or push-in. */
export const CUE_CARD = {x: PANE.x, y: PANE.y + STATUS_H + ROW_GAP, w: INNER_W, h: CUE_H};

/** The leverage card in the frame, before any tilt or push-in. */
export const LEVERAGE_CARD = {
  x: PANE.x,
  y: CUE_CARD.y + CUE_H + ROW_GAP,
  w: INNER_W,
  h: LEVERAGE_H,
};
