import type React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Background} from '../Background';
import {FloorAnnotations} from './FloorAnnotations';
import {HELD} from './hear';
import {HOLD, HOLD_PANE, HOLD_PANEL, HOLD_PANEL_STATE, money} from './hold';
import {MARGIN_CARD} from './panel/layout';
import {FILM_LOOK} from './panel/look';
import {PushIn, StaticPanel} from './panel/StaticPanel';
import type {Camera} from './panel/StaticPanel';

// The film's shot 11 (0:37.0-0:40.0), the close-up on the margin card: the
// panel on its Negotiation tab once shot 10's three levers are pressed,
// square to the lens. The rough cut has no frame of this state, so the
// background is the one the stills of shots 07 and 08 hold.

// Shot 11's figure, the top of layout T3's range: the card is 92% of the
// frame's width, its 31 px price is drawn at 62 px, and its text is still
// 126 px from the frame's sides.
const SCALE = 2;

// The camera is on the middle of the margin card.
const TARGET = {
  x: MARGIN_CARD.x + MARGIN_CARD.w / 2,
  y: MARGIN_CARD.y + MARGIN_CARD.h / 2,
};

// Centered across the frame, and down it on the line shot 08's cards sit on
// (layout T1's, y 520). The 326 px under the card are for the film's own
// text: its two annotations hang from the card's bottom edge, the nearer one
// to the bar, and the super has its line under them. Above the card the tabs
// are whole and the header is out of the frame; under it the first lever is
// whole and the second shows no text.
const AT = {x: 960, y: 520};

const CAMERA: Camera = {scale: SCALE, target: TARGET, at: AT};

// The still is shot 11 at 1.3 s, the start of its hold: the marker has
// dropped (0.9 s, 300 ms) and the bracket and its line have risen in (1.1 s).
const DRAWN = {marker: 1, bracket: 1};

/**
 * Shot 11 as a still: the static panel on its Negotiation tab, pushed in on
 * its margin card, with the film's two annotations under the card.
 */
export const Styleframe11: React.FC = () => {
  return (
    <AbsoluteFill>
      <Freeze frame={HELD}>
        <Background />
      </Freeze>
      <PushIn {...CAMERA}>
        <StaticPanel
          content={HOLD_PANEL}
          state={HOLD_PANEL_STATE}
          look={FILM_LOOK}
          negotiation={HOLD_PANE}
        />
      </PushIn>
      <FloorAnnotations
        camera={CAMERA}
        share={HOLD_PANE.state.headroom}
        floor={`FLOOR ${money(HOLD.floor)}`}
        amount={money(HOLD.headroom)}
        words="above your floor"
        {...DRAWN}
      />
    </AbsoluteFill>
  );
};
