import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';
import {CaptionBlock} from './CaptionBlock';
import {Desktop} from './desktop/Desktop';
import {Ground} from './Ground';
import type {GroundLight} from './Ground';
import {HEAR_PANEL} from './hear';
import {CUE_CARD, PANEL, ROW_GAP, STATUS_H} from './panel/layout';
import {FILM_LOOK} from './panel/look';
import {pushedIn, PushIn, StaticPanel} from './panel/StaticPanel';
import type {Camera, PanelContent} from './panel/StaticPanel';
import type {CopilotState} from './panel/StaticCopilotPane';
import {RestingCursor, restingTip} from './RestingCursor';

// The film's shot 06 (0:14.0-0:18.0), "Where it lives": layout T4, the
// desktop the pill is found at the top of, and the panel the pill has opened
// into, at 3.35 s, inside the shot's 3.3-4.0 s hold: Start Listening was
// pressed at 2.8 s and the client began to speak at 3.0 s. The desktop is at
// its full size and flat; the panel is at the shot's 0.7 and flat too
// (section 9.3). The caption stands on the ground at the right of the panel,
// the cursor rests on the button it pressed, with no ring, and the client's
// tile is lit.

// The ground's lights and grid drift as in the rough cut on the last frame
// before its panel opens (T.expand is 206), where the first light is emerald.
const DRIFT = 205;

// The call's two tiles, from the left: the client and the viewer (section 9.4).
const TILES = ['AC', 'You'];

// The client's tile is lit from 3.0 s and whole at 3.3 s; the viewer's is not.
const SPEAKING = 'AC';

// The open panel in the frame (section 9.3): 658 x 588 px at x 631, y 48,
// hung top center from where the pill's top edge was.
const SCALE = 0.7;
const AT = {x: 631, y: 48};

// A pull-back is a push-in under 1: the panel's top left corner is drawn at AT.
const CAMERA: Camera = {scale: SCALE, target: {x: PANEL.x, y: PANEL.y}, at: AT};

// The light on the ground behind the panel, which follows it (section 9.5):
// centered on the panel as the frame has it. Its size and strength are the
// rough cut's behind its open panel, in px of the frame: the ground is not
// scaled by the camera, as the desktop is not.
const LIGHT: GroundLight = {
  x: AT.x + (PANEL.w * SCALE) / 2,
  y: AT.y + (PANEL.h * SCALE) / 2,
  size: 1700,
  opacity: 0.12,
};

// The panel of shots 07 and 08 before anything is said: what start_listening()
// in ui/notch.py leaves on screen. _start_clean() puts the placeholders in
// (_clear_live_view()) and the target back to core/quoter.py DEFAULT_TARGET,
// then the state is `listening`: the header badge, the status line and the
// button are shot 07's already.
const LISTEN_PANEL: PanelContent = {
  ...HEAR_PANEL,
  // ui/formatting.py clock() of the 0.55 s since the press: whole seconds,
  // so it reads this until 3.8 s.
  timer: '00:00 elapsed',
  copilot: {
    ...HEAR_PANEL.copilot,
    // ui/notch.py LIVE_CUE: no figure in it to set in the accent.
    cue: 'Cues appear here once the conversation starts.',
    cueAccent: [],
    // ui/notch.py LIVE_LEVERAGE, both parts.
    leverageBadge: 'Pending',
    leverageLine: 'No leverage signal yet.',
    leverageLines: 1,
    // ui/notch.py LIVE_TRANSCRIPT, set as it is: nobody has said it.
    speaker: null,
    transcript: 'Waiting for the conversation to start.',
  },
};

const STATE: CopilotState = {
  // No cue yet: the card's border and glow rise with the cue in shot 07.
  cueGlow: 0,
  // The application shows its placeholder badge and sentence.
  leverageShown: true,
  // The dot pulses from the press on; the still shows it at its brightest,
  // as shot 07's does.
  dotGlow: 1,
  cueUnderline: 0,
};

// Layout T4's caption (section 9.3): a column from 41 px right of the panel
// (x 1330) to the safe line (x 1820), each sentence on the two lines the
// shot gives it.
const CAPTION = {
  left: 1330,
  width: 1820 - 1330,
  headline: ['Top of your', 'screen.'],
  supporting: ['Listens only', 'when you say so.'],
};

// From the button's edge to its label: its border and its padding
// (CompactButton in panel/parts.tsx).
const BUTTON_PAD = 1 + 14;

// The button's label is set at this size, in the panel's px.
const LABEL_SIZE = FILM_LOOK.type.compactButton.size;

// Inter's own line stands 0.969 em over its baseline and 0.241 em under it,
// so one line centered in a row has its baseline this many em under the
// row's middle line.
const INTER_BASELINE = (0.969 - 0.241) / 2;

// A label's ink ends short of its text box by its last letter's side
// bearing, which no layout knows. For the `g` of `Stop Listening`, measured
// on the still: the box ends at x 1258.9 and the ink at x 1258.1, which is
// 0.065 em of the 11.9 px the label is drawn at.
const END_BEARING = 0.065;

// The label of `Stop Listening` in the panel's layout: the button ends the
// status row at its right, and its one line is centered in the row.
const LABEL = {
  inkEnd: CUE_CARD.x + CUE_CARD.w - BUTTON_PAD - END_BEARING * LABEL_SIZE,
  baseline: CUE_CARD.y - ROW_GAP - STATUS_H / 2 + INTER_BASELINE * LABEL_SIZE,
};

// The same label as the camera draws it, in the frame.
const LABEL_END = pushedIn(CAMERA, {x: LABEL.inkEnd, y: LABEL.baseline});

// Where the cursor's point rests on the button (section 9.4), with the arrow
// inside the panel's right edge.
const REST = restingTip(
  {inkEnd: LABEL_END.x, baseline: LABEL_END.y, size: LABEL_SIZE * SCALE},
  AT.x + PANEL.w * SCALE,
);

/**
 * Shot 06 as a still: the simplified desktop on the ground, and over it the
 * open panel at 0.7, with the ground's light behind the panel, the caption
 * at the right and the cursor on the button.
 */
export const Styleframe06: React.FC = () => {
  return (
    <AbsoluteFill>
      <Ground drift={DRIFT} mood={C.emerald} light={LIGHT} />
      <Desktop tiles={TILES} lit={SPEAKING} />
      <PushIn {...CAMERA}>
        <StaticPanel content={LISTEN_PANEL} state={STATE} look={FILM_LOOK} />
      </PushIn>
      <CaptionBlock {...CAPTION} />
      <RestingCursor tip={REST} />
    </AbsoluteFill>
  );
};
