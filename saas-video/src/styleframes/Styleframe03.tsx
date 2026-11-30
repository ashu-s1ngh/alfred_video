import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ground} from './Ground';
import {CostLine} from './opening/Opening';
import {OPENING_DRIFT_SHOT03, OPENING_GROUND} from './opening/tokens';
import {vignetteAt} from './opening/vignette';

// The film's shot 03 (0:06.0-0:08.0), "The cost": layout T1 in the amber
// act, at 1.0 s. The ground of shots 01 and 02 with its one amber light, the
// grid's drift as that time has it and the vignette as deep as shot 02
// leaves it; and in front, centered, the film's one line, arrived.

// The vignette's times are seconds into shot 02 (opening/vignette.ts): this
// is that shot's end, where the vignette is at its deepest, 0.70.
const SHOT02_END = 3;

// The film's own line, with no quotation marks (section 9.3).
const LINE = 'Silence is expensive.';

/** Shot 03 as a still: the opening's ground and the line. */
export const Styleframe03: React.FC = () => {
  return (
    <AbsoluteFill>
      <Ground {...OPENING_GROUND} drift={OPENING_DRIFT_SHOT03} vignette={vignetteAt(SHOT02_END)} />
      <CostLine>{LINE}</CostLine>
    </AbsoluteFill>
  );
};
