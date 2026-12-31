import { useMemo, useRef } from "react";
import { clamp } from "../../utils/clamp.js";
import { getSetting } from "../../content/database.js";
import { t } from "../../i18n/text.js";
import { PHONE_QUERY, useMediaQuery } from "../../hooks/useMediaQuery.js";
import RecordCards from "./RecordCards.jsx";
import RecordFilters from "./RecordFilters.jsx";
import RecordsTable from "./RecordsTable.jsx";
import SortControl from "./SortControl.jsx";
import { filterRecords, sortRecords } from "./filterRecords.js";

const RECORDS_PER_PAGE = getSetting("records.perPage");

export default function RecordsSection({
  portfolio,
  recordFilters,
  onOpenDeed,
}) {
  return (
    <section id="records">
      <h2>{t("records.title")}</h2>
      <p>{t("records.intro")}</p>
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
  const { filters, sort } = recordFilters;
  const isPhone = useMediaQuery(PHONE_QUERY);
  const cardRef = useRef(null);

  const matchingRecords = useMemo(
    () => sortRecords(filterRecords(portfolio.records, filters), sort),
    [portfolio, filters, sort],
  );

  const pageCount = Math.max(
    1,
    Math.ceil(matchingRecords.length / RECORDS_PER_PAGE),
  );
  const pageIndex = clamp(recordFilters.pageIndex, 0, pageCount - 1);
  const firstRecordIndex = pageIndex * RECORDS_PER_PAGE;
  const recordsOnPage = matchingRecords.slice(
    firstRecordIndex,
    firstRecordIndex + RECORDS_PER_PAGE,
  );

  // After Next or Previous, start reading the new page from its top, not its bottom.
  function goToPage(index) {
    recordFilters.setPageIndex(index);
    const card = cardRef.current;
    if (card.getBoundingClientRect().top < 0)
      card.scrollIntoView({ block: "start" });
  }

  const openRecord = (record) => onOpenDeed(record, matchingRecords);

  return (
    <div className="card" ref={cardRef}>
      <RecordFilters
        portfolio={portfolio}
        filters={filters}
        onChange={recordFilters.updateFilters}
        onReset={recordFilters.resetFilters}
      />

      {isPhone ? (
        <>
          <SortControl sort={sort} onSortChange={recordFilters.updateSort} />
          <RecordCards records={recordsOnPage} onOpenRecord={openRecord} />
        </>
      ) : (
        <RecordsTable
          records={recordsOnPage}
          sort={sort}
          onSortChange={recordFilters.updateSort}
          onOpenRecord={openRecord}
        />
      )}

      <div className="bottom-bar">
        <span>{t("records.page", { page: pageIndex + 1, pageCount })}</span>
        <div className="button-row">
          <button
            className="button button--quiet"
            disabled={pageIndex === 0}
            onClick={() => goToPage(pageIndex - 1)}
          >
            {t("records.previous")}
          </button>
          <button
            className="button button--quiet"
            disabled={pageIndex === pageCount - 1}
            onClick={() => goToPage(pageIndex + 1)}
          >
            {t("records.next")}
          </button>
        </div>
      </div>
    </div>
  );
}
