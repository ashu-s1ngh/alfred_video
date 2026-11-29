import type {PanelContent} from './panel/StaticPanel';
import type {CopilotState} from './panel/StaticCopilotPane';

// What the stills of shots 07 and 08 ("Hear" and its close-up) share: one
// panel, so the close-up cannot show different words from the wide shot.

/**
 * The frame of the rough cut whose background (and, in shot 07, caption
 * column) the stills hold: the one Styleframe07Baseline holds.
 */
export const HELD = 396;

// The status row, the timer and the target badge are the application's.
export const HEAR_PANEL: PanelContent = {
  headerBadge: 'LISTENING',
  subtitle: 'Acme · SaaS discovery & MVP negotiation',
  // ui/formatting.py clock(): whole seconds since Start Listening is pressed at
  // 0:16.8 (shot 06 at 2.8 s). Shot 07's still is 0:22.0 (shot 07 at 4.0 s).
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
    // ui/tabs.py DEMO_CUE in full (D13). Its apostrophe is typed straight;
    // here it is the curly one that goes with its own curly quotes.
    cue: '“A six-week MVP is completely achievable at $18,500. Let’s confirm your core workflows and API integrations first before finalizing scoping.”',
    cueAccent: ['$18,500'],
    leverageCaption: 'Leverage detected',
    // ui/tabs.py DEMO_LEVERAGE, both parts in full (D13).
    leverageBadge: 'High Power',
    leverageLine: 'Client has firm 6-week launch. Hold target price; trade scope if pushed.',
    // On one line beside the button, 26 px of the panel before it (section 9.4).
    leverageLines: 1,
    matrixButton: 'Open Matrix',
    transcriptCaption: 'Live transcript',
    speaker: 'Client:',
    transcript:
      '“Could you build the platform in six weeks? And what kind of budget would we be looking at?”',
    primaryButton: 'Negotiate & Estimate',
    secondaryButton: 'Save Deal',
  },
};

/** The panel's state in shot 07's hold (3.9–4.4 s), which shot 08 starts from. */
export const HEAR_HOLD: CopilotState = {
  // Shot 07: the card's border and glow rise with the cue at 2.6 s and hold.
  cueGlow: 1,
  // Shot 08 brings the badge and the sentence in at 0.9 s: not here yet.
  leverageShown: false,
  // The dot pulses while listening; a still shows it at the top of a pulse.
  dotGlow: 1,
  // Shot 08 draws the line under `$18,500` at 1.3 s: not here yet.
  cueUnderline: 0,
};
