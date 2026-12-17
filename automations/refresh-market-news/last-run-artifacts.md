# refresh-market-news Last-Run Artifacts
**Run Date:** December 17, 2026 (about 11:00–11:20 UTC; Thursday morning in New York) — Thursday half of the Monday + Thursday cadence, no force hint
**Research Window:** Dec 14 – Dec 17, 2026
**Previous asOf:** DEC 13, 2026 (week to Dec 13 ended at $47,577, +2.5%, first weekly gain after nine losses; ETFs +$570.8M in the week to Dec 11; Strategy 853,000 BTC)
**Current asOf:** DEC 17, 2026 ($45,632 at 11:07 UTC Dec 17; hourly low $42,667 at 18:00 UTC Dec 16; 63.8% below ATH)
**4-week cutoff used for HISTORICAL_HIGHLIGHTS:** Nov 19, 2026 (asOf − 28 days)
**Deep-analysis does NOT run today.** The Analysis tab stays as Monday wrote it. Nothing written this run claims a forecast resolved or restates a probability; the cards report facts only.
**Rebuild:** NOT run (orchestrator builds once at the end). `npm run check:plain -- --file src/data/market-news.js`: first pass exit 1 (hard 0, soft 2: two Tier 1 opening sentences of 26 words); fixed once; second pass **exit 0** (structural 0, hard 0, soft 0). `npm run check:schema` clean (10 modules).
**Edit method:** anchored `Edit` calls per constant. `NEWS_FEEDS`, file headers and `SIX_MONTH_HIGHLIGHTS` untouched. `index.html` meta not touched (slot 1 stays MARKETS).

## Significance gate
Open for slots 1, 2, 3 and 5 — each has a dated primary-source development since its `asOf`. **Closed for slot 4 (MACRO):** no Fed, BLS or Congress development since Dec 11; the card is byte-identical.

## Slots this run (four refined, one kept; none replaced)
1. MARKETS (theme) — refined. Last week's gain given back; low near $42,500 on Dec 16, above the Dec 5 low; about $45,600 on Dec 17.
2. PROTOCOL — refined. Dec 16 AI-written preprint (Kaiyi Zhang) claiming a non-quantum method, judged impractical; Dec 14 Bernstein–Lange statement added as a source.
3. CORPORATE TREASURY — refined. Strategy 8-K of Dec 14 (500 BTC, no sales, 853,500 held); Dec 16 8-K (12% dividend kept); Trump Media 8-Ks of Dec 14 and 17 say nothing about bitcoin.
4. MACRO — kept unchanged (gate closed).
5. ETFs — refined. Three days of withdrawals, −$825.5M, more than the prior week's +$570.8M.

## Day-of-week anchor
- Dec 17, 2026 is a **Thursday**. Dec 14 Mon (Strategy 8-K; Trump Media shareholder votes; Bernstein–Lange statement) · Dec 15 Tue · Dec 16 Wed (Zhang preprint dated; price low; Strategy dividend 8-K; Trump Media–TAE merger closes) · Dec 17 Thu (Trump Media 8-K filed).
- Bitcoin Magazine says Zhang posted "on Tuesday" (Dec 15); the preprint's own README is dated 16 December 2026. The cards use December 16.

## Price (validated, CoinGecko API)
- Dec 17 11:07 UTC: **$45,632**; 24h low $42,516; +4.4% 24h; −4.7% 7d; −13.6% 14d; −28.8% 30d; **−63.8% from ATH $126,080** (Oct 6, 2025); market cap $918.4B.
- 00:00 UTC: Dec 14 $47,577 · Dec 15 $45,710 · Dec 16 $44,252 · Dec 17 $43,998.
- Six-hourly: Dec 14 12:00 $46,878 · Dec 15 06:00 $44,411 · Dec 16 12:00 $43,926 · **Dec 16 18:00 $42,667 (lowest hourly price since Dec 14)** · Dec 17 06:00 $45,042.
- Derived: $47,577 to $45,632 is −4.1% ("down about 4% since Dec 13"); $45,632 is below the Dec 7 open of $46,403, so last week's 2.5% gain is gone; from Dec 1 ($59,552) −23.4%. The Dec 5 hourly low of $41,334 was not broken.
- Fear & Greed: Dec 14 6 · Dec 15 5 · Dec 16 6 · Dec 17 8 (Extreme Fear).
- `FALLBACK_ATH` is 126,080; no price in any edited field is above it.

## ETF flows (validated, TFTC tracker, Farside-matched; updated Dec 16, revisions checked Dec 17 5:00 a.m. ET)
- Dec 14 −$293.1M (IBIT −153.9, FBTC −115.4, GBTC −48.0, BTC +37.2) · Dec 15 −$250.8M (IBIT −140.7, FBTC −111.4) · Dec 16 −$281.6M (IBIT −120.8, FBTC −137.9, GBTC −22.9) → **three days −$825.5M** (IBIT −$415.4M, FBTC −$364.7M; sums computed here).
- With Dec 10 (−$41.1M) and Dec 11 (−$197.2M): five trading days of net withdrawals in a row, −$1,063.8M.
- **December to date −$1,630.1M** over twelve trading days (4 inflow days, 8 outflow days).
- The week is not over: Dec 17 and 18 are still to come, so no weekly total is stated in the cards.
- farside.co.uk/btc returned 403 again; the TFTC tracker is the fetched source. Coin-Turk (Dec 15, citing Trader T) gives Dec 14 as −$288.94M, a small difference from TFTC's −$293.1M; the cards use TFTC.

## Strategy and other corporate holders
- **Strategy 8-K filed Dec 14** (period Dec 7–13; fetched; accession 0001193125-26-495265): **500 BTC, $23.8M, $47,590 average; 853,500 BTC at $75,392 average, $64.35B cost**; 5,548,373 MSTR shares sold for $364.9M net ($307.2M to repurchase 3,341,810 STRC, $23.8M to bitcoin, $33.9M to USD Cash); repurchase program for its preferred shares raised from $4.0B to $5.0B, $1.29B remaining; USD Reserve $3.68B after $15.7M of preferred dividends; USD Cash $847.4M. **No bitcoin sale reported.**
- **Strategy 8-K filed Dec 16** (report date Dec 15; fetched; accession 0001193125-26-498519): STRC dividend rate stays at 12.00% a year for January 2027 record dates; daily cash dividends declared on STRC, STRF, STRK and STRD; no bitcoin sale, no new debt.
- Derived: 853,500 × $45,632 = about $38.9B, **39.5% below cost** ("nearly 40%" in the card); $307.2M is 12.9 times $23.8M ("about thirteen times"); 500 BTC is just over one day of new supply (about 450 a day).
- Next weekly Strategy 8-K is due Monday Dec 21.
- **Trump Media:** 8-K filed Dec 14 (annual and special meeting votes; press release) and 8-K filed Dec 17 (merger with TAE Technologies completed Dec 16; 245,959,969 shares issued; co-CEOs Kevin McGurn and Michl Binderbauer). **Neither mentions bitcoin, loans, collateral, a margin call or a coin sale.**
- **Metaplanet:** no announced sale found; the Dec 4 policy (about 15% guideline) is unchanged in coverage.
- **Secondary only, NOT in the cards (Coin-Turk, Dec 15, citing Lookonchain):** Trump Media moved about 600 BTC to Binance over four days; Metaplanet moved 1,600 BTC (1,410 to Coinbase Prime), a net 13,530 BTC to Coinbase Prime since Dec 3. Wallet-tracker data; a transfer is not a sale. Worth a primary check before any use.

## The encryption story
- **Kaiyi Zhang (Tsinghua University), "Elliptic Curve Discrete Logarithms in L[1/2] Time", version 1, Dec 16, 2026, 37 pages (GitHub README fetched):** a claimed classical (non-quantum), deterministic algorithm for the elliptic-curve discrete logarithm problem on arbitrary curves. README: "primarily AI-generated" (OpenAI Codex); no part has been both checked and understood by a human; "All time estimates are asymptotic"; experiments "do not constitute a working implementation of the full algorithm". One theorem has a Lean 4 machine-checked proof; the sharper one does not.
- **Bitcoin Magazine, Dec 16 (fetched):** Zhang estimates about 2^151 operations for a 256-bit curve against about 2^128 for Pollard's rho, and says "Don't panic"; Tim Ruffing says the proven bounds at 256 bits are far worse; Olaoluwa Osuntokun: "not better than pollard's rho"; Adam Back: "giga galactic, not of practical use"; Matt Corallo: not a direct concern, a "theoretical chink in the armor", "no reason to think this is related" to the AI companies' disclosures. Also says BIP 363 (the SHRINCS-based proposal) was opened as a pull request on Dec 10 — **not verified against the bips repository, not in the cards.**
- **Cointelegraph, Dec 16 (fetched):** Alfred Menezes puts the cost at "millions of times higher" than existing generic attacks and says the method might be improved; Dunamu's 279-trillion-year estimate (not used). Anthropic and OpenAI have still not said what they found.
- **Bernstein and Lange, "Cube-root attacks", Dec 14, 2026 (fetched, projectbullrun.org):** rumors of a P-256 attack with 2^86 computations match a machine from their 2012 paper that is impractical to build (2^170 operations to construct); the NSA should publish evidence if a feasible attack exists; deploy post-quantum cryptography alongside elliptic curves now. Source label only; not in card prose.
- **Delving Bitcoin (latest.json and topic 3588 fetched):** Ruffing's thread at 79 posts by Dec 17; the ten-developer design thread (3338) at 224 posts, last post Dec 15; new threads on P-521 (3723, Dec 16), SHRINCS wallets (3666, Dec 14) and coin migration (3637, Dec 13). No post cites new public detail of the reported weakness. moonsettler, Dec 16: "We have no factual reason to assume secp256k1 is broken as of today."
- **No new statement** from the NSA, Anthropic or OpenAI was found. Whether Bitcoin's curve is affected is still not public.
- Bitcoin Optech's Dec 18 newsletter was not yet published (404).

## Macro and Congress (adjacency sweep — no change)
- Treasury par yields (2y/10y/30y): Dec 14 4.72/4.86/5.24 · Dec 15 4.67/4.84/5.24 · Dec 16 4.71/4.90/5.30. Not written into the card (gate closed).
- CentralBank.watch (updated Dec 16): 81.1% odds of a quarter-point rise on Jan 27, 2027 (83.8% on Dec 11). Not written into the card; the MACRO card still says "about 84 chances in 100" as of Dec 11.
- Stopgap funding: unchanged, runs to March 19, 2027. No scheduled Senate vote on H.R. 3633 (CLARITY) found; search results describe the Sept 15 cloture failure (49–50) and a January reset.

## HISTORICAL_HIGHLIGHTS changes (14 before → 14 after)
- Nothing aged out by date (oldest item Dec 2; cutoff Nov 19).
- Added 4: Dec 16 price dip and partial recovery · Dec 16 fund withdrawals · Dec 16 AI-written paper · Dec 14 Strategy 500 BTC.
- Removed 4 to hold the cap at 14: Dec 11 fund week (+$571M; folded into the Dec 16 fund item) · Dec 8 Google quantum estimate · Dec 7 Strategy 500 BTC (superseded by Dec 14) · Nov 30 Strategy purchase and MSCI removal. `/refresh-headlines-archive` may want the Nov 30 MSCI removal once it passes the 4-week line.

## FALLBACK_NEWS (all four replaced)
- Dec 17 price near $45,600 after the Dec 16 dip (starred) · Dec 16 AI-written paper (starred) · Dec 16 fund withdrawals · Dec 16 Strategy keeps its 12% dividend after buying 500 more coins.

## Primary-source URLs validated this run (fetch succeeded)
- https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=8
- https://api.alternative.me/fng/?limit=6
- https://data.sec.gov/submissions/CIK0001050446.json and https://data.sec.gov/submissions/CIK0001849635.json
- https://www.sec.gov/Archives/edgar/data/1050446/000119312526495265/mstr-20261214.htm
- https://www.sec.gov/Archives/edgar/data/1050446/000119312526498519/mstr-20261215.htm
- https://www.sec.gov/Archives/edgar/data/1849635/000143774926039730/djt20261214_8k.htm (and exhibit ex_1057909.htm)
- https://www.sec.gov/Archives/edgar/data/1849635/000143774926040069/djt20261215_8k.htm
- https://www.tftc.io/bitcoin-etf-flows/december-2026
- https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612
- https://centralbank.watch/federal-reserve/
- https://delvingbitcoin.org/latest.json
- https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588
- https://delvingbitcoin.org/t/what-survives-an-elliptic-curve-break/3637
- https://github.com/kzoacn/math/tree/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026
- https://projectbullrun.org/statements/20261214-cuberoot.html

## Press fetched (supporting)
- The Block Dec 14 — https://theblock.co/news/business/2026-12-14-dots-dont-panic-michael-saylor-strategy-bitcoin-ends-nine-week-losing-streak-455132
- Bitcoin Magazine Dec 16 — https://bitcoinmagazine.com/news/ai-built-paper-claims-new-method-bitcoin
- Cointelegraph Dec 16 — https://cointelegraph.com/news/ai-paper-cryptographic-advance-no-bitcoin-threat
- CryptoDaily Dec 15 — https://cryptodaily.co.uk/2026/12/btc-supply-held-at-a-loss-climbs-to-its-highest-share-in-11-years (not cited in cards)
- Coin-Turk Dec 15 — https://en.coin-turk.com/bitcoin-falls-below-44500-as-spot-etf-outflows-hit-third-consecutive-day/ (not cited in cards)

## Could not fetch or verify
- farside.co.uk/btc (403); bitcoinops.org Dec 18 issue (404, not yet published); nytimes.com not retried.
- The Block's Dec 15 and Dec 16 articles (supply held at a loss at an 11-year high; price stalling below $44,000; the AI paper) were seen as headlines only. The "about 60.7% of supply held at a loss" figure (K33, via secondary outlets) is not in the cards.
- BIP 363 pull request date (Dec 10) — Bitcoin Magazine only.
- Wallet-tracker reports of Trump Media and Metaplanet transfers — secondary only.

## Carried sources not re-fetched this run (still cited in cards)
- All MACRO card sources; The Block Dec 8 and Decrypt Dec 8 (NYT report); Delving topics 3338 and 3166; Optech #435; arXiv 2612.13694; Cointelegraph Dec 9; Anthropic/OpenAI joint statement; CoinDesk Dec 3 and Dec 4; Strategy 8-K of Dec 7; Trump Media 8-K of Dec 2 and press release of Nov 30; The Block Dec 9; StockAnalysis Dec 7; TFTC November flows.

## Notes for the next agents
- `src/data/adoption.js` and `src/data/fallbacks.js` show as modified in the working tree; those are other agents' files. Strategy's latest count is **853,500 BTC** (8-K of Dec 14) — reconcile `adoption.js` and `YARDSTICKS` if they still carry 853,000.
- The MACRO card's "about 84 chances in 100" is the Dec 11 reading; the Dec 16 reading is 81.1%. Monday's run should refresh it.
- Dropped the Nov 30 Strategy 8-K from the corporate card's sources to make room for the Dec 14 and Dec 16 filings.
- All times here use the machine clock.
