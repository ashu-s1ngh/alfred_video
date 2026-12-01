import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';
import {Ground} from './Ground';
import {OPENING_DRIFT_SHOT14, OPENING_GROUND} from './opening/tokens';

// The film's shot 14 (0:48.0-0:54.0), "Callback": the framing of shot 01
// exactly, now lit emerald, at 4.0 s. This still is the ground alone, and
// nothing stands on it: the opening's one light in its place, at its size
// and its strength, in the palette's emerald; the grid's drift as that time
// has it; and the vignette at the ground's own 55%, which this shot does not
// deepen (section 9.5).

/** Shot 14 as a still: the opening's ground, lit emerald. */
export const Styleframe14: React.FC = () => {
  return (
    <AbsoluteFill>
      <Ground {...OPENING_GROUND} mood={C.emerald} drift={OPENING_DRIFT_SHOT14} />
    </AbsoluteFill>
  );
};
