# Deal Radar — Real Black Friday Deals, Checked Today

[![Black Friday 2026](https://img.shields.io/badge/Black%20Friday-2026-gold)](#)
[![Deals verified](https://img.shields.io/badge/deals%20verified-37-green)](#)
[![Static site](https://img.shields.io/badge/site-static-blue)](#)

Deal Radar is a Black Friday deal finder for shoppers hunting a real bargain. It lists 37 Black Friday and Cyber Monday deals — tech, laptops, TVs, home and kitchen, toys and games, beauty, and fashion — each one found and price-checked on November 27, 2026 (Black Friday itself) at its store or in a named deals source.

Every deal shows its product, store, sale price, usual price, discount, a link to the product at that store, when its price was checked, and where the price was read. Each deal also carries an honest verdict — **New low**, **Strong price**, **Routine sale**, or **Inflated list** — with the evidence for it, so a big percentage is never taken at face value.

Search, filter by category, store, and discount, and sort by best discount, biggest saving, lowest price, or best verdict. Click any deal for its detail view with the full price-check record.

## Run it

Serve the static site from `app/` (no build step, no network needed):

```sh
node serve.ts
# open http://localhost:8080
```

Or build the submission output with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` (and `screenshots/`, when present) to the output directory and writes `dossier.json` there. It is Node 22, standard library only, and deterministic — two runs write identical bytes.

## Method

Prices were read on 2026-11-27, 09:50 UTC, from the stores themselves and from named deals roundups (CNN Underscored, Benzinga via TradingView, MacRumors, The Gadgeteer, AppleInsider, SVR Deals, FlashDealFeed, Koupon, HomeStuffReviews, Product Bible, Holafly, DealNews, NerdSnack, and a Walmart main-event roundup). Each deal in `app/data.js` records its source and source link. Prices can change or sell out — confirm at the store before you buy.

## Built for

[make.fun](https://make.fun/?ref=6vamqe3w) — Black Friday Deal Finder bounty (`black-friday-deal-finder-01`). Referral code: `6vamqe3w`.
