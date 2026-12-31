// The page content tables. Each JSON file in this folder is one table: an array of rows
// that all have the same fields. DATA_MODEL.md at the root of the project describes them.
// The property data (records, places, map outlines) is in public/data and is loaded by
// src/hooks/usePortfolio.js.

import appSettings from "./app-settings.json";
import cardColors from "./card-colors.json";
import colorShades from "./color-shades.json";
import governorateColors from "./governorate-colors.json";
import heroFacts from "./hero-facts.json";
import keyFigures from "./key-figures.json";
import landScenes from "./land-scenes.json";
import languages from "./languages.json";
import mapLabelPlacements from "./map-label-placements.json";
import mapMeasures from "./map-measures.json";
import measureColorSteps from "./measure-color-steps.json";
import translations from "./translations.json";

function bySortOrder(rows) {
  return [...rows].sort((a, b) => a.sortOrder - b.sortOrder);
}

/** Rows keyed by one of their fields, for quick lookups. */
function indexBy(rows, field) {
  return new Map(rows.map((row) => [row[field], row]));
}

export const LANGUAGES = bySortOrder(languages);
export const HERO_FACTS = bySortOrder(heroFacts);
export const KEY_FIGURES = bySortOrder(keyFigures);
export const MAP_MEASURES = bySortOrder(mapMeasures);
export const TRANSLATIONS = indexBy(translations, "key");
export const CARD_COLORS = indexBy(cardColors, "id");
export const GOVERNORATE_COLORS = indexBy(governorateColors, "governorateId");
export const MAP_LABEL_PLACEMENTS = indexBy(
  mapLabelPlacements,
  "governorateId",
);

/** The colour shades from step 0 (no data) to step 5 (most). */
export const COLOR_SHADES = [...colorShades].sort((a, b) => a.step - b.step);

/** The five colour steps of one measure, from least to most. */
export function getMeasureColorSteps(measureId) {
  return measureColorSteps
    .filter((row) => row.measureId === measureId)
    .sort((a, b) => a.step - b.step);
}

/** Keywords that choose a land illustration; the lowest priority number wins. */
export const LAND_SCENES = [...landScenes].sort(
  (a, b) => a.priority - b.priority,
);

const SETTINGS = indexBy(appSettings, "key");

/** The value of one row of app-settings.json. */
export function getSetting(key) {
  if (!SETTINGS.has(key))
    throw new Error(`Missing setting "${key}" in app-settings.json`);
  return SETTINGS.get(key).value;
}
