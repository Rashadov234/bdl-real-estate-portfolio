import { placeName } from '../../i18n/language.js';
import { TEXT } from '../../i18n/text.js';
import './MapBreadcrumb.css';

/** "Lebanon › Bekaa › Baalbek". The last step is where the user is; the others go back. */
export default function MapBreadcrumb({ governorate, district, onSelectionChange }) {
  const separator = <span>{TEXT.map.breadcrumbSeparator}</span>;

  return (
    <div className="map-breadcrumb">
      {governorate ? (
        <button onClick={() => onSelectionChange({ governorateId: null, districtId: null })}>
          {TEXT.map.lebanon}
        </button>
      ) : (
        <b>{TEXT.map.lebanon}</b>
      )}

      {governorate && separator}
      {governorate &&
        (district ? (
          <button
            onClick={() => onSelectionChange({ governorateId: governorate.id, districtId: null })}
          >
            {placeName(governorate)}
          </button>
        ) : (
          <b>{placeName(governorate)}</b>
        ))}

      {district && separator}
      {district && <b>{placeName(district)}</b>}
    </div>
  );
}
