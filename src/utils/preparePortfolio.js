import { normalizeText } from './normalizeText.js';

function indexById(items) {
  return new Map(items.map((item) => [item.id, item]));
}

/**
 * Turns the tables from public/data into the object the components use.
 *
 * Records point to their governorate, district, zone and type by id.
 * Here each record gets the full rows, so components can write `record.zone.nameEn`.
 */
export function preparePortfolio(data) {
  const governorates = indexById(data.governorates);
  const districts = indexById(data.districts);
  const zones = indexById(data.zones);
  const types = indexById(data.types);

  // How many records each parcel has.
  const getParcelKey = (record) => `${record.zoneId}|${record.parcel}`;
  const recordsPerParcel = new Map();
  data.records.forEach((record) => {
    const key = getParcelKey(record);
    recordsPerParcel.set(key, (recordsPerParcel.get(key) ?? 0) + 1);
  });

  const countedParcels = new Set();

  const records = data.records.map((record) => {
    const parcelKey = getParcelKey(record);
    const isRepeatedParcel = record.lotArea > 0 && countedParcels.has(parcelKey);
    if (record.lotArea > 0) countedParcels.add(parcelKey);

    const district = districts.get(record.districtId);
    const zone = zones.get(record.zoneId);
    const type = types.get(record.typeId);

    return {
      ...record,
      governorate: governorates.get(record.governorateId),
      district,
      zone,
      type,
      // Another record on the same parcel already counted this land.
      isRepeatedParcel,
      sharesParcel: recordsPerParcel.get(parcelKey) > 1,
      searchableText: normalizeText(
        [
          zone.nameEn,
          zone.nameAr,
          district.nameEn,
          district.nameAr,
          type.nameEn,
          type.nameAr,
          record.parcel,
          record.description,
        ].join(' '),
      ),
    };
  });

  return {
    governorates: data.governorates,
    districts: data.districts,
    zones: data.zones,
    types: data.types,
    records,
    // Outlines for the map. Six districts have an outline but no records; their
    // districtId is null.
    districtShapes: data.districtShapes.map((shape) => ({
      ...shape,
      bounds: {
        x: shape.boundsX,
        y: shape.boundsY,
        width: shape.boundsWidth,
        height: shape.boundsHeight,
      },
      canvasPath: new Path2D(shape.path),
      records: records.filter((record) => record.districtId === shape.districtId),
    })),
  };
}
