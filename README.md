# CUJ Esports

Website for CUJ Esports at Central University of Jammu. The site records
completed campus esports events, including Dominion 2026 and Anantkhel 2026.

The homepage is the static, designed document at `public/home.html`, served at
`/` through a Next.js rewrite. Event data and rendering live in that file's
`SITE` object and script. The `/rulebooks` route retains Dominion 2026's BGMI
and Free Fire rules as historical event documents. The old `/register` route
redirects to the homepage.

## Local development

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To verify changes:

```sh
npm run lint
npm run build
```

## Editing event content

- `SITE.dominion` contains Dominion 2026's Engineering Day date, venue, games
  and confirmed winners.
- `SITE.anantkhel.results` contains only the official first- and
  second-place results.
- `SITE.anantkhel.tekken8` contains participant lists by category; these are
  not rankings.
- `SITE.archive` contains earlier tournaments.
- `SITE.stats`, `SITE.eventSummary` and `SITE.ticker` drive the homepage
  summaries.

Keep Dominion 2026 and Anantkhel 2026 results in their respective records.

## Assets and documents

| File | Use |
|---|---|
| `public/img/dominion-2026-poster.png` | Dominion 2026 event poster and social preview |
| `public/img/logo-esports-cuj.png` | Club logo |
| `public/img/logo-cuj-university.png` | University crest |
| `public/img/favicon.png` | Browser tab icon |
| `public/rulebooks/dominion-2026-bgmi.pdf` | Dominion 2026 BGMI rules |
| `public/rulebooks/dominion-2026-free-fire.pdf` | Dominion 2026 Free Fire rules |

## Design

The existing homepage design is kept in `public/home.html`. Its palette,
typography, layout, responsive rules and motion are defined in the document's
inline stylesheet. The Next.js app uses the App Router and TypeScript.

## Deployment

Deploy the repository as a Next.js project on Vercel using the default build
and output settings. Local production checks are available through the
`build` and `lint` npm scripts.
