import { countRecords, sumBuiltArea, sumLandArea } from '../../utils/recordTotals.js';
import { formatArea, formatNumber, formatRecordCount } from '../../utils/format.js';
import { TEXT } from '../../i18n/text.js';

const { measures } = TEXT.map;

/**
 * The three measures the map can show.
 *
 * label         button text
 * getValue      total for a list of records
 * formatInList  how the value is written in the list beside the map
 * formatOnMap   how the value is written on the map labels
 * colorSteps    lower limits of colours 2 to 5 when districts are shaded
 * colorLabels   legend text for colours 1 to 5
 * summary       sentence under the map while all of Lebanon is shown
 *
 * The texts (label, colorLabels, summary) come from the language files.
 */
export const MEASURES = [
  {
    key: 'records',
    ...measures.records,
    getValue: countRecords,
    formatInList: formatRecordCount,
    formatOnMap: formatNumber,
    colorSteps: [10, 50, 100, 200],
  },
  {
    key: 'land',
    ...measures.land,
    getValue: sumLandArea,
    formatInList: formatArea,
    formatOnMap: formatArea,
    colorSteps: [50_000, 250_000, 1_000_000, 5_000_000],
  },
  {
    key: 'built',
    ...measures.built,
    getValue: sumBuiltArea,
    formatInList: formatArea,
    formatOnMap: formatArea,
    colorSteps: [1_000, 5_000, 8_000, 10_000],
  },
];
