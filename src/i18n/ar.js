// Every piece of Arabic text on the page. en.js has the same keys in English.
// Numbers keep Western digits, as Banque du Liban's own disclosure does.

/**
 * Arabic counts change the noun with the number:
 * 1 سجل واحد, 2 سجلان, 3 to 10 سجلات, 11 to 99 سجلاً, 100 سجل.
 * From 100 on, the last two digits decide.
 */
function recordCount(count, formatted) {
  if (count === 1) return 'سجل واحد';
  if (count === 2) return 'سجلان';
  const lastTwoDigits = count % 100;
  if (lastTwoDigits >= 3 && lastTwoDigits <= 10) return `${formatted} سجلات`;
  if (lastTwoDigits >= 11) return `${formatted} سجلاً`;
  return `${formatted} سجل`;
}

export const AR = {
  page: {
    title: 'داخل خزنة المصرف المركزي',
    description:
      'قصة بيانات تفاعلية عن العقارات الـ1,260 التي كشف عنها مصرف لبنان، جمعتها مبادرة غربال.',
  },

  languageSwitch: 'English',

  units: {
    km2: 'كم²',
    m2: 'م²',
    listSeparator: '، ',
  },

  recordCount,
  landNote: (area) => `${area} من الأراضي`,
  builtNote: (area) => `${area} م² مبنية`,
  footballPitches: (pitchesText) => `${pitchesText} ملعب كرة قدم`,
  partOfFootballPitch: (percent) => `${percent}% من ملعب كرة قدم`,

  hero: {
    title: 'ماذا يملك مصرف لبنان؟',
    facts: [
      { figure: '1,260', label: 'سجلاً', note: 'كل عقار كشف عنه المصرف' },
      { figure: '53.9 كم²', label: 'من الأراضي', note: 'أربعة أخماسها في البقاع' },
      { figure: '82,153 م²', label: 'من الطوابق المبنية', note: '45% منها في بيروت' },
      { figure: '6', label: 'محافظات', note: 'للشمال العدد الأكبر من السجلات' },
      { figure: '20', label: 'قضاءً', note: 'ستة أقضية أخرى بلا سجلات' },
      { figure: '142', label: 'منطقة عقارية', note: 'طفيل وحدها تضم 77% من الأراضي' },
    ],
  },

  sectionNav: {
    label: 'الأقسام',
    portfolio: 'المحفظة',
    keyFigures: 'أرقام بارزة',
    records: 'كل السجلات',
  },

  map: {
    title: 'عدد السجلات أولاً، ثم وزن الأراضي',
    intro:
      'تفتح الخريطة على المحافظات الست. بدّل المقياس للمقارنة بينها. انقر على محافظة لرؤية أقضيتها، ثم على قضاء لرؤية مناطقه العقارية.',
    loadError: 'تعذّر تحميل السجلات. أعد تحميل الصفحة للمحاولة مجدداً.',
    canvasLabel:
      'خريطة لبنان ملوّنة حسب المحافظة، وعلى كل منها قيمة المقياس المختار. القائمة بجانبها تعرض الأرقام نفسها.',
    lebanon: 'لبنان',
    breadcrumbSeparator: '‹',
    noData: 'لا شيء',
    noRecords: 'لا سجلات',
    districtSummary: (district) => `${district}: انقر على منطقة في القائمة لرؤية سنداتها.`,
    governorateSummary: (governorate, records) =>
      `${governorate}: ${records}. انقر على قضاء للنزول إلى مناطقه.`,
    measures: {
      records: {
        label: 'السجلات',
        colorLabels: ['1 إلى 9', '10 إلى 49', '50 إلى 99', '100 إلى 199', '200 أو أكثر'],
        summary: 'يضم الشمال ما يزيد قليلاً عن نصف السجلات الـ1,260، وجبل لبنان ثلثاً آخر.',
      },
      land: {
        label: 'مساحة الأراضي',
        colorLabels: ['أقل من 0.05 كم²', '0.05 إلى 0.25', '0.25 إلى 1', '1 إلى 5', 'أكثر من 5 كم²'],
        summary:
          'يضم البقاع 80% من الأراضي في 61 سجلاً فقط. وتغطي إحدى مناطقه، طفيل، 41.6 كم².',
      },
      built: {
        label: 'المساحة المبنية',
        colorLabels: [
          'أقل من 1,000 م²',
          '1,000 إلى 4,999',
          '5,000 إلى 7,999',
          '8,000 إلى 9,999',
          '10,000 م² أو أكثر',
        ],
        summary: 'لبيروت 45% من المساحة المبنية ولجبل لبنان 42%. أما النبطية فلا مساحة مبنية فيها.',
      },
    },
  },

  portfolio: {
    title: 'كيف تتوزع المحفظة',
    intro:
      'أربع طرق لتقسيم السجلات الـ1,260 نفسها. انقر على أي شريط لرؤية تلك السجلات في القائمة الكاملة.',
    recordsByGovernorate: 'السجلات حسب المحافظة',
    landByGovernorate: 'مساحة الأراضي حسب المحافظة',
    recordsByType: 'السجلات حسب النوع',
    biggestZones: 'أكبر ثماني مناطق من حيث مساحة الأراضي',
  },

  keyFigures: {
    title: 'أرقام بارزة',
    figures: [
      { title: '13.2 كم²', text: 'حقل حبوب بعلي واحد في طفيل، بعلبك: 13,201,138 م².' },
      {
        title: 'البقاع',
        text: '43.3 مليون م²، أي 80.3% من مجمل الأراضي، في 61 سجلاً فقط من أصل 1,260.',
      },
      { title: 'الشمال', text: '646 سجلاً، أي 51% من المحفظة، لكن 6.8% فقط من الأراضي.' },
      { title: 'سيدنايا، عكار', text: '251 قطعة لا يتجاوز مجموع مساحتها 469,473 م².' },
      {
        title: '8,852 م²',
        text: 'كل الأراضي في بيروت: 84 سجلاً على مساحة تزيد قليلاً عن ملعب كرة قدم واحد. ما يملكه المصرف هناك طوابق لا أراضٍ.',
      },
      {
        title: 'المصيطبة',
        text: '10,181 م² من الطوابق في منطقة واحدة في بيروت، وهي الأكبر بين كل المناطق.',
      },
    ],
  },

  records: {
    title: 'كل السجلات',
    intro:
      'كل السجلات كما نشرها مصرف لبنان. ابحث بالعربية أو الإنجليزية، رتّب حسب أي عمود، وانقر على صف لرؤية سنده.',
    search: 'بحث',
    searchPlaceholder: 'منطقة، قطعة، وصف',
    governorate: 'المحافظة',
    district: 'القضاء',
    type: 'النوع',
    all: 'الكل',
    reset: 'إعادة ضبط',
    columns: {
      governorate: 'المحافظة',
      district: 'القضاء',
      zone: 'المنطقة العقارية',
      parcel: 'القطعة',
      section: 'القسم',
      type: 'النوع',
      lotArea: 'مساحة القطعة (م²)',
      builtArea: 'المبني (م²)',
      shares: 'الأسهم / 2,400',
      description: 'الوصف',
    },
    noMatch: 'لا سجلات مطابقة. جرّب بحثاً أقصر أو أعد ضبط الفلاتر.',
    page: (page, pageCount) => `الصفحة ${page} من ${pageCount}`,
    previous: 'السابق',
    next: 'التالي',
  },

  deed: {
    title: (type, zone) => `${type} في ${zone}`,
    parcel: (parcel, section) =>
      section ? `القطعة ${parcel}، القسم ${section}` : `القطعة ${parcel}`,
    wholeProperty: 'كامل العقار',
    notListed: 'غير مذكورة',
    parcelArea: 'مساحة القطعة',
    builtArea: 'المساحة المبنية',
    shares: (ownership) => `سهم، ${ownership}`,
    about: (size) => `نحو ${size}.`,
    sharedParcel: 'وحدات أخرى مدرجة تتشارك هذه القطعة.',
    position: (number, total) => `${number} من ${total}`,
    previous: 'السابق',
    next: 'السند التالي',
    close: 'إغلاق',
    illustration: (type) => `رسم توضيحي: ${type}`,
  },
};
