# BDL real estate portfolio

Interactive page about the 1,260 properties disclosed by Banque du Liban. Built with React and
Vite, with plain CSS. There is no backend: the data is two JSON files in `public/data`.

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
public/data/
  portfolio.json          Governorates, districts, zones, property types and all records
  district-shapes.json    District outlines for the map
src/
  App.jsx                 The page: puts the sections in order and connects them
  components/
    TopBar, Hero, SectionNav, KeyFiguresSection, Footer
    FactCard              Card with a coloured line, used in Hero and KeyFiguresSection
    map/                  "Count the records, then weigh the land"
      MapSection          Buttons, map and list together
      LebanonMap          The map: mouse, clicks and zoom
      drawMap             Draws districts and labels on the canvas
      mapCamera           Zoom and position calculations
      measures            Records / Land area / Built floor area: texts and colour steps
    portfolio/            "How the portfolio splits"
    records/              "All Records": filters, table, sorting and pages
    deed/                 Pop-up with one property and its illustration
  hooks/                  Loading the data, table filters, element width, dark theme
  utils/                  Number formats, totals, search text, linking the data together
  constants/              Colours and fixed numbers
  styles/global.css       Colour variables, base styles and shared classes
```

Each component has its own `.css` file next to it, with the same name.

## Common changes

| To change                          | Edit                                                    |
| ---------------------------------- | ------------------------------------------------------- |
| Cards at the top                   | `HERO_FACTS` in `src/components/Hero.jsx`               |
| Key figures cards                  | `KEY_FIGURES` in `src/components/KeyFiguresSection.jsx` |
| Page colours                       | Variables at the top of `src/styles/global.css`         |
| Governorate colours                | `src/constants/colors.js`                               |
| Texts and colour steps for the map | `src/components/map/measures.js`                        |
| Records or place names             | `public/data/portfolio.json`                            |

The figures in the hero, the key figures and the map sentences are written by hand. If the data
changes, update them too. Everything else is calculated from the data.

## About the data

Each record in `portfolio.json` looks like this:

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
