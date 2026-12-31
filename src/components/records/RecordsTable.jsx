import {
  OTHER_LANGUAGE,
  otherPlaceName,
  placeName,
} from "../../i18n/language.js";
import { t } from "../../i18n/text.js";
import { formatNumber } from "../../utils/format.js";
import { RECORD_COLUMNS } from "./recordColumns.js";
import "./RecordsTable.css";

function ColumnHeader({ column, sort, onSortChange }) {
  const isSorted = sort.columnKey === column.key;

  function handleClick() {
    onSortChange({
      columnKey: column.key,
      isDescending: isSorted ? !sort.isDescending : Boolean(column.isNumber),
    });
  }

  let ariaSort;
  let arrow = "";
  if (isSorted) {
    ariaSort = sort.isDescending ? "descending" : "ascending";
    arrow = sort.isDescending ? " ▾" : " ▴";
  }

  return (
    <th aria-sort={ariaSort}>
      <button onClick={handleClick}>{`${column.label}${arrow}`}</button>
    </th>
  );
}

/** One record. Phones show RecordCards instead of the table. */
function RecordRow({ record, onOpen }) {
  return (
    <tr onClick={onOpen}>
      <td>{placeName(record.governorate)}</td>
      <td>
        {placeName(record.district)}
        <small lang={OTHER_LANGUAGE}>{otherPlaceName(record.district)}</small>
      </td>
      <td>
        {/* A click here reaches the row; the button makes it work from the keyboard. */}
        <button className="records-table__open">
          {placeName(record.zone)}
        </button>
        <small lang={OTHER_LANGUAGE}>{otherPlaceName(record.zone)}</small>
      </td>
      <td>{record.parcel}</td>
      <td>{record.section}</td>
      <td>{placeName(record.type)}</td>
      <td className="records-table__number">
        {record.lotArea ? formatNumber(record.lotArea) : ""}
      </td>
      <td className="records-table__number">
        {record.builtArea ? formatNumber(record.builtArea) : ""}
      </td>
      <td className="records-table__number">{formatNumber(record.shares)}</td>
      <td dir="rtl" lang="ar">
        {record.description}
      </td>
    </tr>
  );
}

export default function RecordsTable({
  records,
  sort,
  onSortChange,
  onOpenRecord,
}) {
  return (
    <div className="records-table__scroll">
      <table className="records-table">
        <thead>
          <tr>
            {RECORD_COLUMNS.map((column) => (
              <ColumnHeader
                key={column.key}
                column={column}
                sort={sort}
                onSortChange={onSortChange}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <RecordRow
              key={record.id}
              record={record}
              onOpen={() => onOpenRecord(record)}
            />
          ))}
          {records.length === 0 && (
            <tr>
              <td colSpan={RECORD_COLUMNS.length}>{t("records.noMatch")}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
