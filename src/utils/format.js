import { FOOTBALL_PITCH_AREA } from '../constants/property.js';

const SQUARE_METRES_PER_KM2 = 1_000_000;

/** 1234.5 -> "1,235" */
export function formatNumber(value) {
  return Math.round(value).toLocaleString('en-US');
}

/** "8,852 m²" below one square kilometre, "53.9 km²" from there on. */
export function formatArea(squareMetres) {
  if (squareMetres >= SQUARE_METRES_PER_KM2) {
    return `${(squareMetres / SQUARE_METRES_PER_KM2).toFixed(1)} km²`;
  }
  return `${formatNumber(squareMetres)} m²`;
}

/** Share of a total: "51.3%", or "<0.1%" when it would round to nothing. */
export function formatPercent(value, total) {
  const percent = (value / total) * 100;
  return percent < 0.1 ? '<0.1%' : `${percent.toFixed(1)}%`;
}

/** "66 football pitches", "1.5 football pitches" or "20% of a football pitch". */
export function formatFootballPitches(squareMetres) {
  const pitches = squareMetres / FOOTBALL_PITCH_AREA;
  if (pitches >= 10) return `${formatNumber(pitches)} football pitches`;
  if (pitches >= 1) return `${pitches.toFixed(1)} football pitches`;
  return `${Math.max(1, Math.round(pitches * 100))}% of a football pitch`;
}
