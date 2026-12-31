// The columns of the "All Records" table, in order.
// Numbers sort from largest to smallest first, text from A to Z.
export const RECORD_COLUMNS = [
  { key: 'governorate', label: 'Governorate', getSortValue: (record) => record.governorate.name },
  { key: 'district', label: 'District', getSortValue: (record) => record.district.name },
  { key: 'zone', label: 'Cadastral zone', getSortValue: (record) => record.zone.name },
  { key: 'parcel', label: 'Parcel', getSortValue: (record) => record.parcel },
  { key: 'section', label: 'Section', getSortValue: (record) => record.section },
  { key: 'type', label: 'Type', getSortValue: (record) => record.type.name },
  {
    key: 'lotArea',
    label: 'Lot area (m²)',
    getSortValue: (record) => record.lotArea,
    isNumber: true,
  },
  {
    key: 'builtArea',
    label: 'Built (m²)',
    getSortValue: (record) => record.builtArea,
    isNumber: true,
  },
  {
    key: 'shares',
    label: 'Shares / 2,400',
    getSortValue: (record) => record.shares,
    isNumber: true,
  },
  { key: 'description', label: 'Description', getSortValue: (record) => record.description },
];
