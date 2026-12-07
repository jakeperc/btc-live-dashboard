# publish-weekly — last run

**2026-12-07 (Mon) 03:14 UTC / Sun Dec 6 22:14 ET — owner-requested full run by hand ("update all"), orchestrated from a Jarvis session because the Nov 30 scheduled run stopped at preflight (issue #4, fixed by PR #5). Published.**

- Pushed: **yes** — commit `8db8dd8` on `master`, `Weekly refresh (Dec 6, by hand): bitcoin falls to a two-year low after a U.S. encryption warning; thesis 0.85, Brier 0.19 over 59`.
  - Subject deviates from the standing form on purpose. `DEEP_ANALYSIS.asOf` is still Nov 23, because deep-analysis did not run (see below).
  - "Two-year low" is loose: the low of about $41,300 was the lowest since early 2024, nearly three years. The cards themselves say "since early 2024".
- Deploy: pages.yml run 47740906102 — https://github.com/jakeperc/btc-live-dashboard/actions/runs/47740906102 — **success**.
- Site: `HTTP 200`, `Last-Modified: Mon, 07 Dec 2026 03:14:08 GMT`, build stamp 2026-12-07T03:13:54Z. The new content was confirmed on the served page.
- Freshness alarm (new, PR #5): dispatched by hand, run 47740997071, **success** ("0 days ago").
- Gates:
  - preflight clean (`master` at 3f90322, only last week's record modified)
  - `npm run build` exit 0
  - `npm test` exit 0 (32 + 17 passed, check:llms clean)
  - `check:plain -- --verify` exit 1 (structural 0, hard 0, soft 20 in Thesis/Strategy only; 80 cards, no numeric drift)

## Deep-analysis deferred to Monday Dec 7
`deep-analyst` is pinned to `claude-fable-5-1`. A session outside this repo can only request the `fable` alias, which could silently mix two forecasters in the public ledger. So deep-analysis was **not run** and its manifest timestamp stays at Nov 23. The 06:08 ET scheduled run on Dec 7 finds it due and runs it with the pin. market-news and adoption are not due then; `last-run-artifacts.md` is fresh.
- **Until then the Analysis tab is out of step with the Dashboard.** Its watch rows are framed around about $55,000; this week's low was about $41,300. The Friday-close-below-$55,000-by-Dec-18 row (0.40) has likely resolved as a hit; Monday's run scores it.
- `llms.txt` still reads "data as of 2026-11-23" (it follows deep-analysis).

## Refresh report
| agent | run type | result |
|---|---|---|
| fallbacks | force (no bump) | `FALLBACK_PRICE` 64,578 to 47,204 and `FALLBACK_MINED` 20,112,712 to 20,119,925 (CoinGecko, cross-checked with Coinbase $47,221 and Kraken $47,216). Block, ATH and ATH date unchanged under the gate. Flag: CoinGecko's ATH timestamp differs from stored by about 8 h. |
| adoption | cadence | COMPANY_HOLDINGS 99 to 100 rows from SEC 10-Q/8-K: Riot 11,380 to 2,418 (10-Q filed Nov 4; confirmed by EDGAR full-text search), MARA 35,577 to 34,012, Strive 43,000 to 43,452, American Bitcoin 8,300 to 8,427, Cipher 1,500 to 310, new Superplanet 2,100 (floor). Strategy kept at 850,849 (852,500 per Nov 30 8-K is under the 1% gate). Countries and quarterly tables skipped. |
| market-news | cadence (two weeks, Nov 23–Dec 6) | Theme: lowest since early 2024 after the NSA encryption warning (asOf DEC 5). New PROTOCOL card; corporate, macro and ETF cards refined; CLARITY card demoted. HISTORICAL_HIGHLIGHTS: 11 added, 3 kept. `FALLBACK_NEWS` all four replaced. The Anthropic/OpenAI Dec 5 statement and the Delving Bitcoin Dec 3 statement were checked against the primary pages by the orchestrator. |
| headlines-archive | force (no bump) | SIX_MONTH_HIGHLIGHTS: added Oct 29 Binance theft and Nov 4 midterms (rewritten; NBC claims dropped as unverified); dropped Oct 12 and Jun 25. No overlap with the four-week list. |
| deep-analysis | deferred | see above |
| plain-language | event | Editor touched 5 fields in market-news.js (about 30 words, net +9); cut "Holders need do nothing now" (advice, unsourced). Did not read memory or artifacts. Cold-read: every card passed; residue in `drafter-notes.md`. |

Edit volume (Nov 9 → Nov 16 → Nov 23 → Dec 6): 290 → 480 → 160 → 30 words.

## For the owner
- **Unverified or secondary only:**
  - NSA and CISA originals (nsa.gov returned 403; cited via CoinDesk)
  - Trump Media's Dec 4 margin call (Reuters via CoinDesk)
  - Metaplanet's possible 15% sale
  - Moscow Exchange trading start (card says "planned")
  - "record month" and "second-largest week" fund-withdrawal rankings are derived, not stated by any one outlet
- **Stale rows, not refreshed this run:** the Strategy status text ("week to November 15") and the YARDSTICKS entry (850,849); Trump Media row ("Added 2,520 BTC in Aug"); Metaplanet row. Hut 8, Trump Media, Bullish, Nakamoto and Empery differ from bitcointreasuries.net; no primary figure was found.
- **SpaceX archive item** keeps "$661 million": the Nov 19 force-run cites S-1 note 7 for it.
- **Unsourced in `CURATED[2].detail`:** "up from about 90 two weeks ago" traces to the Nov 23 run's "about 90% priced"; "as forecasters expected" is unsourced.
