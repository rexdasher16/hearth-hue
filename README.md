# Hearth & Hue — demo website by KOVA Technologies

A fictional home and living shop (Lagos) built as a demonstration. Not a real shop. Nothing can be bought.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production check

## Where to edit
- `src/lib/config.ts` — name, address, delivery fee and free-delivery threshold, promo code, disclosures
- `src/data/products.ts` — products, prices, options, stock labels, categories
- `src/lib/cart.ts` — cart and totals logic
- `src/lib/checkout.ts` — checkout validation
- `public/images` — photos (AI-generated, illustrative)

## Honesty notes
Demo banner and footer disclosure on every page. Checkout only prepares a WhatsApp message to KOVA's demo line: no payment is taken, no card fields exist and nothing is sent to any shop. No ratings, reviews, sales counts or countdown timers. DEMO10 is a demo-only code. Cart and wishlist live in the visitor's own browser. Pages are `noindex`.

## Deploy
Push to a new GitHub repo `hearth-hue`, import into Vercel (no environment variables needed).
Then add the URL as `href` on the "E-commerce & retail demo" entry in KOVA's `src/lib/content.ts`.
