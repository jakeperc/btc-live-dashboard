# publish-weekly — last run

**Result: pushed and deployed.**

- Run: Thursday 2026-12-24, started 11:08 UTC (06:08 ET), scheduled
- Commit: `22470ba` — `Weekly refresh (Dec 24): bitcoin climbs back to about $48,000 after an anthropic research note; thesis 0.45, Brier 0.18 over 72`
- Deploy: https://github.com/jakeperc/btc-live-dashboard/actions/runs/51574376425 — success
- Site `Last-Modified`: Thu, 24 Dec 2026 11:22:18 GMT
- Preflight: on `master`, clean apart from last run's record, already up to date
- `npm run build`: exit 0 · `npm test`: exit 0

## Refresh report

Cadence gate: due — adoption, market-news (2.96 days of 2.5). Skipped — fallbacks (7 of 30 days), headlines-archive (10 of 25), deep-analysis (3 of 6; Monday-only, so thesis 0.45 and Brier 0.18 over 72 are Monday's).

### market-news — updated (cadence)
All five slots refined, none replaced.
1. Markets: Bitcoin near $48,200 on Dec 24, up about 4% this week, about 62% below the record; jumped about 5% in two hours on Dec 22 after Anthropic's research note.
2. Protocol: Anthropic's review of the Dec 7 upgrade design finds gaps and says nothing about whether the reported weakness touches Bitcoin's curve.
3. Corporate: Strategy's Dec 21 8-K — bought 1,500 BTC at $45,551, sold none, holds 855,000. Bitmax plans to sell all 551.5 BTC by Dec 31.
4. Macro: November PCE inflation 3.8%; 10-year yield 5.03%; January rate rise at about 85 in 100.
5. ETFs: Dec 21–23 net withdrawals of $274.3M; December about $2.0B out.

`HISTORICAL_HIGHLIGHTS`: 4 added (Dec 23 PCE, Dec 22 Anthropic review, Dec 22 House letter, Dec 21 Strategy/Bitmax), 4 dropped (Dec 18 BoJ/ECB, Dec 16 AI-written paper, Dec 14 Strategy 500 BTC, Dec 4 fund week). `FALLBACK_NEWS`: all four replaced.

Not verified at a primary source (press only): the Anthropic note's Dec 22 date and its link to the jump (cards say "after"); core PCE 3.4%; Bitmax's filing; the trade-truce extension (fallback headline only); Metaplanet "no announced sale".

### adoption — updated (cadence)
- `COMPANY_HOLDINGS`: 100 to 101 rows, sort verified. Strategy 855,000 (8-K filed Dec 21). MARA 34,012 to 20,415; CleanSpark 13,530 to 7,543; Hut 8 10,278 to 6,212; Trump Media 12,062 to 15,649; DDC Enterprise added at 2,899; ten smaller changes.
- `COUNTRY_HOLDINGS`: polled, no edit. `ADOPTION_INDEX_TOP20`, `ADOPTION_DATA`: skipped, no new source data.
- **Weakly sourced, check next run:** MARA and Hut 8 are derived (Sep 30 count less reported sales; Hut 8 from a search summary and a news page); Trump Media and Gemini from press or snippets of the 10-Q; DDC and OranjeBTC from the aggregator only.
- Left unchanged because sources conflict: Bullish (24,300 stored; 23,400 likeliest), DeFi Technologies. Bitmax row should drop after Dec 31.

### Orchestrator edits
- `YARDSTICKS` strategy-holdings in `fallbacks.js` reconciled 853,500 to 855,000 (as of Dec 20) so all tabs agree. The fallbacks timestamp was not bumped.
- Dec 22 House-letter headline: removed the quoted word "immediately". It came from press only and did not match the committee release the card cites.

### Readability
- `check:plain --verify`: exit 1 (0 structural, 0 hard, 21 soft, all in fields the Editor could not edit this run). No numeric drift across 94 cards.
- Editor: 4 fields, about 20 words, no cuts — `MARKET_THEME.milestone`, `CURATED[0].detail`, `CURATED[1].plain`, `CURATED[2].plain`. It reports it did not read the analyst memory or the market-news artifacts.
- Cold-read test: all five cards answered on all three questions; none sent back. Snags the reader named: "a first" in the main card's why-it-matters line; "days of new supply" has no stated daily figure; "nearly five times what it paid for the coins" is ambiguous; Card 2 leans on undefined words (wallet, fee, Waystone, quantum-safe).
- Edit volume: 4 fields this run. Mondays are not falling (Dec 7: 20, Dec 14: 14, Dec 21: 16), which points at the deep-analysis writer prompt rather than more editing.
- Drafter notes replaced: Trump Media undefined in the corporate card; the $9.3 billion options expiry has no yardstick; several unclear adoption status labels.
