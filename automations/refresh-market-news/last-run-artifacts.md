# refresh-market-news Last-Run Artifacts
**Run Date:** December 21, 2026 (about 11:05–11:20 UTC; Monday morning in New York) — scheduled Monday run, unattended, no force hint
**Research Window:** Dec 17 – Dec 21, 2026
**Previous asOf:** DEC 17, 2026 ($45,632 at 11:07 UTC Dec 17; three days of fund withdrawals −$825.5M; Strategy 853,500 BTC)
**Current asOf:** DEC 21, 2026 ($45,096 at 11:07 UTC Dec 21; week to Dec 20 −2.4%; 64.2% below ATH)
**4-week cutoff used for HISTORICAL_HIGHLIGHTS:** Nov 23, 2026 (asOf − 28 days)
**Rebuild:** NOT run (orchestrator builds once at the end). `npm run check:plain -- --file src/data/market-news.js`: first pass exit 1 (hard 0, soft 1: `CURATED[0].detail` 153 words vs cap 150); fixed once; second pass **exit 0** (structural 0, hard 0, soft 0). `npm run check:schema` clean (10 modules).
**Edit method:** anchored `Edit` calls per constant. `NEWS_FEEDS`, file headers and `SIX_MONTH_HIGHLIGHTS` untouched. `index.html` meta not touched (slot 1 stays MARKETS).

## Significance gate
Open for slots 1, 2, 4 and 5 — each has a dated development since its `asOf`. **Closed for slot 3 (CORPORATE TREASURY):** Strategy's weekly 8-K due Monday Dec 21 had not been filed at run time (about 6:10 a.m. ET); EDGAR's latest Strategy 8-K is still the Dec 16 one, and Trump Media has filed only Form 3s (Dec 18). The card is byte-identical.

## Slots this run (four refined, one kept; none replaced)
1. MARKETS (theme) — refined. Week to Dec 20 down 2.4% while U.S. stocks rallied; about $45,100 on Dec 21; on course for a second losing calendar year.
2. PROTOCOL — refined. Dec 17 Waystone revision (Pieter Wuille) drops the tripwire; exposed-key supply fell 1.56M BTC in a month. The Dec 16 AI-written paper left the card prose but stays in sources.
3. CORPORATE TREASURY — kept unchanged (gate closed).
4. MACRO — refined. ECB rise Dec 17, Bank of Japan rise to 1.5% Dec 18, Bank of England hold 5–4; 10-year yield back to 4.98%; January Fed rise at 83.1%; Senate adjourned until 2027.
5. ETFs — refined. Week to Dec 18 −$902.3M; six-day withdrawal run ended by +$12.6M on Dec 18.

## Day-of-week anchor
- Dec 21, 2026 is a **Monday**. Dec 17 Thu (ECB rise; Bank of England hold; Block charged; Waystone posted 22:16 UTC) · Dec 18 Fri (Bank of Japan rise; fund inflow +$12.6M; Optech #436) · Dec 19 Sat (price high $47,272) · Dec 20 Sun (Senate confirmations, adjournment; week ends $46,416).

## Price (validated, CoinGecko API)
- Dec 21 11:07 UTC: **$45,096**; 24h high $47,280, low $45,081; −2.8% 24h; −3.8% 7d; −5.2% 14d; −22.1% 30d; **−64.2% from ATH $126,080** (Oct 6, 2025); market cap $907.3B.
- 00:00 UTC: Dec 14 $47,577 · Dec 15 $45,710 · Dec 16 $44,252 · Dec 17 $43,998 · Dec 18 $44,774 · Dec 19 $45,715 · Dec 20 $47,043 · Dec 21 $46,416.
- Hourly extremes: Dec 17 high $46,251 (18:00) · Dec 18 low $44,059 (14:00) · **Dec 19 high $47,272 (14:00)** · Dec 20 low $46,140 (15:00) · Dec 21 low $45,304 (09:00). Week low remains $42,667 hourly at 18:00 UTC Dec 16 (24-hour low read on Dec 17: $42,516; the cards say "about $42,500").
- Derived: $47,577 to $46,416 is **−2.4% for the week to Dec 20** (one winning week, then a loss again); from Dec 1 open $59,552, $45,096 is −24.3%. The Dec 5 hourly low of $41,334 was not broken.
- Fear & Greed: Dec 17 8 · Dec 18 10 · Dec 19 12 · Dec 20 13 · Dec 21 14 (Extreme Fear every day; rising for six days).
- CoinDesk, Dec 21 (fetched): bitcoin slipped 2% last week; Nasdaq 100 +5.75% (biggest week since April); S&P 500 up more than 3% (biggest since August); 10-year yield cited at 4.98%.
- CoinDesk, Dec 21 (fetched): bitcoin down nearly 50% since last December after a 6% drop in 2025; no two losing calendar years in a row before. **Press only — the yearly figures were not recomputed from price data this run.**
- `FALLBACK_ATH` is 126,080; no price in any edited field is above it.

## ETF flows (validated, TFTC tracker, Farside-matched; updated Dec 18, revisions checked Dec 21 5:00 a.m. ET)
- Dec 14 −$293.1M · Dec 15 −$250.8M · Dec 16 −$281.6M · Dec 17 −$89.4M (IBIT −36.4, FBTC −33.0, GBTC −62.1) · Dec 18 +$12.6M (IBIT +18.6, FBTC +3.0) → **week −$902.3M** (IBIT −$433.2M, FBTC −$394.7M; sums computed here).
- Six trading days of net withdrawals in a row, Dec 10–17: −$1,153.2M. Ended Dec 18.
- **December to date −$1,706.9M** over fourteen trading days (5 inflow days, 9 outflow days).
- Weeks: Dec 1–4 −$1,375.4M on TFTC rows (the card's "$1.8B week ended Dec 4" includes Nov 30) · Dec 7–11 +$570.8M · Dec 14–18 −$902.3M. One inflow week in the last eight.
- Cointelegraph, Dec 21 (fetched; SoSoValue): about $902M net outflows last week; Friday +$12.6M ended a six-session streak of about $1.15B — matches TFTC.
- farside.co.uk/btc not retried (403 on prior runs).

## Strategy and other corporate holders (no change to the card)
- EDGAR submissions for Strategy (CIK 1050446), fetched Dec 21: latest 8-Ks are Dec 16 and Dec 14; a Form 4 on Dec 17. **No 8-K dated Dec 21 yet.** Holdings stand at 853,500 BTC at $75,392 average. At $45,096 that is about $38.5B, about 40% below cost.
- EDGAR submissions for Trump Media (CIK 1849635): eight Form 3s filed Dec 18 (new insiders after the TAE merger); nothing on bitcoin.
- Cointelegraph, Dec 16 (fetched; not in the cards): Strategy's head of investor relations, Chaitanya Jain, said on a podcast on Monday Dec 14 that the company "did overissue" STRC preferred shares and may hold back more cash; about $2.3B spent buying back STRC since Oct 1 against $402M on bitcoin; no bitcoin sale reported.
- Metaplanet: nothing new found.

## The encryption story
- **Waystone (Delving Bitcoin topic 3789, fetched):** posted by Pieter Wuille (sipa) Dec 17, 2026, 22:16 UTC. New P2MR output type (draft BIP 360); key types P-521, SHRINCS (draft BIP 363), a hybrid, or any of those plus secp256k1; **standalone secp256k1 excluded**; "The most important change is the removal of Tripwire and expected disabling"; SHRINCS backup branches no longer required; cites "Very recent developments that bring into question the security of smaller elliptic curves"; **no timeline or activation method**. 128 posts by Dec 21 (latest.json).
- **Bitcoin Magazine, Dec 18 (fetched):** soft fork, no date; Matt Corallo: "We received a lot of push-back on this approach"; James O'Beirne (Hashcover co-author): "Disallowing bare secp256k1 is a non-starter for me"; Francis Pouliot opposes "Waystone as is"; Wei Tang: "a good compromise". Hashcover was posted Dec 11 and keeps secp256k1 available alone.
- **Bitcoin Optech #436, Dec 18 (fetched; year-in-review issue):** confirms the Dec 17 revision dropped the tripwire; draft BIP 363 is SHRINCS; discussion ongoing. The nine developers still aim for draft proposals by the end of January 2027.
- **Delving latest.json (fetched):** new threads Dec 18–21 on Hashstone (3835, 39 posts), public-key confidentiality (3802), unmigrated coins (3834). None cites new public detail of the reported weakness.
- **CoinDesk, Dec 21 (fetched; Glassnode data):** bitcoin behind revealed keys fell to 5.61M BTC on Dec 20 (27.9% of mined coins) from about 7.17M a month earlier, **−1.56M BTC, the largest 30-day decline on record**; Binance moved about 506,400 BTC on Dec 6, 11 and 12 (CryptoQuant); Upbit moved its coins Dec 10; about 1.86M BTC sit in formats that reveal keys by design. Press report of third-party data; cited as a source label and a FALLBACK_NEWS line, and in the card only as "Exchanges have been moving coins to addresses that hide their keys."
- **No new statement** from the NSA, Anthropic or OpenAI was found. Whether Bitcoin's curve is affected is still not public.

## Macro and Congress (adjacency sweep)
- Treasury par yields (2y/10y/30y, fetched): Dec 14 4.72/4.86/5.24 · Dec 15 4.67/4.84/5.24 · Dec 16 4.71/4.90/5.30 · Dec 17 4.81/4.99/5.38 · Dec 18 4.81/4.98/5.37.
- CentralBank.watch (updated Dec 18, fetched): 83.1% odds of a quarter-point Fed rise on Jan 27, 2027; 16.9% hold; 94.8% odds the rate is higher by Mar 17.
- BLS PPI, November 2026 (released Dec 15, fetched): final demand −0.1% on the month; +5.7% over twelve months. Source label only.
- Reuters via BNN Bloomberg (Dec 17, updated Dec 18, fetched): ECB +25bp on Dec 17 (Lagarde: no commitment to a path; a February rise looks unlikely); Bank of Japan +25bp to 1.5% on Dec 18, highest since 1995; Bank of England held at 4%, 5–4, four voting to raise; Fed Chair Kevin Warsh: "A synchronous tightening is to be expected".
- Bank of Japan statements page (fetched) lists the Dec 18 "Change in the Guideline for Money Market Operations"; the PDF text could not be read.
- CoinDesk, Dec 20 (fetched): the Senate confirmed Kristin Johnson (D) and Steven Levine to the SEC, and Matthew Rowland (D) and Nathan Anonick to the CFTC, 50–47, in a package of 103 nominations early Sunday Dec 20, in its final hours **before adjourning until 2027**. So no Senate floor action on H.R. 3633 (CLARITY) is possible before January; the article does not mention the bill. Funding still runs to March 19, 2027.
- Upcoming (Cointelegraph, Dec 21; schedule not checked against bea.gov): November PCE inflation on Wed Dec 23; about $9.5B of Bitcoin options expire on Deribit on Fri Dec 25 ($5.5B calls, $4B puts); U.S. stock markets close early Dec 24 and are closed Dec 25.

## Other stories validated (headlines only)
- **Block / Cash App:** U.S. Attorney's Office SDNY charged Block with a Bank Secrecy Act violation, announced Thursday Dec 17; three-year deferred prosecution agreement; $964.4M total ($200M criminal penalty + $764.4M forfeiture; $200M credit, net $764.4M); conduct Nov 2019–Mar 2023; about 47% of bitcoin peer-to-peer volume Jan 2022–Feb 2023 (nearly $424M) tied to suspended or closed accounts. Fetched: Cointelegraph Dec 18 and The Block Dec 18. The justice.gov release returned an empty page.
- **Texas grid fees (Cointelegraph, Dec 18, fetched; not used):** the Public Utility Commission of Texas approved transmission fees based on twelve monthly peaks and 15-year minimum fees for new connections of 75 MW or more; applies to miners and data centers.

## HISTORICAL_HIGHLIGHTS changes (14 before → 14 after)
- Nothing aged out by date (oldest item Dec 2; cutoff Nov 23).
- Added 6: Dec 20 week −2.4% · Dec 20 Senate confirms SEC/CFTC commissioners and adjourns · Dec 18 funds −$902M week · Dec 18 Bank of Japan and ECB rises · Dec 17 Waystone · Dec 17 Block $964M penalty.
- Removed 6 to hold the cap at 14: Dec 16 price dip (folded into Dec 20) · Dec 16 fund withdrawals (superseded) · Dec 13 weekly gain · Dec 11 Senate stopgap vote · Dec 7 ten-developer design (superseded by Waystone) · Dec 5 Anthropic/OpenAI statement.

## FALLBACK_NEWS (all four replaced)
- Dec 21 price near $45,100 (starred) · Dec 21 funds lost about $902M last week (starred) · Dec 21 exposed-key supply down 1.56M coins in a month · Dec 20 Senate confirms SEC/CFTC commissioners and adjourns.

## Primary-source URLs validated this run (fetch succeeded)
- https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=8
- https://api.alternative.me/fng/?limit=10
- https://data.sec.gov/submissions/CIK0001050446.json and https://data.sec.gov/submissions/CIK0001849635.json (first 100,000 characters of each)
- https://www.tftc.io/bitcoin-etf-flows/december-2026
- https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612
- https://centralbank.watch/federal-reserve/
- https://www.bls.gov/news.release/ppi.nr0.htm
- https://www.boj.or.jp/en/mopo/mpmdeci/state_2026/index.htm (index only)
- https://delvingbitcoin.org/latest.json
- https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789
- https://bitcoinops.org/en/newsletters/2026/12/18/

## Press fetched (supporting)
- CoinDesk Dec 21 — https://www.coindesk.com/markets/2026/12/21/bitcoin-is-again-struggling-to-join-the-wall-street-recovery-here-s-why
- CoinDesk Dec 21 — https://www.coindesk.com/markets/2026/12/21/bitcoin-is-heading-for-its-first-ever-back-to-back-annual-loss
- CoinDesk Dec 21 — https://www.coindesk.com/markets/2026/12/21/bitcoin-s-quantum-exposed-supply-falls-by-1-56-million-btc-in-a-month
- CoinDesk Dec 20 — https://www.coindesk.com/policy/2026/12/20/u-s-senate-confirms-sec-cftc-nominees-who-will-have-say-over-crypto-rules
- Cointelegraph Dec 21 — https://cointelegraph.com/markets/bitcoin-slips-46k-900m-weekly-etf-outflows
- Cointelegraph Dec 18 — https://cointelegraph.com/news/block-agrees-to-964m-penalty-over-cash-app-anti-money-laundering-failures
- Cointelegraph Dec 18 — https://cointelegraph.com/news/texas-adopts-new-power-grid-fees-bitcoin-miners-ai-data-centers (not cited)
- Cointelegraph Dec 16 — https://cointelegraph.com/news/strategy-strc-overissued-cash-bitcoin-downturns (not cited)
- The Block Dec 18 — https://theblock.co/news/regulation/2026-12-18-jack-dorsey-block-settle-charges-456074
- Bitcoin Magazine Dec 18 — https://bitcoinmagazine.com/news/bitcoin-developers-publish-waystone
- Reuters via BNN Bloomberg Dec 17/18 — https://www.bnnbloomberg.ca/business/economics/2026/12/18/global-central-banks-enter-2027-at-different-hike-speeds/
- RSS feeds read for the headline survey: cointelegraph.com/rss/tag/bitcoin, coindesk.com/arc/outboundfeeds/rss/, bitcoinmagazine.com/feed

## Could not fetch or verify
- **Strategy's Dec 21 weekly 8-K** — not filed at run time. The theme's milestone still lists it as due.
- ECB press release (the 2026 index URL returned 404) and the Bank of Japan PDF (unreadable): both decisions are cited through Reuters. The ECB's new rate level (2.75% per search snippets) is NOT in the cards; the card says "by a quarter point".
- justice.gov SDNY release on Block (empty page): cited through Cointelegraph and The Block.
- The Senate adjournment and the 50–47 confirmation vote: CoinDesk only; senate.gov not checked. An earlier search snippet dated a related vote Dec 7 (apparently a procedural step); the cards use CoinDesk's Dec 20.
- The Dec 23 PCE release date and the Dec 25 options expiry: Cointelegraph only. The PCE date is in the theme's milestone as "is due to report"; the options expiry is not in the cards.
- "Second losing calendar year in a row, a first" (theme `whyItMatters`): CoinDesk only.
- Glassnode's exposed-supply figures: via CoinDesk, not Glassnode's own dashboard.

## Carried sources not re-fetched this run (still cited in cards)
- All CORPORATE TREASURY card sources; PROTOCOL: Zhang preprint, Bitcoin Magazine Dec 16, Cointelegraph Dec 16, Bernstein–Lange, The Block Dec 8, Decrypt Dec 8, Delving 3338, 3588 and 3166, Optech #435, arXiv 2612.13694, Cointelegraph Dec 9, Anthropic/OpenAI joint statement, CoinDesk Dec 3; MACRO: FOMC statement, projections, CPI, Senate roll call; ETFs: The Block Dec 9, StockAnalysis Dec 7, TFTC November.

## Notes for the next agents
- The CORPORATE TREASURY card still says "At $45,600 they are worth nearly 40% less than it paid"; at $45,096 the figure is about 40%, so the sentence holds. Refresh it when the Dec 21 8-K lands.
- The MACRO card's CPI sentence was dropped to make room for the ECB and Bank of Japan; the CPI source stays.
- `HISTORICAL_HIGHLIGHTS` new entries use the source name "TFTC" for the flow tracker actually fetched; older rows say "Farside Investors".
- All times here use the machine clock.
