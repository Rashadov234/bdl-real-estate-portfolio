import { useState } from 'react';
import { getSetting } from '../content/database.js';

const NO_FILTERS = {
  searchText: '',
  governorateId: '',
  districtId: '',
  typeId: '',
  // Set only when a zone bar was clicked in the Portfolio section. It matches that
  // exact zone, where a text search would also find descriptions that mention it.
  zoneId: '',
};

const DEFAULT_SORT = {
  columnKey: getSetting('records.defaultSortColumn'),
  isDescending: getSetting('records.defaultSortDescending'),
};

/** Filters, sorting and page number of the "All Records" table. */
export function useRecordFilters() {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [pageIndex, setPageIndex] = useState(0);

  // Every change starts again from the first page.
  function updateFilters(changes) {
    setFilters((current) => ({ ...current, ...changes }));
    setPageIndex(0);
  }

  function replaceFilters(newFilters) {
    setFilters({ ...NO_FILTERS, ...newFilters });
    setSort(DEFAULT_SORT);
    setPageIndex(0);
  }

  function updateSort(newSort) {
    setSort(newSort);
    setPageIndex(0);
  }

  return {
    filters,
    sort,
    pageIndex,
    updateFilters,
    replaceFilters,
    resetFilters: () => replaceFilters(NO_FILTERS),
    updateSort,
    setPageIndex,
  };
}
