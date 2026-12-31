# Data model

All data is stored as JSON tables. **One file is one table. A table is an array of rows, and every
row has the same fields.** A field with no value is `null` (or `""` for text from the disclosure),
it is never left out.

There are two groups of tables:

| Folder         | Contents                                         | Loaded                                      |
| -------------- | ------------------------------------------------ | ------------------------------------------- |
| `public/data/` | The property data: records, places, map outlines | Fetched when the page opens                 |
| `src/content/` | The page content: texts, colours, settings       | Built into the page, needed before it shows |

Naming rules:

- File names are the table name in kebab-case: `property-types.json`.
- Field names are camelCase. `id` is the key of the row.
- A field that points to another table is named `<table>Id`, for example `districtId`.
- Text shown in both languages has one field per language, ending in `En` and `Ar`:
  `nameEn`, `nameAr`. The code reads the right one with `localized(row, 'name')`.
- Areas are in square metres (m²).

## How the tables relate

```
governorates 1──* districts 1──* zones
     │               │             │
     └──────┬────────┴─────────────┘
            *
         records *──1 property-types

governorates 1──* district-shapes *──0..1 districts
governorates 1──1 governorate-colors
governorates 1──1 map-label-placements

map-measures 1──5 measure-color-steps
card-colors 1──* hero-facts, key-figures
```

---

## Property data (`public/data/`)

### governorates.json

The six governorates, as the disclosure groups them (it lists Jezzine under Nabatieh).

| Field    | Type   | Required | Description                     |
| -------- | ------ | -------- | ------------------------------- |
| `id`     | string | key      | `"north"`, `"mount-lebanon"`, … |
| `nameEn` | string | yes      | English name                    |
| `nameAr` | string | yes      | Arabic name                     |

### districts.json

The 20 districts that have records.

| Field           | Type   | Required | Description                  |
| --------------- | ------ | -------- | ---------------------------- |
| `id`            | string | key      | `"akkar"`, `"west-bekaa"`, … |
| `nameEn`        | string | yes      | English name                 |
| `nameAr`        | string | yes      | Arabic name                  |
| `governorateId` | string | yes      | → `governorates.id`          |

### zones.json

The 142 cadastral zones that have records.

| Field        | Type   | Required | Description                                        |
| ------------ | ------ | -------- | -------------------------------------------------- |
| `id`         | string | key      | Zone name and district: `"tfail-baalbek"`          |
| `nameEn`     | string | yes      | English name (a transliteration made for the page) |
| `nameAr`     | string | yes      | Arabic name, as in the disclosure                  |
| `districtId` | string | yes      | → `districts.id`                                   |

### property-types.json

| Field    | Type   | Required | Description                                  |
| -------- | ------ | -------- | -------------------------------------------- |
| `id`     | string | key      | `"land-parcel"`, `"apartment"`, `"hotel"`, … |
| `nameEn` | string | yes      | English name                                 |
| `nameAr` | string | yes      | Arabic name                                  |

### records.json

One row per property in the disclosure (1,260 rows).

| Field           | Type   | Required | Description                                                     |
| --------------- | ------ | -------- | --------------------------------------------------------------- |
| `id`            | number | key      | 1, 2, 3, …                                                      |
| `governorateId` | string | yes      | → `governorates.id`                                             |
| `districtId`    | string | yes      | → `districts.id`                                                |
| `zoneId`        | string | yes      | → `zones.id`                                                    |
| `typeId`        | string | yes      | → `property-types.id`                                           |
| `parcel`        | string | yes      | Parcel number. Text, as one record has words instead (`عقارين`) |
| `section`       | string | yes      | Section number, `""` when the disclosure gives none             |
| `lotArea`       | number | yes      | Parcel area in m². `0` = not listed                             |
| `builtArea`     | number | yes      | Built floor area in m². `0` = not listed                        |
| `shares`        | number | yes      | Shares owned out of 2,400 (2,400 = the whole property)          |
| `description`   | string | yes      | The bank's own Arabic description                               |

When several units share a parcel, each lists the whole parcel's area. Land totals count it once
(`isRepeatedParcel` in `src/utils/preparePortfolio.js`).

### district-shapes.json

One outline per district on the map (26 rows), including the six districts with no records.

| Field           | Type           | Required | Description                                             |
| --------------- | -------------- | -------- | ------------------------------------------------------- |
| `id`            | string         | key      | `"akkar"`, `"minieh-danniyeh"`, …                       |
| `nameEn`        | string         | yes      | English name                                            |
| `nameAr`        | string         | yes      | Arabic name                                             |
| `governorateId` | string         | yes      | → `governorates.id`                                     |
| `districtId`    | string \| null | yes      | → `districts.id`, `null` for a district with no records |
| `boundsX`       | number         | yes      | Left edge of the outline, in map coordinates            |
| `boundsY`       | number         | yes      | Top edge                                                |
| `boundsWidth`   | number         | yes      | Width                                                   |
| `boundsHeight`  | number         | yes      | Height                                                  |
| `path`          | string         | yes      | SVG path of the outline                                 |

---

## Page content (`src/content/`)

### languages.json

| Field        | Type    | Required | Description                                       |
| ------------ | ------- | -------- | ------------------------------------------------- |
| `code`       | string  | key      | `"en"`, `"ar"`. Also the address: `/en/`, `/ar/`  |
| `nativeName` | string  | yes      | Name in that language, shown on the language link |
| `direction`  | string  | yes      | `"ltr"` or `"rtl"`                                |
| `isDefault`  | boolean | yes      | The language used when the address has none       |
| `sortOrder`  | number  | yes      | Order of the languages                            |

### translations.json

Every fixed text of the page, one row per text.

| Field | Type           | Required | Description                                     |
| ----- | -------------- | -------- | ----------------------------------------------- |
| `key` | string         | key      | Where it is used: `"map.title"`, `"deed.close"` |
| `en`  | string \| null | yes      | English text                                    |
| `ar`  | string \| null | yes      | Arabic text                                     |

- `{name}` in a text is a placeholder filled by the code: `"Page {page} of {pageCount}"`.
- **Plurals** use one row per form: `recordCount.zero`, `.one`, `.two`, `.few`, `.many`, `.other`.
  The browser picks the form for each number. A language that does not use a form has `null`
  there and falls back to `.other` (English only uses `one` and `other`).
- The code reads a text with `t('map.title')` or `t('records.page', { page: 2, pageCount: 9 })`.

### hero-facts.json

The six cards at the top of the page.

| Field                   | Type   | Required | Description                  |
| ----------------------- | ------ | -------- | ---------------------------- |
| `id`                    | string | key      | `"records"`, `"land"`, …     |
| `sortOrder`             | number | yes      | Position on the page         |
| `colorId`               | string | yes      | → `card-colors.id`           |
| `figureEn` / `figureAr` | string | yes      | The big figure: `"53.9 km²"` |
| `labelEn` / `labelAr`   | string | yes      | Bold line under the figure   |
| `noteEn` / `noteAr`     | string | yes      | Plain line under the label   |

### key-figures.json

The cards of the "Key figures" section.

| Field                 | Type   | Required | Description              |
| --------------------- | ------ | -------- | ------------------------ |
| `id`                  | string | key      | `"largest-field"`, …     |
| `sortOrder`           | number | yes      | Position on the page     |
| `colorId`             | string | yes      | → `card-colors.id`       |
| `titleEn` / `titleAr` | string | yes      | Bold title               |
| `textEn` / `textAr`   | string | yes      | Sentence under the title |

The figures in the hero facts, the key figures and the map summaries are written by hand. If the
records change, update them too.

### map-measures.json

The three buttons above the map.

| Field                     | Type   | Required | Description                                          |
| ------------------------- | ------ | -------- | ---------------------------------------------------- |
| `id`                      | string | key      | `"records"`, `"land"` or `"built"`                   |
| `sortOrder`               | number | yes      | Order of the buttons                                 |
| `labelEn` / `labelAr`     | string | yes      | Button text                                          |
| `summaryEn` / `summaryAr` | string | yes      | Sentence under the map while all of Lebanon is shown |

How each measure is calculated is code (`src/components/map/measures.js`), so a new row also needs
a calculation there.

### measure-color-steps.json

The five colour steps of each measure when a governorate's districts are shaded (5 rows per
measure).

| Field                 | Type   | Required | Description                                              |
| --------------------- | ------ | -------- | -------------------------------------------------------- |
| `measureId`           | string | key 1/2  | → `map-measures.id`                                      |
| `step`                | number | key 2/2  | 1 (least) to 5 (most). Its colour is `color-shades.step` |
| `minValue`            | number | yes      | Smallest value in this step. Step 1 is always `0`        |
| `labelEn` / `labelAr` | string | yes      | Legend text                                              |

### color-shades.json

| Field         | Type   | Required | Description                                     |
| ------------- | ------ | -------- | ----------------------------------------------- |
| `step`        | number | key      | 0 = no records or 0, then 1 (least) to 5 (most) |
| `light`       | string | yes      | Colour on the light theme                       |
| `dark`        | string | yes      | Colour on the dark theme                        |
| `description` | string | yes      | What the step stands for                        |

### governorate-colors.json

| Field           | Type   | Required | Description               |
| --------------- | ------ | -------- | ------------------------- |
| `governorateId` | string | key      | → `governorates.id`       |
| `light`         | string | yes      | Colour on the light theme |
| `dark`          | string | yes      | Colour on the dark theme  |

### card-colors.json

| Field | Type   | Required | Description                         |
| ----- | ------ | -------- | ----------------------------------- |
| `id`  | string | key      | `"teal"`, `"amber"`, …              |
| `hex` | string | yes      | Colour of the line on top of a card |

### map-label-placements.json

Moves a governorate's label on the map off small or crowded places.

| Field           | Type           | Required | Description                                                 |
| --------------- | -------------- | -------- | ----------------------------------------------------------- |
| `governorateId` | string         | key      | → `governorates.id`                                         |
| `side`          | string \| null | yes      | `"left"` or `"right"` puts the label beside the governorate |
| `gap`           | number         | yes      | Pixels between the label and the centre, with `side`        |
| `shiftX`        | number         | yes      | Pixels to move right (negative: left)                       |
| `shiftY`        | number         | yes      | Pixels to move down (negative: up)                          |

### land-scenes.json

Which picture a land parcel's deed shows, from words in its Arabic description.

| Field       | Type   | Required | Description                                                           |
| ----------- | ------ | -------- | --------------------------------------------------------------------- |
| `keyword`   | string | key      | Arabic word to look for in `records.description`                      |
| `meaningEn` | string | yes      | What the word means, for readers of this file                         |
| `sceneId`   | string | yes      | `grainField`, `woodland`, `rockyLand`, `waterWell` or `landWithHouse` |
| `priority`  | number | yes      | When several words match, the lowest number wins                      |

A parcel with none of the words shows an empty plot. The pictures themselves are drawn in
`src/components/deed/PropertyIllustration.jsx`.

### app-settings.json

Single values, one row per setting.

| Field         | Type                        | Required | Description         |
| ------------- | --------------------------- | -------- | ------------------- |
| `key`         | string                      | key      | Name of the setting |
| `value`       | number \| string \| boolean | yes      | Its value           |
| `description` | string                      | yes      | What it changes     |

| Key                                  | Value     |
| ------------------------------------ | --------- |
| `property.fullOwnershipShares`       | `2400`    |
| `property.footballPitchArea`         | `7140`    |
| `property.minAreaToCompareInPitches` | `0.1`     |
| `colors.neutralBar`                  | `#0c86a5` |
| `map.maxDistrictLabels`              | `7`       |
| `portfolio.biggestZonesCount`        | `8`       |
| `records.perPage`                    | `20`      |
| `records.defaultSortColumn`          | `lotArea` |
| `records.defaultSortDescending`      | `true`    |

---

## Reading the tables in code

- `src/content/database.js` imports the content tables and gives lookups such as
  `getSetting(key)`, `HERO_FACTS` (sorted) and `GOVERNORATE_COLORS` (by id).
- `src/i18n/text.js` gives `t(key, values)` and `plural(key, count, formatted)`.
- `src/i18n/language.js` gives `localized(row, field)` and `placeName(row)`.
- `src/hooks/usePortfolio.js` fetches the property tables and `src/utils/preparePortfolio.js`
  joins them: each record gets its governorate, district, zone and type rows.
