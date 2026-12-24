# Editor report: 2026-12-24 (Thursday, unattended mid-week run)

**Scope:** `src/data/market-news.js` (MARKET_THEME plus the 4 CURATED cards). `adoption.js` was read but its method/status fields stayed read-only (no adoption hint). `headlines.js` and `fallbacks.js` hold data only. `deep-analysis.js` and `forecast-ledger.js` were not opened and are byte-identical (git status clean for both).

**Memory audit:** I did not read `automations/refresh-deep-analysis/memory/` or `automations/refresh-market-news/last-run-artifacts.md`. Files read: the playbook, SCOPE.md § Audience, reader-feedback.md (no lessons yet), house-dialect.txt, glossary.js, last-check.md, the old drafter-notes.md, market-news.js, adoption.js, headlines.js, fallbacks.js, plus a `git diff` of market-news.js and adoption.js.

## Phase 1: cold-read failure list (written before any fix)
1. MARKET_THEME.milestone: **undefined term**. "draft designs for new signatures": nothing on this card says what a signature is.
2. CURATED[0].detail, sentence 5: **ledger leak / undefined referent**. "the developers' first upgrade design" names developers and an upgrade the card has not introduced.
3. CURATED[1].plain: **no consequence stated**. It gives the facts but not why a holder should care.
4. CURATED[2].plain: **more certain than the source**. "making a January rise very likely" credits the report, but the detail has traders at 83 in 100 a week earlier.
5. CURATED[1].detail: **undefined entity / no consequence**. It never says why Trump Media is named. Routed to the drafter: the field is at 147 of 150 words.
6. MARKET_THEME.milestone: **number without yardstick** ("$9.3 billion of options"). Routed: a yardstick would need a new fact.
7. CURATED[0].detail: "quantum-safe" with no gloss. Kept: it is a safety warning that quotes a scammer's pitch. Routed.
Every other field passed the hard checks, was under cap and read plainly, so it is byte-identical (fixed-point rule).

## Per field (words before, then after; longest sentence after)
| field | before | after | longest sentence |
|---|---|---|---|
| MARKET_THEME.milestone | 60 | 60 | 20 |
| CURATED[0].detail | 144 | 147 | 24 |
| CURATED[1].plain | 25 | 25 | 25 (one sentence) |
| CURATED[2].plain | 25 | 25 | 25 (one sentence) |

Untouched, byte-identical: MARKET_THEME.narrative / whyItMatters / wouldChange; CURATED[0].plain / wouldChange; CURATED[1].detail / wouldChange; CURATED[2].detail / wouldChange; CURATED[3].plain / detail / wouldChange.

## Probability bands
| field | p | band phrase used |
|---|---|---|
| CURATED[2].plain (market-implied January rise, about 85 in 100) | ~0.85 | "very likely" (unchanged) |
No other market-card field carries a probability. The deep-analysis bands were not touched and still match (see check output).

## Before and after: the three fixes
1. CURATED[0].detail. Before: "published a review of the developers' first upgrade design." After: "published a review of Bitcoin developers' first design for new coin locks."
2. CURATED[1].plain. Before: "Strategy, the biggest corporate holder of Bitcoin, bought more coins last week and sold none; a small Korean holder plans to sell all its coins." After: "Strategy, the biggest corporate holder, bought more and sold none — no sign of forced selling; a small Korean holder plans to sell all its coins." The added clause comes from the card's own detail ("a forced seller pushes the price down") and its wouldChange line.
3. CURATED[2].plain. "making a January interest-rate rise very likely" became "keeping a January interest-rate rise very likely", which matches the read-only title and the detail (83 in 100 the week before).
Also: MARKET_THEME.milestone changed "new signatures" to "new coin locks", and "decides on interest rates" to "sets interest rates" to stay at 60 words.

## Substantive cuts
None. No sentence and no number was cut. Two words left CURATED[1].plain ("of Bitcoin", "last week") to make room for the consequence clause. The card's date label and the title still carry the timing.

## Glossary proposals (in drafter-notes.md)
digital signature / elliptic curve, options (expiry), forced seller, Trump Media, Metaplanet. Carried from earlier runs: quantum computer, public key, margin call / collateral, Nasdaq, IBIT, NIST, ASIC, OCC, FTX, BIP, IOU, S&P 500.

## Residuals and routed items
- check:plain: 0 structural, 0 hard, 21 soft. These are the same 21 as the pre-pass baseline, all in Thesis/Strategy long-read fields or locked ledger events, plus the rule-18 duplication note on "1500". None are in a field I may edit this run.
- Sent to drafter-notes.md: the Trump Media gloss in CURATED[1].detail (cap-bound); the options yardstick; the "quantum" gloss; unclear adoption method/status rows (H100 "forced trading closures", USBTC, ASIC, post-IPO, Figma "BTC ETF exposure", Neptune "staking"); and a fact-check on the word "immediately" in the headlines.js Dec 22 House line.

## Edit volume
4 fields touched, about 20 words changed. Trend: Dec 24 4/~20 · Dec 21 16/~200 · Dec 17 4/~20 · Dec 14 14/~170 · Dec 7 20/~135. Mid-week runs are small because only market-news moves. On Mondays the volume is not converging, which points at the deep-analysis writer prompt rather than at editing harder.

## Verify
`npm run check:plain -- --verify` final exit **1** (soft only). The invariants check verified 94 cards against `.invariants-2026-12-24T11-15-39-897Z.json`, with no rule-20 numeric drift. No rebuild was run (the orchestrator builds). No git writes.
