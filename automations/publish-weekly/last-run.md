# publish-weekly — last run

**Result: pushed and deployed.**

- Run: Monday 2026-12-28, started 11:08 UTC (06:08 ET), finished 12:08 UTC. Scheduled run, no hint.
- Commit: `4b127e6` — `Weekly refresh (Dec 28): bitcoin touches $50,000 on christmas day, then slips to about $48,000; thesis 0.35, Brier 0.19 over 74`
- Deploy: `pages.yml` run https://github.com/jakeperc/btc-live-dashboard/actions/runs/52291471194 — **success**
- Site `Last-Modified`: Mon, 28 Dec 2026 12:07:33 GMT (HTTP 200)
- Preflight: on `master`; tree clean apart from last week's `last-run.md`; fast-forwarded two commits from origin (PR #15, the ownership-table fix) before the refresh.
- Gates: `npm run build` exit 0 · `check:plain --verify` exit 1 (style only: structural 0, hard 0, soft 24) · `npm test` exit 0 (10 passed, `check:llms` clean).

## Refresh report

| Agent | Result |
|---|---|
| `fallbacks` | skipped by cadence gate (11 of 30 days) |
| `headlines-archive` | skipped by cadence gate (14 of 25 days) |
| `adoption` | updated (cadence) |
| `market-news` | updated (cadence) |
| `deep-analysis` | updated (cadence); significance gate opened |
| `plain-language` (Editor) | ran, two passes |

Manifest stamped 2026-12-28T12:06:37Z for adoption, market-news, deep-analysis and plain-language. `index.html` meta not touched.

### adoption
- `COUNTRY_HOLDINGS`: Bhutan 3,704 to 518 BTC (bitcointreasuries.net wallet tracking; Bhutan has disputed selling and the status line says so); El Salvador 7,681 to 7,878 BTC. Sort verified.
- `COMPANY_HOLDINGS`: not due (updated Dec 24). `ADOPTION_INDEX_TOP20` skipped; `ADOPTION_DATA` polled, no edit.
- Strategy: 855,000 BTC per the 8-K filed Dec 21. The same figure is used on every tab.
- For the next company-table run (aggregator figures, not checked against filings, not edited): Bullish 22,000 against 24,300 stored; Gemini 5,528 against 4,788; Smarter Web 2,121 against 2,840; DeFi Technologies 2,597 against 2,452; Alpha Modus 3,170, not in the table.
- Left alone: U.S. government holdings (wallet trackers near 306,760 against 328,372 stored; no official figure).

### market-news
- No slot replaced. Slot 1 refined: "Bitcoin Touches $50,000 on Christmas Day, Then Slips to About $48,000". PROTOCOL kept; CORPORATE kept with one clarity fix; MACRO and ETF cards refined.
- `HISTORICAL_HIGHLIGHTS`: 5 added, 5 removed, 14 total. `FALLBACK_NEWS`: all four replaced.
- Sourcing cautions: the Dec 28 U.S. strike on Cuba was CoinDesk-only at the market-news run; the deep-analysis agent later found it confirmed by NPR, ABC and Local10. The Mt. Gox transfer of 34,358 BTC rests on CoinDesk citing Arkham. The Trump post about the Fed is CoinDesk-only.

### deep-analysis
- Thesis probability 0.45 to 0.35.
- Two forecasts scored: Strategy purchase, hit at 0.85 (Brier 0.0225); fund flows positive in the holiday week, hit at 0.30 (Brier 0.49).
- Aggregate Brier 0.18 to 0.19 over 74 resolved (was 72); rolling-20 0.16. `FORECAST_LEDGER` regenerated; count check holds at 74.
- Watch list: two new rows (year-end-week fund flows 0.40; Strategy purchase in the Dec 28 or Jan 4 filing 0.85); top-ten holder sale 0.65 to 0.60; Friday close above $60,000 0.35 to 0.40.
- Judgment call flagged by the agent: a pre-committed trigger would have moved the $60,000 row to 0.45; it moved one step to 0.40 because the trigger fired on only $7.4 million of inflow.
- New contrarian take at 0.25 (miner shutdowns marking a bottom).
- Memory directory 297,665 bytes, under the 300 KB limit by about 2 KB. Consolidation is close to due.

### Readability
- `check:plain --verify` exit 1, style only; no numeric drift across 96 cards.
- Edit volume: 23 fields, about 215 words (pass one 17 fields and about 170 words; return pass 6 fields and about 45 words). Dec 24: 4 fields, about 20 words. Dec 21: 16 fields, about 200 words. Monday volume has not fallen.
- Substantive Editor changes: a cross-current line said Mt. Gox's coins moved "the same day" as the buying, corrected to Monday; two ledger lines overstated confidence and were softened; "dollar asset" dropped as unparseable. No sentence or number removed.
- Cold-read test: every card answered all three questions. Snags sent back once and fixed: an ambiguous "rates above 5%" line now names the 10-year borrowing rate; a title claiming Mt. Gox moved its "last" coins; "all three parts" now lists the three claims; "a second losing year in a row, a first".
- Routed to next week's writers in `drafter-notes.md`: "new supply", "the measure the Federal Reserve watches most", "addresses that hide their keys", fixed-dividend shares, elliptic curves, who "the nine developers" are.
- Tool-call audit: the Editor reports it did not read the analyst memory or `last-run-artifacts.md`.

## Open items for Jake
- Strategy's Dec 28 8-K had not been filed when the agents ran (about 06:15 to 06:55 ET). If it shows a purchase, the corporate card, `YARDSTICKS` and `adoption.js` need the new count together; Thursday's run will pick it up.
- The adoption agent could not check the Adoption tab in a browser (unattended run).
