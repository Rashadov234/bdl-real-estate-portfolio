import { TRANSLATIONS } from "../content/database.js";
import { LANGUAGE } from "./language.js";

/** fillTemplate('Page {page} of {pageCount}', { page: 2, pageCount: 9 }) -> "Page 2 of 9" */
export function fillTemplate(template, values = {}) {
  return template.replace(/\{(\w+)\}/g, (placeholder, name) =>
    name in values ? String(values[name]) : placeholder,
  );
}

/**
 * The text with this key in src/content/translations.json, in the page language, with its
 * {placeholders} filled in: t('records.page', { page: 2, pageCount: 9 }).
 */
export function t(key, values) {
  const text = TRANSLATIONS.get(key)?.[LANGUAGE];
  if (text == null) {
    console.warn(`No "${LANGUAGE}" text for "${key}" in translations.json`);
    return key;
  }
  return fillTemplate(text, values);
}

const pluralRules = new Intl.PluralRules(LANGUAGE);

/**
 * Picks the form that suits the number. The forms are rows named `${key}.zero`, `.one`,
 * `.two`, `.few`, `.many` and `.other`; a language leaves out the forms it does not use
 * (English has only one and other). `formattedCount` is the number as written on the page.
 */
export function plural(key, count, formattedCount) {
  const formKey = `${key}.${pluralRules.select(count)}`;
  const hasForm = TRANSLATIONS.get(formKey)?.[LANGUAGE] != null;
  return t(hasForm ? formKey : `${key}.other`, { count: formattedCount });
}
