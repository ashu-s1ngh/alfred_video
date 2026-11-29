import type React from 'react';
import {lerp} from '../../anim';
import {mono, sans} from '../../theme';
import {font, useLook} from './look';
import type {TextLook} from './look';

// The rough cut's src/ui.tsx without the frame: what moved there is a prop
// here, and colors and type come from the panel's look.

export const Card: React.FC<{
  readonly children?: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({children, style}) => {
  const {color} = useLook();
  return (
    <div
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        backgroundColor: color.card,
        border: `1px solid ${color.line}`,
        borderRadius: 18,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Every card of the panel's panes that a focus can name. */
export type PanelCard = 'cue' | 'leverage' | 'transcript' | 'margin' | 'levers';

/**
 * How much of a pane is drawn. Whatever is left out keeps its place, so the
 * two halves of a pane laid one over the other make the whole pane.
 */
export type PaneShow =
  | 'all'
  /** These cards alone, without the light they throw on the panel. */
  | {readonly only: readonly PanelCard[]}
  /** Everything else, and of these cards only that light. */
  | {readonly except: readonly PanelCard[]};

/** For a pane's own box: unseen when only some of its cards are drawn. */
export const paneVisibility = (show: PaneShow) =>
  show !== 'all' && 'only' in show ? 'hidden' : undefined;

/** One of a pane's cards, or the part of it that `show` leaves. */
export const PaneCard: React.FC<{
  readonly name: PanelCard;
  readonly show: PaneShow;
  readonly style: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({name, show, style, children}) => {
  if (show !== 'all' && 'except' in show && show.except.includes(name)) {
    return (
      <Card
        style={{
          ...style,
          backgroundColor: 'transparent',
          backgroundImage: undefined,
          borderColor: 'transparent',
        }}
      />
    );
  }

  if (show !== 'all' && 'only' in show && show.only.includes(name)) {
    return <Card style={{...style, boxShadow: undefined, visibility: 'visible'}}>{children}</Card>;
  }

  return <Card style={style}>{children}</Card>;
};

export const Caption: React.FC<{
  readonly children: React.ReactNode;
  readonly color?: string;
  readonly type?: TextLook;
}> = ({children, color, type}) => {
  const look = useLook();
  return (
    <span
      style={{
        fontFamily: mono,
        ...font(type ?? look.type.caption),
        letterSpacing: '0.09em',
        textTransform: 'uppercase',
        color: color ?? look.color.caption,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
};

/**
 * A badge's tone. `accent` is the application's emerald. `neutral` is its
 * grey (ui/theme.py 84: muted text on a faint fill with a border), here in
 * the palette's muted and its two hairlines.
 */
export type BadgeTone = 'accent' | 'neutral';

export const Badge: React.FC<{
  readonly children: React.ReactNode;
  readonly type?: TextLook;
  readonly tone?: BadgeTone;
  readonly style?: React.CSSProperties;
}> = ({children, type, tone = 'accent', style}) => {
  const look = useLook();
  const colors =
    tone === 'accent'
      ? {
          color: look.color.accent,
          backgroundColor: look.color.accentFill,
          border: `1px solid ${look.color.accentLine}`,
        }
      : {
          color: look.color.muted,
          backgroundColor: look.color.line,
          border: `1px solid ${look.color.lineStrong}`,
        };
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontFamily: mono,
        ...font(type ?? look.type.badge),
        letterSpacing: '0.06em',
        padding: '5px 11px',
        borderRadius: 8,
        whiteSpace: 'nowrap',
        ...colors,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/** A status dot. `glow` 0 is its dimmest, 1 its brightest. */
export const Dot: React.FC<{
  readonly glow: number;
  readonly size?: number;
}> = ({glow, size = 9}) => {
  const {color} = useLook();
  return (
    <span
      style={{
        display: 'inline-block',
        flexShrink: 0,
        width: size,
        height: size,
        borderRadius: size,
        backgroundColor: color.accent,
        boxShadow: `0 0 ${lerp(4, 16, glow)}px ${color.accent}`,
        opacity: lerp(0.75, 1, glow),
      }}
    />
  );
};

export const Arrow: React.FC<{readonly size?: number}> = ({size = 18}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 12h15M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * A tick box. The application fills a ticked box with the accent and draws
 * no tick (ui/theme.py 153); the film draws one, in the panel's color.
 */
export const Check: React.FC<{readonly checked: boolean}> = ({checked}) => {
  const {color, check} = useLook();
  return (
    <span
      style={{
        display: 'inline-flex',
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        width: check.size,
        height: check.size,
        boxSizing: 'border-box',
        borderRadius: check.radius,
        border: `1px solid ${checked ? color.accent : color.lineStrong}`,
        backgroundColor: checked ? color.accent : undefined,
      }}
    >
      {checked ? (
        <svg width={check.size * 0.62} height={check.size * 0.62} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke={color.panel}
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </span>
  );
};

/** The application's 🎤, as a line drawing: Inter has no such glyph. */
export const MicIcon: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{flexShrink: 0}}>
    <path
      d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Button: React.FC<{
  readonly children: React.ReactNode;
  readonly primary?: boolean;
  readonly flex?: number;
}> = ({children, primary = false, flex = 1}) => {
  const {color, type} = useLook();
  return (
    <div
      style={{
        flex,
        height: 60,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        borderRadius: 16,
        fontFamily: sans,
        ...font(type.button),
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
        color: primary ? color.onStrong : color.text,
        backgroundColor: primary ? color.strong : color.cardRaised,
        border: `1px solid ${primary ? color.strong : color.lineStrong}`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * The application's `compact` button (ui/theme.py 109 and 115): the plain
 * button's fill, line and text color, with less padding and smaller type.
 */
export const CompactButton: React.FC<{readonly children: React.ReactNode}> = ({children}) => {
  const {color, type} = useLook();
  return (
    <div
      style={{
        boxSizing: 'border-box',
        padding: '6px 14px',
        borderRadius: 12,
        fontFamily: sans,
        ...font(type.compactButton),
        whiteSpace: 'nowrap',
        color: color.text,
        backgroundColor: color.cardRaised,
        border: `1px solid ${color.lineStrong}`,
      }}
    >
      {children}
    </div>
  );
};
