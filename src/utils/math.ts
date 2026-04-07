/**
 * Math utilities shared across the app.
 */

/** Restrict a value to an inclusive min/max range. */
export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
