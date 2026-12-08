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

Add `?preview=1` to show the colour swatches. `?theme=green` (or any of the nine theme names) sets the colour for that visit.

## Payments

Checkout will use the studio's existing EveryPay account. The account details are not connected yet, so **Maksāt** opens an order summary and does not charge a card.
