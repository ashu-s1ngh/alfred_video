import type React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Background} from '../Background';
import {Desktop} from './desktop/Desktop';

// The film's shot 06 (0:14.0-0:18.0), "Where it lives": layout T4, the
// desktop the pill is found at the top of. The still has the desktop alone,
// flat, at the size the frame shows it after the pull-back. The shot's pill
// and panel, its caption and its cursor are not in it yet.

// The rough cut's background on the last frame before its panel opens
// (T.expand is 206): the light is emerald, and the light that follows the
// open panel to the right of the frame is not lit.
const BEFORE_PANEL = 205;

// The call's two tiles, from the left: the client and the viewer (section 9.4).
const TILES = ['AC', 'You'];

/** Shot 06 as a still: the simplified desktop over the rough cut's own background. */
export const Styleframe06: React.FC = () => {
  return (
    <AbsoluteFill>
      <Freeze frame={BEFORE_PANEL}>
        <Background />
      </Freeze>
      <Desktop tiles={TILES} />
    </AbsoluteFill>
  );
};
