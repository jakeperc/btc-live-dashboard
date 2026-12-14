# refresh-market-news Last-Run Artifacts
**Run Date:** December 14, 2026 (about 11:05–11:20 UTC; Monday morning in New York) — regular weekly cadence run, no force hint
**Research Window:** Dec 7 – Dec 14, 2026 (with the Dec 2–6 fall as context)
**Previous asOf:** DEC 5, 2026 (hourly low $41,334; weekly close $46,403, −22.6%, ninth weekly loss; ETFs −$1.80B week; Strategy 852,500 BTC)
**Current asOf:** DEC 13, 2026 (weekly close $47,577 at 00:00 UTC Dec 14, +2.5% from the Dec 7 open, first weekly gain after nine losses; $46,940 at 11:07 UTC Dec 14; 62.8% below ATH)
**4-week cutoff used for HISTORICAL_HIGHLIGHTS:** Nov 15, 2026 (asOf − 28 days)
**Rebuild:** NOT run (orchestrator builds once at the end). `npm run check:plain -- --file src/data/market-news.js`: first pass exit 1 (hard 0, soft 8: three length overruns, four Tier 1 opening sentences of 26–29 words, one house-dialect word "preferred"); fixed once; second pass **exit 0** (hard 0, soft 0). `npm run check:schema` clean (10 modules). `headlines.js`: one soft finding (36 words vs 35) fixed by removing one word; not re-run. The "OCC" acronym note in `headlines.js` is in `SIX_MONTH_HIGHLIGHTS`, not this agent's block.
**Edit method:** anchored `Edit` calls per constant; the single fix pass for the soft findings was applied as eleven exact-match, single-occurrence sentence replacements inside `MARKET_THEME` and `CURATED_MARKET_UPDATES`. `NEWS_FEEDS`, file headers and `SIX_MONTH_HIGHLIGHTS` untouched.

## Slots this run (all five themes kept and refined; none replaced)
1. MARKETS (theme) — the fall paused; first weekly gain after nine losses.
2. PROTOCOL — Dec 7 New York Times report; Dec 7 developers' design; Dec 8 Google preprint; Dec 12 Ruffing post.
3. CORPORATE TREASURY — Strategy 8-K of Dec 7 (500 BTC, no sales); no new Trump Media or Metaplanet filing found.
4. MACRO — Dec 9 rate rise and projections; Dec 10 CPI; Dec 11 funding extension.
5. ETFs — first weekly net inflow after six weekly outflows.

## Day-of-week anchor
- Dec 14, 2026 is a **Monday**. Dec 7 Mon (Strategy 8-K; NYT report; developers' design post) · Dec 8 Tue (Google preprint; ETF +$418.1M) · Dec 9 Wed (FOMC decision 2:00 p.m. ET = 19:00 UTC; House passes stopgap 344–74) · Dec 10 Thu (November CPI) · Dec 11 Fri (Senate passes stopgap 82–14; ETF week ends) · Dec 12 Sat (Ruffing post) · Dec 13 Sun (weekly close at 00:00 UTC Dec 14).
- Strategy's weekly 8-K for Dec 7–13: **not on EDGAR at 11:17 UTC Dec 14** (latest 8-K filed Dec 7, accession 0001193125-26-488929). These land about 13:00 UTC Monday. `/refresh-deep-analysis` should check EDGAR (CIK 0001050446) before writing anything about purchases or sales in the week to Dec 13.

## Price (validated, CoinGecko API)
- Dec 14 11:07 UTC: **$46,940**; 24h range $46,770–$48,096; −1.6% 24h; −1.35% 7d (rolling); −21.3% 14d; −30.2% 30d; **−62.77% from ATH $126,080** (Oct 6, 2025); market cap $944.6B.
- Daily 00:00 UTC: Dec 7 $46,403 · Dec 8 $47,418 · Dec 9 $47,300 · Dec 10 $50,425 · Dec 11 $46,900 · Dec 12 $46,947 · Dec 13 $47,614 · **Dec 14 $47,577** (week +2.5%; first weekly gain after nine losses, counted from these closes plus last run's "ninth").
- Hourly: Dec 9 12:00 $48,560 · 18:00 $50,833 · **week's hourly high $50,894 at 19:00 UTC Dec 9** (the hour of the Fed announcement) · 20:00 $49,894 · 21:00 $50,140; Dec 10 06:00 $48,679 · 18:00 $47,491; Dec 11 06:00 $46,588; Dec 13 06:00 $48,425.
- The intraweek hourly low was not extracted hour by hour. Six-hourly samples bottom at $46,403 (Dec 7 00:00) and $46,588 (Dec 11 06:00); the card says "mostly between $46,000 and $51,000".
- From Dec 1 ($59,552) to $46,940: −21.2% ("21% lower than on December 1" in `whyItMatters`).
- Fear & Greed: Dec 7 6 · Dec 8 7 · Dec 9 5 · Dec 10 5 · Dec 11 5 · Dec 12 7 · Dec 13 7 · Dec 14 6 (Extreme Fear every day).
- `FALLBACK_ATH` is 126,080; no price in any edited field is above it.

## The encryption story
- **New York Times, Dec 7 (NOT fetched — the site refuses automated fetches; cited through The Block and Decrypt, both Dec 8):** citing people familiar with the matter, Anthropic's models found the weakness in October and OpenAI largely replicated it in November; "a serious mathematical attack" on elliptic-curve cryptography; the Times could not determine severity; some sources said it is neither theoretical nor needs a quantum computer; one said it affects only a weaker version of the standard; no curve named; the NSA reportedly asked both companies to keep further work to small teams and believes it cannot compel them. URL: nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html.
- **Not used in the cards (secondary or unverified):** an attack-cost estimate of "hundreds of millions to billions of dollars" attributed to Anthropic researchers via the Times (seen only in search snippets; the Crypto Briefing page returned 403); Bruce Schneier's "ECC P-256 was broken" remark and Rob Joyce's "still solid" reply; the Ethereum Foundation's warning that the BN254 curve should be treated as insecure (Decrypt).
- **Developers' design, Dec 7 (fetched, Delving Bitcoin topic 3338, Antoine Poinsot with nine named collaborators — Andrew, Cory, Greg, Jonas, Matt, Michael, Murch, Pieter, Tim):** a new output type committing to a Merkle tree of scripts (like BIP-360's P2MR) with two leaf versions: a post-quantum leaf using SHRINCS (hash-based; "security rests only on SHA256"), optionally combined with P-521 and/or secp256k1, and an elliptic-curve leaf using P-521. A "tripwire" consensus rule would later disable the curve-based leaf. Quotes: "Confidence in one of these assumptions, secp256k1's ECDLP, seems to be eroding today"; "This work is focused on, and limited to, making a new secure output type available"; "We do not take a stance as a group on the orthogonal question of 'freezing' or burning vulnerable coins"; BIP drafts with code intended. Edited Dec 8 to add secp256k1 hybrid options. 216 posts by Dec 13. The post does not itself repeat the end-of-January date (that is from the Dec 3 joint statement, topic 3166).
- **Bitcoin Optech #435, Dec 11 (fetched):** calls it a ten-developer group; lists objections (Brandon Black on the mandatory tripwire; Greg Sanders: P-521 verification about 3.6 times secp256k1's cost per byte; Ava Chow on stateful SHRINCS in restored wallets) and alternatives (Jesse Posner, benthecarman, Maxim Orlovsky); also notes Google and Microsoft plan to stop trusting P-256 certificate-authority keys by March 15, 2027.
- **Tim Ruffing, Dec 12 (fetched, Delving topic 3588, 50 posts by Dec 14):** "I am seriously concerned about the recently discovered attack on elliptic curves"; "We really don't know how bad it is, but we can assume that it needs no quantum computer"; "moving off secp256k1 quickly has to be Bitcoin's top priority". He does not claim first-hand knowledge and says the worst case is not the most likely one.
- Related Delving thread: Pieter Wuille, "The need for an expectation of ECC disabling in new output types" (topic 3485, Dec 10, 93 posts) — listed, not fetched.
- **Google Quantum AI preprint, Dec 8 (arXiv:2612.13694 abstract fetched):** Khattar, Zalcman, Ekerå, Babbush, Gidney; estimate that at most 13 quantum-networked or 37 classically networked machines could recover a secp256k1 key in about 21 seconds; on-spend attack success about 61% rising to about 96%. An estimate for machines that do not exist. The Bitcoin Security Consortium (Dec 9, via Cointelegraph): "Not even one such machine is known to exist today". This is a separate, quantum line of research from the reported non-quantum weakness; the card keeps them apart.
- Google Chrome (Dec 3 post) will stop trusting P-256 certificate-authority keys on March 15, 2027; Mozilla gave a direction without a date (search results only; not in the cards).
- nsa.gov still not fetched this run; the Dec 2 advisory remains cited through CoinDesk.

## ETF flows (validated, TFTC tracker, Farside-matched; updated Dec 11, revisions checked Dec 14)
- Dec 7 +$213.9M (IBIT −119.6, FBTC +340.4) · Dec 8 +$418.1M (IBIT +135.9, FBTC +298.2) · Dec 9 +$177.1M (IBIT +60.9, FBTC +130.1) · Dec 10 −$41.1M (IBIT +40.8, FBTC −41.2) · Dec 11 −$197.2M (IBIT −75.8, FBTC −121.4) → **week +$570.8M** (IBIT +$42.2M, FBTC +$606.1M; sums computed here).
- December to date **−$804.5M** over nine trading days.
- **Six straight weeks of net outflows ended Dec 4, about $7.8B from Oct 30** (StockAnalysis, Dec 7, Farside data). The week to Dec 11 is therefore the first weekly inflow in seven weeks. Derived: +$570.8M is 31.7% of the prior week's $1,798.9M outflow.
- Dec 8's $418.13M was the largest daily inflow since Oct 21 (The Block, Dec 9, SoSoValue data). The Block's related headline also reports the roughly $571M weekly inflow ending the six-week streak (headline seen, article not fetched).

## Strategy and other corporate holders
- **8-K filed Dec 7** (Nov 30–Dec 6; fetched): **500 BTC, $24.1M, $48,270 average; 853,000 BTC at $75,409 average, $64.32B cost**; 4,371,371 MSTR shares sold for $319.7M net ($292.7M to repurchase 3,033,157 STRC, $24.1M to bitcoin, $2.9M to USD Cash); USD Reserve $3.70B after $17.2M of preferred dividends; USD Cash $813.5M; $600.6M left on the preferred repurchase program. **No bitcoin sale reported.**
- At $46,940 the stake is worth about $40.0B, **about 38% below cost** (37.8%). 500 BTC is just over one day of new supply (about 450 a day). $292.7M of buybacks is 12.1 times the $24.1M of bitcoin bought.
- Other Strategy filings Dec 8–11 are Forms 144 and 4 (insider), not 8-Ks.
- **Trump Media:** EDGAR shows nothing after the Dec 2 8-K and Form 425 (checked 11:10 UTC Dec 14). The Dec 4 margin call remains Reuters-only; reports of 575.5 BTC moved are wallet-tracker data, sale not established.
- **Metaplanet:** no executed sale found; the Dec 4 notice sets about 15% as a guideline and says no sale has been decided (secondary coverage; filing not fetched).
- **Secondary only, not in the cards (Blockhead, Dec 9):** Ionic Digital reported selling 2,991 BTC since the end of Q3 for $175M net; Empery Digital said it sold all remaining bitcoin in the week ended Dec 4 to repay a loan; Smarter Web Company reportedly sold 805 BTC; GameStop's Q3 release shows no digital assets at Oct 31. Worth a primary check before use.

## Macro
- **FOMC statement, Dec 9 (fetched):** target range raised 1/4 point to 4%–4.25%; "Economic activity is expanding at a strong pace"; "Inflation remains elevated"; vote 12–0.
- **Projections, Dec 9 (fetched):** median funds rate 4.1% end-2026, **4.6% end-2027 (September: 4.1%)**, 4.1% end-2028 (3.9%), 3.6% end-2029, 3.4% longer run (3.2%); PCE inflation 3.7% (2026), 2.4% (2027); core PCE 3.3%, 2.7%; unemployment 4.1%, 4.2%. "Two more quarter-point rises in 2027" is derived from 4.6% vs 4.1%.
- **BLS, Dec 10 (fetched):** November CPI −0.1% m/m (October +0.4%), +3.7% y/y; core +0.2% m/m, +2.9% y/y. October's 12-month figures are not in the release, so no "down from" comparison is made.
- **Treasury par yields (2y/10y/30y):** Dec 3 4.86/5.08/5.42 · Dec 4 4.79/5.01/5.37 · Dec 7 4.79/5.01/5.37 · Dec 8 4.83/5.01/5.38 · Dec 9 4.78/4.92/5.31 · Dec 10 4.78/4.93/5.30 · Dec 11 4.74/4.88/5.26.
- **CentralBank.watch (page updated Dec 11):** 83.8% odds of a quarter-point rise on Jan 27, 2027; 16.2% hold; 94.4% cumulative odds of a higher rate by Mar 17.
- Chair named in press coverage as Kevin Warsh; "second rise of 2026" appears in press only — neither is in the cards.

## Congress (adjacency sweep)
- **Shutdown avoided.** Senate Roll Call No. 305, Dec 11: motion to concur in the House amendment to H.R. 1520 (the legislative vehicle) agreed to **82–14**; cloture 85–14 (No. 303). House passed the stopgap 344–74 on Dec 9. Funding for most agencies runs **through March 19, 2027**, with full-year funding for veterans affairs, military construction and the legislative branch (Government Executive, SpacePolicyOnline, Inside Defense — search results). The presidential signing date (reported as Dec 12 by one outlet) was not confirmed; congress.gov returned 403.
- The broader Senate package failed a procedural vote on Dec 9; the defense bill and farm bill remain unresolved.
- Senate roll calls Dec 8–11 (Nos. 295–306): nominations, a Saudi nuclear resolution, a budget resolution, a Ukraine bill and the stopgap. **No vote on H.R. 3633 (CLARITY).** No report of a scheduled lame-duck vote was found. Polymarket was not re-checked this run.

## HISTORICAL_HIGHLIGHTS changes
- Nothing aged out by date (oldest prior item Nov 17; cutoff Nov 15).
- Added 8: Dec 13 weekly gain · Dec 11 ETF week · Dec 11 Senate stopgap · Dec 9 Fed (with Dec 10 CPI) · Dec 8 Google preprint · Dec 7 NYT report · Dec 7 developers' design · Dec 7 Strategy 500 BTC.
- Removed 8 to hold the cap at 14 (superseded or lower-ranked, still inside the window): Dec 3 developers' joint statement · Dec 3 Senate week · Nov 30 Trump Media repayment · Nov 26 Swiss fund · Nov 25 October PCE · Nov 21 price low · Nov 18 Fed minutes · Nov 17 Russia retail rule. None was promoted elsewhere; `/refresh-headlines-archive` may want the Nov 21 low, the Nov 26 Swiss listing or the Dec 3 developers' statement once they pass the 4-week line.

## Primary-source URLs validated this run (fetch succeeded)
- https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=16&interval=daily
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=8
- https://api.alternative.me/fng/?limit=10
- https://data.sec.gov/submissions/CIK0001050446.json and https://data.sec.gov/submissions/CIK0001849635.json
- https://www.sec.gov/Archives/edgar/data/1050446/000119312526488929/mstr-20261207.htm
- https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm
- https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm
- https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm
- https://www.bls.gov/news.release/cpi.nr0.htm
- https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612
- https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm
- https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338
- https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588
- https://delvingbitcoin.org/latest.json
- https://bitcoinops.org/en/newsletters/2026/12/11/
- https://arxiv.org/abs/2612.13694
- https://www.tftc.io/bitcoin-etf-flows/december-2026
- https://centralbank.watch/federal-reserve/

## Press fetched (supporting)
- The Block Dec 8 — https://theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185
- Decrypt Dec 8 — https://decrypt.co/384794/anthropic-openai-found-flaw-in-weaker-version-of-elliptic-curve-cryptography-report
- Cointelegraph Dec 9 — https://cointelegraph.com/news/google-researchers-bitcoin-attack-needs-up-to-37-hypothetical-machines
- The Block Dec 9 — https://theblock.co/news/markets/2026-12-09-spot-bitcoin-etfs-418-million-inflow-452566
- StockAnalysis Dec 7 — https://stockanalysis.com/news/bitcoin-etf-outflows-first-week-december-2026
- DailyCoin Dec 10 — https://dailycoin.com/bitcoin-pulls-back-48000-fed-rate-hike-2027-outlook-etf-inflows/ (not cited in cards)
- Blockhead Dec 9 — https://www.blockhead.co/2026/12/09/bitcoin-treasury-firms-are-turning-into-sellers/ (not cited in cards)

## Could not fetch
- nytimes.com (blocked), congress.gov (403), cryptobriefing.com (403), nsa.gov (not retried; 403 last run).

## Carried sources not re-fetched this run (still cited in cards)
- Anthropic/OpenAI joint statement (Dec 5), Delving topic 3166 (Dec 3), CoinDesk Dec 3 (NSA advisory), Strategy 8-K of Nov 30, Trump Media 8-K (Dec 2) and press release (Nov 30), CoinDesk Dec 4 (margin call, Metaplanet), TFTC November flows.

## Notes for the next agents
- Drafter notes acted on: "about 15%" for Metaplanet (not "up to"); Strategy's coin counts appear in one card only; the $571M fund week carries a yardstick (under a third of the prior week's $1.8B outflow).
- `index.html` meta description: not touched. Slot 1 stays MARKETS; no shift in primary identity.
- `FALLBACK_PRICE` (47,204) is within 1% of the market.
- `src/data/adoption.js` shows as modified in the working tree; that is another agent's file. If it still carries 852,500 BTC for Strategy, the Dec 7 8-K figure is 853,000.
- All times here use the machine clock.
