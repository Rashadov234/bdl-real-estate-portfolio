import { useMemo } from 'react';
import { clamp } from '../../utils/clamp.js';
import { getSetting } from '../../content/database.js';
import { t } from '../../i18n/text.js';
import RecordFilters from './RecordFilters.jsx';
import RecordsTable from './RecordsTable.jsx';
import { filterRecords, sortRecords } from './filterRecords.js';

const RECORDS_PER_PAGE = getSetting('records.perPage');

export default function RecordsSection({ portfolio, recordFilters, onOpenDeed }) {
  return (
    <section id="records">
      <h2>{t('records.title')}</h2>
      <p>{t('records.intro')}</p>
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

      <RecordsTable
        records={recordsOnPage}
        sort={sort}
        onSortChange={recordFilters.updateSort}
        onOpenRecord={(record) => onOpenDeed(record, matchingRecords)}
      />

      <div className="bottom-bar">
        <span>{t('records.page', { page: pageIndex + 1, pageCount })}</span>
        <div className="button-row">
          <button
            className="button button--quiet"
            disabled={pageIndex === 0}
            onClick={() => setPageIndex(pageIndex - 1)}
          >
            {t('records.previous')}
          </button>
          <button
            className="button button--quiet"
            disabled={pageIndex === pageCount - 1}
            onClick={() => setPageIndex(pageIndex + 1)}
          >
            {t('records.next')}
          </button>
        </div>
      </div>
    </div>
  );
}
