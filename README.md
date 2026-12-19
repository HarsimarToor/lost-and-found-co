# Lost and Found Co.: streetwear demo store

A demo online store for a fictional streetwear brand from Davao City, built by Simmerly Web as a portfolio piece.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · react-icons

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Lookbook hero, category tiles, best sellers, next-drop countdown, lookbook strip, reviews |
| `/shop` | All products with category tabs (Men, Women, Kids, Unisex, Accessories), type chips, size filter, sort, in-stock toggle. `/shop?category=Men` opens a category |
| `/shop/[slug]` | Product page: photos, color and size pickers, quantity, add to cart, details, product reviews, related items |
| `/cart` | Cart and checkout: delivery or pickup, shipping by area, free shipping threshold, GCash / Maya (QR + receipt upload) or cash on delivery |
| `/size-guide` | Size charts for tops, bottoms, women and kids, plus how to measure |
| `/reviews` | Rating summary and all reviews, linked to products |
| `/about` | Brand story and values |

The cart is saved in the visitor's browser (localStorage), so it survives page changes and refreshes.

## Customize it

1. **Products, prices, sizes, stock:** edit `site.products` in `src/config/site.ts`. Set `stock: 0` to mark something sold out; add `compareAt` to show a sale price.
2. **Next drop:** edit `site.drop` (name, date, blurb). The home page countdown updates automatically.
3. **Shipping and payments:** `site.shipping`, `site.freeShippingOver` and `site.payments`.
4. **Size charts:** `site.sizeGuide`.
5. **Colors and fonts:** the `@theme` block in `src/app/globals.css`.
6. **Photos:** loaded from Unsplash (URLs in `src/config/site.ts`, credits in `src/config/photos.ts` and the footer). See `public/images/README.txt` to swap in a client's own photos. For a real brand, replace the QR placeholder in `src/components/CartView.tsx` with the brand's actual GCash and Maya QR images.
7. **Demo labels:** set `isDemo: false` to hide the demo ribbon and "Sample reviews" badge.

## Orders

Checkout runs in **demo mode** by default (shows an order number, sends nothing). To receive orders by email, create a form at formspree.io, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORM_ENDPOINT`. Note: Formspree's free plan does not accept file uploads, so for receipt uploads either use a paid plan or ask customers to send the receipt on Messenger.

## Deploy

Push to GitHub, then import the repo on Vercel (demo) or Cloudflare Pages (real client).
