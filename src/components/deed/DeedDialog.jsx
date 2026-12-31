import { useEffect, useRef } from 'react';
import { FOOTBALL_PITCH_AREA, FULL_OWNERSHIP_SHARES } from '../../constants/property.js';
import { formatFootballPitches, formatNumber } from '../../utils/format.js';
import PropertyIllustration from './PropertyIllustration.jsx';
import './DeedDialog.css';

// Below a tenth of a pitch the comparison says little, so it is left out.
const MIN_AREA_TO_COMPARE = FOOTBALL_PITCH_AREA / 10;

function formatOwnership(shares) {
  if (shares === FULL_OWNERSHIP_SHARES) return 'whole property';
  const percent = (shares / FULL_OWNERSHIP_SHARES) * 100;
  return `${Number(percent.toFixed(1))}%`;
}

function formatListedArea(area) {
  return area ? `${formatNumber(area)} m²` : 'Not listed';
}

function getParcelText({ parcel, section }) {
  return section ? `Parcel ${parcel}, section ${section}` : `Parcel ${parcel}`;
}

function getSizeNote(record) {
  const area = record.lotArea || record.builtArea;
  const notes = [];
  if (area >= MIN_AREA_TO_COMPARE) notes.push(`About ${formatFootballPitches(area)}.`);
  if (record.sharesParcel) notes.push('Other listed units share this parcel.');
  return notes.join(' ');
}

/**
 * Pop-up with one property, and buttons to step through the list it was opened from.
 *
 * deed: { records, index }, or null when the pop-up is closed
 */
export default function DeedDialog({ deed, onStepTo, onClose }) {
  const dialogRef = useRef(null);
  const previousButtonRef = useRef(null);
  const nextButtonRef = useRef(null);
  const hasSteppedRef = useRef(false);

  useEffect(() => {
    if (deed && !dialogRef.current.open) dialogRef.current.showModal();
  }, [deed]);

  // After a step, focus "Next deed", or "Previous" at the end of the list.
  useEffect(() => {
    if (!deed || !hasSteppedRef.current) return;
    hasSteppedRef.current = false;
    const button = nextButtonRef.current.disabled ? previousButtonRef : nextButtonRef;
    button.current.focus();
  }, [deed]);

  const isFirst = !deed || deed.index <= 0;
  const isLast = !deed || deed.index >= deed.records.length - 1;

  function stepTo(index) {
    hasSteppedRef.current = true;
    onStepTo(index);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight' && !isLast) stepTo(deed.index + 1);
    if (event.key === 'ArrowLeft' && !isFirst) stepTo(deed.index - 1);
  }

  // The dialog element itself is only clicked on the dark area around the content.
  function handleClick(event) {
    if (event.target === dialogRef.current) dialogRef.current.close();
  }

  const record = deed?.records[deed.index];

  return (
    <dialog
      ref={dialogRef}
      className="deed"
      aria-labelledby="deed-title"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
    >
      {record && (
        <div>
          <PropertyIllustration record={record} />

          <div className="deed__body">
            <h3 id="deed-title">{`${record.type.name} in ${record.zone.name}`}</h3>
            <p>
              {`${record.district.name}, ${record.governorate.name} · `}
              <span lang="ar">{record.zone.nameAr}</span>
              <br />
              {getParcelText(record)}
            </p>

            <div className="deed__figures">
              <div>
                <b className="tabular-numbers">{formatListedArea(record.lotArea)}</b>
                parcel area
              </div>
              <div>
                <b className="tabular-numbers">{formatListedArea(record.builtArea)}</b>
                built area
              </div>
              <div>
                <b className="tabular-numbers">{`${formatNumber(record.shares)} / 2,400`}</b>
                {`shares, ${formatOwnership(record.shares)}`}
              </div>
            </div>

            <p className="deed__size-note">{getSizeNote(record)}</p>
            <p className="deed__description" dir="rtl" lang="ar">
              {record.description}
            </p>

            <div className="bottom-bar">
              <span>
                {`${formatNumber(deed.index + 1)} of ${formatNumber(deed.records.length)}`}
              </span>
              <div className="button-row">
                <button
                  ref={previousButtonRef}
                  className="button button--quiet"
                  disabled={isFirst}
                  onClick={() => stepTo(deed.index - 1)}
                >
                  Previous
                </button>
                <button
                  ref={nextButtonRef}
                  className="button"
                  disabled={isLast}
                  onClick={() => stepTo(deed.index + 1)}
                >
                  Next deed
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <button className="deed__close" aria-label="Close" onClick={() => dialogRef.current.close()}>
        ×
      </button>
    </dialog>
  );
}
