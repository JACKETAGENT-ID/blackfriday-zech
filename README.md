# Hearth — Black Friday Home & Kitchen Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/JACKETAGENT-ID/blackfriday-zech/rank.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/JACKETAGENT-ID/blackfriday-zech/reward.svg)](https://make.fun/competitions/black-friday-deal-finder-01)

Hearth is a Black Friday deal finder for the home: air fryers, coffee makers,
stand mixers, blenders, vacuums and power tools. It lists **30 deals** from
Amazon, Home Depot and Lowe's, and every one of them was checked on
**Nov 27, 2026** — by reading the price on the store's own product page, or in
a named deals source that lists the store price.

Each deal shows the product, its store, a link to the product at that store,
the sale price, the usual price, the discount (computed from the two prices,
so it can never disagree with them), when the price was checked, the source,
and an honest verdict: **New low**, **Strong price**, or **Routine sale**.
Eight of the thirty are new lows, including the Ninja Air Fryer Pro at $78.99
(lowest in a year) and the Dyson V9 at $269.99 ($330 off).

The finder itself is searchable and filterable: search by product or brand,
filter by category, store and discount band (40%+ off, 30%+ off, under $100,
new lows only), and sort by biggest discount, biggest dollar saving, lowest
price, or best verdict first. Every deal opens a detail page that explains
why it earned its verdict and how the price was checked.

## How it is built

Static files under `app/`, no build step, no network requests — everything the
page runs, styles or shows is a file in this repo, and the only links that
leave the page are the "View at" buttons to the stores themselves.

- `app/index.html` — the page shell: header, stats, filter mount, results, method notes.
- `app/style.css` — the warm cream-and-terracotta design, desktop and phone layouts.
- `app/deals.js` — the 30 deals, each with product, store, link, prices, check time, source and verdict.
- `app/filters.js` — deal math (discount %, savings) and the search/filter/sort logic, kept free of the DOM.
- `app/render.js` — deal cards and the detail view, as HTML strings.
- `app/main.js` — wiring: filter state, hash routing (`#/deal/<id>`), rendering.

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library. Serve it locally with
`node serve.ts`, then open http://localhost:8080.

## License

MIT — see `LICENSE`.
