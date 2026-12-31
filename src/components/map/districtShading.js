import { COLOR_SHADES } from '../../content/database.js';

// src/content/color-shades.json: step 0 is "no data", steps 1 to 5 go from least to most.
const NO_DATA = COLOR_SHADES.find((shade) => shade.step === 0);
const STEPS = COLOR_SHADES.filter((shade) => shade.step > 0);

export function getShades(isDark) {
  return STEPS.map((shade) => (isDark ? shade.dark : shade.light));
}

export function getNoDataColor(isDark) {
  return isDark ? NO_DATA.dark : NO_DATA.light;
}

export function getDistrictColor(value, measure, isDark) {
  if (!value) return getNoDataColor(isDark);
  const stepIndex = measure.colorSteps.filter((step) => value >= step).length;
  return getShades(isDark)[stepIndex];
}
