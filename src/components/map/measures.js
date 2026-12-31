import { countRecords, sumBuiltArea, sumLandArea } from '../../utils/recordTotals.js';
import { formatArea, formatNumber } from '../../utils/format.js';

/**
 * The three measures the map can show.
 *
 * getValue      total for a list of records
 * formatInList  how the value is written in the list beside the map
 * formatOnMap   how the value is written on the map labels
 * colorSteps    lower limits of colours 2 to 5 when districts are shaded
 * colorLabels   legend text for colours 1 to 5
 * summary       sentence under the map while all of Lebanon is shown
 */
export const MEASURES = [
  {
    key: 'records',
    label: 'Records',
    getValue: countRecords,
    formatInList: (value) => `${formatNumber(value)} records`,
    formatOnMap: formatNumber,
    colorSteps: [10, 50, 100, 200],
    colorLabels: ['1 to 9', '10 to 49', '50 to 99', '100 to 199', '200 or more'],
    summary: 'The North has just over half of the 1,260 records, and Mount Lebanon another third.',
  },
  {
    key: 'land',
    label: 'Land area',
    getValue: sumLandArea,
    formatInList: formatArea,
    formatOnMap: formatArea,
    colorSteps: [50_000, 250_000, 1_000_000, 5_000_000],
    colorLabels: ['Under 0.05 km²', '0.05 to 0.25', '0.25 to 1', '1 to 5', 'Over 5 km²'],
    summary:
      'Bekaa holds 80% of the land on only 61 records. One of its zones, Tfail, covers 41.6 km².',
  },
  {
    key: 'built',
    label: 'Built floor area',
    getValue: sumBuiltArea,
    formatInList: formatArea,
    formatOnMap: formatArea,
    colorSteps: [1_000, 5_000, 8_000, 10_000],
    colorLabels: [
      'Under 1,000 m²',
      '1,000 to 4,999',
      '5,000 to 7,999',
      '8,000 to 9,999',
      '10,000 m² or more',
    ],
    summary: 'Beirut has 45% of the built area and Mount Lebanon 42%. Nabatieh has none.',
  },
];
