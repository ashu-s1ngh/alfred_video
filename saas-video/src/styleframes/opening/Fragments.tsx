import type React from 'react';
import {mono, sans} from '../../theme';
import {FRAGMENT, FRAGMENT_NOTE, FRAGMENT_TAB} from './tokens';

// The fragments of shot 02 (brief section 9.3): things from the seller's
// desk, the film's own, drawn as plates. Here at rest, each turned about
// the centre of its box and shown at the strength the shot has it at.
// Nothing here reads the frame: what moves in the film is a prop.

/** A point of the 1080p frame, in px. */
type Point = {readonly x: number; readonly y: number};

/**
 * Puts one fragment's box with its centre on that point, whatever the box
 * measures, and turns it about that point. Placed by layout and not by a
 * transform, so that an upright box on whole pixels is drawn on them. The
 * turn is this frame-sized box's, whose own centre is the point: it is in
 * degrees, clockwise on the screen, as CSS `rotate()` has it. The strength
 * is this box's too, and it holds the fragment alone: the fragment is dimmed
 * once and as a whole, its fill, line and words together over what is behind
 * it, with no filter.
 */
const Placed: React.FC<{
  readonly at: Point;
  readonly turn: number;
  readonly strength: number;
  readonly children: React.ReactNode;
}> = ({at, turn, strength, children}) => (
  <div
    style={{
      position: 'absolute',
      left: at.x - 960,
      top: at.y - 540,
      width: 1920,
      height: 1080,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transformOrigin: '50% 50%',
      transform: `rotate(${turn}deg)`,
      opacity: strength,
    }}
  >
    {children}
  </div>
);

// What every fragment is: an opaque plate with a closed 1 px line inside
// its box, and muted words.
const plate: React.CSSProperties = {
  flexShrink: 0,
  boxSizing: 'border-box',
  backgroundColor: FRAGMENT.fill,
  border: `1px solid ${FRAGMENT.line}`,
  fontSize: FRAGMENT.type.size,
  fontWeight: FRAGMENT.type.weight,
  color: FRAGMENT.type.color,
  whiteSpace: 'pre',
};

/**
 * The spreadsheet's tab: a low box with a tab's shoulders, its name in one
 * line in the mono face. As wide as the name and its padding.
 */
export const TabFragment: React.FC<{
  /** The centre of its box. */
  readonly at: Point;
  /** Its turn about that centre, in degrees, clockwise. */
  readonly turn: number;
  /** Its share of full strength, 0 to 1. It is 1 only inside shot 03's dimmed group, so it is always given. */
  readonly strength: number;
  readonly children: string;
}> = ({at, turn, strength, children}) => {
  const {h, radius, pad} = FRAGMENT_TAB;
  return (
    <Placed at={at} turn={turn} strength={strength}>
      <span
        style={{
          ...plate,
          height: h,
          // The line is inside the box, so it is part of the padding.
          padding: `0 ${pad - 1}px`,
          borderRadius: `${radius}px ${radius}px 0 0`,
          fontFamily: mono,
          lineHeight: `${h - 2}px`,
        }}
      >
        {children}
      </span>
    </Placed>
  );
};

// The right edge of a note's box, or its lower one, as it is drawn, and
// `past` px beyond it, measured as a `clip-path` is: from the box as it is
// laid out. A note is as wide as its words, a width with a fraction, and
// `Placed` centres it on a whole pixel, so the edge is laid out between
// pixels and drawn on the nearest whole one: half the box from its centre,
// to the whole pixel.
const drawnEnd = (past: number) => `calc(50% + round(50%, 1px) + ${past}px)`;

// The cut of a note's lower right corner. The box is clipped along the
// diagonal alone: the clip passes the box's other edges by 1 px, so that
// they stay the box's own. The diagonal is the drawn box's, as the cut's
// line is.
const cutClip = (cut: number) =>
  `polygon(-1px -1px, calc(100% + 1px) -1px, calc(100% + 1px) ${drawnEnd(-cut - 1)}, ` +
  `${drawnEnd(1)} ${drawnEnd(-cut - 1)}, ${drawnEnd(-cut - 1)} ${drawnEnd(1)}, ` +
  `${drawnEnd(-cut - 1)} calc(100% + 1px), -1px calc(100% + 1px))`;

// The line along the cut: 1 px of the plate's line just inside the diagonal,
// on a square twice the cut in the box's lower right corner, which the
// diagonal crosses at three quarters. Its inner edge is a ramp of 1 px, as an
// edge is drawn; its outer edge is the clip's.
const cutLine = `linear-gradient(to bottom right, transparent calc(75% - 1.5px), ${FRAGMENT.line} calc(75% - 0.5px))`;

/**
 * A note: a slip of paper with its lower right corner cut off, its words
 * left-aligned in Inter on the lines given. As wide as its longest line and
 * its padding.
 */
export const NoteFragment: React.FC<{
  /** The centre of its box. */
  readonly at: Point;
  /** Its turn about that centre, in degrees, clockwise. */
  readonly turn: number;
  /** Its share of full strength, 0 to 1. It is 1 only inside shot 03's dimmed group, so it is always given. */
  readonly strength: number;
  readonly lines: readonly string[];
}> = ({at, turn, strength, lines}) => {
  const {radius, cut, padX, padY, lineHeight} = FRAGMENT_NOTE;
  return (
    <Placed at={at} turn={turn} strength={strength}>
      <div
        style={{
          ...plate,
          // The line is inside the box, so it is part of the padding.
          padding: `${padY - 1}px ${padX - 1}px`,
          borderRadius: radius,
          clipPath: cutClip(cut),
          // The cut's line is not drawn under the box's line, which it meets
          // at either end; the fill (the second layer) is, as on the tab.
          backgroundImage: `${cutLine}, none`,
          backgroundClip: 'padding-box, border-box',
          backgroundOrigin: 'border-box',
          backgroundSize: `${2 * cut}px ${2 * cut}px, auto`,
          backgroundPosition: 'right bottom, 0 0',
          backgroundRepeat: 'no-repeat',
          fontFamily: sans,
          lineHeight: `${lineHeight}px`,
        }}
      >
        {lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </Placed>
  );
};
