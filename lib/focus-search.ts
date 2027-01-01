export const SEARCH_SECTION_ID = "search-section";
export const SEARCH_INPUT_ID = "icon-search";

/** Scroll the home-page search box into view and focus it. Returns false if it isn't visible. */
export function focusSearch(): boolean {
  const input = document.getElementById(SEARCH_INPUT_ID);
  // Visited routes stay in the DOM but hidden (cacheComponents), so check visibility too.
  if (!input || input.getClientRects().length === 0) return false;
  // No explicit behavior: follows the CSS scroll-behavior, which is disabled for reduced motion.
  document.getElementById(SEARCH_SECTION_ID)?.scrollIntoView({ block: "start" });
  input.focus({ preventScroll: true });
  return true;
}

// Set when "Search icons" is used on another page; the search box consumes it on mount.
let pendingFocus = false;

export function requestSearchFocus() {
  pendingFocus = true;
}

export function consumeSearchFocusRequest(): boolean {
  const pending = pendingFocus;
  pendingFocus = false;
  return pending;
}
