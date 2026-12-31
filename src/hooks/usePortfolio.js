import { useEffect, useState } from 'react';
import { preparePortfolio } from '../utils/preparePortfolio.js';

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load ${url} (status ${response.status})`);
  return response.json();
}

// The tables in public/data, one JSON file each. DATA_MODEL.md describes them.
const TABLES = [
  'governorates',
  'districts',
  'zones',
  'property-types',
  'records',
  'district-shapes',
];

/**
 * Loads the property tables in /public/data.
 * `portfolio` is null until they have all arrived.
 */
export function usePortfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    Promise.all(TABLES.map((table) => fetchJson(`/data/${table}.json`)))
      .then(([governorates, districts, zones, types, records, districtShapes]) => {
        if (isCancelled) return;
        setPortfolio(
          preparePortfolio({ governorates, districts, zones, types, records, districtShapes }),
        );
      })
      .catch((error) => {
        console.error(error);
        if (!isCancelled) setHasError(true);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return { portfolio, hasError };
}
