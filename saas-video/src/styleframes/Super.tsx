import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, sans} from '../theme';

// The brief's type table (section 9.2) has no row for supers. This is its
// supporting line, the one row for a short sentence beside the picture, in
// the strong text color: a close-up has no headline over it, and its muted
// grey would sit level with the dimmed panel's white.
const TYPE = {size: 36, weight: 400, lineHeight: 1.2, tracking: '-0.015em', color: C.strong};

// The caption column's left edge (layout T2) and the safe area's bottom edge
// (section 17): the line's box, descenders included, ends on it.
const PLACE = {left: 100, bottom: 100};
const FRAME_H = 1080;
const LINE_TOP = FRAME_H - PLACE.bottom - TYPE.size * TYPE.lineHeight;

// Under the line the frame's ground color comes up over the softened
// picture, so that no blurred word of the panel crosses the line.
const GROUND = {color: C.bg, strength: 0.9};

/**
 * A close-up's one short line (layout T3), bottom left. It is the film's
 * own text: over the frame, outside the panel and outside any focus.
 */
export const Super: React.FC<{
  /**
   * The bottom of the lowest card in focus, in frame px: the line's ground
   * starts under it and is whole where the line begins.
   */
  readonly under: number;
  /**
   * The top of the highest label of the film's that stands between that card
   * and the line, in frame px: the ground is whole from there (section 9.2).
   * Without one it is whole where the line begins.
   */
  readonly labelsFrom?: number;
  readonly children: string;
}> = ({under, labelsFrom = LINE_TOP, children}) => (
  <>
    <AbsoluteFill
      style={{
        opacity: GROUND.strength,
        backgroundImage: `linear-gradient(to bottom, transparent ${under}px, ${GROUND.color} ${Math.min(labelsFrom, LINE_TOP)}px)`,
      }}
    />
    <div
      style={{
        position: 'absolute',
        ...PLACE,
        fontFamily: sans,
        fontSize: TYPE.size,
        fontWeight: TYPE.weight,
        lineHeight: TYPE.lineHeight,
        letterSpacing: TYPE.tracking,
        color: TYPE.color,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  </>
);
