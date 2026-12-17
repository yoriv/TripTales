# TripTales

A mobile-first travel-diary app: swipe through honest trip tales, explore destinations by what travelers actually loved, and publish your own story. No backend — everything you add lives in your browser's `localStorage`.

## Run it

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Where to edit things

| What | File |
| --- | --- |
| Seed destinations, 12 seed tales, moods, tags, budgets, default saved tales | `src/data/trips.ts` |
| Every piece of UI copy and validation message | `src/data/copy.ts` |
| Brand colors, fonts, spacing, light/dark tokens | `src/styles/tokens.css` |
| Per-screen styles | `src/styles/*.css` (imported in order by `src/styles/index.css`) |

Seed photos are remote Unsplash URLs (helpers at the bottom of `src/data/trips.ts`); swap in your own URLs or local files there.

## Screens

- **Feed (`/`)** — full-screen, scroll-snapped tales with photo carousels, double-tap to like, save, budget/mood/tags.
- **Explore (`/explore`)** — searchable destination cards ranked by their most-loved tag.
- **Destination (`/d/:slug`)** — average mood, mood mix, tag percentages, top tips, postcard grid with lightbox, and the tales from that place.
- **Share (`/share`)** — validated form with 1–5 photo uploads (resized client-side), live counters, mood/tag/budget pickers. New tales and new destinations appear at the top of the feed.
- **You (`/profile`)** — your tales, saved tales, stats, and "Preview app states" buttons that show the loading skeleton and error state on the feed.

## Notes

- Likes, saves, published tales and the chosen theme persist in `localStorage` (`triptales:v1`, `triptales.theme`).
- Uploaded photos are converted to compressed JPEG data URLs so they survive a reload; very large uploads can exceed browser storage — the app shows a toast if that happens.
- Demo previews use one-shot `sessionStorage` flags (`src/lib/demoFlags.ts`).
- The app respects `prefers-reduced-motion` and defaults to the system color scheme.
