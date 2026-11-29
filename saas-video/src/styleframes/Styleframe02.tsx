import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ground} from './Ground';
import {Opening} from './opening/Opening';
import {OPENING_GROUND} from './opening/tokens';

// The film's shot 02 (0:03.0-0:06.0), "The silence": layout T1 in the amber
// act. So far the frame that shots 01 and 02 share: the ground with its one
// amber light, the client's label with the waveform flat, as shot 02 has it,
// and the question. `You:`, the caret, the counter and the fragments are not
// in it yet, and the vignette is the 55% it has before it deepens.

// Section 9.2 writes the label in capitals; it is set in them from these.
const LABEL = 'Client · live call';

// The client's question, in the quotation marks of speech and broken as the
// rough cut has it (src/Hook.tsx).
const QUESTION = ['“So… what would', 'this cost us?”'];

/** Shot 02 as a still: the opening's ground, label and question. */
export const Styleframe02: React.FC = () => {
  return (
    <AbsoluteFill>
      <Ground {...OPENING_GROUND} />
      <Opening label={LABEL} question={QUESTION} />
    </AbsoluteFill>
  );
};
