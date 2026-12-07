# refresh-market-news Last-Run Artifacts
**Run Date:** December 6, 2026 (about 02:55–03:15 UTC Dec 7; Sunday evening in New York) — weekly cadence run done by hand; the Nov 30 run was missed
**Research Window:** Nov 23 – Dec 6, 2026 (two weeks)
**Previous asOf:** NOV 21, 2026 (low $55,130; $61,322 on Nov 23; ETFs −$1.79B week; quarter-point December rise about 90%; Strategy 850,849 BTC about 19% below cost)
**Current asOf:** DEC 5, 2026 (hourly low $41,334 at 13:00 UTC Dec 5; $47,204 at 02:59 UTC Dec 7; weekly close $46,403, −22.6%, ninth straight weekly loss; 62.6% below ATH)
**4-week cutoff used for HISTORICAL_HIGHLIGHTS:** Nov 7, 2026 (asOf − 28 days)
**Rebuild:** NOT run (orchestrator builds once at the end). `npm run check:plain -- --file src/data/market-news.js`: first pass **exit 0** (hard 0, soft 0), so no fix pass or re-run was needed. `npm run check:schema` clean (10 modules). `headlines.js`: one soft finding (36 words vs 35) fixed by removing one word; not re-run.
**Edit method:** block-anchored splices (one per constant) rather than per-line `Edit` calls; `NEWS_FEEDS`, file headers and `SIX_MONTH_HIGHLIGHTS` untouched (confirmed by diff).

## Day-of-week anchor
- Dec 6, 2026 is a **Sunday**. Nov 23 Mon (Strategy 8-K) · Nov 25 Wed (October PCE) · Nov 26 Thu (Thanksgiving; BBIT lists in Zurich) · Nov 30 Mon (Strategy 8-K; MSCI deletion at the close; Trump Media repays notes) · Dec 2 Wed (NSA advisory and ONCD/NSA/CISA joint statement) · Dec 3 Thu (Bitcoin to about $50,800; developers' statement) · Dec 4 Fri (fall below $42,000 late in the day) · Dec 5 Sat (low; Anthropic/OpenAI statement) · Dec 9 Wed (FOMC decision) · Dec 10 Thu (November CPI) · Dec 11 Fri (government funding expires).
- Strategy's weekly 8-K for Nov 30–Dec 6: **not on EDGAR at 03:00 UTC Dec 7** (latest 8-K filed Nov 30, accession 0001193125-26-480940). These land about 13:00 UTC Monday. `/refresh-deep-analysis` should check EDGAR (CIK 0001050446) before writing anything about purchases or sales during the fall.

## Price (validated, CoinGecko API)
- Dec 7 02:59 UTC: **$47,204**; 24h range $43,426–$47,139; +8.0% 24h; −21.2% 7d; −22.4% 14d; −37.9% 30d; **−62.6% from ATH $126,080** (Oct 6, 2025); market cap $950B.
- Daily 00:00 UTC: Nov 23 $61,172 · Nov 24 $61,228 · Nov 25 $59,759 · Nov 26 $60,374 · Nov 27 $60,510 · Nov 28 $59,872 · Nov 29 $59,331 · **Nov 30 $59,963** (week −2.0%, eighth weekly loss) · Dec 1 $59,552 · Dec 2 $59,633 · Dec 3 $58,890 · Dec 4 $52,886 · Dec 5 $45,365 · Dec 6 $43,042 · **Dec 7 $46,403** (week −22.6%, ninth weekly loss). The weekly-loss count is computed from these closes plus last run's "seventh".
- Hourly: Dec 3 03:00 $59,251 → 12:00 $52,441; Dec 4 18:00 $50,140 → 21:00 $48,711; Dec 5 00:00 $45,365; **hourly low $41,334 at 13:00 UTC Dec 5**; Dec 6 21:00 $46,747.
- Press lows differ: CoinDesk "about $41,700 late Friday" (Dec 4 piece) and "about $41,400" (Dec 5 piece). The cards say "about $41,300" (CoinGecko hourly).
- **"Lowest since":** outlets disagree (January 2024 vs February 2024); CoinDesk made no claim for the Dec 5 low. CoinGecko's free API does not serve 2024 history. The cards say "its lowest since early 2024". CoinDesk does say the Dec 3 low of $50,800 was the lowest since August 2024.
- Liquidations: more than **$4.48B** in 24h, $3.66B longs (CoinGlass via CoinDesk Dec 5). Net futures selling about $8.3B since Thursday morning vs $349M spot (CoinGlass via CoinDesk Dec 4). Other outlets quote $3.79B and $3.91B for earlier windows — not used.
- Fear & Greed: Nov 30 19 · Dec 1 12 · Dec 2 12 · Dec 3 13 · Dec 4 6 · Dec 5 9 · Dec 6 8 · Dec 7 6.

## The encryption warning (primary partly unreachable)
- **nsa.gov and media.defense.gov returned HTTP 403 to automated fetches.** Not read directly: the NSA press release (…/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/), the ONCD/NSA/CISA joint statement (…/Article/4662453/…) and the advisory PDF (media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF). The cards cite CoinDesk for the government's words and do not link these URLs.
- As reported (CoinDesk Dec 3; quotations also reproduced by cryptographer Filippo Valsorda's Dec 2 post): the joint statement says frontier AI companies disclosed "recent discoveries" and that these "do not present an immediate and widespread threat"; no agency named the discoveries, the companies, the affected math or Bitcoin. Valsorda reads the advisory as implying 256-bit elliptic curves may be weaker than thought; Adam Back and Rob Joyce disagree. Interpretation, not fact — not in the cards.
- **Anthropic/OpenAI joint statement, Dec 5 (fetched):** weaknesses "are in the underlying mathematics and have always existed"; "do not affect NIST's post-quantum standards and they aren't an immediate threat to the public"; unrelated to Anthropic's lattice papers; reported to the U.S. government; methods withheld; own migration targeted for the first half of 2027. No mention of Bitcoin or elliptic curves.
- **Developers' statement, Dec 3 (fetched, Delving Bitcoin):** nine signers (Poinsot, Fields, Sanders, Nick, Corallo, Ford, Murch, Wuille, Ruffing); post-quantum signatures "our top priority"; proposals "by the end of January 2027" covering a signature scheme, Script integration and at least one new output type; "We are not aware of any concrete attacks, and have no non-public information".
- Standard Chartered cut its year-end target to $60,000 from $100,000 and estimated about 2 million BTC in wallets with visible keys (CoinDesk Dec 5) — not used in the cards.

## ETF flows (validated, TFTC tracker, Farside-matched)
- Nov 23 −$569.7M · Nov 24 −$231.6M · Nov 25 −$453.1M · Nov 27 −$389.0M → **week −$1,643.4M** (four sessions).
- Nov 30 −$423.5M · Dec 1 −$314.4M · Dec 2 +$190.2M · Dec 3 −$715.6M · Dec 4 −$535.6M → **week −$1,798.9M**; IBIT −$1,535.7M, about 85%.
- **November: −$6.2B** over 20 trading days. **Derived:** called a record month because last run's sources put the prior record at June 2026 (−$4.51B). No outlet fetched this run states "record month".
- **Derived:** "second-largest weekly withdrawal on record" — the Nov 23 Cointelegraph/SoSoValue ranking (record $2.61B; June 26 week about $1.792B; Nov 20 week $1.79B) plus this week's $1,798.9M. Secondary outlets (not fetched) say the same.
- Cumulative net inflows since launch $49.47B (Farside via crypto.news Dec 5). Streak of outflow weeks omitted: outlets disagree (fifth vs sixth).

## Strategy and other corporate holders
- **8-K Nov 23** (Nov 16–22): 457 BTC, $29.6M, $64,898 average; 851,305 BTC; preferred buyback program raised to $4.0B; up to $1.0B moved from USD Reserve to USD Cash.
- **8-K Nov 30** (Nov 23–29): **1,195 BTC, $71.5M, $59,842 average; 852,500 BTC at $75,424 average, $64.30B cost**; $227.1M of STRC repurchased from USD Cash; USD Reserve $3.71B, USD Cash $810.6M. Neither filing reports a bitcoin sale.
- At $47,200 the stake is worth about $40.2B, **about 37% below cost**; at the $41,334 low about 45% below.
- **MSCI:** deletion took effect at the close of Nov 30 (MSCI's Nov 11 announcement; Bitcoin.com News Dec 2). MSTR closed $79.55 on Nov 30 and $85.39 on Dec 1 (Bitcoin.com News); down 13% by late morning Dec 3 (CoinDesk). No Dec 4 closing price located — not quoted.
- **Trump Media (8-K filed Dec 2; press release Nov 30):** all noteholders exercised the put; $883,505,000 paid Nov 30; $450M of new bitcoin-secured loans ($250M Coinbase Credit, 70% initial LTV, collar, matures Sept 27, 2027; $200M Blockchain.com at 8.15%, 74% initial LTV, with margin-call levels); the rest from cash on hand "including cash generated from the proceeds of the sale of bitcoin-related securities". The filing does not state a count of coins sold or pledged.
- **Secondary only:** the Dec 4 margin call on the $200M Blockchain.com loan (Reuters via CoinDesk; the card attributes it to Reuters); Metaplanet's Dec 4 policy change allowing sales of about 15% of its coins (CoinDesk, Bitcoin Magazine headline; Metaplanet's own filing not fetched).

## Macro
- **BEA, Nov 25:** October PCE price index +0.3% m/m, +3.8% y/y; core +0.3% m/m, +3.3% y/y. September's 12-month figure is not in the release, so no "up from" comparison is made.
- **CentralBank.watch (page updated Dec 4):** 97.2% odds of a quarter-point rise on Dec 9 (range 3.75%–4.00% now); 2.8% hold; no half-point pricing reported.
- **Treasury par yields (2y/10y/30y):** Nov 20 4.63/4.92/5.31 · Nov 25 4.61/4.85/5.24 · Nov 30 4.74/4.93/5.31 · Dec 1 4.84/5.06/5.41 · Dec 2 4.86/5.07/5.42 · Dec 3 4.86/5.08/5.42. Dec 4 not yet published.

## Regulation (demoted from the cards to HISTORICAL_HIGHLIGHTS)
- Senate roll calls Nov 20–Dec 3 (Nos. 272–293): judicial nominations and Congressional Review Act resolutions only. No vote on H.R. 3633, on a funding bill or on the defense bill.
- Funding expires Dec 11. A report that a cloture motion was filed on a funding vehicle came from one low-tier outlet; The Hill returned 403. Not used.
- Polymarket "Clarity Act signed into law in 2026?": 2% on $26.5M traded (Dec 6).

## New doors
- **SIX Swiss Exchange release, Nov 26 (fetched):** BIT Asset Management Bitcoin Fund ETF (BBIT) listed; "Switzerland's first spot Bitcoin ETF"; CHF and USD. Seed size (350 BTC) and fee (0.19%) come from BIT's own release, not fetched.
- **Moscow Exchange:** the Dec 1 start is reported only by secondary outlets (about 50 trades on day one). Not relied on; the card says "planned".

## Primary-source URLs validated this run (fetch succeeded)
- https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=16&interval=daily
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=6
- https://api.alternative.me/fng/?limit=16
- https://data.sec.gov/submissions/CIK0001050446.json and https://data.sec.gov/submissions/CIK0001849635.json
- https://www.sec.gov/Archives/edgar/data/1050446/000119312526470961/mstr-20261123.htm
- https://www.sec.gov/Archives/edgar/data/1050446/000119312526480940/mstr-20261130.htm
- https://www.sec.gov/Archives/edgar/data/1849635/000143774926038691/djt20261201_8k.htm
- https://www.sec.gov/Archives/edgar/data/1849635/000143774926038509/ex_1052565.htm
- https://www.bea.gov/news/2026/personal-income-and-outlays-october-2026
- https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612 (and 202611)
- https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm
- https://www.anthropic.com/news/joint-statement-cryptography
- https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166
- https://www.six-group.com/en/newsroom/media-releases/2026/20261126-bit-etf-issuer.html
- https://www.tftc.io/bitcoin-etf-flows/december-2026 and https://www.tftc.io/bitcoin-etf-flows/november-2026
- https://centralbank.watch/federal-reserve/
- https://polymarket.com/event/clarity-act-signed-into-law-in-2026

## Press fetched (supporting)
- CoinDesk Dec 3 — https://www.coindesk.com/tech/2026/12/03/u-s-says-ai-discoveries-affect-cryptography-in-use-is-bitcoin-s-math-at-risk
- CoinDesk Dec 3 — https://www.coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk
- CoinDesk Dec 4 — https://www.coindesk.com/business/2026/12/04/bitcoin-falls-below-usd42-000-leaving-leveraged-traders-and-bitcoin-backed-borrowers-exposed
- CoinDesk Dec 5 — https://www.coindesk.com/markets/2026/12/05/bitcoin-rebounds-to-usd44-600-as-openai-anthropic-downplay-encryption-threat
- Bitcoin Magazine Dec 3 — https://bitcoinmagazine.com/news/bitcoin-developers-post-quantum-signatures
- crypto.news Dec 5 — https://crypto.news/bitcoin-etf-outflows-december-4-2026/
- Bitcoin.com News Dec 2 — https://news.bitcoin.com/market-updates/mstr-jumps-7-outside-msci-saylor-strategy-180000-btc-miners/
- Filippo Valsorda Dec 2 — https://words.filippo.io/nsa-advisory/

## Carried sources not re-fetched this run (still cited in cards)
- MSCI Nov 11 announcement (app2.msci.com), Cointelegraph Nov 23 ETF ranking, Izvestia Oct 31, Federal Reserve FOMC calendar.

## Notes for the next agents
- `index.html` meta description: not touched (outside this agent's edit scope). Slot 1 stays MARKETS, but the driver is now an encryption scare; the owner may want it reassessed.
- `FALLBACK_PRICE` (64,578) is now about 37% above the market.
- Aged out of HISTORICAL_HIGHLIGHTS by the Nov 7 cutoff: Nov 4 (Democrats win Congress) and Oct 30 (Binance theft). Neither is in SIX_MONTH_HIGHLIGHTS as read at the start of this run.
- All times here use the machine clock, which read Dec 7 03:00 UTC during the run.
