import type React from 'react';
import {C} from '../theme';
import type {Point} from './panel/StaticPanel';

// The rough cut's cursor (src/Cursor.tsx) at rest: its arrow and its shadow,
// with no press and no ring. 46 px, white with a dark outline (brief section
// 9.4), in px of the frame: no camera scales it.
const SIZE = 46;
const VIEW = 24;

// The arrow's point, in the units of its drawing: where the path begins.
const TIP = {x: 4, y: 2.5};

// The arrow's outline, and how far right of its point its drawing goes.
const STROKE = 1.4;
const WING = 15.5;

/** How far the arrow, outline included, reaches right of its point, in frame px. */
const REACH_RIGHT = ((WING + STROKE / 2) * SIZE) / VIEW;

/** A control's label as the frame draws it, in frame px. */
export type DrawnLabel = {
  /** Where the ink of its last letter ends. */
  readonly inkEnd: number;
  /** The y of its baseline. */
  readonly baseline: number;
  /** Its font size as drawn: as set, times the camera's scale. */
  readonly size: number;
};

/**
 * Where the arrow's point rests on a control (brief section 9.4): under the
 * last letter of the control's label, on the label's baseline, half the
 * label's drawn size before the end of its ink. `within` is the right edge
 * of the panel the control is in, in frame px: the arrow does not cross it,
 * so if it would, the point stands further left on the baseline.
 */
export const restingTip = (label: DrawnLabel, within = Infinity): Point => ({
  x: Math.min(label.inkEnd - label.size / 2, within - REACH_RIGHT),
  y: label.baseline,
});

/** The cursor with the point of its arrow at `tip`, in frame px. */
export const RestingCursor: React.FC<{readonly tip: Point}> = ({tip}) => {
  // Where the drawing's corner belongs, in frame px: rarely a whole pixel.
  const x = tip.x - (TIP.x * SIZE) / VIEW;
  const y = tip.y - (TIP.y * SIZE) / VIEW;

  // Chrome draws an absolutely placed svg's box at whole pixels, so the box
  // is put on the whole pixel and the rest of the way, under one pixel, is
  // carried by the path inside it, in the units of the drawing. The arrow
  // has more than a pixel of room in its box on every side.
  const left = Math.floor(x);
  const top = Math.floor(y);
  const dx = ((x - left) * VIEW) / SIZE;
  const dy = ((y - top) * VIEW) / SIZE;

  return (
    <svg
      width={SIZE}
      height={SIZE}
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      style={{
        position: 'absolute',
        left,
        top,
        filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.6))',
      }}
    >
      <path
        d={`M${TIP.x} ${TIP.y}l${WING} 9.2-6.9 1.6-3.6 6.4z`}
        transform={`translate(${dx} ${dy})`}
        fill={C.strong}
        stroke={C.pill}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
    </svg>
  );
};
