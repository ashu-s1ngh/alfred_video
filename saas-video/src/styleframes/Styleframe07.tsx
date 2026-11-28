import type React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Background} from '../Background';
import {Captions} from '../Captions';
import {FILM_LOOK} from './panel/look';
import {StaticPanel, Tilt} from './panel/StaticPanel';
import type {PanelContent} from './panel/StaticPanel';
import type {CopilotState} from './panel/StaticCopilotPane';

// The film's shot 07 at 3.8 s (0:21.8), in the hold after the cue has resolved.
// The background and the caption column are the rough cut's own, held at the
// frame Styleframe07Baseline holds; the panel's values below are the brief's
// and the application's, and none is read from a frame.
const HELD = 396;

// The rest position of the brief's tilted plane (section 9.5), without
// its slow float of ±6 px.
const TILT = {yaw: -5, pitch: 1.6, sway: 0};

// The status row, the timer and the target badge are the application's.
const CONTENT: PanelContent = {
  headerBadge: 'LISTENING',
  subtitle: 'Acme · SaaS discovery & MVP negotiation',
  // ui/formatting.py clock(): whole seconds since Start Listening is pressed at
  // 0:16.8 (shot 06 at 2.8 s). This still is 0:21.8 (shot 07 at 3.8 s).
  timer: '00:05 elapsed',
  timerPlace: 'status',
  tabs: ['Live copilot', 'Negotiation', 'Deals CRM', 'Privacy'],
  activeTab: 0,
  copilot: {
    status: {
      // ui/notch.py STATE_VIEWS['listening'] and ui/tabs.py LISTEN_TEXT[True].
      text: 'Listening to client discussion',
      button: 'Stop Listening',
    },
    cueCaption: 'Say this next · real-time cue',
    // ui/tabs.py 98 with money_short(18500); the stylesheet leaves its case alone.
    targetBadge: 'Target $18.5k',
    cue: '“A six-week MVP is completely achievable at $18,500. Let’s confirm your core workflows and API integrations first.”',
    cueAccent: ['$18,500.'],
    leverageCaption: 'Leverage detected',
    leverageBadge: 'High Power',
    leverageLine: 'Firm 6-week launch. Hold target price; trade scope if pushed.',
    matrixButton: 'Open Matrix',
    transcriptCaption: 'Live transcript',
    speaker: 'Client:',
    transcript:
      '“Could you build the platform in six weeks? And what kind of budget would we be looking at?”',
    primaryButton: 'Negotiate & Estimate',
    secondaryButton: 'Save Deal',
  },
};

// The panel's state in that hold.
const STATE: CopilotState = {
  // Shot 07: the card's border and glow rise with the cue at 2.6 s and hold.
  cueGlow: 1,
  // Shot 08 brings the badge and the sentence in at 0.9 s: not here yet.
  leverageShown: false,
  // The dot pulses while listening; a still shows it at the top of a pulse.
  dotGlow: 1,
};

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
        <StaticPanel content={CONTENT} state={STATE} look={FILM_LOOK} />
      </Tilt>
    </AbsoluteFill>
  );
};
