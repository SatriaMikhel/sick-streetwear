# SICK Streetwear

An editorial e-commerce frontend prototype for a monochrome streetwear identity.

[Live demo](https://sick-streetwear.vercel.app) · [Testing checklist](docs/TESTING.md)

## Problem & objective
Explore how a fashion identity can be expressed through a digital storefront that supports product discovery, product detail exploration and a simulated purchase journey.

## Design direction
Black and white, condensed display typography, large campaign imagery, a wordmark and CK monogram form a consistent visual system. The page combines the product collection with material studies, campaigns, packaging and editorial articles.

![Campaign imagery used in the design](assets/hero-alternative.webp)

## Features
- Four-product catalog, category filters, image hover and product detail gallery.
- Size selection, shopping bag, quantity controls, removal and subtotal.
- Local cart persistence with catalog-validated data; prices are derived from the catalog.
- Editorial article dialogs, keyboard focus management and responsive layout.
- Explicit demo checkout and newsletter states, without payment or email transmission.

## Implementation
HTML5, CSS3, vanilla JavaScript and local WebP assets. `cart-state.js` isolates persistence and total calculations; `script.js` controls the UI and a shared overlay state.

## Run locally
Open `index.html` or run `python -m http.server 8000` and visit http://localhost:8000.
Run `node --test tests/cart.test.cjs` (Node.js 18+).

## Scope & limitations
Portfolio concept only. No live inventory, order storage, checkout, payment, shipping, or email subscriptions. Product specifications and prices are sample catalog content, not verified commercial offers. No measured sales outcome or client engagement is claimed.

## Evaluation
See the test checklist for expected behavior. Browser, accessibility and performance results must be recorded after execution.

## Credits
Confirm ownership and licensing of brand and visual assets before commercial use or redistribution; no license is asserted here.
