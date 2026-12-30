/** Time the visitor gets to read before a scene starts */
const READING_PAUSE = 600;

/**
 * Calls onReady once, when the whole element has been on screen (below the header) for a moment.
 * Waits while the cookie dialog covers the page and while canStart returns false.
 * Returns the cleanup function.
 */
export function whenReadable(element: HTMLElement, onReady: () => void, canStart: () => boolean = () => true) {
  let timer = 0;

  const start = () => {
    if (document.querySelector("[data-cookie-dialog]") || !canStart()) {
      timer = window.setTimeout(start, READING_PAUSE);
      return;
    }
    observer.disconnect();
    onReady();
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      window.clearTimeout(timer);
      const visible = entry.intersectionRect.height;
      const readable =
        visible >= entry.boundingClientRect.height * 0.98 ||
        // Screens shorter than the element
        visible >= (entry.rootBounds?.height ?? Infinity) * 0.9;
      if (readable) timer = window.setTimeout(start, READING_PAUSE);
    },
    { rootMargin: "-80px 0px 0px 0px", threshold: [0, 0.25, 0.5, 0.75, 0.9, 0.98] },
  );
  observer.observe(element);

  return () => {
    window.clearTimeout(timer);
    observer.disconnect();
  };
}
