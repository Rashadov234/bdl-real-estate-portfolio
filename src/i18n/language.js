import { LANGUAGES } from "../content/database.js";

// The page comes in several languages (src/content/languages.json), chosen by the first
// part of the address: /en/ for English and /ar/ for Arabic. Switching language loads the
// other address, so the language never changes while a page is open.

function readLanguageFromUrl() {
  const firstPart = window.location.pathname.split("/")[1];
  return LANGUAGES.find((language) => language.code === firstPart) ?? null;
}

const CURRENT =
  readLanguageFromUrl() ?? LANGUAGES.find((language) => language.isDefault);
const OTHER = LANGUAGES.find((language) => language !== CURRENT);

export const LANGUAGE = CURRENT.code;
export const DIRECTION = CURRENT.direction;
export const IS_ARABIC = LANGUAGE === "ar";
export const OTHER_LANGUAGE = OTHER.code;
/** The other language's name, written in that language: "العربية" or "English". */
export const OTHER_LANGUAGE_NAME = OTHER.nativeName;

// Field names in the tables end with the language: nameEn, nameAr, labelEn, labelAr…
const fieldSuffix = (code) => code[0].toUpperCase() + code.slice(1);

/** localized(row, 'label') -> row.labelEn on the English page, row.labelAr on the Arabic one. */
export function localized(row, field) {
  return row[field + fieldSuffix(LANGUAGE)];
}

/** Adds the default language to an address that has none yet, without reloading. */
export function putLanguageInUrl() {
  if (readLanguageFromUrl()) return;
  const { search, hash } = window.location;
  window.history.replaceState(null, "", `/${LANGUAGE}/${search}${hash}`);
}

/** Address of this page in the other language, at the same section. */
export function getOtherLanguageUrl() {
  return `/${OTHER_LANGUAGE}/${window.location.hash}`;
}

/** The name of a governorate, district, zone or type in the page language. */
export function placeName(place) {
  return localized(place, "name");
}

/** The same name in the other language, shown smaller beside the first. */
export function otherPlaceName(place) {
  return place[`name${fieldSuffix(OTHER_LANGUAGE)}`];
}

/** Compares two names the way the page language sorts them. */
export function compareNames(a, b) {
  return a.localeCompare(b, LANGUAGE, { numeric: true });
}
