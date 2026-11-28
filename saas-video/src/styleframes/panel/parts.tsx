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

export const Badge: React.FC<{
  readonly children: React.ReactNode;
  readonly type?: TextLook;
  readonly style?: React.CSSProperties;
}> = ({children, type, style}) => {
  const look = useLook();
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
        color: look.color.accent,
        backgroundColor: look.color.accentFill,
        border: `1px solid ${look.color.accentLine}`,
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
