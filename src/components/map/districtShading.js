// Five steps from least to most, used once a governorate is open.
const SHADES = {
  light: ['#cdeaf1', '#8fd0df', '#4fb3ca', '#0c86a5', '#0b4d6b'],
  dark: ['#1f4c60', '#2b708a', '#3f9ab5', '#7cc7da', '#c9f0f8'],
};

const NO_DATA_COLOR = { light: '#edf1f4', dark: '#2a3b50' };

export function getShades(isDark) {
  return isDark ? SHADES.dark : SHADES.light;
}

export function getNoDataColor(isDark) {
  return isDark ? NO_DATA_COLOR.dark : NO_DATA_COLOR.light;
}

export function getDistrictColor(value, measure, isDark) {
  if (!value) return getNoDataColor(isDark);
  const stepIndex = measure.colorSteps.filter((step) => value >= step).length;
  return getShades(isDark)[stepIndex];
}
