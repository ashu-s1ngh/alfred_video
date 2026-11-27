import type React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {EASE_IN, lerp, prog} from './anim';
import {C, mono, sans} from './theme';
import {T} from './timeline';
import {Caption, Dot, Waveform} from './ui';
import {Words} from './Words';

const SILENCE_FROM = 54;

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > T.pillIn + 4) {
    return null;
  }

  const exit = prog(frame, T.hookOut, 18, EASE_IN);
  const talking = 1 - prog(frame, SILENCE_FROM - 8, 10);
  const silence = prog(frame, SILENCE_FROM, 14);
  const seconds = Math.max(0, (frame - SILENCE_FROM) / 30);

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: sans,
        opacity: 1 - exit,
        scale: String(lerp(1, 1.1, exit)),
        filter: `blur(${exit * 18}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          opacity: prog(frame, 2, 14),
        }}
      >
        <Dot size={11} color={C.amber} />
        <Caption size={22} color={C.muted}>
          Client · live call
        </Caption>
        <Waveform bars={16} height={30} level={talking} color={C.amber} barWidth={4} gap={4} />
      </div>
      <Words
        lines={['“So… what would', 'this cost us?”']}
        from={8}
        stagger={5}
        style={{
          marginTop: 36,
          textAlign: 'center',
          fontSize: 132,
          fontWeight: 700,
          lineHeight: 1.06,
          letterSpacing: '-0.045em',
          color: C.strong,
        }}
      />
      <div
        style={{
          marginTop: 56,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          opacity: silence,
          translate: `0px ${lerp(20, 0, silence)}px`,
        }}
      >
        <span style={{fontSize: 46, fontWeight: 500, color: C.muted}}>You:</span>
        <span
          style={{
            width: 4,
            height: 48,
            backgroundColor: C.strong,
            opacity: frame % 18 < 10 ? 1 : 0.15,
          }}
        />
        <span
          style={{
            marginLeft: 12,
            padding: '8px 18px',
            borderRadius: 12,
            border: '1px solid rgba(251,191,36,0.4)',
            backgroundColor: 'rgba(251,191,36,0.1)',
            fontFamily: mono,
            fontSize: 30,
            color: C.amber,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {seconds.toFixed(1)}s of silence
        </span>
      </div>
    </AbsoluteFill>
  );
};
