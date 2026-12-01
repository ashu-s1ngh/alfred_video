import type React from 'react';
import {mono, sans} from '../../theme';
import {WordLines} from '../WordLines';
import {
  BEHIND_LINE,
  CALL_LABEL,
  COST_LINE,
  COUNTER_CHIP,
  OPENING_CENTER,
  QUESTION,
  TICK,
  YOU_ROW,
} from './tokens';

// Nothing here reads the frame: what moves in the film is a prop.

/** The client's voice as bars. With nothing spoken every bar is at its least, a flat dotted line. */
const FlatWaveform: React.FC<{readonly color: string}> = ({color}) => {
  const {bars, bar, gap, opacity} = CALL_LABEL.wave;
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap}}>
      {Array.from({length: bars}, (_, i) => (
        <span
          key={i}
          style={{width: bar, height: bar, borderRadius: bar, backgroundColor: color, opacity}}
        />
      ))}
    </span>
  );
};

/** The row over the question: who is speaking, and their voice. The dot, its glow and the bars are in `color`. */
const CallLabel: React.FC<{readonly color: string; readonly children: string}> = ({color, children}) => {
  const {h, gap, dot, type} = CALL_LABEL;
  return (
    <div style={{height: h, display: 'flex', alignItems: 'center', gap}}>
      <span
        style={{
          flexShrink: 0,
          width: dot.size,
          height: dot.size,
          borderRadius: dot.size,
          backgroundColor: color,
          boxShadow: `0 0 ${dot.glow}px ${color}`,
        }}
      />
      <span
        style={{
          fontFamily: mono,
          fontSize: type.size,
          fontWeight: type.weight,
          lineHeight: `${h}px`,
          letterSpacing: type.tracking,
          // Tracking stands after the last letter too: taken back, so that
          // the gap to the waveform is the gap to the dot.
          marginRight: `-${type.tracking}`,
          textTransform: 'uppercase',
          color: type.color,
          whiteSpace: 'nowrap',
        }}
      >
        {children}
      </span>
      <FlatWaveform color={color} />
    </div>
  );
};

/**
 * The opening's block (layout T1): the label's row and under it the
 * question on the lines given, each centered across the frame, and the two
 * as one block centered on y 520. Its place does not depend on what later
 * stands under it.
 */
export const Opening: React.FC<{
  readonly label: string;
  readonly question: readonly string[];
  /** The label row's color: its dot, the dot's glow and the waveform's bars take it, and the label's words do not. The amber act's where none is given. */
  readonly labelRowColor?: string;
}> = ({label, question, labelRowColor = CALL_LABEL.color}) => {
  const {type, gap} = QUESTION;
  const height = CALL_LABEL.h + gap + question.length * type.lineHeight;
  return (
    <div
      style={{
        position: 'absolute',
        left: OPENING_CENTER.x - 960,
        top: OPENING_CENTER.y - height / 2,
        width: 1920,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: sans,
      }}
    >
      <CallLabel color={labelRowColor}>{label}</CallLabel>
      <div
        style={{
          marginTop: gap,
          textAlign: 'center',
          fontSize: type.size,
          fontWeight: type.weight,
          lineHeight: `${type.lineHeight}px`,
          letterSpacing: type.tracking,
          color: type.color,
        }}
      >
        <WordLines lines={question} />
      </div>
    </div>
  );
};

/**
 * What shot 03 has behind its line, as one group over the ground: dimmed
 * and blurred together (section 9.5: the dim and the blur are on what
 * stands on the ground, and the ground has neither).
 */
export const BehindLine: React.FC<{readonly children: React.ReactNode}> = ({children}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: 1920,
      height: 1080,
      opacity: BEHIND_LINE.strength,
      filter: `blur(${BEHIND_LINE.blur}px)`,
    }}
  >
    {children}
  </div>
);

/**
 * Shot 03's line: one line, set as the question is, centered by its box on
 * x 960 and on y 553, the middle of the question's two lines (section 9.3).
 * It is placed in the frame, in front of the block and no part of it, and
 * the block does not move for it.
 */
export const CostLine: React.FC<{readonly children: string}> = ({children}) => {
  const {at, type} = COST_LINE;
  return (
    <div
      style={{
        position: 'absolute',
        left: at.x - 960,
        top: at.y - type.lineHeight / 2,
        width: 1920,
        textAlign: 'center',
        fontFamily: sans,
        fontSize: type.size,
        fontWeight: type.weight,
        lineHeight: `${type.lineHeight}px`,
        letterSpacing: type.tracking,
        color: type.color,
      }}
    >
      <WordLines lines={[children]} />
    </div>
  );
};

/** The silence counter in its chip: a tinted box of a set width, its text centered. */
const CounterChip: React.FC<{readonly children: string | null}> = ({children}) => {
  const {w, h, radius, fill, line, type} = COUNTER_CHIP;
  return (
    <span
      style={{
        flexShrink: 0,
        boxSizing: 'border-box',
        width: w,
        height: h,
        marginLeft: YOU_ROW.chipGap,
        borderRadius: radius,
        backgroundColor: fill,
        border: `1px solid ${line}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: mono,
        fontSize: type.size,
        fontWeight: type.weight,
        lineHeight: `${h - 2}px`,
        color: type.color,
        whiteSpace: 'pre',
        // Before it has arrived its place is kept: the row is laid out once.
        visibility: children === null ? 'hidden' : undefined,
      }}
    >
      {children}
    </span>
  );
};

/**
 * The place of the row under the block (section 9.3): what is in it stands
 * as one row, centered by its boxes on x 960 and on the row's middle line.
 * It is placed in the frame, so the block over it does not move.
 */
const RowUnderBlock: React.FC<{readonly children: React.ReactNode}> = ({children}) => {
  const {x, y, h} = YOU_ROW;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 960,
        top: y,
        width: 1920,
        height: h,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </div>
  );
};

/** The speaker's name at the row's left end: one box, which ends where the face ends its last letter. */
const Speaker: React.FC<{readonly children: string}> = ({children}) => {
  const {h, type} = YOU_ROW;
  return (
    <span
      style={{
        fontFamily: sans,
        fontSize: type.size,
        fontWeight: type.weight,
        lineHeight: `${h}px`,
        letterSpacing: type.tracking,
        // Tracking stands after the last letter too: given back, so that
        // what follows is its gap from the colon as the face sets it.
        marginRight: type.tracking.replace('-', ''),
        color: type.color,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
};

/**
 * The row under the block in shots 02 and 03 (section 9.3): the speaker's
 * name, the caret and the counter chip. An unlit caret is not drawn and
 * keeps its place, as a chip not yet there does.
 */
export const YouRow: React.FC<{
  readonly speaker: string;
  readonly caretLit: boolean;
  /** What the counter reads, or null before the chip has arrived. */
  readonly counter: string | null;
}> = ({speaker, caretLit, counter}) => {
  const {caretGap, caret} = YOU_ROW;
  return (
    <RowUnderBlock>
      <Speaker>{speaker}</Speaker>
      <span
        style={{
          flexShrink: 0,
          width: caret.w,
          height: caret.h,
          marginLeft: caretGap,
          backgroundColor: caret.color,
          visibility: caretLit ? undefined : 'hidden',
        }}
      />
      <CounterChip>{counter}</CounterChip>
    </RowUnderBlock>
  );
};

/**
 * The film's tick (section 9.3): a drawn mark and no character, one stroke
 * of two legs at a right angle with round ends and a round corner, flat.
 * Its box is its ink's.
 */
const Tick: React.FC<{readonly style: React.CSSProperties}> = ({style}) => {
  const {short, long, stroke, color} = TICK;
  const r = stroke / 2;
  const w = short + long + stroke;
  const h = long + stroke;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block', ...style}}>
      <path
        d={`M ${r} ${r + long - short} L ${r + short} ${r + long} L ${r + short + long} ${r}`}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * The row under the block in shot 14 (section 9.3): the speaker's name and,
 * in a box of its own, the answer in the name's type. The answer's box
 * begins where the caret stood, and no space is typed between the two.
 * The tick hangs from the answer's box, after it and on the row's middle
 * line, and is no part of the row: the line is centered without it.
 */
export const AnswerRow: React.FC<{
  readonly speaker: string;
  readonly answer: string;
  /** Whether the tick stands after the answer, whole. */
  readonly ticked: boolean;
}> = ({speaker, answer, ticked}) => {
  const {h, type, caretGap, answerColor} = YOU_ROW;
  return (
    <RowUnderBlock>
      <Speaker>{speaker}</Speaker>
      <span
        style={{
          position: 'relative',
          marginLeft: caretGap,
          fontFamily: sans,
          fontSize: type.size,
          fontWeight: type.weight,
          lineHeight: `${h}px`,
          letterSpacing: type.tracking,
          color: answerColor,
          whiteSpace: 'nowrap',
        }}
      >
        {answer}
        {ticked ? (
          <Tick
            style={{
              position: 'absolute',
              left: `calc(100% + ${TICK.afterAnswer}px)`,
              top: (h - (TICK.long + TICK.stroke)) / 2,
            }}
          />
        ) : null}
      </span>
    </RowUnderBlock>
  );
};
