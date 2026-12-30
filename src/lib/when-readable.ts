type Options = {
  /** How much of the element has to be on screen, from 0 to 1 */
  visible?: number;
  /** Time on screen before starting, in milliseconds */
  pause?: number;
  canStart?: () => boolean;
};

/**
 * Calls onReady once, when the element has been on screen (below the header) for a moment.
 * Waits while the cookie dialog covers the page and while canStart returns false.
 * Returns the cleanup function.
 */
export function whenReadable(
  element: HTMLElement,
  onReady: () => void,
  { visible = 0.98, pause = 600, canStart = () => true }: Options = {},
) {
  let timer = 0;

  const start = () => {
    if (document.querySelector("[data-cookie-dialog]") || !canStart()) {
      timer = window.setTimeout(start, pause);
      return;
    }
    observer.disconnect();
    onReady();
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      window.clearTimeout(timer);
      const height = entry.intersectionRect.height;
      const readable =
        height >= entry.boundingClientRect.height * visible ||
        // Screens shorter than the element
        height >= (entry.rootBounds?.height ?? Infinity) * 0.9;
      if (readable) timer = window.setTimeout(start, pause);
    },
    { rootMargin: "-80px 0px 0px 0px", threshold: [0, 0.25, 0.5, 0.75, 0.9, visible] },
  );
  observer.observe(element);

  return () => {
    window.clearTimeout(timer);
    observer.disconnect();
  };
}
