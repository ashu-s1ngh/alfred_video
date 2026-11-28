import type React from 'react';
import {lerp} from '../../anim';
import {sans} from '../../theme';
import {font, useLook} from './look';
import {Arrow, Badge, Button, Caption, Card, CompactButton, Dot, MicIcon} from './parts';

export type CopilotContent = {
  /** The row above the cue card, as ui/tabs.py builds it: text, timer, button. */
  readonly status: {
    readonly text: string;
    readonly button: string;
  };
  readonly cueCaption: string;
  readonly targetBadge: string;
  readonly cue: string;
  /** Words of the cue set in the accent color. */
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
};

/** The copilot tab of the rough cut's panel (src/panes/CopilotPane.tsx), held still. */
export const StaticCopilotPane: React.FC<{
  readonly content: CopilotContent;
  readonly state: CopilotState;
  /** The timer, when it sits in the status row and not in the header. */
  readonly timer: React.ReactNode;
}> = ({content, state, timer}) => {
  const {color, type, icon} = useLook();
  const {status} = content;
  const {cueGlow} = state;

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 14, fontFamily: sans}}>
      <div style={{height: 36, display: 'flex', alignItems: 'center', gap: 12}}>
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

      <Card
        style={{
          height: 236,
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
            <span
              key={i}
              style={{
                display: 'inline-block',
                marginRight: '0.26em',
                color: content.cueAccent.includes(word) ? color.accent : undefined,
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </Card>

      <Card style={{height: 104, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20}}>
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
              visibility: state.leverageShown ? 'visible' : 'hidden',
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
      </Card>

      <Card style={{height: 132, padding: '18px 24px', backgroundColor: color.transcriptCard}}>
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
      </Card>

      <div style={{display: 'flex', gap: 14}}>
        <Button primary flex={1.4}>
          {content.primaryButton}
          <Arrow />
        </Button>
        <Button>{content.secondaryButton}</Button>
      </div>
    </div>
  );
};
