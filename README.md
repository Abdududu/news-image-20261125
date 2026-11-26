# The World in One Day — Wednesday 25 November 2026

[![make.fun · news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![make.fun · news-image-20261125 · rank](https://make.fun/badge/news-image-20261125/Abdududu/news-image-20261125/rank.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![make.fun · news-image-20261125 · reward](https://make.fun/badge/news-image-20261125/Abdududu/news-image-20261125/reward.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

A one-image digest of Tuesday 25 November 2026's world news: 33 stories across
7 regions, built as a deterministic 1024×1024 PNG.

## Design

- **3 illustrated heroes** — the tariff shock that rocked Wall Street, the Houthi
  claim on Saudi Arabia's Ras Tanura refinery, and the Cairo tanker fire that
  killed 31.
- **6 mid cards with drawn icons** — Sudan drone strikes, the Gaza security-chief
  killing, the Hormuz mine claim, the Rosstat death-toll leak, Ukraine's refinery
  strikes, and Poland's no-fly zone.
- **16 briefs + 8 micro items** — GDP, the Solomons–Australia pact, Sanofi's $41B
  deal, Kospi's 6.2% slide, the UK energy cap, the West Java mine flood, and more.
- **CLAIMED vs CONFIRMED box** — claims are labelled as claims (Ras Tanura hit,
  Hormuz mines), confirmed tolls are labelled preliminary where they are, and the
  Rosstat figure is labelled a leak the Kremlin denies.

## Honesty rules followed

- Market numbers use **closing** prices (Nasdaq −0.6%, Dow +0.3%, Nvidia −3.9%),
  with the intraday plunge (−4.6% Nasdaq, −1,100 Dow points) labelled as intraday.
- The Rosstat leak is dated honestly: the leak was published 23 November.
- The Cairo toll (31 dead, 21 hurt) and Sudan toll (19 killed, 20 wounded) are
  the latest confirmed figures, labelled preliminary.
- No rumour is stated as fact anywhere on the page.

## Sources

Reuters · AP · BBC Russian · CNN · Mediazona · Daily Summary (25 November 2026).

## How it runs

`main.ts` (plain JavaScript, Node builtins only) validates `assets/news.png`
(PNG signature, IHDR, exactly 1024×1024), copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (fallback `out/entry.png`), byte-verifies the
copy, and writes `manifest.json` with title, story count, region count and
byte size. It never touches the network and never deletes the output directory.

The image itself is rendered by `render25.mjs` (kept outside this repo): a
self-contained renderer with its own 5×7 bitmap font and its own PNG encoder
(zlib + CRC32), no network, no dates, no randomness — two runs are
byte-identical.
