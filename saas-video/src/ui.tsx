import type React from 'react';
import {useCurrentFrame} from 'remotion';
import {lerp} from './anim';
import {C, mono, sans} from './theme';

export const Card: React.FC<{
  readonly children?: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({children, style}) => (
  <div
    style={{
      position: 'relative',
      boxSizing: 'border-box',
      backgroundColor: C.card,
      border: `1px solid ${C.line}`,
      borderRadius: 18,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Caption: React.FC<{
  readonly children: React.ReactNode;
  readonly color?: string;
  readonly size?: number;
}> = ({children, color = '#8b8b94', size = 13}) => (
  <span
    style={{
      fontFamily: mono,
      fontSize: size,
      fontWeight: 500,
      letterSpacing: '0.09em',
      textTransform: 'uppercase',
      color,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

export const Badge: React.FC<{
  readonly children: React.ReactNode;
  readonly tone?: 'emerald' | 'neutral';
  readonly style?: React.CSSProperties;
}> = ({children, tone = 'emerald', style}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: mono,
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '0.06em',
      padding: '5px 11px',
      borderRadius: 8,
      whiteSpace: 'nowrap',
      color: tone === 'emerald' ? C.emerald : C.muted,
      backgroundColor:
        tone === 'emerald' ? C.emeraldFill : 'rgba(255,255,255,0.05)',
      border: `1px solid ${tone === 'emerald' ? C.emeraldLine : C.line}`,
      ...style,
    }}
  >
    {children}
  </span>
);

export const Dot: React.FC<{
  readonly size?: number;
  readonly color?: string;
  readonly pulse?: boolean;
}> = ({size = 9, color = C.emerald, pulse = true}) => {
  const frame = useCurrentFrame();
  const beat = pulse ? (Math.sin(frame / 7) + 1) / 2 : 0;
  return (
    <span
      style={{
        display: 'inline-block',
        flexShrink: 0,
        width: size,
        height: size,
        borderRadius: size,
        backgroundColor: color,
        boxShadow: `0 0 ${lerp(4, 16, beat)}px ${color}`,
        opacity: lerp(0.75, 1, beat),
      }}
    />
  );
};

export const Arrow: React.FC<{
  readonly size?: number;
  readonly color?: string;
}> = ({size = 18, color = 'currentColor'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 12h15M13 6l6 6-6 6"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** A checkbox whose tick draws itself as `checked` goes from 0 to 1. */
export const Check: React.FC<{
  readonly checked: number;
  readonly size?: number;
}> = ({checked, size = 26}) => (
  <span
    style={{
      display: 'inline-flex',
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      boxSizing: 'border-box',
      borderRadius: 8,
      border: `1.5px solid ${checked > 0.05 ? C.emerald : 'rgba(255,255,255,0.24)'}`,
      backgroundColor: `rgba(52,211,153,${checked})`,
      scale: String(1 + Math.sin(Math.min(checked, 1) * Math.PI) * 0.18),
    }}
  >
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="#04130d"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={22}
        strokeDashoffset={22 * (1 - checked)}
      />
    </svg>
  </span>
);

/** Voice bars. `level` 1 is speech, 0 is a flat line. */
export const Waveform: React.FC<{
  readonly bars?: number;
  readonly height?: number;
  readonly level?: number;
  readonly color?: string;
  readonly barWidth?: number;
  readonly gap?: number;
}> = ({bars = 22, height = 28, level = 1, color = C.emerald, barWidth = 3, gap = 3}) => {
  const frame = useCurrentFrame();
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap, height}}>
      {Array.from({length: bars}, (_, i) => {
        const wave =
          Math.sin(frame / 3.1 + i * 0.9) * 0.5 +
          Math.sin(frame / 5.3 + i * 1.7) * 0.3 +
          Math.sin(frame / 2.2 + i * 0.35) * 0.2;
        const amount = 0.12 + Math.abs(wave) * 0.88 * level;
        return (
          <span
            key={i}
            style={{
              width: barWidth,
              height: Math.max(barWidth, height * amount),
              borderRadius: barWidth,
              backgroundColor: color,
              opacity: lerp(0.45, 1, amount),
            }}
          />
        );
      })}
    </span>
  );
};

export const Button: React.FC<{
  readonly children: React.ReactNode;
  readonly primary?: boolean;
  readonly flex?: number;
  readonly pressed?: number;
  readonly style?: React.CSSProperties;
}> = ({children, primary = false, flex = 1, pressed = 0, style}) => (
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
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      color: primary ? '#000000' : C.text,
      backgroundColor: primary ? '#ffffff' : C.cardRaised,
      border: `1px solid ${primary ? '#ffffff' : C.lineStrong}`,
      scale: String(1 - Math.sin(Math.min(pressed, 1) * Math.PI) * 0.035),
      ...style,
    }}
  >
    {children}
  </div>
);
