# orun

Marketing site for Orunbase — the agentic developer portal.

Static HTML, no build step. Each page is self-contained (inline styles, inline SVG mark, Google Fonts + a Cloudflare Analytics beacon are the only external requests).

## Structure

- `index.html` — landing page
- `baselines/` — baseline registry
  - `baselines/lumen/` — Lumen baseline
  - `baselines/cirrus/` — Cirrus baseline
- `startup-program/` — Startup Program page
- `robots.txt`

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
