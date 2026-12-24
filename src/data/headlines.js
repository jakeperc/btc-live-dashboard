// Headlines archive — owner: /refresh-headlines-archive (monthly).
// Do not Read src/BitcoinDashboard.jsx to edit these — edit this file instead.
//
// HISTORICAL_HIGHLIGHTS — important stories from ~2 days to 4 weeks ago.
//   Populates "Important Headlines • Past 4 Weeks" section.
// SIX_MONTH_HIGHLIGHTS — top 10 highest-impact stories from ~past 6 months.
//   Older than the 4-week cutoff so they don't overlap HISTORICAL_HIGHLIGHTS.

export const HISTORICAL_HIGHLIGHTS = [
  { date: "Dec 23", title: "U.S. prices rose 3.8% in the year to November by the measure the Federal Reserve watches most; Bitcoin slips to about $46,100, then recovers", source: "Bureau of Economic Analysis", tag: "MACRO", important: true },
  { date: "Dec 22", title: "Anthropic publishes a review of developers' plan for stronger Bitcoin locks; Bitcoin jumps about 5% in two hours, though the review does not address the reported encryption weakness", source: "CoinDesk", tag: "PROTOCOL", important: true },
  { date: "Dec 22", title: "Leaders of two House committees urge banks and other financial firms to move to newer encryption; their letter names neither Bitcoin nor a deadline", source: "House Financial Services Committee", tag: "REGULATION", important: true },
  { date: "Dec 21", title: "Strategy reports buying 1,500 Bitcoin at about $45,551 each and selling none; it holds 855,000. South Korea's Bitmax says it will sell all 551.5 of its coins", source: "SEC EDGAR", tag: "CORPORATE", important: true },
  { date: "Dec 20", title: "Bitcoin ends the week about 2.4% lower near $46,400 after dipping to about $42,500 on December 16; the December 5 low of about $41,300 holds", source: "CoinGecko", tag: "MARKETS", important: true },
  { date: "Dec 20", title: "The Senate confirms two new commissioners each for the SEC and the CFTC, the two U.S. agencies that oversee crypto markets, then adjourns until 2027", source: "CoinDesk", tag: "REGULATION", important: true },
  { date: "Dec 18", title: "U.S. Bitcoin funds lose about $902 million in a week, more than the $571 million that returned the week before; six trading days of withdrawals end with a small return", source: "TFTC", tag: "ETFs", important: true },
  { date: "Dec 17", title: "Bitcoin developers post Waystone, a revised plan for addresses locked with stronger math; it drops a disputed off-switch and sets no date", source: "Delving Bitcoin", tag: "PROTOCOL", important: true },
  { date: "Dec 17", title: "Block, the company behind Cash App, agrees to a $964 million penalty after U.S. prosecutors charge it with weak checks against money laundering, including in Bitcoin transfers", source: "Cointelegraph", tag: "REGULATION", important: true },
  { date: "Dec 9", title: "The Federal Reserve raises its interest rate a quarter point to a range of 4% to 4.25% and forecasts two more rises in 2027; a day later November consumer prices show a 3.7% yearly rise", source: "Federal Reserve", tag: "FED", important: true },
  { date: "Dec 7", title: "The New York Times reports that Anthropic and OpenAI found a 'serious mathematical attack' on elliptic curves, the math behind Bitcoin's signatures; how bad it is and which curves it affects are not known", source: "The Block", tag: "PROTOCOL", important: true },
  { date: "Dec 5", title: "Bitcoin falls to about $41,300, its lowest since early 2024, after a U.S. encryption warning; it ends a ninth losing week in a row about 23% lower and 63% below its record", source: "CoinDesk", tag: "MARKETS", important: true },
  { date: "Dec 4", title: "Trump Media is reported to face a demand for more collateral on a $200 million loan secured by its Bitcoin; Japan's Metaplanet says it may sell about 15% of its coins", source: "CoinDesk", tag: "CORPORATE", important: true },
  { date: "Dec 2", title: "The National Security Agency urges government networks to move faster to newer encryption after artificial-intelligence companies report discoveries; it names neither Bitcoin nor the affected math", source: "CoinDesk", tag: "PROTOCOL", important: true },
];

export const SIX_MONTH_HIGHLIGHTS = [
  { date: "Nov 4", title: "Democrats win both houses of Congress in the midterm elections, with 54 Senate seats and a 228–139 House lead by early the next morning, with some races still open", source: "WPXI", tag: "REGULATION", important: true },
  { date: "Oct 29", title: "Thieves take about $6.3 billion from Binance, the biggest crypto theft on record; about $3 billion is frozen, and analysts link the attack to North Korea", source: "Al Jazeera", tag: "EXCHANGE", important: true },
  { date: "Oct 29", title: "Strategy, the leading Bitcoin-holding company, reports it sold 5,552 Bitcoin in the quarter and 6,947 this year to pay dividends", source: "SEC EDGAR", tag: "CORPORATE", important: true },
  { date: "Oct 28", title: "The Federal Reserve holds its key rate at 3.75%–4% in a 10–2 vote; two officials wanted another quarter-point rise, a sign the next move could be up", source: "Federal Reserve", tag: "FED", important: true },
  { date: "Oct 21", title: "The OCC, which supervises national banks, finishes its rules for stablecoins, digital tokens pegged to the dollar; they take effect January 18, 2027", source: "OCC", tag: "REGULATION", important: true },
  { date: "Sep 21", title: "Bitcoin tops $87,000, its highest since January, as U.S. Bitcoin funds take in $999 million in one day, the most since October 2025", source: "SoSoValue", tag: "ETFs", important: true },
  { date: "Sep 16", title: "The Federal Reserve, the U.S. central bank, raises its key rate a quarter point to 3.75%–4% under chair Kevin Warsh, the first rise since 2023, in a unanimous 12–0 vote", source: "Federal Reserve", tag: "FED", important: true },
  { date: "Sep 15", title: "The Senate blocks the CLARITY Act, the crypto market rulebook, 49–50 on a vote that needed 60; every yes vote came from a Republican", source: "U.S. Senate", tag: "REGULATION", important: true },
  { date: "Aug 19", title: "The U.S. Treasury says it will at least double its largest purchases of its own bonds to $4 billion; Bitcoin jumps back to $70,000 as over $1 billion of borrowed-money bets against it are force-closed", source: "U.S. Treasury; Bitcoin.com News", tag: "PRICE", important: true },
  { date: "Aug 18", title: "The SEC, the U.S. market regulator, proposes new rules for selling crypto tokens to the public, letting projects raise up to $75 million a year without full registration", source: "SEC", tag: "REGULATION", important: true },];
