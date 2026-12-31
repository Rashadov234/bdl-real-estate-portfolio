import { NEUTRAL_BAR_COLOR, getGovernorateColor } from '../../constants/colors.js';
import { OTHER_LANGUAGE, otherPlaceName, placeName } from '../../i18n/language.js';
import { TEXT } from '../../i18n/text.js';
import { formatArea, formatNumber, formatRecordCount } from '../../utils/format.js';
import { sumBuiltArea, sumLandArea } from '../../utils/recordTotals.js';
import './PlaceList.css';

/** Second line, left: the record count, or the land area when the count is already shown. */
function getFirstNote(records, measure) {
  if (measure.key === 'records') return TEXT.landNote(formatArea(sumLandArea(records)));
  return formatRecordCount(records.length);
}

/** Second line, right: the built area, or the land area when built area is already shown. */
function getSecondNote(records, measure) {
  if (measure.key === 'built') return TEXT.landNote(formatArea(sumLandArea(records)));
  const builtArea = sumBuiltArea(records);
  return builtArea ? TEXT.builtNote(formatNumber(builtArea)) : '';
}

/**
 * The list beside the map, largest first.
 *
 * places: governorates, districts or zones, each as { id, name, nameAr, records }
 */
export default function PlaceList({ places, measure, showsGovernorates, onSelectPlace, isDark }) {
  const rows = places
    .map((place) => ({ ...place, value: measure.getValue(place.records) }))
    .sort((a, b) => b.value - a.value || b.records.length - a.records.length);
  const largestValue = Math.max(1, rows[0].value);

  return (
    <div className="place-list">
      {rows.map((row) => (
        <button key={row.id} className="place-list__row" onClick={() => onSelectPlace(row)}>
          <span>
            <b>{placeName(row)}</b> <span lang={OTHER_LANGUAGE}>{otherPlaceName(row)}</span>
          </span>
          <b className="place-list__value tabular-numbers">{measure.formatInList(row.value)}</b>

          <span className="place-list__note">{getFirstNote(row.records, measure)}</span>
          <span className="place-list__note place-list__note--end">
            {getSecondNote(row.records, measure)}
          </span>

          <span className="place-list__track">
            {row.value > 0 && (
              <span
                className="place-list__bar"
                style={{
                  width: `${(row.value / largestValue) * 100}%`,
                  background: showsGovernorates
                    ? getGovernorateColor(row.id, isDark)
                    : NEUTRAL_BAR_COLOR,
                }}
              />
            )}
          </span>
        </button>
      ))}
    </div>
  );
}
