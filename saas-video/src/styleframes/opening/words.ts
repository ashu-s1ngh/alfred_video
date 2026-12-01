// What the stills of shots 02, 03 and 14 share of the opening's words, so
// that shot 03 cannot dim another label, another question or other
// fragments than shot 02 has, or name another speaker in the row under
// them, and shot 14 cannot answer another question than the opening asked.

/** Section 9.2 writes the label in capitals; it is set in them from these. */
export const LABEL = 'Client · live call';

/**
 * The client's question, in the quotation marks of speech and broken as the
 * rough cut has it (src/Hook.tsx).
 */
export const QUESTION_LINES = ['“So… what would', 'this cost us?”'] as const;

/** The name on the spreadsheet's tab, as written. */
export const TAB = 'pricing-v7.xlsx';

// The two notes, as written, on the lines they are broken into.
export const NOTE_LONG = ['what did we', 'quote last time?'] as const;
export const NOTE_SHORT = ['margin??'] as const;

/** Whose turn the row under the question is. */
export const SPEAKER = 'You:';

/**
 * Shot 14's answer after `You:` (section 9.3): 65 characters, the marks of
 * speech and the apostrophe curly, with no space before the opening mark.
 */
export const ANSWER = '“Six weeks, at $18,500. Let’s confirm your core workflows first.”';
