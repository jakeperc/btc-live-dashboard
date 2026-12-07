// Market news data — owner: /refresh-market-news (weekly).
// Do not Read src/BitcoinDashboard.jsx to edit these — edit this file instead.
//
// MARKET_THEME drives the dominant-narrative card. statusTone accent:
//   advancing → green, active → blue, stalled → amber, passed → strong green.
// CURATED_MARKET_UPDATES — the 4-card cross-current rail.
// NEWS_FEEDS — RSS sources the dashboard polls live (rarely changed).
// FALLBACK_NEWS — used only when live RSS fetch fails (~last 48h).

export const MARKET_THEME = {
  category: "MARKETS",
  asOf: "DEC 5, 2026",
  refreshedAt: "2026-12-07T03:10:00Z",
  title: "Bitcoin Falls to Its Lowest Since Early 2024 After a U.S. Encryption Warning",
  status: "Low of about $41,300 on Dec 5; about $47,200 late on Dec 6",
  statusTone: "active",
  narrative: "Bitcoin fell from about $59,600 on December 2 to about $41,300 on December 5, its lowest since early 2024, then recovered to about $47,200. The slide began after the National Security Agency, the U.S. code-making and code-breaking agency, urged a faster move to newer encryption. It did not name Bitcoin. About $4.5 billion of bets made with borrowed money were force-closed in a day. $1.8 billion left U.S. Bitcoin funds traded on the stock market, the second-largest weekly withdrawal on record. Bitcoin ended the week about 23% lower.",
  whyItMatters: "Bitcoin is about 23% lower than a week ago and about 63% below its October 2025 record. The fall followed a U.S. government warning about encryption, the math that locks coins to their owners. No theft from Bitcoin and no break of its math has been shown. Much of the selling was forced, as borrowed-money bets were closed automatically.",
  wouldChange: "Proof that the math locking Bitcoin is broken would make this far worse; a week ending above $52,000 with money returning to U.S. funds would say forced selling is done.",
  milestoneLabel: "Next checkpoint",
  milestone: "December 7: Strategy, the biggest corporate holder, files its weekly update, showing whether it bought or sold during the fall. December 9: the Federal Reserve, the U.S. central bank, decides on interest rates. December 11: U.S. government funding runs out. End of January 2027: nine Bitcoin developers plan to publish designs for new signatures, the math that locks coins.",
  sources: [
    { label: "CoinGecko API — Dec 7, 2026, 02:59 UTC (late Dec 6 in New York): Bitcoin $47,204; 24-hour range $43,426–$47,139; down 21.2% over 7 days, 22.4% over 14 days and 37.9% over 30 days; 62.6% below the all-time high of $126,080 (Oct 6, 2025); market value $950 billion", url: "https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false" },
    { label: "CoinGecko API — daily prices at 00:00 UTC: Nov 23 $61,172 · Nov 30 $59,963 (−2.0% on the week, an eighth weekly loss) · Dec 1 $59,552 · Dec 2 $59,633 · Dec 3 $58,890 · Dec 4 $52,886 · Dec 5 $45,365 · Dec 6 $43,042 · Dec 7 $46,403 (weekly close, −22.6% from the Nov 30 open, a ninth weekly loss)", url: "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=16&interval=daily" },
    { label: "CoinGecko API — hourly prices: $52,441 at 12:00 UTC Dec 3; $48,711 at 21:00 UTC Dec 4; hourly low $41,334 at 13:00 UTC Dec 5; $46,747 at 21:00 UTC Dec 6", url: "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=6" },
    { label: "CoinDesk — Dec 5 (updated Dec 6): Bitcoin rebounds to about $44,600 from a low of about $41,400, down roughly 25% on the week; more than $4.48 billion of crypto positions liquidated in 24 hours, $3.66 billion of them bets on rising prices (CoinGlass); Standard Chartered cuts its year-end Bitcoin target to $60,000 from $100,000", url: "https://www.coindesk.com/markets/2026/12/05/bitcoin-rebounds-to-usd44-600-as-openai-anthropic-downplay-encryption-threat" },
    { label: "CoinDesk — Dec 4 (updated Dec 5): Bitcoin falls from near $47,500 to about $41,700 in roughly half an hour late Friday; net futures selling of about $8.3 billion since Thursday morning against $349 million in the spot market (CoinGlass); Nasdaq Composite −2.4% on Friday; Fear & Greed Index at 8", url: "https://www.coindesk.com/business/2026/12/04/bitcoin-falls-below-usd42-000-leaving-leveraged-traders-and-bitcoin-backed-borrowers-exposed" },
    { label: "CoinDesk — Dec 3 (updated Dec 4): Bitcoin falls as low as $50,800 on Thursday, its lowest since August 2024, after the NSA calls for faster adoption of post-quantum cryptography; none of the organizations gave details of the discoveries; Strategy shares down 13% by late morning", url: "https://www.coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk" },
    { label: "TFTC Bitcoin ETF flow tracker (Farside-matched) — Nov 30 −$423.5M · Dec 1 −$314.4M · Dec 2 +$190.2M · Dec 3 −$715.6M · Dec 4 −$535.6M; week −$1,798.9M; updated Dec 4, revisions checked Dec 6", url: "https://www.tftc.io/bitcoin-etf-flows/december-2026" },
    { label: "Alternative.me Crypto Fear & Greed Index — Nov 30 19 · Dec 1 12 · Dec 2 12 · Dec 3 13 · Dec 4 6 · Dec 5 9 · Dec 6 8 · Dec 7 6 ('Extreme Fear')", url: "https://api.alternative.me/fng/?limit=16" },
  ],
};

export const CURATED_MARKET_UPDATES = [
  {
    label: "PROTOCOL • DEC 5",
    title: "U.S. Encryption Warning Never Names Bitcoin; Developers Pledge New Signatures by January",
    plain: "A U.S. encryption warning frightened Bitcoin holders, but no attack on Bitcoin is known, and its developers aim to draft an upgrade plan by January.",
    detail: "Every Bitcoin is locked by a digital signature, a piece of math that proves who may spend it. On December 2 the National Security Agency, the U.S. code-making and code-breaking agency, told government networks to switch sooner to newer encryption. U.S. agencies said artificial-intelligence companies had privately reported discoveries, but that these pose no 'immediate and widespread threat'. They named neither Bitcoin nor the affected math. On December 5 Anthropic and OpenAI, two of those companies, said the weaknesses 'aren't an immediate threat to the public'. On December 3 nine Bitcoin developers called new signatures their 'top priority' and said they intend to draft designs by the end of January 2027. They wrote: 'We are not aware of any concrete attacks.' Any change must win broad agreement from the people who run Bitcoin software. Be wary of anyone urging you to move coins to a 'quantum-safe' wallet.",
    wouldChange: "A published attack against Bitcoin's signature math, or the government naming it, would make this urgent; draft designs arriving by January 31 would keep the fix on schedule.",
    statusTone: "active",
    asOf: "DEC 5, 2026",
    sources: [
      { label: "Anthropic — 'Joint statement from Anthropic and OpenAI on recent advances in cryptography', December 5, 2026: researchers at both companies, testing unreleased models, separately found weaknesses in some cryptography that protects the internet; 'The weaknesses are in the underlying mathematics and have always existed'; the findings 'do not affect NIST's post-quantum standards and they aren't an immediate threat to the public'; reported to the U.S. government, methods not published; no mention of Bitcoin or elliptic curves", url: "https://www.anthropic.com/news/joint-statement-cryptography" },
      { label: "Delving Bitcoin — 'Joint statement on post-quantum signature prioritization', posted by Pieter Wuille, December 3, 2026; signed as individuals by Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille and Tim Ruffing: 'We are making the availability of post-quantum signatures in Bitcoin our top priority'; 'We intend to draft a set of proposals by the end of January 2027'; 'We are not aware of any concrete attacks, and have no non-public information, but feel the time to act is now'", url: "https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166" },
      { label: "CoinDesk — Dec 3: on Wednesday Dec 2 the NSA urged operators of sensitive government networks to move faster to quantum-resistant cryptography and said AI companies had privately reported findings; a joint statement from ONCD, NSA and CISA said the findings pose no 'immediate and widespread threat'; officials did not identify the discoveries, the companies or the affected methods; Bitcoin is not named; Bitcoin signs transactions with the secp256k1 elliptic curve. The article links the NSA press release and the joint statement on nsa.gov, which refused automated fetches on Dec 6", url: "https://www.coindesk.com/tech/2026/12/03/u-s-says-ai-discoveries-affect-cryptography-in-use-is-bitcoin-s-math-at-risk" },
      { label: "Bitcoin Magazine — Dec 3: nine developers plan a post-quantum signature scheme, its integration into Bitcoin Script and at least one new output type; existing proposals BIP-360 and BIP-361 remain drafts; Murch: not aware of post-quantum concerns for seed phrases; adoption 'will depend on Bitcoin's users like any other proposal'", url: "https://bitcoinmagazine.com/news/bitcoin-developers-post-quantum-signatures" },
      { label: "CoinDesk — Dec 3 (updated Dec 4): CoinShares' James Butterfill: 'no demonstrated attack that compromises Bitcoin'; Coinbase's Yehuda Lindell: 'This is not a panic moment'; the UK's NCSC says its advice 'remains unchanged'; Bitcoin has no set date for quantum protection", url: "https://www.coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk" },
    ],
  },
  {
    label: "CORPORATE TREASURY • DEC 4",
    title: "Corporate Holders Under Strain: Strategy 37% Below Cost; Trump Media Borrows Against Coins",
    plain: "Big Bitcoin-holding companies are under strain, and one, Trump Media, has borrowed against its coins, which raises the risk of forced sales.",
    detail: "Companies that hold Bitcoin matter because a forced seller pushes the price down. Strategy, the biggest corporate holder, bought 1,195 coins in the week to November 29, nearly three days of worldwide new supply. It holds 852,500 at an average cost of $75,424, so at $47,200 they are worth about 37% less than it paid. Its last two weekly filings report no sales. MSCI, whose stock lists many funds copy, dropped Strategy after November 30. Trump Media, a smaller holder, repaid $883.5 million of debt that day, partly with $450 million of new loans secured by its Bitcoin. If the price falls far enough, such lenders demand more coins or cash, called a margin call. Reuters, a news agency, reported one on December 4. That day Metaplanet, a Japanese corporate holder, said it may sell about 15% of its coins. Strategy's next filing is due December 7.",
    wouldChange: "A Strategy filing showing a coin sale, or Trump Media or Metaplanet selling coins, would confirm forced selling has begun; purchases made during the fall would argue against it.",
    statusTone: "active",
    asOf: "DEC 4, 2026",
    sources: [
      { label: "SEC EDGAR — Strategy Form 8-K filed November 30, 2026 (period Nov 23–29): 1,195 BTC bought for $71.5M at $59,842 average ($22.8M from MSTR share sales, $48.7M from USD Cash); holdings 852,500 BTC at $75,424 average, $64.30B aggregate cost; 2,316,243 STRC preferred shares repurchased for $227.1M; USD Reserve $3.71B, USD Cash $810.6M; no bitcoin sales reported. No later 8-K on EDGAR at 03:00 UTC Dec 7", url: "https://www.sec.gov/Archives/edgar/data/1050446/000119312526480940/mstr-20261130.htm" },
      { label: "SEC EDGAR — Strategy Form 8-K filed November 23, 2026 (period Nov 16–22): 457 BTC bought for $29.6M at $64,898 average; holdings 851,305 BTC; preferred-share repurchase program raised from $3.0B to $4.0B; up to $1.0B moved from the USD Reserve to USD Cash, leaving $3.73B and $1.09B", url: "https://www.sec.gov/Archives/edgar/data/1050446/000119312526470961/mstr-20261123.htm" },
      { label: "SEC EDGAR — Trump Media & Technology Group Form 8-K filed December 2, 2026: holders of all outstanding 0.00% convertible notes required repurchase; $883,505,000 deposited Nov 30; new loans of $450M drawn Nov 30, $250M from Coinbase Credit (federal funds upper bound plus 1.50%, 70% initial loan-to-value, funded with a put/call collar, matures Sept 27, 2027) and $200M from Blockchain.com (8.15%, 74% initial loan-to-value, with margin-call levels), both collateralized by bitcoin", url: "https://www.sec.gov/Archives/edgar/data/1849635/000143774926038691/djt20261201_8k.htm" },
      { label: "SEC EDGAR — Trump Media press release, November 30, 2026 (Exhibit 99.1 to Form 8-K/A): about $450 million of new bitcoin-secured financing; the balance paid with cash on hand, 'including cash generated from the proceeds of the sale of bitcoin-related securities'; interim CEO Kevin McGurn: the company 'will actively seek opportunities to convert unencumbered bitcoin to cash to fund business operations'", url: "https://www.sec.gov/Archives/edgar/data/1849635/000143774926038509/ex_1052565.htm" },
      { label: "CoinDesk — Dec 4 (updated Dec 5): Reuters reported that Trump Media received a margin call on its $200 million Blockchain.com loan and transferred $25 million to cover it; Arkham data show a Trump Media-labeled wallet sending 481 BTC on Thursday and 425.5 BTC late Friday to one unlabeled address; Metaplanet said it may sell about 15% of its coins, roughly 6,600 BTC, and dropped its target of 100,000 BTC by year-end", url: "https://www.coindesk.com/business/2026/12/04/bitcoin-falls-below-usd42-000-leaving-leveraged-traders-and-bitcoin-backed-borrowers-exposed" },
      { label: "MSCI — 'MSCI announces final impact list of the non-operating companies methodology', November 11, 2026: changes implemented as part of the November 2026 Index Review, effective as of the close of November 30", url: "https://app2.msci.com/webapp/index_ann/DocGet?pub_key=mRYGl6UqEfM%3D&lang=en&format=html" },
      { label: "Bitcoin.com News — Dec 2: MSCI dropped Strategy from its global benchmarks on Nov 30; Strategy shares closed at $79.55 on Nov 30 and $85.39 on Dec 1 (+7.3%), the first session outside the indexes", url: "https://news.bitcoin.com/market-updates/mstr-jumps-7-outside-msci-saylor-strategy-180000-btc-miners/" },
    ],
  },
  {
    label: "MACRO • DEC 4",
    title: "A Quarter-Point Rate Rise on December 9 Is Very Likely After Firm Inflation",
    plain: "The U.S. central bank is very likely to raise interest rates on December 9, which weighs on Bitcoin because Bitcoin pays no interest.",
    detail: "Bitcoin pays no interest, so higher rates work against it. On November 25 the government reported that prices rose 0.3% in October on the measure the Federal Reserve, the U.S. central bank, watches most. Leaving out food and energy they also rose 0.3%, as forecasters expected. Over twelve months the measure rose 3.8%, nearly double the central bank's 2% goal. Traders in interest-rate contracts now put a quarter-point rise on December 9 at about 97 chances in 100, up from about 90 two weeks ago. That would lift the key rate to a range of 4% to 4.25%. A half-point rise is no longer expected. The government's 10-year borrowing rate rose to 5.08% on December 3 from 4.92% on November 20. November's consumer-price report follows on December 10.",
    wouldChange: "A decision to hold rates on December 9, or officials signalling a pause, would soften this read; a half-point rise would harden it.",
    statusTone: "active",
    asOf: "DEC 4, 2026",
    sources: [
      { label: "Bureau of Economic Analysis — Personal Income and Outlays, October 2026 (released Nov 25, 8:30 a.m.): PCE price index +0.3% on the month and +3.8% from a year earlier; excluding food and energy +0.3% and +3.3%; September revised to +0.5% and +0.3% on the month", url: "https://www.bea.gov/news/2026/personal-income-and-outlays-october-2026" },
      { label: "CentralBank.watch — fed funds futures, page updated Dec 4: 97.2% odds of a 25 basis point rise on Dec 9 (current range 3.75%–4.00%), 2.8% hold; a further move 73.2% priced for the Jan 27, 2027 meeting", url: "https://centralbank.watch/federal-reserve/" },
      { label: "U.S. Treasury — daily par yield curve (2y / 10y / 30y): Nov 20 4.63/4.92/5.31 · Nov 25 4.61/4.85/5.24 · Nov 30 4.74/4.93/5.31 · Dec 1 4.84/5.06/5.41 · Dec 2 4.86/5.07/5.42 · Dec 3 4.86/5.08/5.42", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202612" },
      { label: "Federal Reserve — FOMC calendar: December 8–9, 2026 meeting (with projections); first 2027 meeting January 26–27. BLS: November CPI Dec 10", url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm" },
    ],
  },
  {
    label: "ETFs • DEC 4",
    title: "Record Withdrawals From U.S. Bitcoin Funds as a Swiss Fund Opens",
    plain: "Investors pulled a record $6.2 billion from U.S. Bitcoin funds in November, removing a big buyer, even as Switzerland's first such fund opened.",
    detail: "Bitcoin funds traded on the stock market let people own Bitcoin without holding coins. When investors withdraw, a fund must sell coins. About $6.2 billion left the U.S. funds in November, the most in any month since they opened in January 2024. The previous record was about $4.5 billion in June. Another $1.8 billion left in the week to December 4, the second-largest weekly withdrawal on record. The fund run by BlackRock, the biggest fund manager, accounted for about 85% of that. Since launch the funds have still taken in about $49.5 billion more than they have paid out. New doors keep opening. Switzerland's first Bitcoin fund for ordinary savers began trading in Zurich on November 26. The Moscow Exchange, Russia's main stock market, planned to start Bitcoin trading on December 1. We found no reliable figures yet for money entering either.",
    wouldChange: "Two weeks in a row of money returning to the U.S. funds would say the withdrawals are ending; another week above $1 billion out would say they are not.",
    statusTone: "active",
    asOf: "DEC 4, 2026",
    sources: [
      { label: "TFTC Bitcoin ETF flow tracker (Farside-matched) — December 2026: Dec 1 −$314.4M (IBIT −$398.4M) · Dec 2 +$190.2M (IBIT +$221.5M) · Dec 3 −$715.6M (IBIT −$420.4M) · Dec 4 −$535.6M (IBIT −$528.4M); updated Dec 4, revisions checked Dec 6", url: "https://www.tftc.io/bitcoin-etf-flows/december-2026" },
      { label: "TFTC Bitcoin ETF flow tracker (Farside-matched) — November 2026: Nov 23 −$569.7M · Nov 24 −$231.6M · Nov 25 −$453.1M · Nov 27 −$389.0M (week −$1,643.4M) · Nov 30 −$423.5M (IBIT −$410.0M); month −$6.2B over 20 trading days", url: "https://www.tftc.io/bitcoin-etf-flows/november-2026" },
      { label: "crypto.news — Dec 5 (Farside data): $1.80B left U.S. spot Bitcoin ETFs in the week ended Dec 4; BlackRock's IBIT −$1.54B, about 85%; about $6.2B left in November; cumulative net inflows since launch $49.47B", url: "https://crypto.news/bitcoin-etf-outflows-december-4-2026/" },
      { label: "Cointelegraph — Nov 23 (SoSoValue data), the ranking baseline: record weekly outflow $2.61B (week ended Feb 28, 2025); the week ended Nov 20 ($1.79B) ranked third, about $2M behind the week ended June 26, 2026. The week ended Dec 4 ($1,798.9M) exceeds both, so it ranks second; June 2026 (−$4.51B) was the prior record month", url: "https://cointelegraph.com/markets/bitcoin-etfs-third-largest-weekly-outflows-1-8-billion" },
      { label: "SIX Swiss Exchange — media release, November 26, 2026: SIX welcomes the listing of the BIT Asset Management Bitcoin Fund ETF (BBIT), 'Switzerland's first spot Bitcoin ETF'; trades in CHF and USD; issuer Pernet von Ballmoos AG; tracks the SIX Reference Rate Bitcoin Index", url: "https://www.six-group.com/en/newsroom/media-releases/2026/20261126-bit-etf-issuer.html" },
      { label: "Izvestia — Oct 31, 2026: the Moscow Exchange planned trading in Bitcoin, Ethereum and USDT from December 1. Reports that trading began were found only in secondary outlets on Dec 6 and are not relied on here", url: "https://iz.ru/en/node/2194300" },
    ],
  },
];

// rss2json proxies RSS to JSON. CoinDesk + Cointelegraph BTC tag + Bitcoin Magazine.
export const NEWS_FEEDS = [
  { url: "https://cointelegraph.com/rss/tag/bitcoin", source: "Cointelegraph", btcOnly: true },
  { url: "https://www.coindesk.com/arc/outboundfeeds/rss/", source: "CoinDesk", btcOnly: false },
  { url: "https://bitcoinmagazine.com/.rss/full/", source: "Bitcoin Magazine", btcOnly: true },
];

// Fallback news — used only if live RSS fetch fails. Curated for the "Latest" section (~last 48h).
// `important: true` stars the headline.
export const FALLBACK_NEWS = [
  { date: "Dec 5", title: "Bitcoin falls to about $41,300, its lowest since early 2024, then steadies near $44,600; about $4.5 billion of borrowed-money bets are force-closed in a day", source: "CoinDesk", tag: "MARKETS", important: true },
  { date: "Dec 5", title: "Anthropic and OpenAI, two artificial-intelligence companies, say the encryption weaknesses they reported to the U.S. government 'aren't an immediate threat to the public'", source: "Anthropic", tag: "PROTOCOL", important: true },
  { date: "Dec 6", title: "Bitcoin recovers to about $47,200, still about 23% lower on the week and about 63% below its October 2025 record; the Federal Reserve decides on interest rates Wednesday", source: "CoinGecko", tag: "MARKETS" },
  { date: "Dec 4", title: "U.S. Bitcoin funds lose $1.8 billion in a week, the second-largest weekly withdrawal on record, after a record $6.2 billion left in November", source: "Farside Investors", tag: "ETFs" },
];
