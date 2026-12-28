# refresh-market-news Last-Run Artifacts
**Run Date:** December 28, 2026 (about 11:05–11:20 UTC; Monday, about 6:10 a.m. in New York) — scheduled Monday run, unattended, no force hint
**Research Window:** Dec 24 – Dec 28, 2026
**Previous asOf:** DEC 24, 2026 ($48,155 at 11:07 UTC Dec 24; Strategy 855,000 BTC)
**Current asOf:** DEC 28, 2026 ($48,247 at 11:07 UTC Dec 28; calendar week Dec 21–28 up 6.1%; 61.7% below ATH)
**4-week cutoff used for HISTORICAL_HIGHLIGHTS:** Nov 30, 2026 (asOf − 28 days)
**Rebuild:** NOT run (orchestrator builds once at the end). `check:plain` and `check:schema` results are in the agent's report.
**Edit method:** anchored edits per constant. `NEWS_FEEDS`, file headers and `SIX_MONTH_HIGHLIGHTS` untouched. `index.html` meta not touched (slot 1 stays MARKETS).

## Significance gate
Open for slots 1, 4 and 5 (dated developments since their `asOf`). Closed for slot 2 (PROTOCOL) — no dated primary-source development since Dec 22. Slot 3 (CORPORATE TREASURY) had no new filing; one clarity fix only. No slot was replaced.

## Slots this run
1. MARKETS (theme) — **refined.** Passed $50,000 on Christmas Day (first time since Dec 10), slipped to about $48,200 on Dec 28 after the announced U.S. strike on Cuba.
2. PROTOCOL — **kept, untouched.** Debate continues; still no statement on whether Bitcoin's curve is affected.
3. CORPORATE TREASURY — **kept.** No Strategy 8-K for Dec 28 had been filed by 11:15 UTC (6:15 a.m. ET; they usually arrive about 8 a.m. ET). One clarity fix the Editor asked for: Trump Media is now glossed as having "borrowed against its coins". Trump Media source label re-dated to Dec 28.
4. MACRO — **refined.** 10-year yield 5.04% (Dec 24); January rise odds 83.5% (Dec 24); Trump's "most dangerous enemy" post about the Fed (reported Dec 28, no action). Dropped the ECB/Bank of Japan sentence and the core-inflation sentence to stay under the cap.
5. ETFs — **refined.** Dec 24 +$281.7M; holiday week +$7.4M; December −$1.7B.

De-dup check: price / protocol upgrade and encryption worry / corporate holders / interest rates and inflation / fund flows — five distinct drivers. The theme mentions the Dec 24 fund inflow in one sentence; the detail lives in the ETF card.

## Day-of-week anchor
- Dec 28, 2026 is a **Monday**. Dec 24 Thu (fund inflow; half-day) · Dec 25 Fri (Christmas; $50,000 crossed; options expiry; U.S. markets closed) · Dec 27 Sun (difficulty cut) · Dec 28 Mon (Cuba strike announced; Mt. Gox transfers; chip-curb news). U.S. markets close Friday Jan 1.

## Price (validated, CoinGecko API)
- Dec 28 11:07 UTC: **$48,247**; 24h high $50,285, low $47,719; −3.2% 24h; +7.0% 7d; +3.0% 14d; −18.5% 30d; −45.1% 1y; **−61.7% from ATH $126,080**; market cap $970.9B.
- 00:00 UTC: Dec 21 $46,416 · Dec 22 $44,995 · Dec 23 $48,022 · Dec 24 $47,005 · Dec 25 $49,202 · Dec 26 $49,861 · Dec 27 $49,303 · Dec 28 $49,238.
- Derived: Dec 21 00:00 to Dec 28 00:00 is **+6.1%** ("rose about 6% last week"); Dec 28 00:00 to $48,247 is **−2.0%**.
- Hourly extremes since Dec 24: high **$50,412** (11:00 UTC Dec 25); low $46,950 (01:00 UTC Dec 24). Dec 28 hourly low $47,975 (08:00 UTC). Daily ranges: Dec 26 $48,811–$49,987; Dec 27 $49,167–$50,177.
- Press highs for Dec 25 differ: Cointelegraph $50,200 on Bitstamp (Dec 25 article) and $50,681 on Coinbase (Dec 28 article). The cards say "about $50,400" (CoinGecko hourly).
- "First time since December 10": Cointelegraph, Dec 25 ("highest since Dec. 10").
- The wouldChange level, $46,100, is the Dec 23 low (CoinGecko 24h low $46,148 on Dec 24's reading).
- Fear & Greed: Dec 24 13 · Dec 25 15 · Dec 26 15 · Dec 27 16 · Dec 28 13 (Extreme Fear every day).
- `FALLBACK_ATH` is 126,080; no price in any edited field is above it.

## Dec 28 events (press only — see "Could not verify")
- **CoinDesk, Dec 28, 07:54 UTC (fetched):** President Trump announced on Truth Social early Monday a "precision strike against Cuba to eliminate its offensive drone and missile program"; a military facility and naval shipyard in Havana were hit. Bitcoin $47,720 at 7:46 UTC, down 3% since midnight UTC; gold −1% to $3,594. Sen. Moran: no sign of an "imminent threat".
- **CoinDesk, Dec 28, 04:04 UTC (fetched):** before the strike news, bitcoin fell about 2% to just under $48,500 in Asian hours after Trump said he would let a bill tightening China's access to advanced AI chips take effect without signing it; S&P 500 futures −0.3%, Nasdaq 100 futures −0.6%. Not used in the cards.
- **CoinDesk, Dec 28 (fetched; Arkham data):** Mt. Gox wallets moved **34,358 BTC** (about $1.66B) on Dec 28 in two transactions (about 24,052 and 10,306 BTC) to new, unlabeled addresses, not an exchange; about $1.4M left; first movement in six months; the estate has not said why. Derived: about 76 days of new supply at 450 coins a day. Used only as a headline.
- **CoinDesk, Dec 28 (fetched):** Trump on Truth Social: "The Federal Reserve, not China, Russia, or anyone else, is our Country's biggest and most dangerous enemy"; wants the lowest rate in the world; no firing, nomination or legal action reported. Kevin Warsh has chaired the Fed since May 2026. The day of the post is unclear (article published 07:07 UTC Monday); the card says "CoinDesk reported on December 28".

## Mining
- **CoinDesk, Dec 28 (fetched):** difficulty cut **5.94%** on Sunday Dec 27 at block 981,792 to about 126.67 trillion, 14.6% below January's 148.26 trillion; first calendar-year decline since 2009 (mempool.space data); 14 of 26 adjustments in 2026 were cuts; next adjustment about Jan 10, 2027. Cointelegraph, Dec 28: seven-day hashrate about 19% below a year ago. Headline only.

## ETF flows (validated, TFTC tracker, Farside-matched; updated Dec 24, revisions checked Dec 28 5:00 a.m. ET)
- Dec 21 −$216.7M · Dec 22 −$77.4M · Dec 23 +$19.8M · **Dec 24 +$281.7M** (IBIT +135.7, FBTC +140.8) → **four trading days +$7.4M** (sum computed here; Cointelegraph gives $7.6M).
- **December to date −$1,699.5M** by the rows (page: −$1.7B) over eighteen trading days (7 inflow, 11 outflow). Earlier rows unchanged.
- Dec 24 was the largest daily inflow since Dec 8 (+$418.1M) — Cointelegraph and CoinDesk agree.
- "Two of the last nine weeks" with net inflows is derived: the Dec 24 card had one of the last eight full weeks; the holiday week adds a barely positive ninth.
- Cointelegraph, Dec 24: about $7.8B of net outflows year to date (as of Dec 23); the funds are on track for their first year of net outflows. Not used in the cards.

## Strategy and other corporate holders
- **No new Strategy 8-K.** EDGAR submissions and the 8-K feed, read about 11:15 UTC Dec 28: latest 8-K is still Dec 21, 2026 (accession 0001193125-26-504333): **855,000 BTC** at $75,340 average as of Dec 20; no sales. **The next agent should re-check EDGAR for a Dec 28 filing.**
- Trump Media (EDGAR submissions, fetched): only Forms 3 and 4 since the Dec 17 8-K.
- Metaplanet: web search only — coverage still describes the Dec 4 policy (may sell up to about 15%, about 6,600 BTC); no executed sale reported.
- `YARDSTICKS.strategy-holdings` now reads 855,000 (as of Dec 20), matching the card.

## The encryption story
- **Delving latest.json (fetched):** Waystone thread 3789 at 283 posts (164 on Dec 24); Hashstone 3835 at 261 (242). New threads Dec 26–28: 4040 (a 512-bit alternative curve), 4041 (vaults), 4051 (draft BIP, wallet-file fields for the new address type), 4052. No new public detail of the reported weakness; no statement on whether Bitcoin's curve is affected.
- Bitcoin Optech: latest is still #436 (Dec 18).
- Bitcoin Magazine, Dec 23 (headline only, not fetched): a Morgan Stanley strategist says Bitcoin is "somewhat behind" on quantum preparation.

## Macro (adjacency sweep)
- Treasury par yields (2y/10y/30y, fetched): Dec 23 4.86/5.03/5.42 · **Dec 24 4.85/5.04/5.43**.
- CentralBank.watch (updated Dec 24, fetched): **83.5%** odds of a quarter-point rise on Jan 27; 16.5% hold; 95.5% higher by Mar 17. (Dec 23: 85.5%; Dec 18: 83.1%.)
- Federal Reserve calendar (fetched): next meeting Jan 26–27, 2027; no minutes date shown for the December meeting.
- Cointelegraph, Dec 24 (fetched): Iran tensions eased after Trump said on Tuesday Dec 22 the U.S. had no immediate plans for further military action; Brent $90.02, WTI $80.26 on Dec 24; U.S.–China truce extended to July 10, 2027; Deribit options expiry on Dec 25 put at about $9.5B.
- Next U.S. jobs report: January 8, 2027 (from a Cointelegraph quote; bls.gov not checked).
- Congress is adjourned until January; funding runs to March 19, 2027. Shared-resource contention this week is geopolitical (Cuba, Iran, China chips), not legislative.

## Other items seen, not used
- CoinDesk, Dec 25: Coinbase lost an estimated $80–86 million of company funds (mostly USDC, some cbBTC) to a deposit-processing bug; customer funds unaffected per the company.
- Cointelegraph, Dec 28: at least 13 crypto projects hacked over three days around Christmas.
- Cointelegraph, Dec 24: Sberbank added Bitcoin trading to its app.

## HISTORICAL_HIGHLIGHTS changes (14 before → 14 after)
- Nothing aged out by date (oldest item was Dec 2; cutoff Nov 30).
- Added 5: Dec 28 slip after the Cuba strike · Dec 28 Mt. Gox transfers · Dec 27 difficulty cut · Dec 25 $50,000 crossed · Dec 24 fund inflow.
- Removed 5 to hold the cap at 14: Dec 22 House leaders' letter · Dec 20 week-end price · Dec 20 Senate confirmations · Dec 18 $902M fund week · Dec 2 NSA warning.

## FALLBACK_NEWS (all four replaced)
- Dec 28 slip after the Cuba strike (starred) · Dec 28 Mt. Gox transfers (starred) · Dec 28 Trump on the Fed · Dec 27 difficulty cut.

## Primary-source URLs validated this run (fetch succeeded)
- https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=8
- https://api.alternative.me/fng/?limit=10
- https://www.tftc.io/bitcoin-etf-flows/december-2026
- https://data.sec.gov/submissions/CIK0001050446.json and https://data.sec.gov/submissions/CIK0001849635.json (first 100,000 characters of each)
- https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001050446&type=8-K&dateb=&owner=include&count=10&output=atom
- https://delvingbitcoin.org/latest.json
- https://centralbank.watch/federal-reserve/
- https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612
- https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm
- https://bitcoinops.org/en/newsletters/

## Press fetched (supporting)
- CoinDesk Dec 28 — https://www.coindesk.com/markets/2026/12/28/u-s-attacks-cuba-bitcoin-and-gold-drop
- CoinDesk Dec 28 — https://www.coindesk.com/markets/2026/12/28/mt-gox-wallets-move-usd1-6-billion-in-btc-ending-six-months-of-inactivity
- CoinDesk Dec 28 — https://www.coindesk.com/markets/2026/12/28/bitcoin-mining-difficulty-heads-for-its-first-annual-decline-since-its-2009-launch
- CoinDesk Dec 28 — https://www.coindesk.com/markets/2026/12/28/bitcoin-slips-under-usd48-500-as-trump-clears-way-for-china-chip-curbs
- CoinDesk Dec 28 — https://www.coindesk.com/markets/2026/12/28/trump-names-america-s-most-dangerous-enemy-and-it-s-the-same-one-early-bitcoiners-fought
- CoinDesk Dec 26 — https://www.coindesk.com/markets/2026/12/26/bitcoin-s-santa-rally-reputation-is-mostly-a-myth-an-11-year-review-finds
- CoinDesk Dec 25 — https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million
- Cointelegraph Dec 28 — https://cointelegraph.com/markets/bitcoin-slips-to-485k-as-christmas-rally-loses-steam
- Cointelegraph Dec 28 — https://cointelegraph.com/news/what-happened-in-crypto-today
- Cointelegraph Dec 25 — https://cointelegraph.com/news/bitcoin-etfs-281m-christmas-reverse-weekly-losses
- Cointelegraph Dec 25 — https://cointelegraph.com/markets/bitcoin-taps-50k-first-time-two-weeks-btc-price-santa-rally-holds
- Cointelegraph Dec 24 — https://cointelegraph.com/markets/bitcoin-nears-50k-as-global-tensions-ease-but-christmas-rally-faces-risks
- RSS feeds read for the headline survey: cointelegraph.com/rss/tag/bitcoin, coindesk.com/arc/outboundfeeds/rss/, bitcoinmagazine.com/feed

## Could not fetch or verify
- **The U.S. strike on Cuba rests on CoinDesk alone**, plus a Cointelegraph headline ("Cuba strike clouds $50K BTC price outlook"). Two web searches about four hours after the report found only pre-strike coverage (planning reported Dec 22–24). No .gov source was reached. The cards say Trump "announced" the strike and that Bitcoin fell "after" it; they do not claim cause.
- Trump's Fed post: CoinDesk only; the day he posted is not clear.
- Mt. Gox transfers: CoinDesk citing Arkham; no statement from the estate.
- The Dec 25 options expiry result: no source found; dropped from the milestone, not reported as an outcome.
- January 8 jobs-report date: from a press quote.
- Metaplanet "no announced sale": search results only.
- The Dec 28 date for Strategy's next weekly 8-K is inferred from its Monday pattern; nothing filed when this run ended.

## Carried sources not re-fetched this run (still cited in cards)
- PROTOCOL: every entry (card untouched). CORPORATE TREASURY: every entry except the Trump Media filing list. MACRO: BEA, Bitcoin Magazine Dec 23, Reuters/BNN, Bank of Japan, PPI, CoinDesk Dec 20, FOMC statement, projections, CPI, Senate roll call (the ECB/Bank of Japan sentence left the detail; its sources remain in the list). ETFs: Cointelegraph Dec 23 and Dec 21, TFTC earlier rows, The Block Dec 9, StockAnalysis Dec 7, TFTC November.

## Notes for the next agents
- Deep analysis: the bounce to $50,000 came in holiday trading and one day of fund inflows; the fund week was flat (+$7M). The 34,358 BTC Mt. Gox movement is a possible new supply source with no stated purpose — it is in the headlines only, not in a card.
- If Strategy files its weekly 8-K later today, the CORPORATE TREASURY card, `YARDSTICKS` and `adoption.js` will all need the new figure together.
- The Editor's Dec 24 notes addressed: Trump Media gloss added; the $9.3B options line is gone from the milestone. Not addressed: the "quantum-safe" gloss in the PROTOCOL card (card untouched this run).
- The theme's `refreshedAt` was set to 2026-12-28T11:30:00Z.
- All times here use the machine clock.
