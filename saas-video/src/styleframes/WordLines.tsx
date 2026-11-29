import type React from 'react';

// The film's own lines of type at rest, set as the rough cut sets them
// (src/Words.tsx, which reads the frame): each line unbroken, each word a
// box of its own, 0.24em from the next, and none after the last, so that a
// centered line is centered on its words.
const WORD_GAP = '0.24em';

/** Lines broken where they are given. Size, weight, tracking and color come from around them. */
export const WordLines: React.FC<{readonly lines: readonly string[]}> = ({lines}) => (
  <>
    {lines.map((line) => (
      <div key={line} style={{whiteSpace: 'nowrap'}}>
        {line.split(' ').map((word, i, words) => (
          <span
            key={i}
            style={{display: 'inline-block', marginRight: i === words.length - 1 ? 0 : WORD_GAP}}
          >
            {word}
          </span>
        ))}
      </div>
    ))}
  </>
);
