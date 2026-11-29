# Oak Park Library History Club

Website for a Saturday-morning history club (ages 9-12) at the Oak Park Public Library. WWII history, maps, tanks, flags, geography.

Status: first build of the War Room Map homepage (2026-11-29). Not deployed. See [docs/BRIEF.md](docs/BRIEF.md) for the brief and [DESIGN_NOTES.md](DESIGN_NOTES.md) for the locked look.

## Run it

    npm install
    npm run dev      # local preview
    npm run build    # static site in dist/

There is no test suite yet. Check a change with `npm run build` and a look at phone and desktop widths.

## Pages

| Page | Status |
|---|---|
| `/` | Built. Placeholders below still showing. |
| 404 | Built. |

## Before publishing

- Fill `time`, `room` and `email` in `src/data/club.json`. The email button appears once `email` is set.
- Add Cantigny trip dates, a favorite moment and the sand jar photo in `src/pages/index.astro`.
- Get a parent's OK before showing member names, photos or the library room.
- The site asks search engines not to index it (`noindex` in `src/layouts/Layout.astro`). Remove that only once publishing is approved.
- Hosting is GitHub Pages, not yet switched on. `.github/workflows/deploy.yml` deploys every push to `initial-setup`. The repo is private, so Pages needs either a public repo or a paid GitHub plan. The published site is public either way.
