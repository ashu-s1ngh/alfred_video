import type React from 'react';
import {PILL} from './tokens';

/**
 * The pill at rest at top center (layout T1), placed in the frame by its
 * box: the capsule and its line, and in it what is given, centered as one
 * row.
 */
export const Pill: React.FC<{readonly children?: React.ReactNode}> = ({children}) => {
  const {x, top, w, h, radius, fill, line} = PILL;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top,
        // The line is inside the box, over the fill.
        boxSizing: 'border-box',
        width: w,
        height: h,
        borderRadius: radius,
        backgroundColor: fill,
        border: `1px solid ${line}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </div>
  );
};
