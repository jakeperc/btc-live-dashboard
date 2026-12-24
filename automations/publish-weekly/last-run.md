# publish-weekly — last run

**2026-12-21 (Mon) 12:07 UTC / 07:07 ET — scheduled run (`btc-publish-weekly`, started about 06:08 ET). Published.**

- Pushed: **yes** — commit `f6594a7` on `master`, `Weekly refresh (Dec 21): bitcoin ends the week about 2% lower while u.s. stocks rally; thesis 0.45, Brier 0.18 over 72`.
- Deploy: pages.yml run 50796780080 — https://github.com/jakeperc/btc-live-dashboard/actions/runs/50796780080 — **success**.
- Site: `HTTP 200`, `Last-Modified: Mon, 21 Dec 2026 12:06:32 GMT`.
- Gates:
  - preflight clean (`master` at bb903c4, only Thursday's record modified; already up to date with origin)
  - `npm run build` exit 0 (build stamp 2026-12-21T12:05:30Z; no `llms:` warnings in the build tail; `llms.txt` data as of 2026-12-21)
  - `npm test` exit 0 (32 + 17 + 10 passed; check:llms clean)
  - `check:plain -- --verify` exit 1 (structural 0, hard 0, soft 20; 94 cards, no numeric drift)

## Refresh report
| agent | run type | result |
|---|---|---|
| fallbacks | skipped (4.0 d of 30) | — |
| adoption | cadence (Sonnet 5.5) | Polled, **no edits**. `COMPANY_HOLDINGS`: Strategy's 853,500 confirmed by the Dec 14 8-K; no newer 8-K on EDGAR at run time. `COUNTRY_HOLDINGS` polled as a precaution, no edits. `ADOPTION_INDEX_TOP20`, `ADOPTION_DATA` not due. Several rows differ from the aggregator and could not be checked against a primary source; listed under "For the owner". |
| market-news | cadence (Fable) | Four themes refined, one kept, none replaced. 1: Bitcoin down about 2.4% in the week to Dec 20, about $45,100 on Dec 21, while the Nasdaq 100 rose almost 6%. 2: Waystone, the developers' revised design (Dec 17); still no word on whether Bitcoin's curve is affected. 3: Strategy card kept byte-identical (the Dec 21 8-K was not yet filed). 4: European Central Bank and Bank of Japan raise rates; January Fed rise at about 83 in 100. 5: $902.3M left U.S. Bitcoin funds in the week to Dec 18. `HISTORICAL_HIGHLIGHTS` 14 → 14 (6 added, 6 removed to hold the cap). `FALLBACK_NEWS` all 4 replaced. |
| headlines-archive | skipped (7.0 d of 25) | — |
| deep-analysis | cadence (pinned deep-analyst) | Gate opened. Thesis **held at 0.45**. Four watch rows scored: Strategy purchase (85%) happened; fund-flow week positive (40%) did not; Trump Media sale by Dec 15 (40%) did not; Senate cloture on the crypto bill (10%) did not. `FORECAST_LEDGER` regenerated: 68 → 72 resolved, Brier 0.19 → 0.18 (rolling 20: 0.17). New rows: fund flows in the week ending Dec 24 (0.30), Strategy purchase by Dec 28 (0.85). Moved: top-ten holder sale by Jan 29 0.70 → 0.65; developers' drafts by Jan 31 0.65 → 0.70. New contrarian take (January catch-up) at 0.25. Memory 297,688 bytes of the 300,000 cap; `actors/trump-media.md` moved to `memory-archive/`. |
| plain-language | event (pinned `claude-opus-5-5`) | 16 fields, about 201 words: 11 in `deep-analysis.js`, 2 in `market-news.js`, 3 in `forecast-ledger.js`. `headlines.js` left as written. Reported that it did not read the memory directory or the artifacts file. No glossary additions. |

Manifest: adoption, market-news, deep-analysis and plain-language set to 2026-12-21T12:05:35Z; fallbacks kept at Dec 17, headlines-archive at Dec 14. `index.html` meta not touched.

### Readability
- Cold-read test (context-free reader): every card answered on all three questions, but three sentences lost the reader and went back to the Editor once: what "close to a coin flip, leaning no" rates (now "the chance all three hold together"); Strategy's $365 million not adding up (now "$34 million went to cash, and the rest bought the coins"); "bars Bitcoin's current curve on its own" (now "allows Bitcoin's current curve only alongside a new option").
- Substantive cuts by the Editor: the 853,500 / $75,392 / 40% clause in `body[2]` (still on the Strategy card); "the two forces behind the fall are still there" and "The Senate has left with no crypto law" in `body[4]`; "a calendar argument failed in November" in the contrarian body; "The migration is starting before the standard" in `crossCurrents[2].plain`.
- Editor changes of substance worth a look: `crossCurrents[2].plain` said exchanges moved "millions of coins"; it now says "hundreds of thousands" (the source shows Binance moving about 506,000). `resolved[1].lesson` no longer says $902 million left "on six trading days in a row"; the six-day run spans two weeks.
- Edit volume on Mondays (Dec 7 → Dec 14 → Dec 21): about 135 → 170 → 201 words. **It is not falling.** The same kind of leak from the analyst's private shorthand returns each week in `deep-analysis.js` ("both kinds of buyer", "either channel", "the count", "the two forces"). That points at the deep-analysis writer prompt, not at the Editor.

## For the owner
- **Strategy's Dec 21 8-K** was not on EDGAR at about 06:40 ET. The corporate card and the 853,500 figure are a week old until Thursday's run picks it up.
- **Adoption rows that differ from bitcointreasuries.net and were left alone** (no primary source reached): MARA 34,012 stored vs 20,415; Trump Media 12,062 vs 15,649 (press reports say far fewer); Bhutan 3,704 vs 518; Bullish 24,300 vs 22,000; CleanSpark 13,530 (matches its Nov 24 8-K) vs 7,543; El Salvador 7,681 vs about 7,870 (would pass the 1% gate; the Bitcoin Office page showed no balance). MARA, Trump Media and Bhutan are large gaps and worth a hand check.
- **Secondary-source facts on the page:** the European Central Bank and Bank of Japan decisions (Reuters; the ECB's new rate level is deliberately not stated); the Senate adjournment and 50–47 confirmation vote (CoinDesk; the roll-call list is consistent); "first back-to-back losing year" (CoinDesk, not recomputed); Glassnode figures (via CoinDesk); gold and dollar levels (Kitco). Fund flows come from the TFTC tracker, not Farside directly.
- **Open wording question for the drafter:** the protocol card says the dropped switch would have turned off "the larger curve"; the analysis says "the curve-based locks". One of them should be matched to the source.
- **Two Nasdaq figures:** the Market Pulse card cites the Nasdaq 100 (almost 6%), the Analysis tab the Nasdaq Composite (5.5%), with nothing telling the reader they are different indexes.
- **Memory headroom:** about 2.3 KB under the 300 KB cap; the next deep-analysis run has to condense before it writes.
- Residual soft findings in refresh-owned files: two older read-only ledger `event` fields (`resolved[14]`, `resolved[54]`). The other 18 are in `thesis.js` and `strategy.js`.
