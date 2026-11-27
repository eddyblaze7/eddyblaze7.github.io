# Handoff

Last updated: 2026-11-26 15:00 UTC by Claude

## Where we are
- Branch: `main`. v2.0.0 (React + Vite) prepared locally; needs `git add -A`, commit and push. v1.0.0 is live.

## Next steps
1. Push v2.0.0 and confirm the Pages deploy.
2. Create a Formspree form for eddsinnovations@gmail.com, set `formEndpoint` in `src/config.js`, rebuild, push, then send test enquiries (desktop, phone, invalid email, failure + retry).
3. Replace the illustrative EIRS demo with a real screenshot or short video using sample documents when approved.

## Watch out for
- `docs/` is generated. Edit `src/` or `public/`, then `npm run build`.
- Old v1 files under `docs/assets/` must be removed (they are not part of the v2 build).

## How to verify
- `npm run dev`, then check 390, 768 and 1280px in light and dark; test the theme switch, mobile menu (Esc closes), "Discuss" buttons preselecting the form, and the form's error states.
