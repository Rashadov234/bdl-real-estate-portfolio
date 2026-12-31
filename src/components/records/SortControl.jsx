import { t } from "../../i18n/text.js";
import { RECORD_COLUMNS } from "./recordColumns.js";
import "./SortControl.css";

/**
 * Sorting for phones, where the table and its clickable headers are not shown:
 * a list of columns and a button that turns the order around.
 */
export default function SortControl({ sort, onSortChange }) {
  function changeColumn(columnKey) {
    const column = RECORD_COLUMNS.find((c) => c.key === columnKey);
    // Numbers start from the largest, text from A, as in the table.
    onSortChange({ columnKey, isDescending: Boolean(column.isNumber) });
  }

  return (
    <div className="sort-control">
      <label>
        {t("records.sortBy")}
        <select
          value={sort.columnKey}
          onChange={(event) => changeColumn(event.target.value)}
        >
          {RECORD_COLUMNS.map((column) => (
            <option key={column.key} value={column.key}>
              {column.label}
            </option>
          ))}
        </select>
      </label>
      <button
        className="button button--quiet"
        onClick={() =>
          onSortChange({ ...sort, isDescending: !sort.isDescending })
        }
      >
        {sort.isDescending
          ? `↓ ${t("records.descending")}`
          : `↑ ${t("records.ascending")}`}
      </button>
    </div>
  );
}
