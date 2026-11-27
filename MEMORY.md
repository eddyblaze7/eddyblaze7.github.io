# Project Memory — eddyblaze7.github.io

Last updated: 2026-11-26 15:00 UTC

## Purpose
Company website for Edd Innovation Solutions (Technology Solutions & Consulting), led by Edmund Amarh, Founder & Technology Consultant. Live at https://eddyblaze7.github.io/ (GitHub Pages, main /docs).

## Architecture
- React 18 + Vite 5; `npm run build` writes `docs/` (assetsDir `static`). No CI workflow; Pages deploys from branch.
- Sections: Hero (service selector), Services, Work (EIRS product image with lightbox, Evidence Prep, PAP stepper, VoiceTrans, training tracker demo), Engagement steps + packages, Agency partnership, About (portrait, expertise), Contact.
- Theme: `data-theme` on <html>, stored as `edd-theme`; brand colours navy #0b3158, teal #0196b7, sky #6aa6dc, pale #c9edfb.
- Contact form: `formEndpoint` empty → WhatsApp/email hand-off; Formspree URL → direct POST.

## Sources of content (Nov 2026)
Landing page brief, service catalogue, overall title note, EIRS TruthMode capabilities, EIRS Evidence Prep manual planning pack, PySide6 contact tracker module, PAP PRD v1.1, company profile PDF, logo and portrait images.

## Decisions
- Title on site: "Founder & Technology Consultant" (as requested), not "Principal".
- VIIS, Firebase/sgbase details, Radio Traffic Transcriber, LeadFlow GH and Atewa AI kept off the public list pending approval.
- Share image is the company cover banner.

## Open items
- Formspree (or similar) endpoint for direct inbox delivery; then end-to-end test.
- Approved EIRS screenshot or demo video with sample documents.
- Company LinkedIn page and final domain.
