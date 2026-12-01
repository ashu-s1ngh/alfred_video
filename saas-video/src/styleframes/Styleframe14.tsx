import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';
import {Ground} from './Ground';
import {AnswerRow, Opening} from './opening/Opening';
import {Pill} from './opening/Pill';
import {OPENING_DRIFT_SHOT14, OPENING_GROUND} from './opening/tokens';
import {ANSWER, LABEL, QUESTION_LINES, SPEAKER} from './opening/words';

// The film's shot 14 (0:48.0-0:54.0), "Callback": the framing of shot 01
// exactly, now lit emerald, at 4.0 s. The ground: the opening's one light in
// its place, at its size and its strength, in the palette's emerald; the
// grid's drift as that time has it; and the vignette at the ground's own
// 55%, which this shot does not deepen (section 9.5). On it the opening's
// block in its place, with shot 02's label and question: the label row's
// dot, its glow and the flat bars are emerald, at the sizes and strengths
// the amber ones have (sections 9.1 and 9.3). Under it, in shot 02's row,
// `You:` and the answer as two boxes 10 px apart, the two centered as one
// by their boxes; at 4.0 s the row has no caret, and this shot has no chip
// (section 9.3). After the answer the film's tick, whole, emerald and
// flat, 16 px from the closing mark's ink and on the row's middle line; it
// is no part of the line, which is centered without it (section 9.3). Over
// the block the pill at rest at top center, at the film's full scale: the
// capsule alone, with nothing in it (sections 9.1 and 9.3). Not in this
// still yet: what the pill holds.

/** Shot 14 as a still: the opening's ground, lit emerald, and on it the empty pill, the label, the question and the answered `You:` row with its tick. */
export const Styleframe14: React.FC = () => {
  return (
    <AbsoluteFill>
      <Ground {...OPENING_GROUND} mood={C.emerald} drift={OPENING_DRIFT_SHOT14} />
      <Pill />
      <Opening label={LABEL} question={QUESTION_LINES} labelRowColor={C.emerald} />
      <AnswerRow speaker={SPEAKER} answer={ANSWER} ticked />
    </AbsoluteFill>
  );
};
