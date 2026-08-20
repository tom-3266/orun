/**
 * Sets `data-theme` on <html> before first paint, so a dark-mode choice
 * never flashes light on load. Defaults to light when nothing is stored.
 */
export const THEME_SCRIPT = `
(function () {
  try {
    var theme = localStorage.getItem('orun.theme');
    if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
  } catch (e) {
    /* localStorage unavailable — fall back to the default light theme. */
  }
})();
`;
