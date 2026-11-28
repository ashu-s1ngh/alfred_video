import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp} from '../../anim';
import {mono, sans} from '../../theme';
import {CONTENT_H, CONTENT_TOP, INNER_W, PAD, PANEL} from './layout';
import {font, LookContext, useLook} from './look';
import type {PanelLook} from './look';
import {Badge, Dot} from './parts';
import type {PanelCard, PaneShow} from './parts';
import {StaticCopilotPane} from './StaticCopilotPane';
import type {CopilotContent, CopilotState} from './StaticCopilotPane';
import {StaticNegotiationPane} from './StaticNegotiationPane';
import type {NegotiationContent, NegotiationState} from './StaticNegotiationPane';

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

/** What a focus does to everything it leaves out. */
export type Soften = {
  /** 0: nothing is left out. 1: the focus is whole. */
  readonly amount: number;
  /** Blur at amount 1, in the px of whatever it is laid on. */
  readonly blur: number;
  /** Brightness left at amount 1, 0 to 1. */
  readonly dim: number;
};

/** The CSS filter of what a focus leaves out. */
export const soften = ({amount, blur, dim}: Soften) =>
  amount > 0 ? `blur(${amount * blur}px) brightness(${lerp(1, dim, amount)})` : undefined;

/**
 * The cards the camera is on: they stay as they are, and the rest of the
 * panel, its own edge and the light of those cards included, is softened.
 * `blur` is in the panel's px: frame px over the camera's scale.
 */
export type PanelFocus = Soften & {readonly cards: readonly PanelCard[]};

/** The Negotiation tab's pane: what it shows and how far its moving parts have got. */
export type NegotiationPane = {
  readonly content: NegotiationContent;
  readonly state: NegotiationState;
};

export type StaticPanelProps = {
  readonly content: PanelContent;
  readonly state: CopilotState;
  readonly look: PanelLook;
  /** Without it the panel is one layer, sharp all over. */
  readonly focus?: PanelFocus;
  /** With it the panel is on its Negotiation tab: this pane is drawn, not the copilot's. */
  readonly negotiation?: NegotiationPane;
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
  readonly target: Point;
  /** Where in the frame that point is drawn, in px. */
  readonly at: Point;
  readonly children: React.ReactNode;
};

/** A push-in without what it draws: the camera alone. */
export type Camera = Omit<PushInProps, 'children'>;

/** Where a push-in draws a point of the untilted layout, in frame px. */
export const pushedIn = ({scale, target, at}: Camera, point: Point): Point => ({
  x: at.x + (point.x - target.x) * scale,
  y: at.y + (point.y - target.y) * scale,
});

/** The camera pushed in on the panel, square to the lens. */
export const PushIn: React.FC<PushInProps> = ({scale, target, at, children}) => (
  <AbsoluteFill
    style={{
      transformOrigin: `${target.x}px ${target.y}px`,
      transform: `translate(${at.x - target.x}px, ${at.y - target.y}px) scale(${scale})`,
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

// The panel's box in the frame. Its 1 px border is part of the box.
const BOX: React.CSSProperties = {
  position: 'absolute',
  left: PANEL.x,
  top: PANEL.y,
  width: PANEL.w,
  height: PANEL.h,
  borderRadius: 38,
  overflow: 'hidden',
  fontFamily: sans,
};

/** What the box holds: `chrome` (header and tabs) and the pane of the tab it is on. */
const Inside: React.FC<{
  readonly content: PanelContent;
  readonly state: CopilotState;
  readonly negotiation: NegotiationPane | undefined;
  readonly chrome: boolean;
  readonly show: PaneShow;
}> = ({content, state, negotiation, chrome, show}) => (
  // The rough cut centers a 940 px layout in the 938 px left inside the
  // border, so everything sits 1 px left of the inner edge.
  <div style={{position: 'absolute', left: -1, top: 0, width: PANEL.w, height: PANEL.h}}>
    {chrome ? <Header content={content} dotGlow={state.dotGlow} /> : null}
    {chrome ? <Tabs tabs={content.tabs} active={content.activeTab} /> : null}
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
        {negotiation ? (
          <StaticNegotiationPane {...negotiation} show={show} />
        ) : (
          <StaticCopilotPane
            content={content.copilot}
            state={state}
            timer={content.timerPlace === 'status' ? <Timer text={content.timer} /> : null}
            show={show}
          />
        )}
      </div>
    </div>
  </div>
);

/**
 * The open ALFRED panel of the rough cut (src/Notch.tsx) on its copilot tab,
 * with nothing read from the frame: what it shows is `content`, how far its
 * moving parts have got is `state`, its colors and type are `look`, and
 * `focus` softens all of it but the cards it names.
 */
export const StaticPanel: React.FC<StaticPanelProps> = ({
  content,
  state,
  look,
  focus,
  negotiation,
}) => (
  <LookContext.Provider value={look}>
    <div
      style={{
        ...BOX,
        backgroundColor: look.color.panel,
        border: `1px solid ${look.color.panelLine}`,
        boxShadow: [
          '0 70px 160px rgba(0,0,0,0.75)',
          `0 0 120px rgba(${look.color.accentRgb},0.07)`,
          'inset 0 1px 0 rgba(255,255,255,0.08)',
        ].join(', '),
        filter: focus ? soften(focus) : undefined,
      }}
    >
      <Inside
        content={content}
        state={state}
        negotiation={negotiation}
        chrome
        show={focus ? {except: focus.cards} : 'all'}
      />
    </div>
    {focus ? (
      // The cards in focus, in a box of their own over the softened one.
      <div style={{...BOX, border: '1px solid transparent'}}>
        <Inside
          content={content}
          state={state}
          negotiation={negotiation}
          chrome={false}
          show={{only: focus.cards}}
        />
      </div>
    ) : null}
  </LookContext.Provider>
);
