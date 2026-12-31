export function countRecords(records) {
  return records.length;
}

/**
 * Total land in m². When several units share one parcel, each of them lists the whole
 * parcel's area, so repeats are skipped.
 */
export function sumLandArea(records) {
  return records.reduce(
    (total, record) => (record.isRepeatedParcel ? total : total + record.lotArea),
    0,
  );
}

/** Total built floor area in m². */
export function sumBuiltArea(records) {
  return records.reduce((total, record) => total + record.builtArea, 0);
}
