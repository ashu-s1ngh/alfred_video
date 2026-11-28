import type React from 'react';
import {mono, sans} from '../../theme';
import {
  LEVER_GAP,
  LEVER_H,
  LEVERS_HEAD_GAP,
  LEVERS_HEAD_H,
  MARGIN_H,
  MARGIN_PAD,
  MARGIN_ROWS,
  ROW_GAP,
  TITLE_H,
} from './layout';
import {font, useLook} from './look';
import {Caption, Check, PaneCard, paneVisibility} from './parts';
import type {PaneShow} from './parts';

/** One of the three figures over the bar. `tone` is how the application colors it. */
export type MarginFigure = {
  readonly caption: string;
  readonly value: string;
  readonly tone: 'strong' | 'muted' | 'concession';
};

export type Lever = {
  readonly label: string;
  readonly note: string;
  readonly effect: string;
  /** The effect is something gained: the application prints it in the accent. */
  readonly gain: boolean;
};

/** The top of the Negotiation tab as ui/tabs.py builds it: every string as printed. */
export type NegotiationContent = {
  readonly title: string;
  readonly marginCaption: string;
  readonly unit: string;
  readonly figures: readonly MarginFigure[];
  readonly liveLabel: string;
  readonly live: string;
  /** What the levers have gained beside the price; the application hides it at nothing. */
  readonly gain: string | null;
  readonly concededLabel: string;
  readonly conceded: string;
  readonly leversCaption: string;
  readonly leversHint: string;
  readonly levers: readonly Lever[];
};

export type NegotiationState = {
  /**
   * How far the live price is from the floor (0) to the target (1): the
   * bar's filled share. The fill's rounded end, and a knob if the look has
   * one, are on that price.
   */
  readonly headroom: number;
  /** Which levers are ticked, in the order of the content's levers. */
  readonly applied: readonly boolean[];
};

/** Monospaced text set as written. */
const Readout: React.FC<{
  readonly color: string;
  readonly children: React.ReactNode;
}> = ({color, children}) => {
  const {type} = useLook();
  return (
    <span style={{fontFamily: mono, ...font(type.readout), color, whiteSpace: 'nowrap'}}>
      {children}
    </span>
  );
};

const Figure: React.FC<{readonly figure: MarginFigure}> = ({figure}) => {
  const {color, type} = useLook();
  return (
    <div style={{flex: 1}}>
      <div style={{height: 22, display: 'flex', alignItems: 'center'}}>
        <Caption>{figure.caption}</Caption>
      </div>
      <div
        style={{
          marginTop: 6,
          ...font(type.figure),
          lineHeight: '34px',
          letterSpacing: '-0.02em',
          fontVariantNumeric: 'tabular-nums',
          color: color[figure.tone],
        }}
      >
        {figure.value}
      </div>
    </div>
  );
};

const MarginBar: React.FC<{readonly headroom: number}> = ({headroom}) => {
  const {color, knob} = useLook();
  const share = Math.min(Math.max(headroom, 0), 1);
  const radius = MARGIN_ROWS.bar / 2;
  return (
    <div
      style={{
        position: 'relative',
        height: MARGIN_ROWS.bar,
        borderRadius: radius,
        backgroundColor: color.barTrack,
      }}
    >
      {/* Round at both ends, as the application's chunk is: its radius is
          half the bar's height (ui/theme.py 157). The fill is cut to its
          share and not sized to it: a box's edge is drawn on a whole pixel of
          the panel, a cut ends where the price is. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: color.accent,
          clipPath: `inset(0 ${(1 - share) * 100}% 0 0 round ${radius}px)`,
        }}
      />
      {knob > 0 ? (
        <div
          style={{
            position: 'absolute',
            top: (MARGIN_ROWS.bar - knob) / 2,
            left: `${share * 100}%`,
            width: knob,
            height: knob,
            marginLeft: -knob / 2,
            borderRadius: knob / 2,
            backgroundColor: color.knob,
            boxShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}
        />
      ) : null}
    </div>
  );
};

/**
 * The top of the Negotiation tab, held still: the rough cut's geometry
 * (src/panes/NegotiationPane.tsx) with the application's rows, in its order.
 */
export const StaticNegotiationPane: React.FC<{
  readonly content: NegotiationContent;
  readonly state: NegotiationState;
  readonly show?: PaneShow;
}> = ({content, state, show = 'all'}) => {
  const {color, type} = useLook();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        fontFamily: sans,
        visibility: paneVisibility(show),
      }}
    >
      <div
        style={{
          height: TITLE_H,
          display: 'flex',
          alignItems: 'center',
          ...font(type.title),
          letterSpacing: '-0.02em',
          color: color.strong,
          whiteSpace: 'nowrap',
        }}
      >
        {content.title}
      </div>

      <PaneCard name="margin" show={show} style={{marginTop: ROW_GAP, height: MARGIN_H, padding: MARGIN_PAD}}>
        <div
          style={{
            height: MARGIN_ROWS.caption,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Caption>{content.marginCaption}</Caption>
          <Caption>{content.unit}</Caption>
        </div>
        <div style={{marginTop: MARGIN_ROWS.captionGap, height: MARGIN_ROWS.figures, display: 'flex'}}>
          {content.figures.map((figure) => (
            <Figure key={figure.caption} figure={figure} />
          ))}
        </div>
        <div style={{marginTop: MARGIN_ROWS.figuresGap}}>
          <MarginBar headroom={state.headroom} />
        </div>
        <div
          style={{
            marginTop: MARGIN_ROWS.barGap,
            height: MARGIN_ROWS.live,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* One baseline for the labels and the larger price between them. */}
          <div style={{flex: 1, display: 'flex', alignItems: 'baseline', gap: 12}}>
            <Readout color={color.muted}>{content.liveLabel}</Readout>
            <span
              style={{
                ...font(type.live),
                letterSpacing: '-0.03em',
                fontVariantNumeric: 'tabular-nums',
                color: color.strong,
                whiteSpace: 'nowrap',
              }}
            >
              {content.live}
            </span>
            {content.gain === null ? null : <Readout color={color.accent}>{content.gain}</Readout>}
            <span style={{flex: 1}} />
            <Readout color={color.muted}>{content.concededLabel}</Readout>
            <Readout color={color.concession}>{content.conceded}</Readout>
          </div>
        </div>
      </PaneCard>

      <div
        style={{
          marginTop: ROW_GAP,
          height: LEVERS_HEAD_H,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Caption>{content.leversCaption}</Caption>
        <span style={{...font(type.hint), color: color.hint, whiteSpace: 'nowrap'}}>
          {content.leversHint}
        </span>
      </div>

      <div
        style={{
          marginTop: LEVERS_HEAD_GAP,
          display: 'flex',
          flexDirection: 'column',
          gap: LEVER_GAP,
        }}
      >
        {content.levers.map((lever, i) => {
          const ticked = state.applied[i] ?? false;
          return (
            <PaneCard
              key={lever.label}
              name="levers"
              show={show}
              style={{
                height: LEVER_H,
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                ...(ticked
                  ? {
                      borderColor: color.accentLine,
                      backgroundImage: `linear-gradient(${color.accentTint}, ${color.accentTint})`,
                    }
                  : {}),
              }}
            >
              <Check checked={ticked} />
              <div style={{flex: 1}}>
                <div
                  style={{
                    ...font(type.leverLabel),
                    letterSpacing: '-0.015em',
                    color: color.strong,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {lever.label}
                </div>
                <div
                  style={{
                    marginTop: 5,
                    ...font(type.leverNote),
                    color: color.muted,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {lever.note}
                </div>
              </div>
              <Readout color={lever.gain ? color.accent : color.muted}>{lever.effect}</Readout>
            </PaneCard>
          );
        })}
      </div>
    </div>
  );
};
