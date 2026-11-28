import type React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE_IN_OUT, lerp, prog, steps} from './anim';
import {CopilotPane} from './panes/CopilotPane';
import {DealsPane} from './panes/DealsPane';
import {NegotiationPane} from './panes/NegotiationPane';
import {C, mono, sans} from './theme';
import {CONTENT_H, CONTENT_TOP, INNER_W, PAD, PANEL, PILL, T} from './timeline';
import {Badge, Dot, Waveform} from './ui';

const TABS = ['Live copilot', 'Negotiation', 'Deals CRM', 'Privacy'];
const TAB_W = INNER_W / TABS.length;

/** Where the notch is and how far it has opened, for any frame. */
export const useNotch = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const smooth = {damping: 24, stiffness: 130, mass: 1};
  const at = (start: number) => spring({frame: frame - start, fps, config: smooth});

  const drop = spring({
    frame: frame - T.pillIn,
    fps,
    config: {damping: 13, stiffness: 150, mass: 0.9},
  });
  // Width leads on the way out and height leads on the way back, like a
  // Dynamic Island.
  const wide = at(T.expand) - at(T.collapse + 6);
  const tall = at(T.expand + 6) - at(T.collapse);

  const w = lerp(PILL.w, PANEL.w, wide);
  const h = lerp(PILL.h, PANEL.h, tall);
  const centerX = lerp(960, PANEL.x + PANEL.w / 2, wide);
  const y = lerp(PILL.y, PANEL.y, wide) + lerp(-PILL.y - 90, 0, drop);

  return {x: centerX - w / 2, y, w, h, wide, tall, drop};
};

// A pane leaves from `to` on, so a press just before `to` is seen whole. The
// next pane (its `from` is this `to`) arrives PANE_LAG frames behind it: the
// two cross over blurred and the panel is never empty.
const PANE_EXIT = 8;
const PANE_LAG = 3;

const Pane: React.FC<{
  readonly from: number;
  readonly to: number;
  readonly children: React.ReactNode;
}> = ({from, to, children}) => {
  const frame = useCurrentFrame();
  if (frame < from - 1 || frame > to + PANE_EXIT) {
    return null;
  }

  const enter = prog(frame, from + PANE_LAG, 16);
  const exit = prog(frame, to, PANE_EXIT, EASE_IN_OUT);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: enter * (1 - exit),
        translate: `${lerp(56, 0, enter) + lerp(0, -56, exit)}px 0px`,
        filter: `blur(${lerp(10, 0, enter) + lerp(0, 8, exit)}px)`,
      }}
    >
      {children}
    </div>
  );
};

const PillFace: React.FC<{readonly opacity: number}> = ({opacity}) => (
  <div
    style={{
      position: 'absolute',
      left: '50%',
      top: 0,
      width: PILL.w,
      height: PILL.h,
      marginLeft: -PILL.w / 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      opacity,
      fontFamily: sans,
    }}
  >
    <Dot size={10} />
    <span style={{fontSize: 21, fontWeight: 700, letterSpacing: '-0.01em', color: C.strong}}>
      ALFRED
    </span>
    <span
      style={{
        fontFamily: mono,
        fontSize: 14,
        letterSpacing: '0.1em',
        color: C.emerald,
      }}
    >
      LISTENING
    </span>
    <Waveform bars={7} height={20} />
  </div>
);

const clock = (frame: number) => {
  const seconds = 84 + Math.max(0, Math.floor((frame - T.copilot) / 30));
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
};

const Header: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        left: PAD,
        top: 24,
        width: INNER_W,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 13,
          backgroundColor: '#ffffff',
          color: '#000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          fontWeight: 800,
        }}
      >
        A
      </div>
      <div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{fontSize: 23, fontWeight: 700, letterSpacing: '-0.01em', color: C.strong}}>
            ALFRED
          </span>
          <Badge style={{padding: '3px 9px', fontSize: 12}}>
            <Dot size={7} /> LISTENING
          </Badge>
        </div>
        <div style={{marginTop: 4, fontSize: 17, color: C.muted, whiteSpace: 'nowrap'}}>
          Acme · SaaS discovery &amp; MVP negotiation
        </div>
      </div>
      <span style={{flex: 1}} />
      <span style={{fontFamily: mono, fontSize: 16, color: C.muted, whiteSpace: 'nowrap'}}>
        {clock(frame)} elapsed
      </span>
    </div>
  );
};

const Tabs: React.FC = () => {
  const frame = useCurrentFrame();
  const position = steps(
    frame,
    0,
    [
      [T.negotiate - 4, 1],
      [T.deals - 4, 2],
    ],
    18,
  );
  const stretch = Math.abs(Math.sin(position * Math.PI));

  return (
    <div
      style={{
        position: 'absolute',
        left: PAD,
        top: 104,
        width: INNER_W,
        height: 56,
        boxSizing: 'border-box',
        borderRadius: 16,
        backgroundColor: '#15151a',
        border: `1px solid ${C.line}`,
        display: 'flex',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 5,
          left: 5,
          width: TAB_W - 10,
          height: 44,
          borderRadius: 12,
          backgroundColor: '#2a2a31',
          border: `1px solid ${C.lineStrong}`,
          boxSizing: 'border-box',
          translate: `${position * TAB_W}px 0px`,
          scale: `${1 + stretch * 0.14} ${1 - stretch * 0.08}`,
        }}
      />
      {TABS.map((tab, i) => (
        <div
          key={tab}
          style={{
            position: 'relative',
            width: TAB_W,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            color: Math.abs(position - i) < 0.5 ? C.strong : C.faint,
          }}
        >
          {tab}
        </div>
      ))}
    </div>
  );
};

export const Notch: React.FC = () => {
  const frame = useCurrentFrame();
  const {x, y, w, h, wide, tall} = useNotch();
  if (frame < T.pillIn) {
    return null;
  }

  const panelOpacity = Math.min(1, Math.max(0, (tall - 0.45) / 0.45));
  const pillOpacity = Math.min(1, Math.max(0, 1 - wide * 3.2));
  const radius = lerp(PILL.h / 2, 38, Math.min(1, tall * 2));

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: radius,
        overflow: 'hidden',
        backgroundColor: tall > 0.02 ? C.panel : C.pill,
        border: `1px solid rgba(255,255,255,${lerp(0.14, 0.11, tall)})`,
        boxShadow: [
          `0 ${lerp(18, 70, tall)}px ${lerp(50, 160, tall)}px rgba(0,0,0,0.75)`,
          `0 0 ${lerp(40, 120, tall)}px rgba(52,211,153,${lerp(0.16, 0.07, tall)})`,
          'inset 0 1px 0 rgba(255,255,255,0.08)',
        ].join(', '),
      }}
    >
      <PillFace opacity={pillOpacity} />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          width: PANEL.w,
          height: PANEL.h,
          marginLeft: -PANEL.w / 2,
          opacity: panelOpacity,
          scale: String(lerp(0.94, 1, panelOpacity)),
          transformOrigin: '50% 0%',
          fontFamily: sans,
        }}
      >
        <Header />
        <Tabs />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: CONTENT_TOP - 20,
            width: PANEL.w,
            height: CONTENT_H + 20 + PAD,
            overflow: 'hidden',
            maskImage: `linear-gradient(to bottom, transparent 0px, #000 20px, #000 ${CONTENT_H + 24}px, transparent 100%)`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: PAD,
              top: 20,
              width: INNER_W,
              height: CONTENT_H,
            }}
          >
            <Pane from={-100} to={T.negotiate}>
              <CopilotPane />
            </Pane>
            <Pane from={T.negotiate} to={T.deals}>
              <NegotiationPane />
            </Pane>
            <Pane from={T.deals} to={T.collapse + 60}>
              <DealsPane />
            </Pane>
          </div>
        </div>
      </div>
    </div>
  );
};
