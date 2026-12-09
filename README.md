# Elīza Skutāne

Painting portfolio and shop, built with Next.js from the v3 design ("Mierīgā pastaiga").

The gallery, a page for each work, exhibitions, a basket, and nine colour themes are included. Latvian is the default. English is the other language, switched from the header.

Paintings, print prices, the biography, exhibition names, and contact details that appear in square brackets are still waiting for the artist.

## Run

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3847.

Two designs share the paintings. `/` is version 1, the dark walk. `/v2` is version 2, rounded cards and a bento home. The pill in the lower-left corner switches design (staying on the same page), picks the colour theme, and opens `/admin`. Notes for version 2 are in `design/v2.md`.

Paintings, exhibitions, categories, the home highlight order, the newest-works row, the about portrait, the offer and business photos, and the artist’s name and contacts live in `content/site.json`. Images live in `public/img`. `/admin` keeps a draft in `content/draft.json` and writes `content/site.json` only when she publishes. There is no database. `/admin` asks for the password in the `ADMIN_PASSWORD` environment variable (put it in `.env.local` locally); without it the admin stays locked.

Each painting has four files. The clean original lives in `originals/`, outside `public/`, so the site never serves it. `public/img/sm` is a clean JPEG of at most 640 px for grids, cards, and the basket. `public/img/mid` (1280 px, home heroes and exhibition photos) and `public/img/full` (1600 px, the painting page and offer galleries) carry one logo at 30% opacity in the bottom-right corner, sized by the painting's area and dark on light corners. Content refers to a picture as `/img/<name>`, and pages pick the size through `thumbImage`, `midImage`, and `fullImage`. `public/img/plain` holds the few images that are not paintings (the portrait and the placeholder), served as they are. Every upload from `/admin` writes only the three sized copies. `node --experimental-strip-types scripts/prepare-paintings.ts` rebuilds them from `originals/`.

Add `?preview=1` to show the colour swatches. `?theme=green` (or any of the nine theme names) sets the colour for that visit.

## Payments

Checkout will use the studio's existing EveryPay account. The account details are not connected yet, so **Maksāt** opens an order summary and does not charge a card.

The contact form accepts a note and does not send email yet.
