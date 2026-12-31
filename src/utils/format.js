import { FOOTBALL_PITCH_AREA } from '../constants/property.js';
import { t, plural } from '../i18n/text.js';

const SQUARE_METRES_PER_KM2 = 1_000_000;

/** 1234.5 -> "1,235". Both languages use Western digits. */
export function formatNumber(value) {
  return Math.round(value).toLocaleString('en-US');
}

/** "8,852 m²" below one square kilometre, "53.9 km²" from there on. */
export function formatArea(squareMetres) {
  if (squareMetres >= SQUARE_METRES_PER_KM2) {
    return `${(squareMetres / SQUARE_METRES_PER_KM2).toFixed(1)} ${t('units.km2')}`;
  }
  return `${formatNumber(squareMetres)} ${t('units.m2')}`;
}

/** Share of a total: "51.3%", or "<0.1%" when it would round to nothing. */
export function formatPercent(value, total) {
  const percent = (value / total) * 100;
  return percent < 0.1 ? '<0.1%' : `${percent.toFixed(1)}%`;
}

/** "407 records" */
export function formatRecordCount(count) {
  return plural('recordCount', count, formatNumber(count));
}

/** "66 football pitches", "1.5 football pitches" or "20% of a football pitch". */
export function formatFootballPitches(squareMetres) {
  const pitches = squareMetres / FOOTBALL_PITCH_AREA;
  if (pitches >= 10) return t('footballPitches', { pitches: formatNumber(pitches) });
  if (pitches >= 1) return t('footballPitches', { pitches: pitches.toFixed(1) });
  const percent = Math.max(1, Math.round(pitches * 100));
  return t('partOfFootballPitch', { percent });
}

/** "3.7 km² of land" */
export function formatLandNote(squareMetres) {
  return t('landNote', { area: formatArea(squareMetres) });
}

/** "942 m² built" */
export function formatBuiltNote(squareMetres) {
  return t('builtNote', { area: formatNumber(squareMetres) });
}
