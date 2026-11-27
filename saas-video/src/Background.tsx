import type React from 'react';
import {AbsoluteFill, interpolateColors, useCurrentFrame} from 'remotion';
import {lerp, prog} from './anim';
import {C} from './theme';
import {PANEL, T} from './timeline';

const Blob: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly color: string;
  readonly opacity: number;
}> = ({x, y, size, color, opacity}) => (
  <div
    style={{
      position: 'absolute',
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      opacity,
      backgroundImage: `radial-gradient(circle closest-side, ${color} 0%, transparent 100%)`,
    }}
  />
);

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  // Amber while the question hangs, emerald once ALFRED is in the frame.
  const mood = interpolateColors(frame, [T.hookOut, T.pillIn + 24], ['#f59e0b', C.emerald]);
  const open = prog(frame, T.expand, 40) * (1 - prog(frame, T.collapse, 40));

  return (
    <AbsoluteFill style={{backgroundColor: C.bg, overflow: 'hidden'}}>
      <Blob
        x={960 + Math.sin(frame / 110) * 420}
        y={180 + Math.cos(frame / 140) * 120}
        size={1500}
        color={mood}
        opacity={0.13}
      />
      <Blob
        x={380 + Math.cos(frame / 95) * 260}
        y={900 + Math.sin(frame / 120) * 160}
        size={1300}
        color="#3b82f6"
        opacity={0.07}
      />
      <Blob
        x={1560 + Math.sin(frame / 130 + 2) * 220}
        y={780 + Math.cos(frame / 100 + 1) * 180}
        size={1200}
        color="#ffffff"
        opacity={0.045}
      />
      <Blob
        x={PANEL.x + PANEL.w / 2}
        y={PANEL.y + PANEL.h / 2 + Math.sin(frame / 45) * 20}
        size={1700}
        color={C.emerald}
        opacity={lerp(0, 0.12, open)}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          backgroundPosition: `${-frame * 0.25}px ${-frame * 0.4}px`,
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 45%, #000 0%, transparent 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            'radial-gradient(ellipse 85% 85% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
