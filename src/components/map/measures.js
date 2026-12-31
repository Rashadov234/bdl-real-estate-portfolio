import { MAP_MEASURES, getMeasureColorSteps } from "../../content/database.js";
import { localized } from "../../i18n/language.js";
import {
  countRecords,
  sumBuiltArea,
  sumLandArea,
} from "../../utils/recordTotals.js";
import {
  formatArea,
  formatNumber,
  formatRecordCount,
} from "../../utils/format.js";

// How each measure in map-measures.json is calculated and written. The ids must match.
const CALCULATIONS = {
  records: {
    getValue: countRecords,
    formatInList: formatRecordCount,
    formatOnMap: formatNumber,
  },
  land: {
    getValue: sumLandArea,
    formatInList: formatArea,
    formatOnMap: formatArea,
  },
  built: {
    getValue: sumBuiltArea,
    formatInList: formatArea,
    formatOnMap: formatArea,
  },
};

/**
 * The measures the map can show, from src/content/map-measures.json.
 *
 * label         button text
 * summary       sentence under the map while all of Lebanon is shown
 * getValue      total for a list of records
 * formatInList  how the value is written in the list beside the map
 * formatOnMap   how the value is written on the map labels
 * colorSteps    lower limits of colours 2 to 5 when districts are shaded
 * colorLabels   legend text for colours 1 to 5
 */
export const MEASURES = MAP_MEASURES.map((measure) => {
  const steps = getMeasureColorSteps(measure.id);
  return {
    key: measure.id,
    label: localized(measure, "label"),
    summary: localized(measure, "summary"),
    ...CALCULATIONS[measure.id],
    // Step 1 starts at the smallest value, so only steps 2 to 5 need a limit.
    colorSteps: steps.slice(1).map((step) => step.minValue),
    colorLabels: steps.map((step) => localized(step, "label")),
  };
});
