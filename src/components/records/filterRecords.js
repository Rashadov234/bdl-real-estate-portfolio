import { normalizeText } from '../../utils/normalizeText.js';
import { RECORD_COLUMNS } from './recordColumns.js';

/** Records that match every filter. An empty filter matches everything. */
export function filterRecords(records, filters) {
  const { governorateId, districtId, typeId, zoneId } = filters;
  // With an exact zone chosen, the search box only shows that zone's name.
  const searchText = zoneId ? '' : normalizeText(filters.searchText.trim());

  return records.filter(
    (record) =>
      (!governorateId || record.governorateId === governorateId) &&
      (!districtId || record.districtId === districtId) &&
      (!typeId || record.typeId === typeId) &&
      (!zoneId || record.zoneId === zoneId) &&
      record.searchableText.includes(searchText),
  );
}

export function sortRecords(records, { columnKey, isDescending }) {
  const column = RECORD_COLUMNS.find((c) => c.key === columnKey);

  function compareAscending(a, b) {
    const valueA = column.getSortValue(a);
    const valueB = column.getSortValue(b);
    if (column.isNumber) return valueA - valueB;
    // `numeric` puts parcel 9 before parcel 10.
    return valueA.localeCompare(valueB, undefined, { numeric: true });
  }

  return [...records].sort((a, b) => {
    const order = compareAscending(a, b);
    return (isDescending ? -order : order) || a.id - b.id;
  });
}
