# BDL real estate portfolio

Interactive page about the 1,260 properties disclosed by Banque du Liban. Built with React and
Vite, with plain CSS. There is no backend: all data is in JSON tables, described in
[DATA_MODEL.md](DATA_MODEL.md). The page is in English at `/en/` and in Arabic at `/ar/`.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer (20.19 or newer also works on version 20).

1. Open this folder in VS Code.
2. Open the terminal (**Terminal > New Terminal**) and run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the address it prints, usually http://localhost:5173. The page updates when you save a file.

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Starts the page for development                |
| `npm run build`   | Creates the final version in the `dist` folder |
| `npm run preview` | Shows the final version on your computer       |

## Put it on Vercel

**With GitHub:** push this folder to a repository, then in Vercel choose **Add New > Project** and
import it. Vercel detects Vite by itself, so keep the default settings and click **Deploy**.

**Without GitHub:** run `npx vercel` in this folder and follow the questions. Run
`npx vercel --prod` to publish the final version.

## Where things are

```
public/data/              Property tables, loaded when the page opens
  governorates, districts, zones, property-types, records, district-shapes
src/
  content/                Page content tables: texts, colours, settings (see DATA_MODEL.md)
    database.js           Reads the content tables
  i18n/                   Language from the address, t() for texts, localized() for rows
  App.jsx                 The page: puts the sections in order and connects them
  components/
    TopBar, Hero, SectionNav, KeyFiguresSection
    FactCard              Card with a coloured line, used in Hero and KeyFiguresSection
    map/                  "Count the records, then weigh the land"
      MapSection          Buttons, map and list together
      LebanonMap          The map: mouse, clicks and zoom
      drawMap             Draws districts and labels on the canvas
      mapCamera           Zoom and position calculations
      measures            How Records / Land area / Built floor area are calculated
    portfolio/            "How the portfolio splits"
    records/              "All Records": filters, table, sorting and pages
    deed/                 Pop-up with one property and its illustration
  hooks/                  Loading the data, table filters, element width, dark theme
  utils/                  Number formats, totals, search text, linking the data together
  constants/              Colours and fixed numbers, read from src/content
  styles/global.css       Colour variables, base styles and shared classes
```

Each component has its own `.css` file next to it, with the same name.

## Common changes

| To change                        | Edit                                                        |
| -------------------------------- | ----------------------------------------------------------- |
| Any text, in either language     | `src/content/translations.json`                             |
| Cards at the top                 | `src/content/hero-facts.json`                               |
| Key figures cards                | `src/content/key-figures.json`                              |
| Map buttons and colour steps     | `src/content/map-measures.json`, `measure-color-steps.json` |
| Governorate colours              | `src/content/governorate-colors.json`                       |
| Page size, sorting, other values | `src/content/app-settings.json`                             |
| Page colours                     | Variables at the top of `src/styles/global.css`             |
| Records or place names           | `public/data/records.json`, `zones.json`, …                 |

The figures in the hero, the key figures and the map sentences are written by hand. If the data
changes, update them too. Everything else is calculated from the data.

## About the data

Every table, field and link between tables is described in [DATA_MODEL.md](DATA_MODEL.md).
Each row of `records.json` looks like this:

```json
{
  "id": 1,
  "governorateId": "bekaa",
  "districtId": "west-bekaa",
  "zoneId": "dakweh-west-bekaa",
  "typeId": "land-parcel",
  "parcel": "142",
  "section": "",
  "lotArea": 720845,
  "builtArea": 0,
  "shares": 2400,
  "description": "..."
}
```

- Areas are in m². `0` means that the disclosure lists no area.
- `shares` is out of 2,400, which is a whole property in Lebanon.
- When several units share a parcel, each lists the whole parcel's area. Land totals count it once
  (`isRepeatedParcel` in `src/utils/preparePortfolio.js`).
- Governorates follow the disclosure, which lists Jezzine under Nabatieh.

The page is light by default. A dark theme is included: add `data-theme="dark"` to the `<html>` tag.

Source: [Banque du Liban](https://www.bdl.gov.lb/realestate.php), compiled by
[Gherbal Initiative](https://elgherbal.org/en/dashboards/3) in August 2026.
