# AngkaKita — Indonesia dalam Angka

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Entry for [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) (make.fun, bounty `best-national-statistics-site-20261126-0539`).

## What it is

A national statistics site for Indonesia, in Indonesian, built from official BPS
publications with a source and year on every figure. Eight pages, 13 hand-drawn SVG
charts, a 38-province explorer, and a working inflation calculator:

- **Beranda** — headline numbers for 2024 and the two main series at a glance.
- **Penduduk** — 281,6 juta jiwa (mid-2024), growth, density, and the 10 most populous provinces.
- **Ekonomi** — GDP Rp22.139 triliun, growth 2015–2024 with a bar/line switch, growth by
  sector, and 2024 foreign trade (exports US$264,70 bn, surplus US$31,04 bn).
- **Harga** — inflation 2020–2024 plus a calculator that converts an amount between years
  from BPS year-on-year inflation.
- **Kerja** — open unemployment 4,91% (Aug 2024), employment, participation, and the
  highest/lowest provinces.
- **Manusia** — HDI 75,02 (2024), poverty 8,57%, Gini, and the highest/lowest HDI provinces.
- **Provinsi** — search, island filter, and sorting over all 38 provinces, each with a
  detail page comparing it with the national figures.
- **Sumber & metode** — full source list and how the figures were compiled.

## How it is built

- `app/` — plain static files (HTML, CSS, ES modules, no build step, no libraries).
  All data lives in `app/data-*.js`; charts are hand-rolled SVG in `app/charts.js`.
  Nothing loads over the network, so the site runs fully offline from its own files,
  on desktop and on a phone.
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun library.

Run it locally (serve `app/` over HTTP so the ES modules load):

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080
```

Build the hand-in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
