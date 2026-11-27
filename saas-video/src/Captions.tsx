import type React from 'react';
import {useCurrentFrame} from 'remotion';
import {EASE_IN_OUT, lerp, prog} from './anim';
import {C, mono, sans} from './theme';
import {T} from './timeline';
import {Words} from './Words';

const SCENES = [
  {
    from: T.copilot + 8,
    to: T.negotiate - 4,
    label: 'Live copilot',
    lines: ['Hears the call.', 'Tells you what', 'to say next.'],
    sub: ['Live transcript in.', 'A ready-to-say cue out.'],
  },
  {
    from: T.negotiate + 8,
    to: T.quoter - 2,
    label: 'Negotiation',
    lines: ['Trade scope,', 'not margin.'],
    sub: ['Every concession has a price.', 'Your floor never moves.'],
  },
  {
    from: T.quoter + 12,
    to: T.deals - 4,
    label: 'Smart quoter',
    lines: ['A quote before', 'they finish', 'asking.'],
    sub: ['Services, timeline, retainer.', 'One price range, instantly.'],
  },
  {
    from: T.deals + 8,
    to: T.captionsOut,
    label: 'Deals',
    lines: ['Every deal saved.', 'On your machine.'],
    sub: ['Quotes and deals go straight', 'into a local database.'],
  },
];

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const shown = prog(frame, SCENES[0].from, 16) * (1 - prog(frame, T.captionsOut - 8, 12));
  return (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 936,
        display: 'flex',
        gap: 10,
        opacity: shown,
      }}
    >
      {SCENES.map((scene) => (
        <div
          key={scene.label}
          style={{
            width: 72,
            height: 4,
            borderRadius: 2,
            backgroundColor: 'rgba(255,255,255,0.14)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${prog(frame, scene.from, scene.to - scene.from, (t) => t) * 100}%`,
              height: '100%',
              backgroundColor: C.emerald,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {SCENES.map((scene, i) => {
        if (frame < scene.from || frame > scene.to + 2) {
          return null;
        }

        const exit = prog(frame, scene.to - 10, 10, EASE_IN_OUT);
        const label = prog(frame, scene.from, 18);
        return (
          <div
            key={scene.label}
            style={{
              position: 'absolute',
              left: 100,
              top: 0,
              width: 740,
              height: 1080,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              fontFamily: sans,
              opacity: 1 - exit,
              translate: `0px ${lerp(0, -36, exit)}px`,
              filter: `blur(${exit * 12}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: label,
                fontFamily: mono,
                fontSize: 23,
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: C.emerald,
              }}
            >
              <span>0{i + 1}</span>
              <span
                style={{
                  width: lerp(0, 56, label),
                  height: 2,
                  backgroundColor: C.emerald,
                }}
              />
              <span>{scene.label}</span>
            </div>
            <Words
              lines={scene.lines}
              from={scene.from + 4}
              style={{
                marginTop: 30,
                fontSize: 86,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.045em',
                color: C.strong,
              }}
            />
            <Words
              lines={scene.sub}
              from={scene.from + 26}
              stagger={2}
              style={{
                marginTop: 34,
                fontSize: 36,
                fontWeight: 400,
                lineHeight: 1.36,
                letterSpacing: '-0.015em',
                color: C.muted,
              }}
            />
          </div>
        );
      })}
      <Progress />
    </>
  );
};
