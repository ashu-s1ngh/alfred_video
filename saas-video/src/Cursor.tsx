import type React from 'react';
import {useCurrentFrame} from 'remotion';
import {EASE_IN_OUT, lerp, prog} from './anim';
import {CLICKS, PANEL, T} from './timeline';

// [frame, x, y] in panel coordinates; the cursor rests between equal points.
const PATH: readonly (readonly [number, number, number])[] = [
  [396, 640, 690],
  [T.clickEstimate - 8, 282, 778],
  [T.clickEstimate + 12, 282, 778],
  [T.lever1 - 8, 64, 543],
  [T.lever1 + 14, 64, 543],
  [T.lever2 - 8, 64, 649],
  [T.lever2 + 14, 64, 649],
  [T.lever3 - 8, 64, 755],
  [T.lever3 + 20, 64, 755],
  [T.quoter + 14, 400, 610],
  [T.service1 - 8, 78, 308],
  [T.service1 + 8, 78, 308],
  [T.service2 - 7, 363, 308],
  [T.service2 + 9, 363, 308],
  [T.timeline - 7, 254, 460],
  [T.timeline + 9, 254, 460],
  [T.retainer - 7, 686, 460],
  [T.retainer + 16, 686, 460],
  [T.clickLog - 10, 282, 782],
  [T.clickLog + 16, 282, 782],
  [T.clickSave - 10, 470, 566],
  [T.clickSave + 22, 470, 566],
  [T.clickSave + 56, 760, 760],
];

const position = (frame: number) => {
  if (frame <= PATH[0][0]) {
    return {x: PATH[0][1], y: PATH[0][2]};
  }

  for (let i = 0; i < PATH.length - 1; i++) {
    const [f0, x0, y0] = PATH[i];
    const [f1, x1, y1] = PATH[i + 1];
    if (frame <= f1) {
      const t = prog(frame, f0, f1 - f0, EASE_IN_OUT);
      // A slight arc reads as a hand rather than a tween.
      const arc = Math.sin(t * Math.PI) * Math.min(26, Math.hypot(x1 - x0, y1 - y0) * 0.06);
      return {x: lerp(x0, x1, t) + arc, y: lerp(y0, y1, t) - arc * 0.4};
    }
  }

  const last = PATH[PATH.length - 1];
  return {x: last[1], y: last[2]};
};

export const Cursor: React.FC = () => {
  const frame = useCurrentFrame();
  const first = PATH[0][0];
  const last = PATH[PATH.length - 1][0];
  if (frame < first || frame > last) {
    return null;
  }

  const {x, y} = position(frame);
  const opacity = prog(frame, first, 10) * (1 - prog(frame, last - 14, 14));
  const press = CLICKS.reduce(
    (max, at) => Math.max(max, Math.sin(prog(frame, at - 3, 9, (t) => t) * Math.PI)),
    0,
  );

  return (
    <div style={{position: 'absolute', left: PANEL.x + x, top: PANEL.y + y, opacity}}>
      {CLICKS.map((at) => {
        const t = (frame - at) / 16;
        if (t < 0 || t > 1) {
          return null;
        }

        const size = lerp(14, 96, 1 - (1 - t) ** 3);
        return (
          <div
            key={at}
            style={{
              position: 'absolute',
              left: -size / 2,
              top: -size / 2,
              width: size,
              height: size,
              borderRadius: size,
              border: '2px solid rgba(52,211,153,0.9)',
              backgroundColor: 'rgba(52,211,153,0.12)',
              opacity: (1 - t) * 0.9,
            }}
          />
        );
      })}
      <svg
        width={46}
        height={46}
        viewBox="0 0 24 24"
        style={{
          position: 'absolute',
          left: -5,
          top: -3,
          scale: String(1 - press * 0.16),
          transformOrigin: '20% 12%',
          filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.6))',
        }}
      >
        <path
          d="M4 2.5l15.5 9.2-6.9 1.6-3.6 6.4z"
          fill="#ffffff"
          stroke="#0a0a0d"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
