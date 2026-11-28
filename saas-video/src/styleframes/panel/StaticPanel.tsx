import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {mono, sans} from '../../theme';
import {CONTENT_H, CONTENT_TOP, INNER_W, PAD, PANEL} from './layout';
import {font, LookContext, useLook} from './look';
import type {PanelLook} from './look';
import {Badge, Dot} from './parts';
import {StaticCopilotPane} from './StaticCopilotPane';
import type {CopilotContent, CopilotState} from './StaticCopilotPane';

export type PanelContent = {
  readonly headerBadge: string;
  readonly subtitle: string;
  readonly timer: string;
  /** The timer sits at the right of the header or of the copilot's status row. */
  readonly timerPlace: 'header' | 'status';
  readonly tabs: readonly string[];
  readonly activeTab: number;
  readonly copilot: CopilotContent;
};

export type StaticPanelProps = {
  readonly content: PanelContent;
  readonly state: CopilotState;
  readonly look: PanelLook;
};

export type TiltProps = {
  /** Degrees around the vertical axis; negative turns the right edge away. */
  readonly yaw: number;
  /** Degrees around the horizontal axis; positive leans the top away. */
  readonly pitch: number;
  /** Pixels the panel has drifted down. */
  readonly sway: number;
  readonly children: React.ReactNode;
};

/** The tilted plane the panel lies on, turned about the panel's center. */
export const Tilt: React.FC<TiltProps> = ({yaw, pitch, sway, children}) => (
  <AbsoluteFill style={{perspective: 2400}}>
    <AbsoluteFill
      style={{
        transformOrigin: `${PANEL.x + PANEL.w / 2}px ${PANEL.y + PANEL.h / 2}px`,
        transform: `translateY(${sway}px) rotateY(${yaw}deg) rotateX(${pitch}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);

export type Point = {readonly x: number; readonly y: number};

export type PushInProps = {
  /** How many times its layout size the panel is drawn. */
  readonly scale: number;
  /** The point of the untilted layout the camera is on, in frame px. */
  readonly focus: Point;
  /** Where in the frame that point is drawn, in px. */
  readonly at: Point;
  readonly children: React.ReactNode;
};

/** The camera pushed in on the panel, square to the lens. */
export const PushIn: React.FC<PushInProps> = ({scale, focus, at, children}) => (
  <AbsoluteFill
    style={{
      transformOrigin: `${focus.x}px ${focus.y}px`,
      transform: `translate(${at.x - focus.x}px, ${at.y - focus.y}px) scale(${scale})`,
    }}
  >
    {children}
  </AbsoluteFill>
);

const Timer: React.FC<{readonly text: string}> = ({text}) => {
  const {color, type} = useLook();
  return (
    <span
      style={{fontFamily: mono, ...font(type.timer), color: color.muted, whiteSpace: 'nowrap'}}
    >
      {text}
    </span>
  );
};

const Header: React.FC<{
  readonly content: PanelContent;
  readonly dotGlow: number;
}> = ({content, dotGlow}) => {
  const {color, type} = useLook();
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
          backgroundColor: color.strong,
          color: color.onStrong,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...font(type.logo),
        }}
      >
        A
      </div>
      <div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{...font(type.wordmark), letterSpacing: '-0.01em', color: color.strong}}>
            ALFRED
          </span>
          <Badge type={type.headerBadge} style={{padding: '3px 9px'}}>
            <Dot size={7} glow={dotGlow} />
            {content.headerBadge}
          </Badge>
        </div>
        <div
          style={{marginTop: 4, ...font(type.subtitle), color: color.muted, whiteSpace: 'nowrap'}}
        >
          {content.subtitle}
        </div>
      </div>
      <span style={{flex: 1}} />
      {content.timerPlace === 'header' ? <Timer text={content.timer} /> : null}
    </div>
  );
};

const Tabs: React.FC<{
  readonly tabs: readonly string[];
  readonly active: number;
}> = ({tabs, active}) => {
  const {color, type} = useLook();
  const tabWidth = INNER_W / tabs.length;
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
        backgroundColor: color.tabTrack,
        border: `1px solid ${color.line}`,
        display: 'flex',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 5,
          left: 5,
          width: tabWidth - 10,
          height: 44,
          borderRadius: 12,
          backgroundColor: color.tabActive,
          border: `1px solid ${color.lineStrong}`,
          boxSizing: 'border-box',
          translate: `${active * tabWidth}px 0px`,
        }}
      />
      {tabs.map((tab, i) => (
        <div
          key={tab}
          style={{
            position: 'relative',
            width: tabWidth,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...font(type.tab),
            letterSpacing: '-0.01em',
            color: i === active ? color.strong : color.tabInactive,
          }}
        >
          {tab}
        </div>
      ))}
    </div>
  );
};

/**
 * The open ALFRED panel of the rough cut (src/Notch.tsx) on its copilot tab,
 * with nothing read from the frame: what it shows is `content`, how far its
 * moving parts have got is `state`, and its colors and type are `look`.
 */
export const StaticPanel: React.FC<StaticPanelProps> = ({content, state, look}) => (
  <LookContext.Provider value={look}>
    <div
      style={{
        position: 'absolute',
        left: PANEL.x,
        top: PANEL.y,
        width: PANEL.w,
        height: PANEL.h,
        borderRadius: 38,
        overflow: 'hidden',
        backgroundColor: look.color.panel,
        border: `1px solid ${look.color.panelLine}`,
        boxShadow: [
          '0 70px 160px rgba(0,0,0,0.75)',
          `0 0 120px rgba(${look.color.accentRgb},0.07)`,
          'inset 0 1px 0 rgba(255,255,255,0.08)',
        ].join(', '),
        fontFamily: sans,
      }}
    >
      {/* The rough cut centers a 940 px layout in the 938 px left inside the
          border, so everything sits 1 px left of the inner edge. */}
      <div style={{position: 'absolute', left: -1, top: 0, width: PANEL.w, height: PANEL.h}}>
        <Header content={content} dotGlow={state.dotGlow} />
        <Tabs tabs={content.tabs} active={content.activeTab} />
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
            <StaticCopilotPane
              content={content.copilot}
              state={state}
              timer={content.timerPlace === 'status' ? <Timer text={content.timer} /> : null}
            />
          </div>
        </div>
      </div>
    </div>
  </LookContext.Provider>
);
