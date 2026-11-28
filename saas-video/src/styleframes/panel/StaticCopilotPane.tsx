import type React from 'react';
import {lerp} from '../../anim';
import {sans} from '../../theme';
import {CUE_H, LEVERAGE_H, ROW_GAP, STATUS_H, TRANSCRIPT_H} from './layout';
import {font, useLook} from './look';
import {
  Arrow,
  Badge,
  Button,
  Caption,
  CompactButton,
  Dot,
  MicIcon,
  PaneCard,
  paneVisibility,
} from './parts';
import type {PaneShow} from './parts';

export type CopilotContent = {
  /** The row above the cue card, as ui/tabs.py builds it: text, timer, button. */
  readonly status: {
    readonly text: string;
    readonly button: string;
  };
  readonly cueCaption: string;
  readonly targetBadge: string;
  readonly cue: string;
  /**
   * Text inside the cue's words set in the accent color. Punctuation next to
   * it keeps the cue's own color.
   */
  readonly cueAccent: readonly string[];
  readonly leverageCaption: string;
  readonly leverageBadge: string;
  readonly leverageLine: string;
  readonly matrixButton: string;
  readonly transcriptCaption: string;
  readonly speaker: string;
  readonly transcript: string;
  readonly primaryButton: string;
  readonly secondaryButton: string;
};

export type CopilotState = {
  /** Glow of the cue card's border and halo, 0 (resting) to 1 (full). */
  readonly cueGlow: number;
  /** Whether the leverage card has its badge and sentence yet. */
  readonly leverageShown: boolean;
  /** Brightness of the pulsing status dots, 0 to 1. */
  readonly dotGlow: number;
  /** How much of the line under the cue's accent figure is drawn, 0 to 1, from the left. */
  readonly cueUnderline: number;
};

/**
 * One word of the cue, with the part of it named in `accents` in the accent
 * color and `underline` (0 to 1) of a line drawn under that part.
 */
const CueWord: React.FC<{
  readonly word: string;
  readonly accents: readonly string[];
  readonly underline: number;
}> = ({word, accents, underline}) => {
  const {color, cueUnderline} = useLook();
  const accent = accents.find((part) => word.includes(part));
  if (accent === undefined) {
    return word;
  }

  const at = word.indexOf(accent);
  // The line is the figure's own background, in padding under its text box:
  // padding under an inline box moves no text, and an element of its own
  // between the figure and the next character would (it ends the run of
  // letter-spacing, 0.7 px here).
  const under = cueUnderline.offset + cueUnderline.thickness;
  const line: React.CSSProperties =
    underline > 0
      ? {
          paddingBottom: Math.max(0, under),
          backgroundImage: `linear-gradient(${color.accent}, ${color.accent})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: `${underline * 100}% ${cueUnderline.thickness}px`,
          backgroundPosition: `left 0px bottom ${Math.max(0, -under)}px`,
        }
      : {};
  return (
    <>
      {word.slice(0, at)}
      <span style={{color: color.accent, ...line}}>{accent}</span>
      {word.slice(at + accent.length)}
    </>
  );
};

/** The copilot tab of the rough cut's panel (src/panes/CopilotPane.tsx), held still. */
export const StaticCopilotPane: React.FC<{
  readonly content: CopilotContent;
  readonly state: CopilotState;
  /** The timer, when it sits in the status row and not in the header. */
  readonly timer: React.ReactNode;
  readonly show?: PaneShow;
}> = ({content, state, timer, show = 'all'}) => {
  const {color, type, icon} = useLook();
  const {status} = content;
  const {cueGlow} = state;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: ROW_GAP,
        fontFamily: sans,
        visibility: paneVisibility(show),
      }}
    >
      <div style={{height: STATUS_H, display: 'flex', alignItems: 'center', gap: 12}}>
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            ...font(type.status),
            color: color.muted,
          }}
        >
          <MicIcon size={icon.status} />
          {status.text}
        </span>
        <span style={{flex: 1}} />
        {timer}
        <CompactButton>{status.button}</CompactButton>
      </div>

      <PaneCard
        name="cue"
        show={show}
        style={{
          height: CUE_H,
          padding: 24,
          backgroundColor: color.cardRaised,
          borderColor: `rgba(${color.accentRgb},${lerp(0.1, 0.5, cueGlow)})`,
          boxShadow: `0 0 ${lerp(0, 60, cueGlow)}px rgba(${color.accentRgb},${0.16 * cueGlow})`,
        }}
      >
        <div style={{height: 30, display: 'flex', alignItems: 'center', gap: 10}}>
          <Dot glow={state.dotGlow} />
          <Caption color={color.text} type={type.cueCaption}>
            {content.cueCaption}
          </Caption>
          <span style={{flex: 1}} />
          <Badge>{content.targetBadge}</Badge>
        </div>
        <div
          style={{
            marginTop: 16,
            ...font(type.cue),
            lineHeight: '42px',
            letterSpacing: '-0.022em',
            color: color.strong,
          }}
        >
          {content.cue.split(' ').map((word, i) => (
            <span key={i} style={{display: 'inline-block', marginRight: '0.26em'}}>
              <CueWord
                word={word}
                accents={content.cueAccent}
                underline={state.cueUnderline}
              />
            </span>
          ))}
        </div>
      </PaneCard>

      <PaneCard
        name="leverage"
        show={show}
        style={{
          height: LEVERAGE_H,
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 30}}>
            <Caption>{content.leverageCaption}</Caption>
            {state.leverageShown ? (
              <Badge type={type.leverageBadge} style={{fontFamily: sans, letterSpacing: 0}}>
                {content.leverageBadge}
              </Badge>
            ) : null}
          </div>
          <div
            style={{
              marginTop: 8,
              ...font(type.leverageLine),
              color: color.text,
              whiteSpace: 'nowrap',
              // Hidden, not removed: the caption above keeps its place.
              visibility: state.leverageShown ? undefined : 'hidden',
            }}
          >
            {content.leverageLine}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '11px 16px',
            borderRadius: 12,
            border: `1px solid ${color.lineStrong}`,
            ...font(type.matrixButton),
            color: color.strong,
            whiteSpace: 'nowrap',
          }}
        >
          {content.matrixButton}
          <Arrow size={16} />
        </div>
      </PaneCard>

      <PaneCard
        name="transcript"
        show={show}
        style={{height: TRANSCRIPT_H, padding: '18px 24px', backgroundColor: color.transcriptCard}}
      >
        <Caption>{content.transcriptCaption}</Caption>
        <div
          style={{
            marginTop: 10,
            ...font(type.transcript),
            lineHeight: '30px',
            fontStyle: 'italic',
            color: color.transcript,
          }}
        >
          <span style={{fontStyle: 'normal', ...font(type.speaker), color: color.strong}}>
            {`${content.speaker} `}
          </span>
          {content.transcript}
        </div>
      </PaneCard>

      <div style={{display: 'flex', gap: ROW_GAP}}>
        <Button primary flex={1.4}>
          {content.primaryButton}
          <Arrow />
        </Button>
        <Button>{content.secondaryButton}</Button>
      </div>
    </div>
  );
};
