import {createContext, useContext} from 'react';

export type TextLook = {
  readonly size: number;
  readonly weight: number;
};

/** Every color, text size, text weight and icon size the static panel uses. */
export type PanelLook = {
  readonly color: {
    readonly panel: string;
    readonly card: string;
    readonly cardRaised: string;
    readonly transcriptCard: string;
    readonly tabTrack: string;
    readonly tabActive: string;
    readonly line: string;
    readonly lineStrong: string;
    /** The panel's own outer edge. */
    readonly panelLine: string;
    readonly strong: string;
    /** Text on a `strong` fill: the logo letter and the primary button. */
    readonly onStrong: string;
    readonly text: string;
    readonly muted: string;
    readonly tabInactive: string;
    readonly caption: string;
    readonly transcript: string;
    readonly accent: string;
    readonly accentFill: string;
    readonly accentLine: string;
    /** The accent as `r,g,b`, for glows of any strength. */
    readonly accentRgb: string;
  };
  readonly type: {
    readonly logo: TextLook;
    readonly wordmark: TextLook;
    readonly headerBadge: TextLook;
    readonly subtitle: TextLook;
    readonly timer: TextLook;
    readonly tab: TextLook;
    readonly status: TextLook;
    readonly caption: TextLook;
    readonly cueCaption: TextLook;
    readonly badge: TextLook;
    readonly cue: TextLook;
    readonly leverageBadge: TextLook;
    readonly leverageLine: TextLook;
    readonly matrixButton: TextLook;
    readonly transcript: TextLook;
    readonly speaker: TextLook;
    readonly button: TextLook;
    readonly compactButton: TextLook;
  };
  readonly icon: {
    /** Side of the microphone before the status text, in px. */
    readonly status: number;
  };
  /** The line drawn under the cue's accent figure. */
  readonly cueUnderline: {
    /** Height of the line, in px. */
    readonly thickness: number;
    /**
     * From the bottom of the figure's text box down to the top of the line,
     * in px; negative lifts the line into the box. At the cue's 31 px that
     * bottom is 7.5 px under the baseline.
     */
    readonly offset: number;
  };
};

/**
 * The rough cut's panel, values from src/theme.ts, Notch.tsx, ui.tsx and
 * CopilotPane.tsx, with the few values the rough cut has no part for.
 */
export const ROUGH_CUT_LOOK: PanelLook = {
  color: {
    panel: '#0e0e11',
    card: '#141418',
    cardRaised: '#1b1c22',
    transcriptCard: '#0b0b0e',
    tabTrack: '#15151a',
    tabActive: '#2a2a31',
    line: 'rgba(255,255,255,0.08)',
    lineStrong: 'rgba(255,255,255,0.16)',
    panelLine: 'rgba(255,255,255,0.11)',
    strong: '#ffffff',
    onStrong: '#000000',
    text: '#e5e1e4',
    muted: '#a3a3a3',
    tabInactive: '#737373',
    caption: '#8b8b94',
    transcript: '#c4c7c8',
    accent: '#34d399',
    accentFill: 'rgba(52,211,153,0.12)',
    accentLine: 'rgba(52,211,153,0.38)',
    accentRgb: '52,211,153',
  },
  type: {
    logo: {size: 24, weight: 800},
    wordmark: {size: 23, weight: 700},
    headerBadge: {size: 12, weight: 500},
    subtitle: {size: 17, weight: 400},
    timer: {size: 16, weight: 400},
    tab: {size: 18, weight: 600},
    status: {size: 18, weight: 400},
    caption: {size: 13, weight: 500},
    cueCaption: {size: 14, weight: 500},
    badge: {size: 13, weight: 500},
    cue: {size: 31, weight: 600},
    leverageBadge: {size: 14, weight: 600},
    leverageLine: {size: 19, weight: 400},
    matrixButton: {size: 16, weight: 600},
    transcript: {size: 20, weight: 400},
    speaker: {size: 20, weight: 600},
    button: {size: 19, weight: 600},
    // Not in the rough cut. The application's compact button is its smallest
    // (11 px, weight 500, ui/theme.py 115): here the brief's floor of 17 px.
    compactButton: {size: 17, weight: 500},
  },
  // Not in the rough cut: a little over the 18 px status text, as an emoji is.
  icon: {status: 20},
  // Not in the rough cut. Thinner than the cue's 3.3 px stems, so it reads as
  // a line and not as a bar. Its top is 8 px under the baseline: about its
  // own thickness clear of the comma's tail (5.5 px under), and four times
  // nearer the figure than the highest ink of the line below (18 px under).
  cueUnderline: {thickness: 2, offset: 0.5},
};

/**
 * The launch film's panel (brief sections 9.1, 9.2 and 17): interface text at
 * 17 px or more in weight 500 or 600, every color from the palette, and
 * inactive tabs, captions and the transcript at 4.5:1 or better on their
 * ground. The logo letter stays at 800: it is a mark, not interface text.
 */
export const FILM_LOOK: PanelLook = {
  color: {
    ...ROUGH_CUT_LOOK.color,
    // The stronger of the palette's two hairlines: the panel's edge has the
    // frame's ground behind it, the cards' edges only the panel.
    panelLine: ROUGH_CUT_LOOK.color.lineStrong,
    transcriptCard: '#09090b',
    tabTrack: '#141418',
    tabActive: '#1b1c22',
    tabInactive: '#a3a3a3',
    caption: '#a3a3a3',
    transcript: '#a3a3a3',
  },
  type: {
    ...ROUGH_CUT_LOOK.type,
    wordmark: {size: 23, weight: 600},
    headerBadge: {size: 17, weight: 500},
    subtitle: {size: 17, weight: 500},
    timer: {size: 17, weight: 500},
    status: {size: 18, weight: 500},
    caption: {size: 17, weight: 500},
    cueCaption: {size: 17, weight: 500},
    badge: {size: 17, weight: 500},
    leverageBadge: {size: 17, weight: 600},
    leverageLine: {size: 19, weight: 500},
    matrixButton: {size: 17, weight: 600},
    transcript: {size: 20, weight: 500},
  },
  icon: ROUGH_CUT_LOOK.icon,
  cueUnderline: ROUGH_CUT_LOOK.cueUnderline,
};

export const font = ({size, weight}: TextLook) => ({fontSize: size, fontWeight: weight});

export const LookContext = createContext<PanelLook>(ROUGH_CUT_LOOK);

export const useLook = () => useContext(LookContext);
