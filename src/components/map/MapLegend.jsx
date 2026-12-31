import { getGovernorateColor } from '../../constants/colors.js';
import { getNoDataColor, getShades } from './districtShading.js';
import { placeName } from '../../i18n/language.js';
import { TEXT } from '../../i18n/text.js';
import './MapLegend.css';

/** Explains the map colours: governorates at first, then the shades of the districts. */
export default function MapLegend({ governorates, measure, showsGovernorates, isDark }) {
  const items = showsGovernorates
    ? governorates.map((governorate) => ({
        label: placeName(governorate),
        color: getGovernorateColor(governorate.id, isDark),
      }))
    : [
        ...measure.colorLabels.map((label, index) => ({ label, color: getShades(isDark)[index] })),
        { label: TEXT.map.noData, color: getNoDataColor(isDark) },
      ];

  return (
    <div className="map-legend">
      {items.map((item) => (
        <span key={item.label} className="map-legend__item">
          <span className="map-legend__swatch" style={{ background: item.color }} />
          {item.label}
        </span>
      ))}
    </div>
  );
}
