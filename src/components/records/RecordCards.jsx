import { FULL_OWNERSHIP_SHARES } from "../../constants/property.js";
import {
  OTHER_LANGUAGE,
  otherPlaceName,
  placeName,
} from "../../i18n/language.js";
import { t } from "../../i18n/text.js";
import { formatBuiltNote, formatNumber } from "../../utils/format.js";
import "./RecordCards.css";

/** "13,201,138 m²" */
function formatSquareMetres(area) {
  return `${formatNumber(area)} ${t("units.m2")}`;
}

/** One record on a phone: everything the table row has, in a few short lines. */
function RecordCard({ record, onOpen }) {
  const { lotArea, builtArea } = record;
  const separator = t("units.listSeparator");

  return (
    <li>
      <button className="record-card" onClick={onOpen}>
        <span className="record-card__top">
          <span className="record-card__zone">
            <b>{placeName(record.zone)}</b>{" "}
            <small lang={OTHER_LANGUAGE}>{otherPlaceName(record.zone)}</small>
          </span>
          <b className="record-card__area tabular-numbers">
            {formatSquareMetres(lotArea || builtArea)}
          </b>
        </span>

        <span className="record-card__line">
          {`${placeName(record.type)} · ${placeName(record.district)}${separator}${placeName(record.governorate)}`}
        </span>

        <span className="record-card__line">
          {[
            t(
              record.section ? "deed.parcelWithSection" : "deed.parcel",
              record,
            ),
            t("records.cardShares", {
              shares: formatNumber(record.shares),
              total: formatNumber(FULL_OWNERSHIP_SHARES),
            }),
            // The big figure is the lot area; the built area, when there is both, goes here.
            lotArea && builtArea ? formatBuiltNote(builtArea) : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </span>

        {record.description && (
          <span className="record-card__description" dir="rtl" lang="ar">
            {record.description}
          </span>
        )}
      </button>
    </li>
  );
}

/** The records as cards, for phones. RecordsTable shows them on larger screens. */
export default function RecordCards({ records, onOpenRecord }) {
  if (records.length === 0)
    return <p className="record-cards__empty">{t("records.noMatch")}</p>;

  return (
    <ul className="record-cards">
      {records.map((record) => (
        <RecordCard
          key={record.id}
          record={record}
          onOpen={() => onOpenRecord(record)}
        />
      ))}
    </ul>
  );
}
