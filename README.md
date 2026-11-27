# Edd Innovation Solutions — website

Source for **https://eddyblaze7.github.io/**, the landing page of Edd Innovation Solutions (Technology Solutions & Consulting), led by Edmund Amarh, Founder & Technology Consultant.

Built with **React 18 + Vite 5**. The production build is written to `docs/`, which GitHub Pages serves from the `main` branch.

## Structure

```text
.
├── index.html                 # HTML shell: SEO tags, theme bootstrap, structured data
├── src/
│   ├── main.jsx               # Entry: fonts, styles, <App />
│   ├── App.jsx                # Page assembly, theme and active-section hooks, footer
│   ├── config.js              # Contact details, links, form endpoint
│   ├── data/content.js        # All copy: services, projects, packages, expertise…
│   ├── components/            # Header, Hero, Services, Work, EirsDemo, TrackerDemo,
│   │                          # Engage (steps, packages, agency), About, Contact, Icons
│   └── styles/main.css        # Light and dark themes, brand colours, layout
├── public/                    # Copied as-is: images, 404.html, robots, sitemap, manifest
├── docs/                      # BUILD OUTPUT, published by GitHub Pages (do not edit by hand)
├── vite.config.js
└── package.json
```

## Develop

Requires Node.js 18 or newer.

```powershell
npm install
npm run dev        # http://localhost:5173 with live reload
```

## Publish

```powershell
npm run build      # rebuilds docs/
git add -A
git commit -m "Describe the change"
git push
```

GitHub Pages republishes within a minute or two (see the repository's **Actions** tab). Pages setting: **Settings → Pages → Deploy from a branch → `main` / `/docs`**.

Always run `npm run build` before committing: the live site is whatever is in `docs/`.

## Common edits

| To change | Edit |
| --- | --- |
| Email, phone, WhatsApp, LinkedIn | `src/config.js` |
| Turn on direct form delivery | `formEndpoint` in `src/config.js` (see below) |
| Services, projects, packages, expertise, agency copy | `src/data/content.js` |
| EIRS demo questions and sample documents | `EIRS_DEMO` in `src/data/content.js` |
| Brand colours (light and dark) | the `:root` blocks at the top of `src/styles/main.css` |
| Portrait, logo, share image | `public/img/` |

## Contact form

The form validates input, blocks simple bots with a hidden field, keeps a draft in the visitor's browser and shows sending, success and error states.

- **With `formEndpoint` empty (current):** after validation the visitor sends the prepared enquiry through WhatsApp or email with one click.
- **With a form service:** create a free form at [Formspree](https://formspree.io) using `eddsinnovations@gmail.com`, paste its URL (`https://formspree.io/f/xxxxxxx`) into `formEndpoint`, rebuild and push. Messages then arrive in the inbox directly; server-side validation and spam filtering are handled by Formspree, and no credentials live in this repository. If sending fails, the visitor keeps their text and gets WhatsApp and email fallbacks.

After changing the form, test: a valid enquiry from desktop and phone, an invalid email, and a failed submission followed by a retry.

## Theme

The page follows the visitor's system theme on first visit. The sun/moon button switches light and dark and remembers the choice (`localStorage` key `edd-theme`). A small script in `index.html` applies it before the page paints.

## Content rules

- Claims about EIRS Evidence AI stay within `EIRS_CAPABILITIES_TRUTHMODE` (no OCR, no spreadsheet uploads, one shared collection per deployment, no browser client).
- Demo screens use fictional sample documents only.
- Add client names, testimonials, logos or metrics only with approval and evidence.

## Licence

Code is MIT licensed. Written content, project descriptions, the names "Edmund Amarh" and "Edd Innovation Solutions", the logo and the images in `public/img` are © Edmund Amarh, all rights reserved. Plus Jakarta Sans is under the SIL Open Font License.
