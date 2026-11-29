import type React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Background} from '../Background';
import {Captions} from '../Captions';
import {HEAR_HOLD, HEAR_PANEL, HELD} from './hear';
import {FILM_LOOK} from './panel/look';
import {StaticPanel, Tilt} from './panel/StaticPanel';

// The film's shot 07 at 4.0 s (0:22.0), in the hold after the cue has resolved.
// The background and the caption column are the rough cut's own, held at the
// frame Styleframe07Baseline holds; the panel's values are the brief's and the
// application's, and none is read from a frame.

// The rest position of the brief's tilted plane (section 9.5), without
// its slow float of ±6 px.
const TILT = {yaw: -5, pitch: 1.6, sway: 0};

/**
 * Shot 07 as a still: a static panel over the rough cut's own background and
 * caption column.
 */
export const Styleframe07: React.FC = () => {
  return (
    <AbsoluteFill>
      <Freeze frame={HELD}>
        <Background />
        <Captions />
      </Freeze>
      <Tilt {...TILT}>
        <StaticPanel content={HEAR_PANEL} state={HEAR_HOLD} look={FILM_LOOK} />
      </Tilt>
    </AbsoluteFill>
  );
};
