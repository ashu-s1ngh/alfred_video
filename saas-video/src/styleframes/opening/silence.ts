// The clock of shot 02's `You:` row (brief section 9.3). Times are seconds
// into shot 02, the film's 0:03.0; shot 03 goes on with the same clock.

/** `You:` and the caret arrive. */
const CARET_FROM = 0.2;

/** The chip arrives, and the counter's zero. */
const COUNTER_ZERO = 0.4;

// The whole tenths of a second that have passed since the counter's zero,
// never rounded up. Counted in whole milliseconds, so that 2.5 s is 21
// tenths and not 20.999...
const tenths = (at: number) =>
  Math.floor((Math.round(at * 1000) - Math.round(COUNTER_ZERO * 1000)) / 100);

/**
 * What the counter reads at that time: the seconds with one decimal, as
 * `0.0s of silence`. Null before the chip has arrived.
 */
export const silenceCounter = (at: number): string | null => {
  const passed = tenths(at);
  if (passed < 0) {
    return null;
  }
  return `${Math.floor(passed / 10)}.${passed % 10}s of silence`;
};

/**
 * Whether the caret is lit at that time: from its arrival, and from the
 * counter's zero on the counter's clock, lit while its decimal is 0 to 4.
 */
export const caretLit = (at: number): boolean => {
  if (Math.round(at * 1000) < Math.round(CARET_FROM * 1000)) {
    return false;
  }
  const passed = tenths(at);
  return passed < 0 || passed % 10 < 5;
};
