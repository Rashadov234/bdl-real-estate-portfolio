import { useEffect, useState } from 'react';
import { preparePortfolio } from '../utils/preparePortfolio.js';

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load ${url} (status ${response.status})`);
  return response.json();
}

/**
 * Loads the two data files in /public/data.
 * `portfolio` is null until they have arrived.
 */
export function usePortfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    Promise.all([fetchJson('/data/portfolio.json'), fetchJson('/data/district-shapes.json')])
      .then(([data, districtShapes]) => {
        if (!isCancelled) setPortfolio(preparePortfolio(data, districtShapes));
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
