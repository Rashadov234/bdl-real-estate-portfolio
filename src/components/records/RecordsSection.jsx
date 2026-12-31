import { useMemo } from 'react';
import { clamp } from '../../utils/clamp.js';
import { formatArea, formatNumber } from '../../utils/format.js';
import { sumBuiltArea, sumLandArea } from '../../utils/recordTotals.js';
import RecordFilters from './RecordFilters.jsx';
import RecordsTable from './RecordsTable.jsx';
import { filterRecords, sortRecords } from './filterRecords.js';
import './RecordsSection.css';

const RECORDS_PER_PAGE = 20;

export default function RecordsSection({ portfolio, recordFilters, onOpenDeed }) {
  return (
    <section id="records">
      <h2>All Records</h2>
      <p>
        Every record as Banque du Liban published it. Search in English or Arabic, sort by any
        column, click a row to see its deed.
      </p>
      {portfolio && (
        <RecordsBrowser
          portfolio={portfolio}
          recordFilters={recordFilters}
          onOpenDeed={onOpenDeed}
        />
      )}
    </section>
  );
}

/** "407 of 1,260 records, 2.1 km² of land, 34,204 m² built" */
function getTotalsText(matchingRecords, totalCount) {
  return [
    `${formatNumber(matchingRecords.length)} of ${formatNumber(totalCount)} records`,
    `${formatArea(sumLandArea(matchingRecords))} of land`,
    `${formatNumber(sumBuiltArea(matchingRecords))} m² built`,
  ].join(', ');
}

function RecordsBrowser({ portfolio, recordFilters, onOpenDeed }) {
  const { filters, sort, setPageIndex } = recordFilters;

  const matchingRecords = useMemo(
    () => sortRecords(filterRecords(portfolio.records, filters), sort),
    [portfolio, filters, sort],
  );

  const pageCount = Math.max(1, Math.ceil(matchingRecords.length / RECORDS_PER_PAGE));
  const pageIndex = clamp(recordFilters.pageIndex, 0, pageCount - 1);
  const firstRecordIndex = pageIndex * RECORDS_PER_PAGE;
  const recordsOnPage = matchingRecords.slice(
    firstRecordIndex,
    firstRecordIndex + RECORDS_PER_PAGE,
  );

  return (
    <div className="card">
      <RecordFilters
        portfolio={portfolio}
        filters={filters}
        onChange={recordFilters.updateFilters}
        onReset={recordFilters.resetFilters}
      />

      <p className="records__count" aria-live="polite">
        {getTotalsText(matchingRecords, portfolio.records.length)}
      </p>

      <RecordsTable
        records={recordsOnPage}
        sort={sort}
        onSortChange={recordFilters.updateSort}
        onOpenRecord={(record) => onOpenDeed(record, matchingRecords)}
      />

      <div className="bottom-bar">
        <span>{`Page ${pageIndex + 1} of ${pageCount}`}</span>
        <div className="button-row">
          <button
            className="button button--quiet"
            disabled={pageIndex === 0}
            onClick={() => setPageIndex(pageIndex - 1)}
          >
            Previous
          </button>
          <button
            className="button button--quiet"
            disabled={pageIndex === pageCount - 1}
            onClick={() => setPageIndex(pageIndex + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
