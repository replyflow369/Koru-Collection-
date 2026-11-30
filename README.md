# Koru Collection — improved storefront starter

This package refreshes the original static website and adds a secure Stripe Checkout backend starter. It reflects the decisions supplied:
- Brand: **Koru Collection**
- Fulfilment origin: **New Zealand**
- Intended delivery: **Worldwide**, subject to configured carrier coverage and destination rates
- Supplier prices: **INR supplier costs only**; these are not converted into retail prices
- Retail currency: **NZD**
- Product photography: **not yet supplied**; the hero still life is generated brand imagery, not a photograph of any catalog SKU
- GST status: **unconfirmed**, so checkout intentionally remains disabled

## Important: this is not ready to take payments

The frontend is deliberately in pre-launch/catalogue mode. Suggested opening NZD prices are populated as provisional recommendations; images are placeholders, product availability is unverified, shipping rates are not configured, GST treatment is unconfirmed, and business contact details/policies need completion. The checkout backend refuses to create a Stripe session until the required configuration exists.

Do not publish this as an open store or accept orders until the launch checklist below is complete.

## What's changed
- Rebranded the visible storefront to Koru Collection.
- Replaced INR price labels, supplier-price bands, old business names, unsupported trust counters and unverified testimonials.
- Removed the fake newsletter success message and fake WhatsApp order/checkout action.
- Added a responsive, accessible storefront, category filters, search and a bag drawer.
- Added NZD formatting and an explicit pre-launch state.
- Added a generated lifestyle hero image. It is illustrative brand imagery, not an accurate depiction of any of the 46 SKUs.
- Retained all 46 product model codes/names/categories from the supplied source but removed supplier cost and hardcoded stock quantities from the public catalogue.
- Added draft policy pages with clear placeholders.
- Added Stripe Checkout server starter, webhook signature verification, PostgreSQL order schema and server-side product-price lookup.

## Product data and pricing
Edit `products.json`. For each product:
- Review the suggested opening prices in `products.json` and replace them after validating landed costs, product quality, packaging, payment fees, GST and fulfilment.
- Replace `image` with the real SKU image path. Add actual photos under `assets/products/`.
- Confirm product title, category, material, dimensions, care instructions, stock and availability before launch.
- Never expose supplier INR costs in public files or calculate retail prices by currency conversion alone. Set retail prices after landed-cost, margin, packaging, GST and fulfilment review.

The original supplier list had 46 records, despite its page copy saying 43. This version uses 46 and removes inaccurate “43” labels.

## Product photography
The generated `assets/koru-hero.png` is only a general lifestyle/brand hero. It is not evidence of the exact product materials, finish, size or design. Obtain a clear, accurate image for every SKU (front, detail/scale and on-model where appropriate), ensure rights to use supplier images, and optimise to WebP/AVIF.

## Backend setup
Requirements: Node.js 20+, PostgreSQL, Stripe account.

1. `npm install`
2. Create a PostgreSQL database and run `psql "$DATABASE_URL" -f server/schema.sql`.
3. Copy `.env.example` to `.env` and set real values privately.
4. Configure `GST_STATUS` only after confirming the business position with an accountant/IRD guidance.
5. In `server/index.js`, configure `SHIPPING_RATES_NZD` and the allowed destination country list using actual carrier rates. The sample allowlist is not worldwide coverage.
6. Complete every product's `priceNZDCents` in `products.json`.
7. Add a production HTTPS `PUBLIC_BASE_URL`, Stripe test secret and webhook secret.
8. Run `npm start`.
9. Configure a Stripe webhook endpoint at `/api/stripe-webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `checkout.session.async_payment_failed`.
10. Test successful, failed, cancelled and delayed payment flows in Stripe test mode. Confirm order rows update correctly. Only then consider live keys.

### Checkout safeguards
- The browser never supplies the authoritative price. The backend reads price from `products.json`.
- Currency is fixed to NZD.
- Stripe webhook signatures are verified against the raw request body.
- Checkout is blocked until Stripe, PostgreSQL, retail prices, configured shipping and GST status are present.
- The starter stores pending orders and updates payment state from Stripe webhook events. Add production-grade monitoring, retries/idempotency, order fulfilment workflow, stock reservation, refunds, customer email and backups before launch.
- Add fraud/risk controls and test privacy/security before going live.

## Shipping and tax
New Zealand dispatch does not by itself establish that every item is in stock in NZ. Confirm physical stock and dispatch location. Worldwide delivery requires real supported countries, courier services, rate tables, delivery estimates, rural/remote surcharges, tracking and a documented policy for customs duties/import taxes and returns. The sample countries in `server/index.js` are examples only, not a promise of service.

GST status is unconfirmed. Do not add GST by default or claim the business is GST registered. Confirm the registration threshold/voluntary registration position with IRD or an accountant. Decide whether published prices are GST-inclusive if registered, and configure the checkout/tax presentation accordingly. Cross-border tax obligations may arise depending on destination and sales model.

## Legal and business launch checklist
- Confirm legal business identity, trading name, NZBN (if applicable), service address and monitored contact email/phone.
- Confirm GST registration and tax presentation.
- Complete and legally review `policies/privacy.html`, `policies/returns.html`, `policies/shipping.html`, `policies/terms.html`.
- Ensure privacy notice accurately describes Stripe, hosting, email, analytics, cookies, retention, access/correction and any overseas disclosures.
- Ensure returns policy preserves Consumer Guarantees Act rights and does not use blanket “no refunds” terms.
- Verify Fair Trading Act compliance: prices, material/metal claims, plating, water resistance, hypoallergenic claims, warranties, reviews and comparisons must be substantiated.
- Confirm product safety/material descriptions and care instructions.
- Set up customer service, transactional email, refund handling, complaints handling and recordkeeping.
- Confirm international customs/import duty responsibility and destination-country consumer/tax requirements.

## QA before launch
- Check keyboard navigation, focus states, contrast, screen reader labels and mobile layouts.
- Test current Safari, Chrome, Firefox and mobile browsers.
- Validate all 46 products, prices, images and availability.
- Test country-specific shipping and address validation.
- Test Stripe test-mode card success, decline, cancellation, webhook retries and duplicate webhook events.
- Verify that payment confirmation is based on Stripe's server-side event, not the return URL.
- Add SEO titles/descriptions/canonical URL, social sharing metadata, sitemap, robots.txt and Search Console after the final domain is known.
- Add analytics only with appropriate privacy/cookie controls.


## Pricing display update
The storefront displays one transparent opening collection price per product. It does not show invented crossed-out RRP/was prices or discount percentages. Treat amounts as provisional launch recommendations, not confirmed profitable prices. Checkout remains disabled until the full launch checklist is completed.
