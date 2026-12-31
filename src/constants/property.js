import { getSetting } from '../content/database.js';

// Set in src/content/app-settings.json.

// In Lebanon a whole property is divided into 2,400 shares.
export const FULL_OWNERSHIP_SHARES = getSetting('property.fullOwnershipShares');

// 105 x 68 metres, used for size comparisons.
export const FOOTBALL_PITCH_AREA = getSetting('property.footballPitchArea');

// Below this area the football pitch comparison says little, so it is left out.
export const MIN_AREA_TO_COMPARE =
  FOOTBALL_PITCH_AREA * getSetting('property.minAreaToCompareInPitches');
