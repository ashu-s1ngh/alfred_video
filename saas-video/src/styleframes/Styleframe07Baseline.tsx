import type React from 'react';
import {Freeze} from 'remotion';
import {AlfredPromo} from '../Video';

// The last frame before the cursor fades in (Cursor.tsx starts at 396). The
// transcript and the cue are complete and the leverage card has landed.
const FRAME = 396;

/** Rough cut v0.1 held where it is closest to shot 07 at 3.8 s. */
export const Styleframe07Baseline: React.FC = () => {
  return (
    <Freeze frame={FRAME}>
      <AlfredPromo audio={false} />
    </Freeze>
  );
};
