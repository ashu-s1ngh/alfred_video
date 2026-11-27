import type React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {EASE_IN_OUT, lerp, prog} from './anim';
import {C, mono, sans} from './theme';
import {Dot} from './ui';
import {Words} from './Words';

/** Wordmark, tagline and one mono line, under the collapsed notch. */
export const Brand: React.FC<{
  readonly from: number;
  readonly to?: number;
  readonly line: string;
}> = ({from, to, line}) => {
  const frame = useCurrentFrame();
  if (frame < from || (to !== undefined && frame > to + 24)) {
    return null;
  }

  const exit = to === undefined ? 0 : prog(frame, to, 22, EASE_IN_OUT);
  const mark = prog(frame, from + 42, 20);

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        fontFamily: sans,
        opacity: 1 - exit,
        translate: `${lerp(0, -220, exit)}px 0px`,
        filter: `blur(${exit * 16}px)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 352,
          display: 'flex',
          fontSize: 250,
          fontWeight: 800,
          lineHeight: 1,
        }}
      >
        {'ALFRED'.split('').map((letter, i) => {
          const p = prog(frame, from + i * 3, 26);
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                padding: '0 0.04em',
                margin: '0 -0.062em',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  translate: `0px ${lerp(105, 0, p)}%`,
                  backgroundImage: 'linear-gradient(180deg, #ffffff 30%, #9a9aa5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {letter}
              </span>
            </span>
          );
        })}
      </div>
      <Words
        lines={['Your agency. In sync.']}
        from={from + 24}
        stagger={4}
        style={{
          position: 'absolute',
          top: 638,
          fontSize: 58,
          fontWeight: 500,
          letterSpacing: '-0.03em',
          color: C.text,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 760,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          opacity: mark,
          translate: `0px ${lerp(14, 0, mark)}px`,
          fontFamily: mono,
          fontSize: 23,
          letterSpacing: '0.2em',
          color: C.muted,
          whiteSpace: 'nowrap',
        }}
      >
        <Dot size={9} />
        {line}
      </div>
    </AbsoluteFill>
  );
};
