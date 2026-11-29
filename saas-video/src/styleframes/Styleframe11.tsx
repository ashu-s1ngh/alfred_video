import type React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Background} from '../Background';
import {C} from '../theme';
import {FloorAnnotations, floorLabelsTop} from './FloorAnnotations';
import {HELD} from './hear';
import {HOLD, HOLD_PANE, HOLD_PANEL, HOLD_PANEL_STATE, money} from './hold';
import {MARGIN_CARD} from './panel/layout';
import {FILM_LOOK, PUSH_IN_FOCUS} from './panel/look';
import {PushIn, pushedIn, soften, StaticPanel} from './panel/StaticPanel';
import type {Camera, PanelFocus, Soften} from './panel/StaticPanel';
import {Super} from './Super';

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

// The still is shot 11 at 2.0 s, inside its hold (1.5-2.4 s): the marker has
// dropped (0.9 s, 300 ms) and the bracket and its line, which rise in from
// 1.1 s (`ease.enter`, 400 ms), are whole since 1.5 s.
const DRAWN = {marker: 1, bracket: 1};

// The push-in ended at 0.8 s, so its focus is whole, as in shot 08: the
// ground is softened in frame px, the panel in its own, twice as large on
// screen. The margin card is in focus alone (section 9.4).
const GROUND_FOCUS: Soften = {amount: 1, ...PUSH_IN_FOCUS};
const PANEL_FOCUS: PanelFocus = {
  ...GROUND_FOCUS,
  blur: PUSH_IN_FOCUS.blur / SCALE,
  cards: ['margin'],
};

// Where the margin card ends on screen: the super's ground starts there. It
// is whole at the top of the bracket's line and not at the super's, because
// the softened levers heading lies behind both labels (section 9.2).
const CARD_END = pushedIn(CAMERA, {x: MARGIN_CARD.x, y: MARGIN_CARD.y + MARGIN_CARD.h}).y;
const LABELS_FROM = floorLabelsTop(CAMERA);

// The shot's super, and its voiceover line.
const SUPER = 'Your floor holds.';

/**
 * Shot 11 as a still: the static panel on its Negotiation tab, pushed in on
 * its margin card and in focus on that card alone, with the film's two
 * annotations under the card and the shot's super under them.
 */
export const Styleframe11: React.FC = () => {
  return (
    // As in shot 08: the ground color keeps the blurred frame's edge opaque.
    <AbsoluteFill style={{backgroundColor: C.bg}}>
      <AbsoluteFill style={{filter: soften(GROUND_FOCUS)}}>
        <Freeze frame={HELD}>
          <Background />
        </Freeze>
      </AbsoluteFill>
      <PushIn {...CAMERA}>
        <StaticPanel
          content={HOLD_PANEL}
          state={HOLD_PANEL_STATE}
          look={FILM_LOOK}
          negotiation={HOLD_PANE}
          focus={PANEL_FOCUS}
        />
      </PushIn>
      {/* The annotations are drawn over the super's ground, not under it. */}
      <Super under={CARD_END} labelsFrom={LABELS_FROM}>{SUPER}</Super>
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
