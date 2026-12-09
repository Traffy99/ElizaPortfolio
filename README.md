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

Each painting has four files. `public/img` keeps the clean original, which exhibitions use. `public/img/sm` is a smaller JPEG for grids, cards, and the basket. `public/img/mid` is a sharper JPEG for the home heroes and `public/img/full` the large preview; both carry one logo at 20% opacity in the bottom-right corner, sized by the painting's area and dark on light corners. The thumbnails in `sm` stay clean. A new upload from `/admin` writes those copies, except an exhibition photo, which is stored as-is. `node --experimental-strip-types scripts/prepare-paintings.ts` rebuilds the copies for the paintings already in `content/site.json`.

Add `?preview=1` to show the colour swatches. `?theme=green` (or any of the nine theme names) sets the colour for that visit.

## Payments

Checkout will use the studio's existing EveryPay account. The account details are not connected yet, so **Maksāt** opens an order summary and does not charge a card.

The contact form accepts a note and does not send email yet.
