import type React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {lerp, prog} from '../anim';
import {C, sans} from '../theme';
import {T} from '../timeline';
import {Arrow, Badge, Button, Caption, Card, Dot, Waveform} from '../ui';

const TRANSCRIPT =
  'Could you build the platform in six weeks? And what kind of budget would we be looking at?';
const TYPING = 58;

const CUE: readonly (readonly [string, boolean])[] = [
  ['“A', false],
  ['six-week', false],
  ['MVP', false],
  ['is', false],
  ['completely', false],
  ['achievable', false],
  ['at', false],
  ['$18,500.', true],
  ['Let’s', false],
  ['confirm', false],
  ['your', false],
  ['core', false],
  ['workflows', false],
  ['and', false],
  ['API', false],
  ['integrations', false],
  ['first.”', false],
];

const Skeleton: React.FC<{readonly widths: readonly string[]; readonly opacity: number}> = ({
  widths,
  opacity,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 6, opacity}}>
      {widths.map((width, i) => (
        <div
          key={i}
          style={{
            width,
            height: 15,
            marginBottom: 25,
            borderRadius: 8,
            backgroundImage:
              'linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0.05) 100%)',
            backgroundSize: '60% 100%',
            backgroundRepeat: 'no-repeat',
            backgroundColor: 'rgba(255,255,255,0.05)',
            backgroundPositionX: `${((frame * 4 + i * 30) % 260) - 80}%`,
          }}
        />
      ))}
    </div>
  );
};

export const CopilotPane: React.FC = () => {
  const frame = useCurrentFrame();
  const typed = Math.round(
    prog(frame, T.transcript, TYPING, Easing.linear) * TRANSCRIPT.length,
  );
  const speaking = prog(frame, T.transcript - 6, 8) * (1 - prog(frame, T.transcript + TYPING, 14));
  const thinking = prog(frame, T.transcript + 30, 10) * (1 - prog(frame, T.cue - 4, 8));
  const cueGlow = prog(frame, T.cue, 14) * (1 - prog(frame, T.cue + 50, 40) * 0.6);
  const leverage = prog(frame, T.leverage, 22);
  const pressed = prog(frame, T.clickEstimate, 10, Easing.linear);

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 14, fontFamily: sans}}>
      <div style={{height: 36, display: 'flex', alignItems: 'center', gap: 12}}>
        <Waveform level={lerp(0.12, 1, speaking)} bars={14} height={24} />
        <span style={{fontSize: 18, color: C.muted}}>Listening to client discussion</span>
        <span style={{flex: 1}} />
        <Caption>Microphone</Caption>
      </div>

      <Card
        style={{
          height: 236,
          padding: 24,
          backgroundColor: C.cardRaised,
          borderColor: `rgba(52,211,153,${lerp(0.1, 0.5, cueGlow)})`,
          boxShadow: `0 0 ${lerp(0, 60, cueGlow)}px rgba(52,211,153,${0.16 * cueGlow})`,
        }}
      >
        <div style={{height: 30, display: 'flex', alignItems: 'center', gap: 10}}>
          <Dot />
          <Caption color={C.text} size={14}>
            Say this next · real-time cue
          </Caption>
          <span style={{flex: 1}} />
          <Badge>TARGET $18.5K</Badge>
        </div>
        <div style={{position: 'relative', marginTop: 16}}>
          <Skeleton widths={['100%', '94%', '58%']} opacity={lerp(0.45, 1, thinking) * (1 - prog(frame, T.cue - 4, 8))} />
          <div
            style={{
              fontSize: 31,
              fontWeight: 600,
              lineHeight: '42px',
              letterSpacing: '-0.022em',
              color: C.strong,
            }}
          >
            {CUE.map(([word, highlight], i) => {
              const p = prog(frame, T.cue + i * 2.6, 14);
              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    marginRight: '0.26em',
                    opacity: p,
                    translate: `0px ${lerp(14, 0, p)}px`,
                    filter: `blur(${lerp(8, 0, p)}px)`,
                    color: highlight ? C.emerald : undefined,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      </Card>

      <Card style={{height: 104, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 30}}>
            <Caption>Leverage detected</Caption>
            <Badge
              style={{
                opacity: leverage,
                scale: String(lerp(0.7, 1, leverage)),
                fontFamily: sans,
                fontSize: 14,
                letterSpacing: 0,
                fontWeight: 600,
              }}
            >
              High Power
            </Badge>
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 19,
              color: C.text,
              whiteSpace: 'nowrap',
              opacity: leverage,
              translate: `0px ${lerp(10, 0, leverage)}px`,
            }}
          >
            Firm 6-week launch. Hold target price; trade scope if pushed.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '11px 16px',
            borderRadius: 12,
            border: `1px solid ${C.lineStrong}`,
            fontSize: 16,
            fontWeight: 600,
            color: C.strong,
            whiteSpace: 'nowrap',
          }}
        >
          Open Matrix <Arrow size={16} />
        </div>
      </Card>

      <Card style={{height: 132, padding: '18px 24px', backgroundColor: '#0b0b0e'}}>
        <Caption>Live transcript</Caption>
        <div
          style={{
            marginTop: 10,
            fontSize: 20,
            lineHeight: '30px',
            fontStyle: 'italic',
            color: '#c4c7c8',
          }}
        >
          <span style={{fontStyle: 'normal', fontWeight: 600, color: C.strong}}>Client: </span>
          {typed > 0 ? `“${TRANSCRIPT.slice(0, typed)}${typed === TRANSCRIPT.length ? '”' : ''}` : ''}
          <span
            style={{
              display: 'inline-block',
              width: 2,
              height: 20,
              marginLeft: 3,
              verticalAlign: 'middle',
              backgroundColor: C.emerald,
              opacity: typed === TRANSCRIPT.length ? 0 : frame % 16 < 10 ? 1 : 0.2,
            }}
          />
        </div>
      </Card>

      <div style={{display: 'flex', gap: 14}}>
        <Button primary flex={1.4} pressed={pressed}>
          Negotiate &amp; Estimate <Arrow />
        </Button>
        <Button>Save Deal</Button>
      </div>
    </div>
  );
};
