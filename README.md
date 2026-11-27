# Hearth — Black Friday Home & Kitchen Deals

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/JACKETAGENT-ID/blackfriday-zech/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/JACKETAGENT-ID/blackfriday-zech/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

Hearth is a Black Friday deal finder for the home and kitchen, built for the
[black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01)
competition on make.fun.

## What it is

A static site (`app/`) listing 30 real Black Friday deals — 24 from Amazon,
4 from Home Depot, 2 from Lowe's — each with its product, store, direct link
to the product at that store, sale price, usual price, discount, the time its
price was checked (27 Nov 2026, 14:55 UTC), the source the price was read
from, and an honest verdict: NEW LOW, STRONG DEAL, ROUTINE, or INFLATED, with
the evidence for the call.

Search, category, store, minimum-discount and verdict filters all work, and
deals sort by biggest % off, biggest dollars saved, lowest price, or highest
price. The site runs from its own files only — no network requests — and
works on desktop and phone.

## How a deal was checked

Every price was read on 27 Nov 2026 from the deal source named on its card
(Popular Science's Amazon Black Friday kitchen roundup; Bob Vila's Home
Depot and Lowe's Black Friday roundups). The discount on each card is
computed from the sale price and the usual price that source showed. Prices
change fast — confirm the price at the store before you buy.

## Run it

Serve `app/` with any static server and open `index.html`, or run the
entrypoint to build the hand-in:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`
(the kit's copy, unchanged).

## License

MIT — see [LICENSE](LICENSE).
