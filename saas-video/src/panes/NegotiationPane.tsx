import type React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {EASE_IN_OUT, lerp, prog, steps} from '../anim';
import {C, mono, money, sans} from '../theme';
import {CONTENT_H, T} from '../timeline';
import {Arrow, Badge, Button, Caption, Card, Check} from '../ui';

// Numbers from core/quoter.py.
const TARGET = 18500;
const FLOOR = 14000;

const LEVERS = [
  {
    at: T.lever1,
    label: 'Trade scope: Drop 3D modeler',
    note: 'Removes WebGL preview pipeline · Saves engineering hours',
    effect: '−$2,500',
  },
  {
    at: T.lever2,
    label: 'Case study & logo waiver discount',
    note: 'Client allows featured video case study and testimonial',
    effect: '−$1,000',
  },
  {
    at: T.lever3,
    label: 'Upfront quarterly retainer lock',
    note: 'Pay 3 mo upfront at $1,200/mo instead of month-to-month',
    effect: '+$600 ARR',
  },
];

const SERVICES = [
  {at: T.service1, label: 'FastAPI backend', price: '$8,000'},
  {at: T.service2, label: 'Web application', price: '$5,000'},
  {at: 1e6, label: '3D rendering', price: '$5,000'},
];

const Stat: React.FC<{readonly label: string; readonly value: string}> = ({label, value}) => (
  <div style={{flex: 1}}>
    <Caption>{label}</Caption>
    <div
      style={{
        marginTop: 8,
        fontFamily: mono,
        fontSize: 27,
        fontWeight: 500,
        color: C.strong,
        letterSpacing: '-0.02em',
      }}
    >
      {value}
    </div>
  </div>
);

const Segmented: React.FC<{
  readonly label: string;
  readonly options: readonly string[];
  readonly selectAt: number;
}> = ({label, options, selectAt}) => {
  const frame = useCurrentFrame();
  const position = prog(frame, selectAt + 1, 16, EASE_IN_OUT);
  return (
    <div style={{flex: 1}}>
      <Caption>{label}</Caption>
      <div
        style={{
          position: 'relative',
          marginTop: 12,
          height: 52,
          boxSizing: 'border-box',
          borderRadius: 14,
          backgroundColor: '#0b0b0e',
          border: `1px solid ${C.line}`,
          display: 'flex',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 4,
            bottom: 4,
            left: 4,
            width: `calc(${100 / options.length}% - 8px)`,
            borderRadius: 10,
            backgroundColor: '#2a2a31',
            border: `1px solid ${C.lineStrong}`,
            boxSizing: 'border-box',
            translate: `calc(${position * 100}% + ${position * 8}px) 0px`,
            scale: `${1 + Math.sin(position * Math.PI) * 0.12} 1`,
          }}
        />
        {options.map((option, i) => {
          const active = i === 0 ? 1 - position : i === 1 ? position : 0;
          return (
            <div
              key={option}
              style={{
                position: 'relative',
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 17,
                fontWeight: 600,
                color: active > 0.5 ? C.strong : C.faint,
              }}
            >
              {option}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Matrix: React.FC = () => {
  const frame = useCurrentFrame();
  const current = steps(frame, TARGET, [
    [T.lever1 + 2, 16000],
    [T.lever2 + 2, 15000],
  ], 22);
  const headroom = current - FLOOR;
  const arr = prog(frame, T.lever3 + 2, 18);
  const settle = prog(frame, T.lever2 + 22, 20) * (1 - prog(frame, T.lever2 + 60, 40) * 0.5);

  return (
    <div style={{height: CONTENT_H, display: 'flex', flexDirection: 'column'}}>
      <div style={{height: 34, display: 'flex', alignItems: 'center'}}>
        <span style={{fontSize: 23, fontWeight: 600, letterSpacing: '-0.02em', color: C.strong}}>
          Negotiation Matrix &amp; Margin Guard
        </span>
      </div>

      <Card style={{marginTop: 14, height: 216, padding: 22, backgroundColor: C.cardRaised}}>
        <div style={{display: 'flex', height: 62}}>
          <Stat label="Quote target" value={money(TARGET)} />
          <Stat label="Agency floor" value={money(FLOOR)} />
          <Stat label="Max concession" value={money(TARGET - FLOOR)} />
        </div>
        <div style={{marginTop: 16, height: 36}}>
          <div style={{display: 'flex', justifyContent: 'space-between', height: 18}}>
            <Caption>Margin guard · spread</Caption>
            <Caption>USD</Caption>
          </div>
          <div
            style={{
              position: 'relative',
              marginTop: 8,
              height: 10,
              borderRadius: 6,
              backgroundColor: '#26262b',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: `${(headroom / (TARGET - FLOOR)) * 100}%`,
                borderRadius: 6,
                backgroundImage: `linear-gradient(90deg, rgba(52,211,153,0.55), ${C.emerald})`,
                boxShadow: '0 0 18px rgba(52,211,153,0.5)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: -5,
                left: `${(headroom / (TARGET - FLOOR)) * 100}%`,
                width: 20,
                height: 20,
                marginLeft: -10,
                borderRadius: 10,
                backgroundColor: '#ffffff',
                boxShadow: '0 2px 10px rgba(0,0,0,0.6)',
              }}
            />
          </div>
        </div>
        <div style={{marginTop: 14, height: 44, display: 'flex', alignItems: 'center', gap: 14}}>
          <Caption>Live quoted</Caption>
          <span
            style={{
              fontSize: 38,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: C.strong,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {money(current)}
          </span>
          <Badge style={{opacity: arr, scale: String(lerp(0.7, 1, arr))}}>+$600 ARR</Badge>
          <span style={{flex: 1}} />
          <Badge
            style={{
              fontSize: 14,
              boxShadow: `0 0 ${30 * settle}px rgba(52,211,153,${0.5 * settle})`,
            }}
          >
            {money(headroom)} ABOVE FLOOR
          </Badge>
        </div>
      </Card>

      <div style={{marginTop: 14, height: 24, display: 'flex', alignItems: 'center'}}>
        <Caption>Tactical trade levers</Caption>
        <span style={{flex: 1}} />
        <span style={{fontSize: 15, color: C.faint}}>Apply give-to-gets</span>
      </div>

      <div style={{marginTop: 10, display: 'flex', flexDirection: 'column', gap: 10}}>
        {LEVERS.map((lever) => {
          const on = prog(frame, lever.at + 1, 14);
          return (
            <Card
              key={lever.label}
              style={{
                height: 96,
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                borderColor: `rgba(52,211,153,${lerp(0, 0.42, on)})`,
                backgroundColor: on > 0 ? `rgba(52,211,153,${0.07 * on})` : C.card,
                boxShadow: `inset 0 0 0 1px rgba(255,255,255,${0.07 * (1 - on)})`,
              }}
            >
              <Check checked={on} />
              <div style={{flex: 1}}>
                <div style={{fontSize: 21, fontWeight: 600, letterSpacing: '-0.015em', color: C.strong}}>
                  {lever.label}
                </div>
                <div style={{marginTop: 5, fontSize: 16, color: C.muted}}>{lever.note}</div>
              </div>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 20,
                  fontWeight: 500,
                  color: on > 0.5 ? C.emerald : C.muted,
                }}
              >
                {lever.effect}
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

const Quoter: React.FC = () => {
  const frame = useCurrentFrame();
  // A counter starts at the first quote, so the card never reads $0, and then
  // rolls to each later value.
  const roll = (values: readonly [number, number, number, number]) =>
    steps(
      frame,
      values[0],
      [
        [T.service2 + 2, values[1]],
        [T.timeline + 2, values[2]],
        [T.retainer + 2, values[3]],
      ],
      18,
    );
  const low = roll([8000, 13000, 16250, 19500]);
  const high = roll([10400, 16900, 21125, 25350]);
  const build = roll([8000, 13000, 16250, 16250]);
  const support = prog(frame, T.retainer + 2, 18);
  // The placeholder is all but gone before the range starts to appear, so the
  // two are never readable together.
  const placeholder = 1 - prog(frame, T.service1 + 1, 4);
  const hasQuote = prog(frame, T.service1 + 2, 12);
  const done = prog(frame, T.retainer + 18, 20);
  const pressed = prog(frame, T.clickLog, 10, Easing.linear);

  return (
    <div style={{height: CONTENT_H, display: 'flex', flexDirection: 'column'}}>
      <div style={{height: 24, display: 'flex', alignItems: 'center'}}>
        <Caption>Smart quoter</Caption>
        <span style={{flex: 1}} />
        <span style={{fontSize: 15, color: C.faint}}>Estimate from services</span>
      </div>

      <Card style={{marginTop: 14, height: 150, padding: 20}}>
        <Caption>Services</Caption>
        <div style={{marginTop: 12, display: 'flex', gap: 12}}>
          {SERVICES.map((service) => {
            const on = prog(frame, service.at + 1, 14);
            return (
              <div
                key={service.label}
                style={{
                  flex: 1,
                  height: 76,
                  boxSizing: 'border-box',
                  padding: '0 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  borderRadius: 14,
                  border: `1px solid rgba(${on > 0 ? '52,211,153' : '255,255,255'},${lerp(0.1, 0.45, on)})`,
                  backgroundColor: `rgba(52,211,153,${0.08 * on})`,
                }}
              >
                <Check checked={on} size={24} />
                <div>
                  <div style={{fontSize: 18, fontWeight: 600, color: C.strong, whiteSpace: 'nowrap'}}>
                    {service.label}
                  </div>
                  <div style={{marginTop: 3, fontFamily: mono, fontSize: 14, color: C.muted}}>
                    {service.price}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card style={{marginTop: 14, height: 124, padding: 20, display: 'flex', gap: 20}}>
        <Segmented
          label="Timeline"
          options={['2–4 weeks', '4–6 weeks', '8+ weeks']}
          selectAt={T.timeline}
        />
        <Segmented
          label="Retainer"
          options={['None', '3 months', '6 months']}
          selectAt={T.retainer}
        />
      </Card>

      <Card
        style={{
          marginTop: 14,
          height: 216,
          padding: '26px 28px',
          backgroundColor: C.cardRaised,
          borderColor: `rgba(52,211,153,${lerp(0.08, 0.5, done)})`,
          boxShadow: `0 0 ${70 * done}px rgba(52,211,153,${0.18 * done})`,
        }}
      >
        <Caption>Quoted range</Caption>
        <div style={{position: 'relative', marginTop: 14, height: 76}}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              fontSize: 40,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: C.faint,
              opacity: placeholder,
            }}
          >
            Select a service
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              fontSize: 66,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: C.strong,
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
              opacity: hasQuote,
              translate: `0px ${lerp(16, 0, hasQuote)}px`,
            }}
          >
            {money(low)}
            <span style={{margin: '0 18px', color: C.faint, fontWeight: 400}}>–</span>
            {money(high)}
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            opacity: hasQuote,
          }}
        >
          <Badge tone="neutral" style={{fontSize: 15}}>
            BUILD {money(build)}
          </Badge>
          <Badge style={{fontSize: 15, opacity: support, scale: String(lerp(0.7, 1, support))}}>
            SUPPORT $1,200/MO
          </Badge>
        </div>
      </Card>

      <div style={{marginTop: 14, display: 'flex', gap: 14}}>
        <Button primary flex={1.4} pressed={pressed}>
          Log Deal to CRM &amp; Pipeline <Arrow />
        </Button>
        <Button>Copy Quote Summary</Button>
      </div>
    </div>
  );
};

const SCROLL_GAP = 48;

export const NegotiationPane: React.FC = () => {
  const frame = useCurrentFrame();
  const scroll = prog(frame, T.quoter, 30, EASE_IN_OUT) * (CONTENT_H + SCROLL_GAP);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: SCROLL_GAP,
        fontFamily: sans,
        translate: `0px ${-scroll}px`,
      }}
    >
      <Matrix />
      <Quoter />
    </div>
  );
};
