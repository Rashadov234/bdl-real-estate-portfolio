import { formatNumber } from '../../utils/format.js';
import { RECORD_COLUMNS } from './recordColumns.js';
import './RecordsTable.css';

const COLUMN_LABELS = Object.fromEntries(
  RECORD_COLUMNS.map((column) => [column.key, column.label]),
);

function ColumnHeader({ column, sort, onSortChange }) {
  const isSorted = sort.columnKey === column.key;

  function handleClick() {
    onSortChange({
      columnKey: column.key,
      isDescending: isSorted ? !sort.isDescending : Boolean(column.isNumber),
    });
  }

  let ariaSort;
  let arrow = '';
  if (isSorted) {
    ariaSort = sort.isDescending ? 'descending' : 'ascending';
    arrow = sort.isDescending ? ' ▾' : ' ▴';
  }

  return (
    <th aria-sort={ariaSort}>
      <button onClick={handleClick}>{`${column.label}${arrow}`}</button>
    </th>
  );
}

/** One record. On phones each cell shows its `data-label` in front (see the CSS). */
function RecordRow({ record, onOpen }) {
  return (
    <tr onClick={onOpen}>
      <td data-label={COLUMN_LABELS.governorate}>{record.governorate.name}</td>
      <td data-label={COLUMN_LABELS.district}>
        {record.district.name}
        <small lang="ar">{record.district.nameAr}</small>
      </td>
      <td data-label={COLUMN_LABELS.zone}>
        {/* A click here reaches the row; the button makes it work from the keyboard. */}
        <button className="records-table__open">{record.zone.name}</button>
        <small lang="ar">{record.zone.nameAr}</small>
      </td>
      <td data-label={COLUMN_LABELS.parcel}>{record.parcel}</td>
      <td data-label={COLUMN_LABELS.section}>{record.section}</td>
      <td data-label={COLUMN_LABELS.type}>{record.type.name}</td>
      <td className="records-table__number" data-label={COLUMN_LABELS.lotArea}>
        {record.lotArea ? formatNumber(record.lotArea) : ''}
      </td>
      <td className="records-table__number" data-label={COLUMN_LABELS.builtArea}>
        {record.builtArea ? formatNumber(record.builtArea) : ''}
      </td>
      <td className="records-table__number" data-label={COLUMN_LABELS.shares}>
        {formatNumber(record.shares)}
      </td>
      <td dir="rtl" lang="ar">
        {record.description}
      </td>
    </tr>
  );
}

export default function RecordsTable({ records, sort, onSortChange, onOpenRecord }) {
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
            <RecordRow key={record.id} record={record} onOpen={() => onOpenRecord(record)} />
          ))}
          {records.length === 0 && (
            <tr>
              <td colSpan={RECORD_COLUMNS.length}>
                No records match. Try a shorter search or reset the filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
