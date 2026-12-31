import { placeName } from '../../i18n/language.js';
import { TEXT } from '../../i18n/text.js';

const { columns } = TEXT.records;

// The columns of the "All Records" table, in order.
// Numbers sort from largest to smallest first, text in alphabetical order.
export const RECORD_COLUMNS = [
  {
    key: 'governorate',
    label: columns.governorate,
    getSortValue: (record) => placeName(record.governorate),
  },
  {
    key: 'district',
    label: columns.district,
    getSortValue: (record) => placeName(record.district),
  },
  { key: 'zone', label: columns.zone, getSortValue: (record) => placeName(record.zone) },
  { key: 'parcel', label: columns.parcel, getSortValue: (record) => record.parcel },
  { key: 'section', label: columns.section, getSortValue: (record) => record.section },
  { key: 'type', label: columns.type, getSortValue: (record) => placeName(record.type) },
  {
    key: 'lotArea',
    label: columns.lotArea,
    getSortValue: (record) => record.lotArea,
    isNumber: true,
  },
  {
    key: 'builtArea',
    label: columns.builtArea,
    getSortValue: (record) => record.builtArea,
    isNumber: true,
  },
  {
    key: 'shares',
    label: columns.shares,
    getSortValue: (record) => record.shares,
    isNumber: true,
  },
  {
    key: 'description',
    label: columns.description,
    getSortValue: (record) => record.description,
  },
];
