import { CARD_COLORS, GOVERNORATE_COLORS, getSetting } from '../content/database.js';

// The colours are rows in src/content: governorate-colors.json, card-colors.json and
// color-shades.json.

/** One colour per governorate, used on the map, in the lists and in the bars. */
export function getGovernorateColor(governorateId, isDark) {
  return GOVERNORATE_COLORS.get(governorateId)[isDark ? 'dark' : 'light'];
}

// Bars that do not stand for a governorate (districts, zones, property types).
export const NEUTRAL_BAR_COLOR = getSetting('colors.neutralBar');

/** Colour of the line on top of a card, from its id in card-colors.json ("teal", "amber"…). */
export function getCardColor(colorId) {
  return CARD_COLORS.get(colorId).hex;
}
