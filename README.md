# Edmund Amarh — personal and company site

Source for **https://eddyblaze7.github.io/**, the landing page of Edmund Amarh, Founder & Technology Consultant at Edd Innovation Solutions (Accra, Ghana).

A static site with no build step: plain HTML, CSS and JavaScript with self-hosted fonts. GitHub Pages publishes the `docs/` folder of the `main` branch on every push.

## Structure

```text
.
├── docs/                      # Everything in here is published by GitHub Pages
│   ├── index.html             # Page layout and fixed copy
│   ├── 404.html               # Not-found page
│   ├── assets/
│   │   ├── css/main.css       # All styles (light and dark themes)
│   │   ├── js/config.js       # Contact email and profile links
│   │   ├── js/data.js         # Projects, schematic routes, services, tools
│   │   ├── js/main.js         # Rendering and interactions
│   │   ├── fonts/             # Schibsted Grotesk (SIL OFL)
│   │   └── img/               # Favicon, touch icon, social preview (og.png)
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── CHANGELOG.md
├── AGENTS.md / MEMORY.md / HANDOFF.md   # Notes for coding agents and future work
└── LICENSE
```

## Run it locally

Any static server works. From the repository root:

```powershell
python -m http.server 8000 --directory docs
```

Then open http://localhost:8000.

## Common edits

| To change | Edit |
| --- | --- |
| Contact email, GitHub or LinkedIn links | `docs/assets/js/config.js` |
| Add or update a project | the `P` array in `docs/assets/js/data.js` |
| Services, schematic routes, tool list | `S`, `R` and `TOOLS` in `docs/assets/js/data.js` |
| Headline, about text, section copy | `docs/index.html` |
| Colours and type | the `:root` variables at the top of `docs/assets/css/main.css` |

Each project entry has: `id`, `name`, `sub`, `field`, `does`, `st` (status), `lv` (`"live"`, `"mid"` or `""` for the status dot), `built` (list), `next`, `stack` (list). The field filter and counts update automatically.

After changing the hero, regenerate `docs/assets/img/og.png` (1200×630) so link previews match.

## Deployment

GitHub Pages serves the `docs/` folder of `main`. Every push to `main` republishes the site within a minute or two; progress shows under the repository's **Actions** tab ("pages build and deployment").

One-time setting: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder: `/docs`**.

`docs/.nojekyll` turns off Jekyll processing so every file is served as-is.

Before pushing, check the JavaScript parses:

```powershell
node --check docs/assets/js/config.js; node --check docs/assets/js/data.js; node --check docs/assets/js/main.js
```

Later, if a build step or automated checks are needed, switch the Pages source to **GitHub Actions** and add a workflow under `.github/workflows/`.

### Custom domain (later)

1. Add a `docs/CNAME` file containing the domain, for example `www.example.com`.
2. Point DNS at GitHub Pages (a `CNAME` record to `eddyblaze7.github.io`, or the four GitHub `A` records for an apex domain).
3. Set the domain under **Settings → Pages** and tick **Enforce HTTPS**.
4. Update the URLs in `docs/index.html` (canonical, Open Graph, JSON-LD), `docs/robots.txt` and `docs/sitemap.xml`.

## Licence

Code is MIT licensed. Written content, project descriptions, name and images are © Edmund Amarh, all rights reserved. Fonts are under the SIL Open Font License (see `docs/assets/fonts/OFL-LICENSE.txt`).
