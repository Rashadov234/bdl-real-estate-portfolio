import { placeName } from "../../i18n/language.js";
import { t } from "../../i18n/text.js";

// The columns of the "All Records" table, in order. Labels are the translations
// "records.columns.<key>".
// Numbers sort from largest to smallest first, text in alphabetical order.
const COLUMNS = [
  {
    key: "governorate",
    getSortValue: (record) => placeName(record.governorate),
  },
  { key: "district", getSortValue: (record) => placeName(record.district) },
  { key: "zone", getSortValue: (record) => placeName(record.zone) },
  { key: "parcel", getSortValue: (record) => record.parcel },
  { key: "section", getSortValue: (record) => record.section },
  { key: "type", getSortValue: (record) => placeName(record.type) },
  { key: "lotArea", getSortValue: (record) => record.lotArea, isNumber: true },
  {
    key: "builtArea",
    getSortValue: (record) => record.builtArea,
    isNumber: true,
  },
  { key: "shares", getSortValue: (record) => record.shares, isNumber: true },
  { key: "description", getSortValue: (record) => record.description },
];

export const RECORD_COLUMNS = COLUMNS.map((column) => ({
  ...column,
  label: t(`records.columns.${column.key}`),
}));
