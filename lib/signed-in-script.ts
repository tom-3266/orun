/**
 * Signed-in readers go to the console.
 *
 * The console keeps its session in localStorage on app.orunbase.com, which this
 * origin cannot read. So it publishes one non-secret bit beside it — an
 * `orun.signedin` cookie scoped to this domain — and that is all this reads. It
 * is a hint, not a credential: the worst a forged one does is send someone to a
 * page that asks them to sign in.
 *
 * On "/" a signed-in reader is redirected straight to the console, unless
 * `?stay=1` or a `#section` fragment says they want this page specifically.
 * On "/startup-program" nothing redirects — reading the programme is reading
 * the programme, signed in or not — but its home links still need to carry
 * the same escape hatch so they don't bounce.
 *
 * This has to run before first paint (not after hydration) so the redirect is
 * never a flash of the landing page, and it has to live in the root layout —
 * Next.js only allows an inline `beforeInteractive` script there.
 */
export const SIGNED_IN_SCRIPT = `
(function () {
  try {
    var SIGNED_IN = /(?:^|;\\s*)orun\\.signedin=1(?:\\s*;|\\s*$)/.test(document.cookie);
    if (!SIGNED_IN) return;

    var path = location.pathname;
    if (path === '/') {
      var stay = new URLSearchParams(location.search).get('stay') === '1' || !!location.hash;
      if (!stay) {
        location.replace('https://app.orunbase.com/');
        return;
      }
    } else if (path !== '/startup-program') {
      return;
    }

    document.addEventListener('DOMContentLoaded', function () {
      var signins = document.querySelectorAll('#signin-link, #signin-link-m');
      for (var s = 0; s < signins.length; s++) {
        signins[s].textContent = 'Open console';
        signins[s].setAttribute('href', 'https://app.orunbase.com/');
      }
      var home = document.querySelectorAll('a[href="/"]');
      for (var i = 0; i < home.length; i++) home[i].setAttribute('href', '/?stay=1');
    });
  } catch (e) {
    /* A cookie we cannot read is a reader we treat as signed out. */
  }
})();
`;
