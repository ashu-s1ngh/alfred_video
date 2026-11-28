import type React from 'react';
import {useCurrentFrame} from 'remotion';
import {lerp, prog} from './anim';

/** Lines of text whose words rise out of a blur one after another. */
export const Words: React.FC<{
  readonly lines: readonly string[];
  readonly from: number;
  readonly stagger?: number;
  readonly duration?: number;
  readonly style?: React.CSSProperties;
}> = ({lines, from, stagger = 3, duration = 20, style}) => {
  const frame = useCurrentFrame();
  let index = 0;
  return (
    <div style={style}>
      {lines.map((line) => (
        <div key={line} style={{whiteSpace: 'nowrap'}}>
          {line.split(' ').map((word, i, words) => {
            const p = prog(frame, from + index * stagger, duration);
            index++;
            return (
              <span
                key={`${word}-${index}`}
                style={{
                  display: 'inline-block',
                  // The gap between words; none after the last, or a centred
                  // line would sit half a gap to the left.
                  marginRight: i === words.length - 1 ? 0 : '0.24em',
                  opacity: p,
                  translate: `0px ${lerp(0.42, 0, p)}em`,
                  filter: `blur(${lerp(14, 0, p)}px)`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
