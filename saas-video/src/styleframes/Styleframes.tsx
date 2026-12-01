import type React from 'react';
import {Composition, Folder} from 'remotion';
import {DURATION, FPS} from '../timeline';
import {Styleframe02} from './Styleframe02';
import {Styleframe03} from './Styleframe03';
import {Styleframe06} from './Styleframe06';
import {Styleframe07} from './Styleframe07';
import {Styleframe07Baseline} from './Styleframe07Baseline';
import {Styleframe08} from './Styleframe08';
import {Styleframe11} from './Styleframe11';
import {Styleframe14} from './Styleframe14';

// Each id here also needs a line in scripts/render-styleframes.mjs.
export const Styleframes: React.FC = () => {
  return (
    <Folder name="Styleframes">
      {/* A <Composition> as the others are, though nothing in it reads the frame. */}
      <Composition
        id="Styleframe02"
        component={Styleframe02}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      {/* A <Composition> as the others are, though nothing in it reads the frame. */}
      <Composition
        id="Styleframe03"
        component={Styleframe03}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      {/* A <Composition> as the others are, though nothing in it reads the frame. */}
      <Composition
        id="Styleframe06"
        component={Styleframe06}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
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
      {/* A <Composition> for the same reason: it holds the same background. */}
      <Composition
        id="Styleframe08"
        component={Styleframe08}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Styleframe11"
        component={Styleframe11}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Styleframe14"
        component={Styleframe14}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
