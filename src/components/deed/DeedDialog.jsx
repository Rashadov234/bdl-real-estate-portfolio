import { useEffect, useRef } from "react";
import {
  FULL_OWNERSHIP_SHARES,
  MIN_AREA_TO_COMPARE,
} from "../../constants/property.js";
import {
  IS_ARABIC,
  OTHER_LANGUAGE,
  otherPlaceName,
  placeName,
} from "../../i18n/language.js";
import { t } from "../../i18n/text.js";
import { formatFootballPitches, formatNumber } from "../../utils/format.js";
import PropertyIllustration from "./PropertyIllustration.jsx";
import "./DeedDialog.css";

// Pixels a finger must move sideways before it counts as a swipe.
const MIN_SWIPE_DISTANCE = 60;

function formatOwnership(shares) {
  if (shares === FULL_OWNERSHIP_SHARES) return t("deed.wholeProperty");
  const percent = (shares / FULL_OWNERSHIP_SHARES) * 100;
  return `${Number(percent.toFixed(1))}%`;
}

function formatListedArea(area) {
  return area ? `${formatNumber(area)} ${t("units.m2")}` : t("deed.notListed");
}

function getSizeNote(record) {
  const area = record.lotArea || record.builtArea;
  const notes = [];
  if (area >= MIN_AREA_TO_COMPARE)
    notes.push(t("deed.about", { size: formatFootballPitches(area) }));
  if (record.sharesParcel) notes.push(t("deed.sharedParcel"));
  return notes.join(" ");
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
  const swipeStartRef = useRef(null);

  useEffect(() => {
    if (deed && !dialogRef.current.open) dialogRef.current.showModal();
  }, [deed]);

  // After a step, focus "Next deed", or "Previous" at the end of the list.
  useEffect(() => {
    if (!deed || !hasSteppedRef.current) return;
    hasSteppedRef.current = false;
    const button = nextButtonRef.current.disabled
      ? previousButtonRef
      : nextButtonRef;
    button.current.focus();
  }, [deed]);

  const isFirst = !deed || deed.index <= 0;
  const isLast = !deed || deed.index >= deed.records.length - 1;

  function stepTo(index) {
    hasSteppedRef.current = true;
    onStepTo(index);
  }

  function handleKeyDown(event) {
    // The arrow that points the way the text reads goes to the next deed.
    const nextKey = IS_ARABIC ? "ArrowLeft" : "ArrowRight";
    const previousKey = IS_ARABIC ? "ArrowRight" : "ArrowLeft";
    if (event.key === nextKey && !isLast) stepTo(deed.index + 1);
    if (event.key === previousKey && !isFirst) stepTo(deed.index - 1);
  }

  // Phones: a sideways swipe steps through the deeds. Like the arrow keys, swiping
  // against the reading direction (to the left in English) goes to the next deed.
  function handleTouchStart(event) {
    const touch = event.touches[0];
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || !deed) return;

    const touch = event.changedTouches[0];
    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    // Short or mostly up-and-down moves are taps and scrolls, not swipes.
    if (
      Math.abs(distanceX) < MIN_SWIPE_DISTANCE ||
      Math.abs(distanceX) < 2 * Math.abs(distanceY)
    ) {
      return;
    }

    const towardsNext = IS_ARABIC ? distanceX > 0 : distanceX < 0;
    if (towardsNext && !isLast) stepTo(deed.index + 1);
    if (!towardsNext && !isFirst) stepTo(deed.index - 1);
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
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {record && (
        <div>
          <PropertyIllustration record={record} />

          <div className="deed__body">
            <h3 id="deed-title">
              {t("deed.title", {
                type: placeName(record.type),
                zone: placeName(record.zone),
              })}
            </h3>
            <p>
              {`${placeName(record.district)}${t("units.listSeparator")}${placeName(record.governorate)} · `}
              <span lang={OTHER_LANGUAGE}>{otherPlaceName(record.zone)}</span>
              <br />
              {t(
                record.section ? "deed.parcelWithSection" : "deed.parcel",
                record,
              )}
            </p>

            <div className="deed__figures">
              <div>
                <b className="tabular-numbers">
                  {formatListedArea(record.lotArea)}
                </b>
                {t("deed.parcelArea")}
              </div>
              <div>
                <b className="tabular-numbers">
                  {formatListedArea(record.builtArea)}
                </b>
                {t("deed.builtArea")}
              </div>
              <div>
                <b className="tabular-numbers">{`${formatNumber(record.shares)} / 2,400`}</b>
                {t("deed.shares", {
                  ownership: formatOwnership(record.shares),
                })}
              </div>
            </div>

            <p className="deed__size-note">{getSizeNote(record)}</p>
            <p className="deed__description" dir="rtl" lang="ar">
              {record.description}
            </p>

            <div className="bottom-bar">
              <span>
                {t("deed.position", {
                  number: formatNumber(deed.index + 1),
                  total: formatNumber(deed.records.length),
                })}
              </span>
              <div className="button-row">
                <button
                  ref={previousButtonRef}
                  className="button button--quiet"
                  disabled={isFirst}
                  onClick={() => stepTo(deed.index - 1)}
                >
                  {t("deed.previous")}
                </button>
                <button
                  ref={nextButtonRef}
                  className="button"
                  disabled={isLast}
                  onClick={() => stepTo(deed.index + 1)}
                >
                  {t("deed.next")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <button
        className="deed__close"
        aria-label={t("deed.close")}
        onClick={() => dialogRef.current.close()}
      >
        ×
      </button>
    </dialog>
  );
}
