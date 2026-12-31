# refresh-market-news Last-Run Artifacts
**Run Date:** December 31, 2026 (about 11:05–11:20 UTC; Thursday) — scheduled Thursday run, unattended, no force hint
**Research Window:** Dec 28 – Dec 31, 2026
**Previous asOf:** DEC 28, 2026 ($48,247 at 11:07 UTC Dec 28; Strategy 855,000 BTC)
**Current asOf:** DEC 31, 2026 ($50,880 at 11:07 UTC Dec 31; up 3.3% since Dec 28 00:00 UTC; 59.6% below ATH)
**4-week cutoff used for HISTORICAL_HIGHLIGHTS:** Dec 3, 2026 (asOf − 28 days)
**Rebuild:** NOT run (orchestrator builds once at the end). `check:plain` exit 0 after one fix pass; `check:schema` clean.
**Edit method:** anchored edits per constant. `NEWS_FEEDS`, file headers and `SIX_MONTH_HIGHLIGHTS` untouched. `index.html` meta not touched (slot 1 stays MARKETS).
**Deep analysis did not run today.** The Analysis tab still reads as written on Monday Dec 28.

## Significance gate
Open for all five slots: each has a dated primary-source development since its `asOf`. No slot was replaced; all five were refined. Order kept (MARKETS, PROTOCOL, CORPORATE TREASURY, MACRO, ETFs) for continuity with Monday's analysis, although the Dec 30 U.S. statement makes PROTOCOL the heaviest news of the window.

## Slots this run
1. MARKETS (theme) — **refined.** About $50,900 on Dec 31; hourly high $51,365 at 06:00 UTC Dec 31, the highest since Dec 4.
2. PROTOCOL — **refined.** Dec 30 five-agency U.S. statement names curve families to leave; Dec 30 Waystone revision allows today's curve alone.
3. CORPORATE TREASURY — **refined.** Strategy 8-K filed Dec 28: no coins bought or sold in the week to Dec 27; 855,000 BTC unchanged.
4. MACRO — **refined.** Fed minutes released Dec 30; 10-year yield 5.06% (Dec 30); January rise odds 83.0%. The Trump "most dangerous enemy" sentence left the detail.
5. ETFs — **refined.** Dec 28–30 +$188.4M; December −$1.51B; 2026 about −$7.34B (press).

De-dup check: price / encryption and upgrade / corporate holders / interest rates / fund flows — five distinct drivers. The theme names the protocol and Fed events in one sentence each; detail lives in the cards.

## Day-of-week anchor
- Dec 31, 2026 is a **Thursday**. Dec 28 Mon (Strategy 8-K) · Dec 30 Wed (Fed minutes 2 p.m. ET; Waystone update 20:41 UTC; U.S. joint statement; rally began about 23:00 UTC) · Dec 31 Thu (high about 06:00 UTC). U.S. markets close Friday Jan 1.

## Price (validated, CoinGecko API)
- Dec 31 11:07 UTC: **$50,880**; 24h high $51,577, low $48,181; +4.5% 24h; +5.6% 7d; +12.0% 14d; −16.9% 30d; **−42.6% 1y**; **−59.6% from ATH $126,080**; market cap $1.02T.
- 00:00 UTC: Dec 27 $49,303 · Dec 28 $49,238 · Dec 29 $48,989 · Dec 30 $48,040 · Dec 31 $49,962.
- Derived: Dec 28 00:00 to $50,880 is **+3.3%** ("about 3% higher than on Monday").
- Hourly: week low **$47,809** (20:00 UTC Dec 29); $49,607 at 23:00 UTC Dec 30; $51,052 at 01:00 UTC Dec 31; high **$51,365** (06:00 UTC Dec 31). Last hourly point above $51,300 before that: $51,469 at 15:00 UTC **Dec 4** (30-day chart).
- Press highs: Cointelegraph $51,629 (CoinMarketCap). Cards say "about $51,400".
- "About 42% lower than a year ago" is CoinGecko's one-year change, not the calendar-year figure. Bitcoin Magazine's Dec 30 headline put 2026 at about −44.5% at $48,600 (headline only, not fetched, not used).
- Fear & Greed: Dec 27 16 · Dec 28 13 · Dec 29 12 · Dec 30 10 · Dec 31 19 (Extreme Fear every day).
- `FALLBACK_ATH` is 126,080; no price in any edited field is above it.

## The encryption story
- **NIST (fetched), Dec 30, 2026:** "USG Follow-Up Joint Statement on Post-Quantum Cryptography" from ODNI, ONCD, NSA, CISA and NIST. DSA, deprecated Diffie-Hellman groups and pairing-based cryptography "should be mitigated immediately". Cryptography on prime-field elliptic curves other than P-384 or P-521 (examples ECDH P-256, ECDSA P-256, Ed25519) should migrate on an accelerated timeline. No dates. **secp256k1, Bitcoin and blockchains are not mentioned.** No statement of how weak the curves are. Bitcoin's secp256k1 is a 256-bit prime-field curve, so it fits the category by description; Cointelegraph and Bitcoin Magazine say the same.
- **NIST CSRC (fetched), Dec 30:** curves under 384 bits (P-256, Ed25519 named) deprecated now and disallowed after Dec 31, 2027 except to verify existing signatures; RSA and larger curves deprecated after Dec 31, 2028; general disallowance after 2032. Supersedes SP 800-131A and IR 8547 dates. Not used in the card (it governs U.S. government use; no room).
- **Delving Bitcoin thread 4108 (fetched), Matt Corallo, Dec 30 20:41 UTC:** "We are adding the option to use standalone secp256k1 in Waystone"; three draft BIPs as pull requests; no activation date. Corallo on the U.S. statement: building new wallets on 256-bit curves alone "would be a significant mistake", a separate question from allowing the option.
- **CoinDesk Dec 30 (fetched):** Poinsot quotes ("no need to panic", "Known algorithms do not beat the 128-bit security level for secp256k1"); a Hashstone supporter calls the designs "effectively the exact same proposal". The card says the change "removes the main dispute", not that consensus is reached.
- Delving latest.json (fetched Dec 31): Hashstone 281 posts; Waystone (3789) 295; Waystone Updates 21; new threads on coins that never migrate (4062, 4135, 4141).

## Strategy and other corporate holders
- **SEC EDGAR, Strategy 8-K filed Dec 28, 2026 (accession 0001193125-26-509243, fetched):** period Dec 21–27; **no bitcoin bought or sold**; **855,000 BTC** as of Dec 27, $75,340 average, $64.42B aggregate (the fetch tool garbled the two column labels; values match the Dec 21 filing and Cointelegraph); 4,870,765 MSTR shares sold for $300.0M net; $242.6M repurchased 2,477,886 STRC shares; $57.4M to USD Cash; USD Reserve $3.64B, USD Cash $1.14B.
- Four weeks to Dec 27 from the four 8-Ks: 500 + 500 + 1,500 + 0 = **2,500 BTC**. Derived: under six days of new coins at 450 a day (3.125 × 144).
- Derived: $50,900 against $75,340 average is about 32% lower.
- `YARDSTICKS.strategy-holdings` (855,000, as of Dec 20) still matches; only its as-of date is a week behind.
- Trump Media (EDGAR submissions, first 100,000 characters): latest filings are Forms 3 and 4, newest dated Dec 21.
- Next Strategy 8-K expected Monday Jan 4, 2027 (inferred from its Monday pattern).

## Macro (adjacency sweep)
- **Federal Reserve (fetched):** minutes of the Dec 8–9 meeting, release date Dec 30 per the FOMC calendar. "Almost all participants viewed inflation risks as elevated and tilted to the upside"; almost all judged further increases would likely be appropriate; market pricing "roughly consistent with three 25 basis point increases" through late 2027. Next meeting Jan 26–27, 2027.
- Treasury par yields (2y/10y/30y, fetched): Dec 28 4.85/5.04/5.44 · Dec 29 4.85/5.07/5.46 · **Dec 30 4.83/5.06/5.47**.
- CentralBank.watch (updated Dec 30, fetched): **83.0%** odds of a quarter-point rise on Jan 27; 17.1% hold; 95.7% higher by Mar 17.
- CoinDesk Dec 30 (fetched): Nasdaq −1.4%, S&P 500 −1.2%; bitcoin back to about $48,200 after the minutes. CoinDesk Dec 31: Dollar Index above 107, highest since March 2025.
- Congress is adjourned until January; funding runs to March 19, 2027. No legislative contention this week.

## ETF flows (validated, TFTC tracker, Farside-matched; updated Dec 30, revisions checked Dec 31 5:00 a.m. ET)
- **Dec 28 +$147.9M** (IBIT +78.1, FBTC +67.6) · **Dec 29 −$12.6M** · **Dec 30 +$53.1M** (IBIT −8.7, FBTC +56.7) → three days **+$188.4M**.
- **December to date −$1,511.1M** by the rows (page: −$1.5B) over 21 trading days (9 inflow, 12 outflow). Dec 31 not yet reported.
- Cointelegraph Dec 31 (fetched; SoSoValue): 2026 net outflows **$7.34B**, on track for the first year of net outflows since launch in January 2024. Press only.

## HISTORICAL_HIGHLIGHTS changes (14 before → 14 after)
- Nothing aged out by date (oldest item Dec 4; cutoff Dec 3).
- Added 5: Dec 31 price high · Dec 30 U.S. agencies' statement · Dec 30 Waystone revision · Dec 30 Fed minutes · Dec 28 Strategy no purchase.
- Removed 5 to hold the cap at 14: Dec 28 slip after the Cuba strike (single-sourced) · Dec 25 $50,000 crossed · Dec 24 fund inflow · Dec 17 Block penalty · Dec 4 Trump Media / Metaplanet.

## FALLBACK_NEWS (all four replaced)
- Dec 31 price high (starred) · Dec 30 U.S. agencies' statement (starred) · Dec 30 Waystone revision · Dec 30 Fed minutes.

## Primary-source URLs validated this run (fetch succeeded)
- https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false
- https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=5 and &days=30
- https://api.alternative.me/fng/?limit=5
- https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001050446&type=8-K&dateb=&owner=include&count=10&output=atom
- https://www.sec.gov/Archives/edgar/data/1050446/000119312526509243/mstr-20261228.htm
- https://data.sec.gov/submissions/CIK0001849635.json (first 100,000 characters)
- https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography
- https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition
- https://delvingbitcoin.org/t/waystone-updates/4108 and https://delvingbitcoin.org/latest.json
- https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm and https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm
- https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612
- https://centralbank.watch/federal-reserve/
- https://www.tftc.io/bitcoin-etf-flows/december-2026

## Press fetched (supporting)
- CoinDesk Dec 31 — https://www.coindesk.com/markets/2026/12/31/u-s-agencies-led-by-nsa-call-for-urgent-post-quantum-upgrade-as-older-encryption-faces-faster-phase-out
- CoinDesk Dec 31 — https://www.coindesk.com/markets/2026/12/31/bitcoin-jumps-above-usd51-000-and-zec-and-dash-steal-the-show
- CoinDesk Dec 30 — https://www.coindesk.com/markets/2026/12/30/rough-consensus-in-sight-as-bitcoin-developers-update-initial-waystone-quantum-upgrade-proposal
- CoinDesk Dec 30 — https://www.coindesk.com/markets/2026/12/30/fomc-minutes-show-fed-going-full-hawk-nasdaq-sinks-to-session-low
- Cointelegraph Dec 31 — https://cointelegraph.com/markets/bitcoin-briefly-tops-51k-as-350m-in-btc-shorts-liquidated
- Cointelegraph Dec 31 — https://cointelegraph.com/news/bitcoin-etfs-53m-inflows-final-trading-2026
- Cointelegraph Dec 31 — https://cointelegraph.com/news/bitcoin-dev-stands-by-waystone-compromise-despite-nsa-warning
- Cointelegraph Dec 30 — https://cointelegraph.com/news/us-agencies-identify-cryptography-at-risk-from-ai-advances
- Cointelegraph Dec 29 — https://cointelegraph.com/news/strategy-bought-2500-bitcoin-but-btc-per-share-fell-5
- Cointelegraph Dec 28 — https://cointelegraph.com/news/strategy-skips-bitcoin-buy-243m-strc-repurchase
- RSS feeds read for the headline survey: cointelegraph.com/rss/tag/bitcoin, coindesk.com/arc/outboundfeeds/rss/, bitcoinmagazine.com/feed

## Could not fetch or verify
- nsa.gov copy of the Dec 30 statement returned HTTP 403; the NIST copy was read instead.
- Whether the rally was caused by the Waystone change, the U.S. statement or something else: not established. The theme gives the order of events only.
- 2026 fund outflow total ($7.34B) and the liquidation figure: press only.
- Bitmax: no confirmation that its sale has happened; the card still says it "said it will sell" by Dec 31.
- Metaplanet "no announced sale": headlines only (a Dec 29 Cointelegraph item covers an unrelated investment).
- The U.S. strike on Cuba (Dec 28) was not re-checked. It no longer appears in the theme's prose or the headlines; its CoinDesk source line remains in the theme's source list as earlier context.
- Calendar-year 2026 price change: not computed (no Jan 1 price fetched).
- January 8 jobs-report date and January 4 Strategy filing date: carried or inferred.

## Other items seen, not used
- Coinbase put its Christmas Day loss at $87.5M of company funds (CoinDesk, Dec 30).
- A federal judge paused CFTC approvals of single-stock perpetual contracts (Bitcoin Magazine, Dec 29).
- South Korea blocked Naver's takeover of Upbit's parent (CoinDesk, Dec 30).
- Kazakhstan says it will add mined Bitcoin to its reserve, size unknown (Cointelegraph, Dec 29) — one for the adoption agent.
- Bitcoin active addresses at their lowest since 2019 (Cointelegraph, Dec 31).

## Notes for the next agents
- Deep analysis (Monday): the Dec 30 U.S. statement is the first official text that describes a curve category containing Bitcoin's. It still gives no severity and does not name Bitcoin. The Waystone dispute over standalone secp256k1 is closed by the Dec 30 revision; three draft BIPs are out ahead of the end-of-January pledge.
- Carried sources in the cards were not re-fetched. The theme's source list keeps four Dec 25–28 lines as earlier context.
- The theme's `refreshedAt` was set to 2026-12-31T11:30:00Z.
- `src/data/adoption.js` shows as modified in the working tree; that is another agent's edit, not this run's.
