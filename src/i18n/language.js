// The page comes in two languages, chosen by the first part of the address:
// /en/ for English and /ar/ for Arabic. Switching language loads the other address,
// so the language never changes while a page is open.

export const LANGUAGES = ['en', 'ar'];
const DEFAULT_LANGUAGE = 'en';

function readLanguageFromUrl() {
  const firstPart = window.location.pathname.split('/')[1];
  return LANGUAGES.includes(firstPart) ? firstPart : null;
}

export const LANGUAGE = readLanguageFromUrl() ?? DEFAULT_LANGUAGE;
export const IS_ARABIC = LANGUAGE === 'ar';
export const OTHER_LANGUAGE = IS_ARABIC ? 'en' : 'ar';

/** Adds /en/ to an address that has no language yet, without reloading the page. */
export function putLanguageInUrl() {
  if (readLanguageFromUrl()) return;
  const { search, hash } = window.location;
  window.history.replaceState(null, '', `/${LANGUAGE}/${search}${hash}`);
}

/** Address of this page in the other language, at the same section. */
export function getOtherLanguageUrl() {
  return `/${OTHER_LANGUAGE}/${window.location.hash}`;
}

/** The name of a governorate, district, zone or type in the page language. */
export function placeName(place) {
  return IS_ARABIC ? place.nameAr : place.name;
}

/** The same name in the other language, shown smaller beside the first. */
export function otherPlaceName(place) {
  return IS_ARABIC ? place.name : place.nameAr;
}

/** Compares two names the way the page language sorts them. */
export function compareNames(a, b) {
  return a.localeCompare(b, LANGUAGE, { numeric: true });
}
