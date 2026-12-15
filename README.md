# Keel

Keel is a free storefront theme for **Wave**, the Swell storefront app with a visual editor and an AI agent. It is built for brands with one hero product or a small range: the home page is the product's own landing page, with the buy box on the first screen and the story, proof and answers below it. It is bold and bright, with the brand color in full-width bands that alternate with white.

![Keel on a desktop screen](assets/preview.png)

- Listing copy (the Swell Theme Store page): [`DESCRIPTION.md`](DESCRIPTION.md)
- The installable theme app: [`app/`](app)

## Using it

1. Install Keel from the Swell Theme Store. It is free.
2. Customize it in the Wave editor: click any section or line of text to change it, set fonts, colors, spacing and Keel's own settings in the Theme tab, or ask the AI agent for a change in plain words.
3. Publish when it's ready. Until then every change stays a draft.

Keel reads the store's own Swell data (products with their subscription plans, quantity prices, bundle items, cross-sells, up-sells and attributes; categories, menus, the blog and store details), so set those up in the Swell dashboard first. Ratings and reviews come from a reviews app, when one is installed. Shoppers check out on Swell's hosted checkout.

## What's inside

Keel makes the home page and the product page one long landing page for a product. Its own sections:

- `product_hero`: the first screen, a screen tall by default: the product's photos (a strip to swipe on phones) beside its buy box; on the home page, a chosen product, else the store's first
- `benefits`: up to four benefits, each under an icon or a big figure, on the page, a tint or the brand color
- `brand_statement`: one large sentence in a full-width band of the brand color (or the ink, a tint or the page), with an optional line, button and photo
- `feature_split`: a photo beside a heading, text, a ticked checklist and a button; without a photo, the theme's artwork
- `before_after`: up to three pairs of before and after photos side by side, each labeled, with a caption and small print
- `how_it_works`: numbered steps as cards, each with an optional photo, and a button
- `ingredients`: what's inside: the merchant's items (photo, name, amount and why it's there), then the product's own attributes as specs
- `comparison`: the product against one or two alternatives, row by row with ticks and crosses, captioned as the store's own comparison
- `reviews`: the product's rating from a reviews app as a large average with stars and a count, beside that app's reviews widget
- `customer_quotes`: quotes from customers as cards, with a photo, name and detail
- `guarantee_band`: one promise in a full-width band, the brand color by default, with a round badge (a figure such as 30 days, or an icon), its details and a link to its terms
- `press_logos`: a press quote and a row of press logos, gray by default, each linking to its article
- `sticky_buy`: a bar fixed to the foot of the screen once the hero scrolls away: the product's photo, name and price, its subscription plans as pills, and Subscribe and Buy once buttons; a product with options links back to the buy box

The hero's buy box is a column of blocks the merchant can reorder, hide and add to. Keel's own blocks (`theme/blocks/`) are the name and pitch, purchase options (subscribe or buy once, with each plan's saving), add-ons (the product's cross-sells as checkboxes), the quantity box, quantity prices ("Buy more, pay less"), bundle items, promises, the upgrade card (the product's up-sells with one-click add) and the folded description.

Its own templates are home, product, collection and password, plus a short accessory product template (`product.simple.json`: the hero, related products and the bar) and a Contact page layout; its own Header and Footer groups hold the announcement bar, the header and a footer with an email sign-up. Its theme settings (`theme/config/settings_content.json`) cover: which purchase option the buy box starts on (Subscribe, or Buy once); the subscription plans' saving badges; the sticky buy bar on every screen, on phones only or off; a sticky header; what happens after adding to the cart; Powered by Swell. Its colors (an ultraviolet brand color on white), its font (Plus Jakarta Sans) and style choices are in `theme/config/settings.json`.

## How it's built

Keel is built on Swell's shared theme core, like every Wave theme. The core provides the sections every theme has (header, footer, cart, account, search, blog, policies and the rest) and Store text, and every theme must show a Header and a Footer group on every page; Keel adds its own sections, templates, settings and design over it. `app/` is the assembled theme, built from the core and the files here; change Keel's own files and rebuild it, never edit `app/` by hand. [`AGENTS.md`](AGENTS.md) has the build commands and how releases work.

How a section is written, the repository layout and how a theme is assembled are the same for every theme on the core: see the README of [Tide](https://github.com/swellstores/wave-tide-theme), Swell's first free theme.

## License

Keel is open source under the MIT license (`LICENSE`).
