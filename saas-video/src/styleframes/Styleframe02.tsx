import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ground} from './Ground';
import {Opening, YouRow} from './opening/Opening';
import {caretLit, silenceCounter} from './opening/silence';
import {OPENING_GROUND} from './opening/tokens';
import {vignetteAt} from './opening/vignette';

// The film's shot 02 (0:03.0-0:06.0), "The silence": layout T1 in the amber
// act, at 2.5 s. The frame that shots 01 and 02 share: the ground with its
// one amber light, the client's label with the waveform flat, as shot 02 has
// it, and the question; under it the `You:` row, with the caret and the
// counter as that time has them, and the vignette as deep as that time has
// it. The fragments are not in it yet.

// The still's time, in seconds into the shot: the ground's drift in
// opening/tokens.ts is the same moment.
const AT = 2.5;

// Section 9.2 writes the label in capitals; it is set in them from these.
const LABEL = 'Client · live call';

// The client's question, in the quotation marks of speech and broken as the
// rough cut has it (src/Hook.tsx).
const QUESTION = ['“So… what would', 'this cost us?”'];

// Whose turn the row under the question is.
const SPEAKER = 'You:';

/** Shot 02 as a still: the opening's ground, label and question, and the `You:` row. */
export const Styleframe02: React.FC = () => {
  return (
    <AbsoluteFill>
      <Ground {...OPENING_GROUND} vignette={vignetteAt(AT)} />
      <Opening label={LABEL} question={QUESTION} />
      <YouRow speaker={SPEAKER} caretLit={caretLit(AT)} counter={silenceCounter(AT)} />
    </AbsoluteFill>
  );
};
