/** Keeps a value between a minimum and a maximum. */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
