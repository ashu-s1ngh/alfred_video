import type React from 'react';
import {C, sans} from '../theme';
import {WordLines} from './WordLines';

// A caption of the film at rest: a headline and a supporting line in the
// rows of the brief's type table (section 9.2), with no eyebrow and no
// progress bar. The line heights, the tracking and the 34 px between the two
// are the rough cut's caption's (src/Captions.tsx), which reads the frame;
// this does not.
const HEADLINE = {size: 86, weight: 700, lineHeight: 1.05, tracking: '-0.045em', color: C.strong};
const SUPPORTING = {size: 36, weight: 400, lineHeight: 1.36, tracking: '-0.015em', color: C.muted};
const GAP = 34;
const FRAME_H = 1080;

type Type = typeof HEADLINE | typeof SUPPORTING;

/** The lines of one of the two, in its type. */
const Lines: React.FC<{
  readonly lines: readonly string[];
  readonly type: Type;
  readonly marginTop: number;
}> = ({lines, type, marginTop}) => (
  <div
    style={{
      marginTop,
      fontSize: type.size,
      fontWeight: type.weight,
      lineHeight: type.lineHeight,
      letterSpacing: type.tracking,
      color: type.color,
    }}
  >
    <WordLines lines={lines} />
  </div>
);

/**
 * A headline and its supporting line in a column of the frame: left-aligned
 * at `left`, and as a block centered on the frame's middle line (y 540), as
 * the caption column of layout T2 is.
 */
export const CaptionBlock: React.FC<{
  /** The column's left edge and its width, in frame px. */
  readonly left: number;
  readonly width: number;
  readonly headline: readonly string[];
  readonly supporting: readonly string[];
}> = ({left, width, headline, supporting}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top: 0,
      width,
      height: FRAME_H,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      fontFamily: sans,
    }}
  >
    <Lines lines={headline} type={HEADLINE} marginTop={0} />
    <Lines lines={supporting} type={SUPPORTING} marginTop={GAP} />
  </div>
);
