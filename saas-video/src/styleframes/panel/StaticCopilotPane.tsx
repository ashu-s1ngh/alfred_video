import type React from 'react';
import {useEffect, useRef, useState} from 'react';
import {cancelRender, continueRender, delayRender} from 'remotion';
import {lerp} from '../../anim';
import {sans} from '../../theme';
import {CUE_H, LEVERAGE_LINE_H, leverageH, ROW_GAP, STATUS_H, TRANSCRIPT_H} from './layout';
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
import type {BadgeTone, PaneShow} from './parts';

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
  /**
   * The lines the sentence takes beside the button, 1 unless it wraps. The
   * card's height and what is placed by it follow this count, and the pane
   * stops the render if it draws another.
   */
  readonly leverageLines: number;
  readonly matrixButton: string;
  readonly transcriptCaption: string;
  /** Who said the transcript's line; null for a line that nobody said. */
  readonly speaker: string | null;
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
 * The leverage badge's tone, from its word, as ui/tabs.py _leverage_tone()
 * has it: `high` is emerald, and a word with no level in it (`Pending`) is
 * neutral. `med` is amber there and `low` red, which the film does not have
 * (brief section 9.1), so neither is drawn.
 */
const leverageTone = (level: string): BadgeTone => {
  const word = level.toLowerCase();
  if (word.includes('high')) {
    return 'accent';
  }

  if (word.includes('med') || word.includes('low')) {
    throw new Error(`The film has no amber or red badge for the leverage level "${level}".`);
  }

  return 'neutral';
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

/**
 * The leverage sentence breaks where the browser breaks it, at a word
 * space, but the card's height, the rows under it and the point a camera is
 * on are worked out before any layout from the count its content gives
 * (layout.ts). So the count is checked once the fonts are in: a sentence on
 * other lines than its content says stops the render, and does not stand in
 * a card of the wrong height. Returns the ref of the sentence to count.
 */
const useLineCount = (lines: number) => {
  const sentence = useRef<HTMLDivElement>(null);
  const [handle] = useState(() => delayRender('Counting the lines of the leverage sentence'));
  useEffect(() => {
    let live = true;
    document.fonts.ready.then(() => {
      if (!live) {
        return;
      }

      // A pane that draws the card without its text has nothing to count.
      const drawn = sentence.current
        ? Math.round(sentence.current.offsetHeight / LEVERAGE_LINE_H)
        : lines;
      if (drawn === lines) {
        continueRender(handle);
      } else {
        cancelRender(
          new Error(
            `The leverage sentence takes ${drawn} lines and its content says ${lines}: set leverageLines to ${drawn}.`,
          ),
        );
      }
    });
    return () => {
      live = false;
      continueRender(handle);
    };
  }, [handle, lines]);
  return sentence;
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
  const sentence = useLineCount(content.leverageLines);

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
          height: leverageH(content.leverageLines),
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          // What is left between the sentence and the button, at the least.
          gap: 20,
        }}
      >
        {/* No wider than the room beside the button, whatever it holds. */}
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 30}}>
            <Caption>{content.leverageCaption}</Caption>
            {state.leverageShown ? (
              <Badge
                type={type.leverageBadge}
                tone={leverageTone(content.leverageBadge)}
                style={{fontFamily: sans, letterSpacing: 0}}
              >
                {content.leverageBadge}
              </Badge>
            ) : null}
          </div>
          <div
            ref={sentence}
            style={{
              marginTop: 8,
              ...font(type.leverageLine),
              lineHeight: `${LEVERAGE_LINE_H}px`,
              color: color.text,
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
          {content.speaker === null ? null : (
            <span style={{fontStyle: 'normal', ...font(type.speaker), color: color.strong}}>
              {`${content.speaker} `}
            </span>
          )}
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
