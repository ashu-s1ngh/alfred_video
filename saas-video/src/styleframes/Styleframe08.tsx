import type React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Background} from '../Background';
import {C} from '../theme';
import {HEAR_HOLD, HEAR_PANEL, HELD} from './hear';
import {CUE_CARD, leverageCard} from './panel/layout';
import {FILM_LOOK, PUSH_IN_FOCUS} from './panel/look';
import {PushIn, soften, StaticPanel} from './panel/StaticPanel';
import type {PanelContent, PanelFocus, Soften} from './panel/StaticPanel';
import type {CopilotState} from './panel/StaticCopilotPane';
import {Super} from './Super';

// The film's shot 08 at 1.5 s (0:24.5), in the hold of the close-up on the cue
// card: shot 07's panel, square to the lens. The caption column has left the
// frame; the background is the one shot 07's still holds.

// Shot 08's figure: it draws the 31 px cue at the 55 px the shot names (55.8)
// and the cue card at 83% of the frame's width, inside layout T3's 78-92%.
const SCALE = 1.8;

// The leverage card, as tall as its sentence's lines make it.
const LEVERAGE_CARD = leverageCard(HEAR_PANEL.copilot.leverageLines);

// The camera is on the cue card and the leverage card beneath it as one block.
const TARGET = {
  x: CUE_CARD.x + CUE_CARD.w / 2,
  y: (CUE_CARD.y + LEVERAGE_CARD.y + LEVERAGE_CARD.h) / 2,
};

// Centered across the frame. Down the frame the block sits on layout T1's
// line (y 520), a little above the middle: both cards are whole, and the
// room under them is the super's.
const AT = {x: 960, y: 520};

// Where the leverage card ends on screen: the super's ground starts there.
const CARDS_END = AT.y + (LEVERAGE_CARD.y + LEVERAGE_CARD.h - TARGET.y) * SCALE;

// Shot 07's panel, 2.5 s on: ui/formatting.py clock() drops the fraction of
// the 7.7 s since Start Listening was pressed at 0:16.8.
const PANEL: PanelContent = {...HEAR_PANEL, timer: '00:07 elapsed'};

// The panel's state as the shot's hold begins (1.5-2.5 s).
const STATE: CopilotState = {
  ...HEAR_HOLD,
  // The badge pops and the sentence rises in at 0.9 s: `spring.pop` is 350 ms
  // and text arrives in 400-500 ms, so both have landed.
  leverageShown: true,
  // The line draws from 1.3 s, left to right over 150 ms (`linear`, in the
  // brief's micro band): whole at 1.45 s, three frames before the hold.
  cueUnderline: 1,
};

// The push-in ended at 0.8 s, so its focus is whole: the ground is softened
// in frame px, the panel in its own, 1.8 times larger on screen.
const GROUND_FOCUS: Soften = {amount: 1, ...PUSH_IN_FOCUS};
const PANEL_FOCUS: PanelFocus = {
  ...GROUND_FOCUS,
  blur: PUSH_IN_FOCUS.blur / SCALE,
  cards: ['cue', 'leverage'],
};

/**
 * Shot 08 as a still: the static panel of shot 07 pushed in on its cue card,
 * over the rough cut's own background, in focus on the two cards alone, with
 * the shot's super over it.
 */
export const Styleframe08: React.FC = () => {
  return (
    // A blur takes in what lies past the frame's edge, which is nothing: the
    // ground color under it keeps the edge opaque.
    <AbsoluteFill style={{backgroundColor: C.bg}}>
      <AbsoluteFill style={{filter: soften(GROUND_FOCUS)}}>
        <Freeze frame={HELD}>
          <Background />
        </Freeze>
      </AbsoluteFill>
      <PushIn scale={SCALE} target={TARGET} at={AT}>
        <StaticPanel content={PANEL} state={STATE} look={FILM_LOOK} focus={PANEL_FOCUS} />
      </PushIn>
      <Super under={CARDS_END}>Ready to say out loud.</Super>
    </AbsoluteFill>
  );
};
