import { useState } from 'react';
import { useIsDarkTheme } from '../../hooks/useIsDarkTheme.js';
import { formatNumber } from '../../utils/format.js';
import LebanonMap from './LebanonMap.jsx';
import MapBreadcrumb from './MapBreadcrumb.jsx';
import MapLegend from './MapLegend.jsx';
import PlaceList from './PlaceList.jsx';
import { MEASURES } from './measures.js';
import './MapSection.css';

const ALL_OF_LEBANON = { governorateId: null, districtId: null };

export default function MapSection({ portfolio, hasError, onOpenDeed }) {
  return (
    <section id="map">
      <h2>Count the records, then weigh the land</h2>
      <p>
        The map opens on the six governorates. Switch the measure to compare them. Click a
        governorate to see its districts, then a district to see its cadastral zones.
      </p>
      {portfolio && <MapExplorer portfolio={portfolio} onOpenDeed={onOpenDeed} />}
      {hasError && (
        <div className="card">
          <p>The records could not be loaded. Reload the page to try again.</p>
        </div>
      )}
    </section>
  );
}

/** The measure buttons, the map and the list. They share one measure and one selection. */
function MapExplorer({ portfolio, onOpenDeed }) {
  const isDark = useIsDarkTheme();
  const [measure, setMeasure] = useState(MEASURES[0]);
  const [selection, setSelection] = useState(ALL_OF_LEBANON);

  const governorate = portfolio.governorates.find((g) => g.id === selection.governorateId);
  const district = portfolio.districts.find((d) => d.id === selection.districtId);

  return (
    <>
      <div className="button-row map-section__measures">
        {MEASURES.map((option) => (
          <button
            key={option.key}
            className="button button--quiet"
            aria-pressed={option === measure}
            onClick={() => setMeasure(option)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="map-section__columns">
        <div className="card">
          <LebanonMap
            portfolio={portfolio}
            measure={measure}
            selection={selection}
            onSelectionChange={setSelection}
            isDark={isDark}
          />
          <MapLegend
            governorates={portfolio.governorates}
            measure={measure}
            showsGovernorates={!governorate}
            isDark={isDark}
          />
          <p className="map-section__summary" aria-live="polite">
            {getSummary({ portfolio, measure, governorate, district })}
          </p>
        </div>

        <div className="card">
          <MapBreadcrumb
            governorate={governorate}
            district={district}
            onSelectionChange={setSelection}
          />
          <PlaceList
            // A new key starts the list again from the top.
            key={`${measure.key}-${selection.governorateId}-${selection.districtId}`}
            places={getPlaces(portfolio, governorate, district)}
            measure={measure}
            showsGovernorates={!governorate}
            isDark={isDark}
            onSelectPlace={(place) => {
              if (district) {
                const records = sortLargestFirst(place.records);
                onOpenDeed(records[0], records);
              } else if (governorate) {
                setSelection({ governorateId: governorate.id, districtId: place.id });
              } else {
                setSelection({ governorateId: place.id, districtId: null });
              }
            }}
          />
        </div>
      </div>
    </>
  );
}

function getSummary({ portfolio, measure, governorate, district }) {
  if (district) return `${district.name}: click a zone in the list to see its deeds.`;
  if (governorate) {
    const count = portfolio.records.filter((r) => r.governorateId === governorate.id).length;
    return `${governorate.name}: ${formatNumber(count)} records. Click a district to go down to its zones.`;
  }
  return measure.summary;
}

/** What the list shows: all governorates, one governorate's districts or one district's zones. */
function getPlaces(portfolio, governorate, district) {
  const { governorates, districts, zones, records } = portfolio;

  if (district) {
    return zones
      .filter((zone) => zone.districtId === district.id)
      .map((zone) => ({ ...zone, records: records.filter((r) => r.zoneId === zone.id) }));
  }
  if (governorate) {
    return districts
      .filter((d) => d.governorateId === governorate.id)
      .map((d) => ({ ...d, records: records.filter((r) => r.districtId === d.id) }));
  }
  return governorates.map((g) => ({
    ...g,
    records: records.filter((r) => r.governorateId === g.id),
  }));
}

function sortLargestFirst(records) {
  return [...records].sort((a, b) => b.lotArea - a.lotArea || b.builtArea - a.builtArea);
}
