// Headlines archive — owner: /refresh-headlines-archive (monthly).
// Do not Read src/BitcoinDashboard.jsx to edit these — edit this file instead.
//
// HISTORICAL_HIGHLIGHTS — important stories from ~2 days to 4 weeks ago.
//   Populates "Important Headlines • Past 4 Weeks" section.
// SIX_MONTH_HIGHLIGHTS — top 10 highest-impact stories from ~past 6 months.
//   Older than the 4-week cutoff so they don't overlap HISTORICAL_HIGHLIGHTS.

export const HISTORICAL_HIGHLIGHTS = [
  { date: "Dec 5", title: "Bitcoin falls to about $41,300, its lowest since early 2024, after a U.S. encryption warning; it ends a ninth losing week in a row about 23% lower and 63% below its record", source: "CoinDesk", tag: "MARKETS", important: true },
  { date: "Dec 5", title: "Anthropic and OpenAI, two artificial-intelligence companies, say the encryption weaknesses they reported to the U.S. government 'aren't an immediate threat to the public'", source: "Anthropic", tag: "PROTOCOL", important: true },
  { date: "Dec 4", title: "U.S. Bitcoin funds lose $1.8 billion in a week, the second-largest weekly withdrawal on record, after a record $6.2 billion left in November", source: "Farside Investors", tag: "ETFs", important: true },
  { date: "Dec 4", title: "Trump Media is reported to face a demand for more collateral on a $200 million loan secured by its Bitcoin; Japan's Metaplanet says it may sell about 15% of its coins", source: "CoinDesk", tag: "CORPORATE", important: true },
  { date: "Dec 3", title: "Nine Bitcoin developers call new signatures built to resist future code-breaking their top priority and promise draft designs by the end of January; they say they know of no attack", source: "Delving Bitcoin", tag: "PROTOCOL", important: true },
  { date: "Dec 3", title: "The Senate spends the week on judges and agency rules; no vote on the crypto rules bill is scheduled, government funding runs out December 11, and bettors give the bill a 2% chance this year", source: "U.S. Senate", tag: "REGULATION", important: true },
  { date: "Dec 2", title: "The National Security Agency urges government networks to move faster to newer encryption after artificial-intelligence companies report discoveries; it names neither Bitcoin nor the affected math", source: "CoinDesk", tag: "PROTOCOL", important: true },
  { date: "Nov 30", title: "Strategy buys 1,195 Bitcoin for $71.5 million, lifting holdings to 852,500 at an average cost of $75,424; MSCI, whose stock lists many funds copy, drops its shares the same day", source: "SEC EDGAR", tag: "CORPORATE", important: true },
  { date: "Nov 30", title: "Trump Media repays $883.5 million to lenders, partly with $450 million of new loans secured by its Bitcoin", source: "SEC EDGAR", tag: "CORPORATE", important: true },
  { date: "Nov 26", title: "Switzerland's first Bitcoin fund for ordinary savers begins trading on the Zurich stock exchange", source: "SIX Swiss Exchange", tag: "ETFs", important: true },
  { date: "Nov 25", title: "The inflation measure the Federal Reserve watches most rose 0.3% in October and 3.8% over twelve months; traders treat a quarter-point December rate rise as very likely", source: "BEA", tag: "FED", important: true },
  { date: "Nov 21", title: "Bitcoin falls to about $55,100, then its lowest since September 2024, and rebounds above $60,000; $1.79 billion leaves U.S. Bitcoin funds that week", source: "CoinDesk", tag: "MARKETS", important: true },
  { date: "Nov 18", title: "Federal Reserve meeting records show almost all officials expect more rate rises; governor Christopher Waller argues for a half-point December rise, a bet traders drop after stocks slump", source: "Federal Reserve", tag: "FED", important: true },
  { date: "Nov 17", title: "Russia's rule letting ordinary investors buy Bitcoin through licensed firms takes effect, capped at 300,000 rubles a year; thirty firms are registered, but big banks are still preparing", source: "Bank of Russia", tag: "MARKETS", important: true },
];

export const SIX_MONTH_HIGHLIGHTS = [
  { date: "Nov 4", title: "Democrats win both houses of Congress in the midterm elections, with 54 Senate seats and a 228–139 House lead by early the next morning, with some races still open", source: "WPXI", tag: "REGULATION", important: true },
  { date: "Oct 29", title: "Thieves take about $6.3 billion from Binance, the biggest crypto theft on record; about $3 billion is frozen, and analysts link the attack to North Korea", source: "Al Jazeera", tag: "EXCHANGE", important: true },
  { date: "Oct 29", title: "Strategy, the leading Bitcoin-holding company, reports it sold 5,552 Bitcoin in the quarter and 6,947 this year to pay dividends; its first sale, of 32 coins, came June 1", source: "SEC EDGAR", tag: "CORPORATE", important: true },
  { date: "Oct 21", title: "The OCC, which supervises national banks, finishes its rules for stablecoins, digital tokens pegged to the dollar; they take effect January 18, 2027", source: "OCC", tag: "REGULATION", important: true },
  { date: "Sep 21", title: "Bitcoin tops $87,000, its highest since January, as U.S. Bitcoin funds take in $999 million in one day, the most since October 2025", source: "SoSoValue", tag: "ETFs", important: true },
  { date: "Sep 16", title: "The Federal Reserve, the U.S. central bank, raises its key rate a quarter point to 3.75%–4% under chair Kevin Warsh, the first rise since 2023, in a unanimous 12–0 vote", source: "Federal Reserve", tag: "FED", important: true },
  { date: "Sep 15", title: "The Senate blocks the CLARITY Act, the crypto market rulebook, 49–50 on a vote that needed 60; every yes vote came from a Republican", source: "U.S. Senate", tag: "REGULATION", important: true },
  { date: "Aug 19", title: "The U.S. Treasury says it will at least double its largest purchases of its own bonds to $4 billion; Bitcoin jumps back to $70,000 as over $1 billion of borrowed-money bets against it are force-closed", source: "U.S. Treasury; Bitcoin.com News", tag: "PRICE", important: true },
  { date: "Aug 18", title: "The SEC, the U.S. market regulator, proposes new rules for selling crypto tokens to the public, letting projects raise up to $75 million a year without full registration", source: "SEC", tag: "REGULATION", important: true },
  { date: "Jun 12", title: "SpaceX raises about $75 billion in the largest stock-market debut ever; its SEC filing shows it holds 18,712 Bitcoin, bought for $661 million", source: "SEC EDGAR", tag: "CORPORATE", important: true },
];
