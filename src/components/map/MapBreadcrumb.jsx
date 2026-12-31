import './MapBreadcrumb.css';

/** "Lebanon › Bekaa › Baalbek". The last step is where the user is; the others go back. */
export default function MapBreadcrumb({ governorate, district, onSelectionChange }) {
  return (
    <div className="map-breadcrumb">
      {governorate ? (
        <button onClick={() => onSelectionChange({ governorateId: null, districtId: null })}>
          Lebanon
        </button>
      ) : (
        <b>Lebanon</b>
      )}

      {governorate && <span>›</span>}
      {governorate &&
        (district ? (
          <button
            onClick={() => onSelectionChange({ governorateId: governorate.id, districtId: null })}
          >
            {governorate.name}
          </button>
        ) : (
          <b>{governorate.name}</b>
        ))}

      {district && <span>›</span>}
      {district && <b>{district.name}</b>}
    </div>
  );
}
