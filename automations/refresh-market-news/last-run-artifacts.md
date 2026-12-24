# refresh-market-news Last-Run Artifacts
**Run Date:** December 24, 2026 (about 11:05–11:20 UTC; Thursday morning in New York) — scheduled Thursday run, unattended, no force hint
**Research Window:** Dec 21 – Dec 24, 2026
**Previous asOf:** DEC 21, 2026 ($45,096 at 11:07 UTC Dec 21; week to Dec 20 −2.4%; Strategy 853,500 BTC)
**Current asOf:** DEC 24, 2026 ($48,155 at 11:07 UTC Dec 24; up 3.7% from Dec 21 00:00 UTC; 61.8% below ATH)
**4-week cutoff used for HISTORICAL_HIGHLIGHTS:** Nov 26, 2026 (asOf − 28 days)
**Rebuild:** NOT run (orchestrator builds once at the end). `npm run check:plain -- --file src/data/market-news.js`: first pass exit 1 (hard 0, soft 5: four `plain` opening sentences over 25 words, one "preferred" dialect hit in `FALLBACK_NEWS[1]`); fixed once; second pass **exit 0** (structural 0, hard 0, soft 0). `npm run check:schema` clean (10 modules).
**Edit method:** anchored `Edit` calls per constant. `NEWS_FEEDS`, file headers and `SIX_MONTH_HIGHLIGHTS` untouched. `index.html` meta not touched (slot 1 stays MARKETS).

## Significance gate
**Open for all five slots** — each has a dated primary-source development since its `asOf`. No slot was replaced; all five were refined.

## Slots this run (five refined; none replaced)
1. MARKETS (theme) — refined. About $48,200 on Dec 24, up about 4% so far this week after a Dec 22 jump that followed Anthropic's research note; dipped to about $46,100 on the Dec 23 inflation report.
2. PROTOCOL — refined. Dec 22: Anthropic published a 17-chapter review of the Dec 7 upgrade design; it finds gaps and says nothing about the reported weakness. Waystone debate continues, no date.
3. CORPORATE TREASURY — refined. Strategy's Dec 21 8-K: 1,500 BTC bought, none sold, 855,000 held. Bitmax (South Korea) plans to sell all 551.5 BTC by Dec 31.
4. MACRO — refined. Nov PCE inflation 3.8% (Dec 23); 10-year yield 5.03%; January Fed rise at about 85%. The Senate/funding sentence was dropped (the Editor's note said it had no stated link to Bitcoin).
5. ETFs — refined. Dec 21–23: −$274.3M over three days (slower than last week); December about −$2.0B.

De-dup check: price / protocol upgrade and encryption worry / corporate holders / interest rates and inflation / fund flows — five distinct drivers. The theme mentions the Anthropic note as the trigger of the Dec 22 jump; the detail lives only in the PROTOCOL card.

## Day-of-week anchor
- Dec 24, 2026 is a **Thursday**. Dec 21 Mon (Strategy 8-K; Bitmax filing; week low) · Dec 22 Tue (Anthropic note; price jump; House leaders' letter) · Dec 23 Wed (November PCE; trade truce extension) · Dec 25 Fri (options expiry; U.S. markets closed).

## Price (validated, CoinGecko API)
- Dec 24 11:07 UTC: **$48,155**; 24h high $48,336, low $46,148; +2.1% 24h; +6.0% 7d; +0.5% 14d; −19.3% 30d; −44.7% 1y; **−61.8% from ATH $126,080**; market cap $969.1B.
- 00:00 UTC: Dec 17 $43,998 · Dec 18 $44,774 · Dec 19 $45,715 · Dec 20 $47,043 · Dec 21 $46,416 · Dec 22 $44,995 · Dec 23 $48,022 · Dec 24 $47,005.
- Hourly extremes since Dec 21: low **$44,671** (21:00 UTC Dec 21); high **$48,723** (23:00 UTC Dec 22).
- Derived: $46,416 to $48,155 is **+3.7%** ("about 4% so far this week"). The Dec 5 hourly low of $41,334 was not approached.
- Press intraday highs for Dec 22 differ: Cointelegraph "above $49,000", Bitcoin Magazine "$49,500". The cards use neither; they say "jumped about 5% in two hours" (CoinDesk) and cite the CoinGecko hourly high in a source label.
- Dec 23 low: CoinGecko 24h low $46,148; Bitcoin Magazine gives $46,073 on Coinbase at 10:19 a.m. ET. Cards say "about $46,100".
- Fear & Greed: Dec 21 14 · Dec 22 12 · Dec 23 10 · Dec 24 13 (Extreme Fear every day).
- `FALLBACK_ATH` is 126,080; no price in any edited field is above it.

## ETF flows (validated, TFTC tracker, Farside-matched; updated Dec 23, revisions checked Dec 24 5:00 a.m. ET)
- Dec 21 −$216.7M (IBIT −102.0, FBTC −100.8) · Dec 22 −$77.4M (IBIT +8.3, FBTC −4.0) · Dec 23 +$19.8M (IBIT +58.7, FBTC +5.1) → **three days −$274.3M** (IBIT −35.0, FBTC −99.7; sums computed here).
- Dec 14–18 rows unchanged (no revisions). Same three days a week earlier: −$825.5M.
- **December to date −$1,981.2M** by the rows; the page says $2.0B over seventeen trading days (6 inflow, 11 outflow).
- Cointelegraph, Dec 23 (fetched; SoSoValue): $77.4M net outflows in the latest session; December about $2B — matches.
- farside.co.uk/btc not retried.

## Strategy and other corporate holders
- **Strategy 8-K filed Dec 21, 2026 (fetched; accession 0001193125-26-504333; period Dec 14–20):** 1,500 BTC for $68.3M at $45,551 average; **855,000 BTC** at $75,340 average, $64.42B cost; no bitcoin sales; 10,933,462 MSTR shares sold for $629.5M net ($328.3M to repurchase 3,530,104 STRC, $68.3M to bitcoin, $232.9M to USD Cash); USD Reserve $3.66B; USD Cash $1.08B; no new debt.
- Derived: 855,000 × $48,200 is about $41.2B, about 36% below cost; 1,500 BTC is about 3.3 days of issuance (450 a day); $328.3M is 4.8 times $68.3M.
- EDGAR submissions for Strategy: three Form 4s on Dec 22; no later 8-K.
- **Bitmax (Cointelegraph, Dec 22, fetched):** Kosdaq-listed; filing on Monday Dec 21 to convert all 551.5 BTC (about 34.96B won, roughly $26M) to USDt by Dec 31; reasons include "cryptographic security concerns" and U.S. tightening. The DART filing itself was not fetched.
- Trump Media (EDGAR submissions, fetched): only Forms 3 and 4 since the Dec 17 8-K.
- Metaplanet: web search only — coverage still describes the Dec 4 policy (may sell up to about 15%); no executed sale reported.

## The encryption story
- **Anthropic note (GitHub, fetched):** `anthropics/crypto-notes`, note "000011: Notes on a design for a Bitcoin cryptography upgrade", "By Claude". Seventeen chapters on the Dec 7 design by Antoine Poinsot and nine collaborators. "This note asks what it takes for the design's mechanisms to do what the authors intend." It does **not** say whether secp256k1 or any curve is weakened and does not mention the Dec 5 joint statement. The page carries no date; Dec 22 comes from CoinDesk and Delving thread 3972. The Tripwire is described as disabling the ECC (curve-based) leaves — the PROTOCOL card now says "turned off curve-based locks", answering the Editor's Dec 21 query.
- **CoinDesk, Dec 23 (fetched):** gaps — wallets can skip a working backup; backup signature 5,777 bytes, about 90 times a 64-byte signature; worst-case block verify 3 s to 33 s under one rule change; about 4,700 payments a block today against just over 300 with the backup method.
- **CoinDesk, Dec 22 (fetched):** bitcoin up about 5% over two hours on Tuesday, topping $48,000, after the notes; ZEC up more than 20%.
- **CoinDesk, Dec 24 (fetched):** Delving analysis by "Faycal": a $20 amount would cost about $1.40 (7%) to spend with the backup signature.
- **Delving latest.json (fetched):** Waystone thread 3789 at 164 posts; Hashstone 3835 at 242; new threads Dec 22–23 (3972 reader's map of the Anthropic note, 3980 "Waystone in the Fog of War", 3997, 3995). No new public detail of the reported weakness. Threads 3972 and 3980 were fetched and read.
- **House letter (financialservices.house.gov press release, fetched), Dec 22:** Crawford, Himes, Hill and Waters urge financial firms to adopt post-quantum cryptography; "we expect you to be leaders in this cryptographic sprint"; no deadline; Bitcoin not named. "Immediately" is from Bitcoin Magazine's report of the letter text.
- Still no statement on whether Bitcoin's curve is affected.

## Macro (adjacency sweep)
- **BEA PCE price index page (fetched):** November 2026 +3.8% over twelve months (Oct 3.9, Sep 3.7, Aug 3.5); released Dec 23; next Jan 28, 2027.
- Bitcoin Magazine, Dec 23 (fetched): headline +0.1% m/m; core +0.2% m/m, **+3.4%** y/y; Q3 GDP 4.3%. Core figure is press only (also Cointelegraph).
- Treasury par yields (2y/10y/30y, fetched): Dec 21 4.86/5.02/5.41 · Dec 22 4.85/5.02/5.41 · Dec 23 4.86/5.03/5.42.
- CentralBank.watch (updated Dec 23, fetched): 85.5% odds of a quarter-point rise on Jan 27; 14.6% hold; 96.0% higher by Mar 17.
- Cointelegraph, Dec 24 (fetched): the U.S.–China trade truce was extended six months to July 10, 2027, announced Dec 23 by Treasury Secretary Scott Bessent; the House passed the Export Controls Modernization Act on Monday (the article's "Monday, Dec. 22" is a date slip; Monday was Dec 21). Used only as a `FALLBACK_NEWS` line.
- Congress is adjourned until January; funding runs to March 19, 2027. No floor-time contention this week.
- CoinDesk, Dec 23 (fetched; Deribit): $9.26B of bitcoin options (195,000+ contracts; 123,109 calls, 72,748 puts) expire Dec 25; max pain $60,000.

## HISTORICAL_HIGHLIGHTS changes (14 before → 14 after)
- Nothing aged out by date (oldest item Dec 2; cutoff Nov 26).
- Added 4: Dec 23 PCE inflation · Dec 22 Anthropic review and price jump · Dec 22 House leaders' letter · Dec 21 Strategy 1,500 BTC and Bitmax.
- Removed 4 to hold the cap at 14: Dec 18 Bank of Japan/ECB · Dec 16 AI-written paper · Dec 14 Strategy 500 BTC (superseded) · Dec 4 $1.8B fund week.

## FALLBACK_NEWS (all four replaced)
- Dec 24 price near $48,200 (starred) · Dec 23 PCE 3.8% (starred) · Dec 23 U.S.–China truce extended · Dec 22 Anthropic review and jump (starred).

## Primary-source URLs validated this run (fetch succeeded)
- https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=8
- https://api.alternative.me/fng/?limit=10
- https://www.tftc.io/bitcoin-etf-flows/december-2026
- https://data.sec.gov/submissions/CIK0001050446.json and https://data.sec.gov/submissions/CIK0001849635.json (first 100,000 characters of each)
- https://www.sec.gov/Archives/edgar/data/1050446/000119312526504333/mstr-20261221.htm
- https://github.com/anthropics/crypto-notes/tree/main/notes/000011-bitcoin-upgrade and https://github.com/anthropics/crypto-notes/
- https://delvingbitcoin.org/latest.json, /t/.../3972, /t/waystone-in-the-fog-of-war/3980
- https://financialservices.house.gov/news/documentsingle.aspx?DocumentID=411285
- https://www.bea.gov/data/personal-consumption-expenditures-price-index
- https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612
- https://centralbank.watch/federal-reserve/

## Press fetched (supporting)
- CoinDesk Dec 22 — https://www.coindesk.com/markets/2026/12/22/bitcoin-jumps-to-usd48-000-as-anthropic-s-claude-has-good-things-to-say-on-cryptography-upgrades
- CoinDesk Dec 22 live blog — https://www.coindesk.com/tech/2026/12/22/live-updates-bitcoin-steady-near-usd45-000-as-tech-sector-stumbles (not cited)
- CoinDesk Dec 23 — https://www.coindesk.com/tech/2026/12/23/anthropic-s-claude-flags-gaps-in-bitcoin-s-plan-to-guard-against-quantum-computers
- CoinDesk Dec 23 — https://www.coindesk.com/markets/2026/12/23/bitcoin-traders-cling-to-hedges-down-to-usd35-000-as-usd10-6-billion-expiry-nears
- CoinDesk Dec 24 — https://www.coindesk.com/tech/2026/12/24/a-proposed-bitcoin-quantum-fix-could-take-more-than-1-of-small-balances-in-fees
- Bitcoin Magazine Dec 23 — https://bitcoinmagazine.com/markets/bitcoin-price-surrenders-part-of-tuesdays-rally-past-48000-after-hot-november-pce-report
- Bitcoin Magazine Dec 23 — https://bitcoinmagazine.com/news/house-leaders-urge-financial-institutions
- Cointelegraph Dec 22 — https://cointelegraph.com/news/south-korea-bitmax-sell-551-5-btc
- Cointelegraph Dec 23 — https://cointelegraph.com/markets/bitcoin-holds-gains-us-core-us-inflation-rises
- Cointelegraph Dec 24 — https://cointelegraph.com/markets/bitcoin-asian-stocks-christmas-cheer-us-china-trade-truce
- RSS feeds read for the headline survey: cointelegraph.com/rss/tag/bitcoin, coindesk.com/arc/outboundfeeds/rss/, bitcoinmagazine.com/feed

## Could not fetch or verify
- The Anthropic note's publication date (the GitHub page shows none): Dec 22 via CoinDesk and Delving.
- That the note *caused* the Dec 22 jump: press attribution only; the cards say the jump came "after" it.
- Core PCE 3.4% and the monthly figures: press only; the BEA page fetched shows only the 3.8% headline.
- Bitmax's DART filing: via Cointelegraph only. "South Korea's largest listed holder" is Cointelegraph citing BitcoinTreasuries.net.
- The trade-truce extension: Cointelegraph only; treasury.gov not checked. Headline only, not in the cards.
- The House letter's word "immediately": via Bitcoin Magazine; the PDF was not fetched (the committee press release was).
- Metaplanet "no announced sale": search results only, no company filing fetched.
- "Second losing calendar year in a row, a first": carried from CoinDesk Dec 21 (CoinGecko's −44.7% over one year is consistent).
- The Dec 28 date for Strategy's next weekly 8-K is inferred from its Monday pattern.

## Carried sources not re-fetched this run (still cited in cards)
- PROTOCOL: every entry from the Waystone thread label downward (its label still says 128 posts by Dec 21; the new latest.json entry gives 164). CORPORATE TREASURY: the Dec 14, Dec 16 and Dec 7 Strategy 8-Ks and all Trump Media and CoinDesk Dec 4 entries. MACRO: Reuters/BNN, Bank of Japan, PPI, CoinDesk Dec 20, FOMC statement, projections, CPI, Senate roll call. ETFs: Cointelegraph Dec 21, TFTC earlier rows, The Block Dec 9, StockAnalysis Dec 7, TFTC November.

## Notes for the next agents
- **`YARDSTICKS.strategy-holdings` in `src/data/fallbacks.js` still says 853,500 (as of Dec 13).** The Dec 21 8-K gives 855,000. Not this agent's file; the fallbacks/adoption owner should reconcile it, and `adoption.js` too.
- Deep analysis: the Anthropic note is a design review, not a disclosure about the weakness. Do not write it as reassurance about Bitcoin's curve.
- The Editor's Dec 21 cold-read gaps addressed here: the macro card no longer carries the Senate/funding sentence; the Waystone off-switch wording now follows the source ("curve-based locks").
- The theme's `refreshedAt` was set to 2026-12-24T11:30:00Z.
- All times here use the machine clock.
