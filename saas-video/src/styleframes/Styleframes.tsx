import type React from 'react';
import {Composition, Folder} from 'remotion';
import {DURATION, FPS} from '../timeline';
import {Styleframe07} from './Styleframe07';
import {Styleframe07Baseline} from './Styleframe07Baseline';

// Each id here also needs a line in scripts/render-styleframes.mjs.
export const Styleframes: React.FC = () => {
  return (
    <Folder name="Styleframes">
      {/* Not a <Still>: that forces 1 frame at 1 fps, and the rough cut reads
          both (springs, the closing fade), so it would render black. */}
      <Composition
        id="Styleframe07Baseline"
        component={Styleframe07Baseline}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      {/* Not a <Still> either, while it holds the rough cut's background and
          captions: <Freeze> clamps its frame to the composition's length. */}
      <Composition
        id="Styleframe07"
        component={Styleframe07}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
