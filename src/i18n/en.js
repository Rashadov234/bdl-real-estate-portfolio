// Every piece of English text on the page. ar.js has the same keys in Arabic.

export const EN = {
  page: {
    title: "Inside the central bank's vault",
    description:
      'An interactive data story about the 1,260 properties Banque du Liban disclosed, compiled by Gherbal Initiative.',
  },

  languageSwitch: 'العربية',

  units: {
    km2: 'km²',
    m2: 'm²',
    listSeparator: ', ',
  },

  /** "1 record", "407 records" */
  recordCount: (count, formatted) => `${formatted} record${count === 1 ? '' : 's'}`,
  landNote: (area) => `${area} of land`,
  builtNote: (area) => `${area} m² built`,
  footballPitches: (pitchesText) => `${pitchesText} football pitches`,
  partOfFootballPitch: (percent) => `${percent}% of a football pitch`,

  hero: {
    title: "What does Lebanon's central bank own?",
    facts: [
      { figure: '1,260', label: 'Records', note: 'Every property the bank disclosed' },
      { figure: '53.9 km²', label: 'Land', note: 'Four fifths of it is in Bekaa' },
      { figure: '82,153 m²', label: 'Built floors', note: '45% of it is in Beirut' },
      { figure: '6', label: 'Governorates', note: 'The North has the most records' },
      { figure: '20', label: 'Districts', note: 'Six others have no records' },
      { figure: '142', label: 'Cadastral zones', note: 'Tfail alone has 77% of the land' },
    ],
  },

  sectionNav: {
    label: 'Sections',
    portfolio: 'Portfolio',
    keyFigures: 'Key figures',
    records: 'All Records',
  },

  map: {
    title: 'Count the records, then weigh the land',
    intro:
      'The map opens on the six governorates. Switch the measure to compare them. Click a governorate to see its districts, then a district to see its cadastral zones.',
    loadError: 'The records could not be loaded. Reload the page to try again.',
    canvasLabel:
      'Map of Lebanon coloured by governorate, with the chosen measure labelled. The list beside it has the same figures.',
    lebanon: 'Lebanon',
    breadcrumbSeparator: '›',
    noData: 'None',
    noRecords: 'No records',
    districtSummary: (district) => `${district}: click a zone in the list to see its deeds.`,
    governorateSummary: (governorate, records) =>
      `${governorate}: ${records}. Click a district to go down to its zones.`,
    measures: {
      records: {
        label: 'Records',
        colorLabels: ['1 to 9', '10 to 49', '50 to 99', '100 to 199', '200 or more'],
        summary:
          'The North has just over half of the 1,260 records, and Mount Lebanon another third.',
      },
      land: {
        label: 'Land area',
        colorLabels: ['Under 0.05 km²', '0.05 to 0.25', '0.25 to 1', '1 to 5', 'Over 5 km²'],
        summary:
          'Bekaa holds 80% of the land on only 61 records. One of its zones, Tfail, covers 41.6 km².',
      },
      built: {
        label: 'Built floor area',
        colorLabels: [
          'Under 1,000 m²',
          '1,000 to 4,999',
          '5,000 to 7,999',
          '8,000 to 9,999',
          '10,000 m² or more',
        ],
        summary: 'Beirut has 45% of the built area and Mount Lebanon 42%. Nabatieh has none.',
      },
    },
  },

  portfolio: {
    title: 'How the portfolio splits',
    intro:
      'Four ways to divide the same 1,260 records. Click any bar to see those records in the full list.',
    recordsByGovernorate: 'Records by governorate',
    landByGovernorate: 'Land area by governorate',
    recordsByType: 'Records by type',
    biggestZones: 'Eight biggest zones by land area',
  },

  keyFigures: {
    title: 'Key figures',
    figures: [
      { title: '13.2 km²', text: 'One rain-fed grain field in Tfail, Baalbek: 13,201,138 m².' },
      {
        title: 'Bekaa',
        text: '43.3 million m², or 80.3% of all land, in only 61 of the 1,260 records.',
      },
      { title: 'The North', text: '646 records, 51% of the portfolio, but 6.8% of the land.' },
      { title: 'Saydnaya, Akkar', text: '251 parcels that add up to just 469,473 m².' },
      {
        title: '8,852 m²',
        text: 'All the land in Beirut: 84 records on little more than one football pitch of land. The holdings there are floors, not ground.',
      },
      {
        title: 'Moussaitbeh',
        text: '10,181 m² of floors in one Beirut zone, the most of any zone.',
      },
    ],
  },

  records: {
    title: 'All Records',
    intro:
      'Every record as Banque du Liban published it. Search in English or Arabic, sort by any column, click a row to see its deed.',
    search: 'Search',
    searchPlaceholder: 'Zone, parcel, description',
    governorate: 'Governorate',
    district: 'District',
    type: 'Type',
    all: 'All',
    reset: 'Reset',
    columns: {
      governorate: 'Governorate',
      district: 'District',
      zone: 'Cadastral zone',
      parcel: 'Parcel',
      section: 'Section',
      type: 'Type',
      lotArea: 'Lot area (m²)',
      builtArea: 'Built (m²)',
      shares: 'Shares / 2,400',
      description: 'Description',
    },
    noMatch: 'No records match. Try a shorter search or reset the filters.',
    page: (page, pageCount) => `Page ${page} of ${pageCount}`,
    previous: 'Previous',
    next: 'Next',
  },

  deed: {
    title: (type, zone) => `${type} in ${zone}`,
    parcel: (parcel, section) =>
      section ? `Parcel ${parcel}, section ${section}` : `Parcel ${parcel}`,
    wholeProperty: 'whole property',
    notListed: 'Not listed',
    parcelArea: 'parcel area',
    builtArea: 'built area',
    shares: (ownership) => `shares, ${ownership}`,
    about: (size) => `About ${size}.`,
    sharedParcel: 'Other listed units share this parcel.',
    position: (number, total) => `${number} of ${total}`,
    previous: 'Previous',
    next: 'Next deed',
    close: 'Close',
    illustration: (type) => `Illustration of a ${type.toLowerCase()}`,
  },
};
