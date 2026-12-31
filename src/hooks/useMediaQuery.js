import { useCallback, useSyncExternalStore } from "react";

/** True while the CSS media query matches, e.g. useMediaQuery('(max-width: 600px)'). */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
  );
}

// Below this width the page uses its phone layouts. Keep in step with the CSS.
export const PHONE_QUERY = "(max-width: 600px)";
