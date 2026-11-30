import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ground} from './Ground';
import {NoteFragment, TabFragment} from './opening/Fragments';
import {BehindLine, CostLine, Opening, YouRow} from './opening/Opening';
import {caretLit, silenceCounter} from './opening/silence';
import {
  FRAGMENT_NOTE_AT,
  FRAGMENT_NOTE_TURN,
  FRAGMENT_STRENGTH,
  FRAGMENT_TAB,
  OPENING_DRIFT_SHOT03,
  OPENING_GROUND,
} from './opening/tokens';
import {vignetteAt} from './opening/vignette';
import {LABEL, NOTE_LONG, NOTE_SHORT, QUESTION_LINES, SPEAKER, TAB} from './opening/words';

// The film's shot 03 (0:06.0-0:08.0), "The cost": layout T1 in the amber
// act, at 1.0 s. The ground of shots 01 and 02 with its one amber light, the
// grid's drift as that time has it and the vignette as deep as shot 02
// leaves it; what shot 02 has on it, in its place. The three fragments at
// rest and turned, and over them the block, the label's row, flat, and the
// question, are one group, each thing in it at its full strength and the
// group dimmed and blurred, as it has been since 0.3 s (section 9.3). The
// `You:` row is none of that group: it is as shot 02 has it, whole and
// sharp, with the caret and the counter as that time has them. And in
// front, sharp, the film's one line, arrived.

// The still's time, in seconds into the shot: the ground's drift in
// opening/tokens.ts is the same moment.
const AT = 1;

// The vignette's times are seconds into shot 02 (opening/vignette.ts): this
// is that shot's end, where the vignette is at its deepest, 0.70.
const SHOT02_END = 3;

// The `You:` row's clock is shot 02's and runs on through shot 03
// (opening/silence.ts): the still's time on it, 4.0 s into shot 02, where
// the counter reads `3.6s of silence` and the caret is unlit.
const ROW_AT = SHOT02_END + AT;

// The film's own line, with no quotation marks (section 9.3).
const LINE = 'Silence is expensive.';

// How strongly the three fragments are drawn inside the group.
const STRENGTH = FRAGMENT_STRENGTH.shot03;

/** Shot 03 as a still: the opening's ground, the fragments, label and question behind, the `You:` row, and the line. */
export const Styleframe03: React.FC = () => {
  return (
    <AbsoluteFill>
      <Ground {...OPENING_GROUND} drift={OPENING_DRIFT_SHOT03} vignette={vignetteAt(SHOT02_END)} />
      <BehindLine>
        <TabFragment at={FRAGMENT_TAB.at} turn={FRAGMENT_TAB.turn} strength={STRENGTH}>
          {TAB}
        </TabFragment>
        <NoteFragment
          at={FRAGMENT_NOTE_AT.long}
          turn={FRAGMENT_NOTE_TURN.long}
          strength={STRENGTH}
          lines={NOTE_LONG}
        />
        <NoteFragment
          at={FRAGMENT_NOTE_AT.short}
          turn={FRAGMENT_NOTE_TURN.short}
          strength={STRENGTH}
          lines={NOTE_SHORT}
        />
        <Opening label={LABEL} question={QUESTION_LINES} />
      </BehindLine>
      <YouRow speaker={SPEAKER} caretLit={caretLit(ROW_AT)} counter={silenceCounter(ROW_AT)} />
      <CostLine>{LINE}</CostLine>
    </AbsoluteFill>
  );
};
