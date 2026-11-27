import {Easing, interpolate} from 'remotion';

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_IN = Easing.bezier(0.5, 0, 0.75, 0);

/** Eased 0→1 progress starting at `start` and lasting `duration` frames. */
export const prog = (
  frame: number,
  start: number,
  duration: number,
  easing: (t: number) => number = EASE_OUT,
) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** A value that eases to each new target at the given frames, in order. */
export const steps = (
  frame: number,
  initial: number,
  changes: readonly (readonly [number, number])[],
  duration = 18,
) => {
  let value = initial;
  for (const [at, target] of changes) {
    value = lerp(value, target, prog(frame, at, duration));
  }
  return value;
};
