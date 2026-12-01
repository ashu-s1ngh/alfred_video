// The vignette of shot 02 (brief section 9.5 and the shot's motion line).
// Times are seconds into shot 02, as in silence.ts.

/** The black at the vignette's outer ellipse as the shot begins and ends. */
const FROM = 0.55;
const TO = 0.7;

/** The shot's length: the vignette deepens at a steady rate over all of it. */
const OVER = 3;

/** The strength is rounded to one part in this many. */
const PLACES = 1_000_000;

/**
 * The vignette's strength at that time, 0 to 1. To the whole millionth: fine
 * enough that every frame of the shot gets its own value (at 60 fps a frame's
 * step is about 0.00083), and still rounded, so that 2.5 s is 0.675 and not a
 * float's 0.6749999999999999.
 */
export const vignetteAt = (at: number): number => {
  const share = Math.min(Math.max(at / OVER, 0), 1);
  return Math.round((FROM + (TO - FROM) * share) * PLACES) / PLACES;
};
