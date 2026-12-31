import { useSyncExternalStore } from 'react';

function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

/**
 * True when the page has <html data-theme="dark">.
 * The page is light by default. CSS switches by itself (see global.css); this hook is
 * for colours that are set from JavaScript, such as the map.
 */
export function useIsDarkTheme() {
  return useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === 'dark');
}
