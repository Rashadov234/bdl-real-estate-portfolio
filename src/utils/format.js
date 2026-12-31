import { FOOTBALL_PITCH_AREA } from '../constants/property.js';
import { TEXT } from '../i18n/text.js';

const SQUARE_METRES_PER_KM2 = 1_000_000;

/** 1234.5 -> "1,235". Both languages use Western digits. */
export function formatNumber(value) {
  return Math.round(value).toLocaleString('en-US');
}

/** "8,852 m²" below one square kilometre, "53.9 km²" from there on. */
export function formatArea(squareMetres) {
  if (squareMetres >= SQUARE_METRES_PER_KM2) {
    return `${(squareMetres / SQUARE_METRES_PER_KM2).toFixed(1)} ${TEXT.units.km2}`;
  }
  return `${formatNumber(squareMetres)} ${TEXT.units.m2}`;
}

/** Share of a total: "51.3%", or "<0.1%" when it would round to nothing. */
export function formatPercent(value, total) {
  const percent = (value / total) * 100;
  return percent < 0.1 ? '<0.1%' : `${percent.toFixed(1)}%`;
}

/** "407 records" */
export function formatRecordCount(count) {
  return TEXT.recordCount(count, formatNumber(count));
}

/** "66 football pitches", "1.5 football pitches" or "20% of a football pitch". */
export function formatFootballPitches(squareMetres) {
  const pitches = squareMetres / FOOTBALL_PITCH_AREA;
  if (pitches >= 10) return TEXT.footballPitches(formatNumber(pitches));
  if (pitches >= 1) return TEXT.footballPitches(pitches.toFixed(1));
  return TEXT.partOfFootballPitch(Math.max(1, Math.round(pitches * 100)));
}
