import {HEAR_HOLD, HEAR_PANEL} from './hear';
import type {NegotiationPane, PanelContent} from './panel/StaticPanel';
import type {CopilotState} from './panel/StaticCopilotPane';

// What the stills of shots 10 and 11 ("Hold" and its close-up) share: the
// panel of shots 07 and 08 on its Negotiation tab, after shot 10's three
// presses. Labels are ui/tabs.py's, figures are worked out as
// core/quoter.py works them out.

// core/quoter.py: DEFAULT_TARGET, DEFAULT_FLOOR and LEVERS, in its order.
const TARGET = 18500;
const FLOOR = 14000;
const LEVERS = [
  {
    label: 'Trade scope: Drop 3D modeler',
    note: 'Removes WebGL preview pipeline · Saves engineering hours',
    delta: -2500,
    arr: 0,
  },
  {
    label: 'Case study & logo waiver discount',
    note: 'Client allows featured video case study and testimonial',
    delta: -1000,
    arr: 0,
  },
  {
    label: 'Upfront quarterly retainer lock',
    note: 'Pay 3 mo upfront at $1,200/mo instead of month-to-month',
    delta: 0,
    arr: 600,
  },
];

// Shot 10 presses all three, at 1.5 s, 2.8 s and 4.1 s.
const APPLIED = [true, true, true];

// negotiate() in core/quoter.py.
const pressed = LEVERS.filter((_, i) => APPLIED[i]);
const current = TARGET + pressed.reduce((sum, lever) => sum + lever.delta, 0);
const arrBonus = pressed.reduce((sum, lever) => sum + lever.arr, 0);

/** The negotiation in numbers, for what the film draws beside the panel. */
export const HOLD = {
  target: TARGET,
  floor: FLOOR,
  current,
  concession: TARGET - current,
  headroom: current - FLOOR,
  arrBonus,
};

/** ui/formatting.py money(): 18500 is `$18,500`, -4500 is `-$4,500`. */
export const money = (amount: number) =>
  `${amount < 0 ? '-' : ''}$${Math.abs(amount).toLocaleString('en-US')}`;

// ui/tabs.py _lever_effect().
const effect = (lever: (typeof LEVERS)[number]) =>
  lever.arr
    ? `+ ${money(lever.arr)} ARR`
    : `${lever.delta < 0 ? '-' : '+'} ${money(Math.abs(lever.delta))}`;

/** The panel of shots 07 and 08, on its second tab. */
export const HOLD_PANEL: PanelContent = {...HEAR_PANEL, activeTab: 1};

/** The header's dot is lit, as in shot 07: the panel is still listening. */
export const HOLD_PANEL_STATE: CopilotState = HEAR_HOLD;

/** The Negotiation tab once shot 10's levers are pressed (ui/tabs.py recalculate()). */
export const HOLD_PANE: NegotiationPane = {
  content: {
    title: 'Negotiation Matrix & Margin Guard',
    marginCaption: 'MARGIN GUARD · SPREAD',
    unit: 'USD',
    figures: [
      {caption: 'QUOTE TARGET', value: money(HOLD.target), tone: 'strong'},
      {caption: 'AGENCY FLOOR', value: money(HOLD.floor), tone: 'muted'},
      {caption: 'MAX CONCESSION', value: money(HOLD.floor - HOLD.target), tone: 'concession'},
    ],
    liveLabel: 'Live quoted',
    live: money(HOLD.current),
    gain: HOLD.arrBonus > 0 ? `+ ${money(HOLD.arrBonus)} ARR` : null,
    concededLabel: 'Conceded',
    conceded: money(-HOLD.concession),
    leversCaption: 'TACTICAL TRADE LEVERS',
    leversHint: 'Apply give-to-gets',
    levers: LEVERS.map((lever) => ({
      label: lever.label,
      note: lever.note,
      effect: effect(lever),
      gain: lever.arr > 0 || lever.delta > 0,
    })),
  },
  state: {
    // The range bar's value over its range: headroom over the spread.
    headroom: HOLD.headroom / (HOLD.target - HOLD.floor),
    applied: APPLIED,
  },
};
