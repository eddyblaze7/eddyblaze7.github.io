# Handoff

Last updated: 2026-11-26 08:40 UTC by Claude

## Where we are
- Branch: `main`. v1.0.0 of the site prepared; first push and GitHub Pages setup in progress.

## Next steps
1. Confirm the Pages deployment succeeded and https://eddyblaze7.github.io/ loads.
2. Add contact email and LinkedIn in `docs/assets/js/config.js` when the user provides them.
3. Add the user's Pentecost University role to the hero facts and About section.

## Watch out for
- Regenerate `docs/assets/img/og.png` after changing the hero.
- If a custom domain is added, update canonical/OG/JSON-LD URLs, robots.txt and sitemap.xml.

## How to verify
- `python -m http.server 8000 --directory docs`, then check 390px and 1280px, light and dark.
