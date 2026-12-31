import { placeName } from '../../i18n/language.js';
import { formatPercent } from '../../utils/format.js';
import './BarCard.css';

/**
 * Card with one clickable bar per item.
 *
 * items: [{ id, name, nameAr, value }], largest first. The first bar is full width.
 */
export default function BarCard({
  title,
  items,
  total,
  formatValue,
  getColor,
  getNameSuffix,
  onSelectItem,
}) {
  const largestValue = items[0].value;

  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="bar-card__rows">
        {items.map((item) => (
          <button key={item.id} className="bar-card__row" onClick={() => onSelectItem(item)}>
            <span>
              <b>{placeName(item)}</b>
              {getNameSuffix?.(item)}
            </span>
            <b className="tabular-numbers">{formatValue(item.value)}</b>
            {/* Left to right in both languages, so "<0.1%" keeps its order in Arabic. */}
            <span className="bar-card__percent tabular-numbers" dir="ltr">
              {formatPercent(item.value, total)}
            </span>
            <span className="bar-card__track">
              <span
                className="bar-card__bar"
                style={{
                  width: `${(item.value / largestValue) * 100}%`,
                  background: getColor(item),
                }}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
