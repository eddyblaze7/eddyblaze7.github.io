# Project Memory — eddyblaze7.github.io

Last updated: 2026-11-26 08:40 UTC

## Purpose
Public landing page for Edmund Amarh (Founder & Technology Consultant, Edd Innovation Solutions; Pentecost University). Hosted on GitHub Pages at https://eddyblaze7.github.io/.

## Architecture
- Static site in `docs/`; no build step. Data-driven sections render from `data.js`; settings in `config.js`.
- Design: stone ground #e7e4df, ink #141210, brick accent #c8371e; night #171513. Schibsted Grotesk self-hosted.
- Hero picture: SVG schematic of five inputs → local machine → outputs, redrawn on resize, one animated token (off with reduced motion).
- Deploy: GitHub Pages, "Deploy from a branch", `main` / `/docs`. No workflow file yet.

## Decisions
- Contact email intentionally empty until the user provides one; form builds a copyable brief.
- Project statuses are stated honestly from each repo's HANDOFF/MEMORY (as of 2026-11).
- No theme switch; follows the visitor's system theme.

## Open items
- Contact email and LinkedIn URL (user to provide).
- Exact role at Pentecost University (user to provide).
- Optional custom domain.
