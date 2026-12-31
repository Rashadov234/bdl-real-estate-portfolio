import { useLayoutEffect, useState } from 'react';

/** Current width of an element in pixels. It updates when the element is resized. */
export function useElementWidth(elementRef) {
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = elementRef.current;
    const updateWidth = () => setWidth(element.clientWidth);

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, [elementRef]);

  return width;
}
