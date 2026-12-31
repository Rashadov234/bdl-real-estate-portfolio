// One colour per governorate, used on the map, in the lists and in the bars.
const GOVERNORATE_COLORS = {
  north: { light: '#0c9fc1', dark: '#0c9fc1' },
  'mount-lebanon': { light: '#7aa02c', dark: '#8db53a' },
  beirut: { light: '#1e3a5f', dark: '#a9c6e8' },
  bekaa: { light: '#e0a030', dark: '#e0a030' },
  south: { light: '#c25b5b', dark: '#d06c6c' },
  nabatieh: { light: '#8a76c9', dark: '#9d8bd8' },
};

export function getGovernorateColor(governorateId, isDark) {
  return GOVERNORATE_COLORS[governorateId][isDark ? 'dark' : 'light'];
}

// Bars that do not stand for a governorate (districts, zones, property types).
export const NEUTRAL_BAR_COLOR = '#0c86a5';

// Coloured line at the top of the cards.
export const CARD_COLORS = {
  teal: '#0c9fc1',
  amber: '#e0a030',
  navy: '#1e3a5f',
  green: '#7aa02c',
  red: '#c25b5b',
  purple: '#8a76c9',
};
