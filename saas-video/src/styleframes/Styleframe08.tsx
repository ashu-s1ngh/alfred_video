import type React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Background} from '../Background';
import {HEAR_HOLD, HEAR_PANEL, HELD} from './hear';
import {CUE_CARD, LEVERAGE_CARD} from './panel/layout';
import {FILM_LOOK} from './panel/look';
import {PushIn, StaticPanel} from './panel/StaticPanel';
import type {PanelContent} from './panel/StaticPanel';
import type {CopilotState} from './panel/StaticCopilotPane';

// The film's shot 08 at 1.5 s (0:24.5), in the hold of the close-up on the cue
// card: shot 07's panel, square to the lens. The caption column has left the
// frame; the background is the one shot 07's still holds.

// Shot 08's figure: it draws the 31 px cue at the 55 px the shot names (55.8)
// and the cue card at 83% of the frame's width, inside layout T3's 78-92%.
const SCALE = 1.8;

// The camera is on the cue card and the leverage card beneath it as one block.
const FOCUS = {
  x: CUE_CARD.x + CUE_CARD.w / 2,
  y: (CUE_CARD.y + LEVERAGE_CARD.y + LEVERAGE_CARD.h) / 2,
};

// Centered across the frame. Down the frame the block sits on layout T1's
// line (y 520), a little above the middle: both cards are whole, and the
// room under them is the super's.
const AT = {x: 960, y: 520};

// Shot 07's panel, 2.7 s on: ui/formatting.py clock() drops the fraction of
// the 7.7 s since Start Listening was pressed at 0:16.8.
const PANEL: PanelContent = {...HEAR_PANEL, timer: '00:07 elapsed'};

// The panel's state as the shot's hold begins (1.5-2.5 s).
const STATE: CopilotState = {
  ...HEAR_HOLD,
  // The badge pops and the sentence rises in at 0.9 s: `spring.pop` is 350 ms
  // and text arrives in 400-500 ms, so both have landed.
  leverageShown: true,
  // The line starts at 1.3 s and nothing moves in the hold, so it has its
  // 200 ms, the top of the brief's micro band, and is whole.
  cueUnderline: 1,
};

/**
 * Shot 08 as a still: the static panel of shot 07 pushed in on its cue card,
 * over the rough cut's own background.
 */
export const Styleframe08: React.FC = () => {
  return (
    <AbsoluteFill>
      <Freeze frame={HELD}>
        <Background />
      </Freeze>
      <PushIn scale={SCALE} focus={FOCUS} at={AT}>
        <StaticPanel content={PANEL} state={STATE} look={FILM_LOOK} />
      </PushIn>
    </AbsoluteFill>
  );
};
