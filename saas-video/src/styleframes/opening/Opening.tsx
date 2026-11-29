import type React from 'react';
import {mono, sans} from '../../theme';
import {WordLines} from '../WordLines';
import {CALL_LABEL, OPENING_CENTER, QUESTION} from './tokens';

// Nothing here reads the frame: what moves in the film is a prop.

/** The client's voice as bars. With nothing spoken every bar is at its least, a flat dotted line. */
const FlatWaveform: React.FC = () => {
  const {bars, bar, gap, color, opacity} = CALL_LABEL.wave;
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

/** The row over the question: who is speaking, and their voice. */
const CallLabel: React.FC<{readonly children: string}> = ({children}) => {
  const {h, gap, dot, type} = CALL_LABEL;
  return (
    <div style={{height: h, display: 'flex', alignItems: 'center', gap}}>
      <span
        style={{
          flexShrink: 0,
          width: dot.size,
          height: dot.size,
          borderRadius: dot.size,
          backgroundColor: dot.color,
          boxShadow: `0 0 ${dot.glow}px ${dot.color}`,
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
      <FlatWaveform />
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
}> = ({label, question}) => {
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
      <CallLabel>{label}</CallLabel>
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
