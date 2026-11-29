import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';

// The rough cut's background (src/Background.tsx) with nothing read from the
// frame: its three drifting lights, grid and vignette as they stand at the
// frame `drift`, and the light behind the panel wherever the still's panel
// is. The rough cut puts that light behind the panel of layout T2 alone.

/** The soft light on the ground behind the open panel (brief section 9.5). */
export type GroundLight = {
  /** Its center in the frame, in px: the panel's. */
  readonly x: number;
  readonly y: number;
  /** Its diameter, in px of the frame. */
  readonly size: number;
  /** 0 to 1; the rough cut's is 0.12 once its panel is open. */
  readonly opacity: number;
};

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

/**
 * The frame's ground. `drift` is the frame of the rough cut whose drift the
 * lights and the grid have, `mood` the color of the first light, and `light`
 * the emerald light behind the panel; without it there is none. `moodAt`
 * puts the first light's center there and not where the drift has it, and
 * `moodAlone` draws that light without the blue one and the white one.
 * `vignette` is the black at the vignette's outer ellipse, 0 to 1 (brief
 * section 9.5): 0.55 where no shot deepens it.
 */
export const Ground: React.FC<{
  readonly drift: number;
  readonly mood: string;
  readonly light?: GroundLight;
  readonly moodAt?: {readonly x: number; readonly y: number};
  readonly moodAlone?: boolean;
  readonly vignette?: number;
}> = ({drift, mood, light, moodAt, moodAlone = false, vignette = 0.55}) => (
  <AbsoluteFill style={{backgroundColor: C.bg, overflow: 'hidden'}}>
    <Blob
      x={moodAt ? moodAt.x : 960 + Math.sin(drift / 110) * 420}
      y={moodAt ? moodAt.y : 180 + Math.cos(drift / 140) * 120}
      size={1500}
      color={mood}
      opacity={0.13}
    />
    {moodAlone ? null : (
      <>
        <Blob
          x={380 + Math.cos(drift / 95) * 260}
          y={900 + Math.sin(drift / 120) * 160}
          size={1300}
          color="#3b82f6"
          opacity={0.07}
        />
        <Blob
          x={1560 + Math.sin(drift / 130 + 2) * 220}
          y={780 + Math.cos(drift / 100 + 1) * 180}
          size={1200}
          color="#ffffff"
          opacity={0.045}
        />
      </>
    )}
    {light ? <Blob {...light} color={C.emerald} /> : null}
    <AbsoluteFill
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
        backgroundSize: '96px 96px',
        backgroundPosition: `${-drift * 0.25}px ${-drift * 0.4}px`,
        maskImage: 'radial-gradient(ellipse 70% 70% at 50% 45%, #000 0%, transparent 100%)',
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage:
          `radial-gradient(ellipse 85% 85% at 50% 50%, transparent 55%, rgba(0,0,0,${vignette}) 100%)`,
      }}
    />
  </AbsoluteFill>
);
