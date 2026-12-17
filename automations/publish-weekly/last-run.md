# publish-weekly — last run

**2026-12-14 (Mon) 12:02 UTC / 07:02 ET — scheduled run (`btc-publish-weekly`, started about 06:08 ET). Published.**

- Pushed: **yes** — commit `4ad62eb` on `master`, `Weekly refresh (Dec 14): bitcoin steadies near $47,000, ending nine losing weeks; thesis 0.45, Brier 0.19 over 68`.
- Deploy: pages.yml run 49281359187 — https://github.com/jakeperc/btc-live-dashboard/actions/runs/49281359187 — **success**.
- Site: `HTTP 200`, `Last-Modified: Mon, 14 Dec 2026 12:01:29 GMT`.
- Gates:
  - preflight clean (`master` at 65f671e, level with origin; only last week's record modified)
  - `npm run build` exit 0 (build stamp 2026-12-14T12:00:37Z; no `llms:` warnings in the build tail)
  - `npm test` exit 0 (schema clean on 10 modules; 32 + 17 passed; check:llms clean)
  - `check:plain -- --verify` exit 1 (structural 0, hard 0, soft 21; 90 cards, no numeric drift)

## Refresh report
| agent | run type | result |
|---|---|---|
| fallbacks | skipped (27.9 d of 30) | — |
| adoption | cadence (Sonnet 5.5) | `COMPANY_HOLDINGS`: one row. Strategy 850,849 → 853,000 BTC (8-K filed Dec 7, week to Dec 6; 500 BTC bought, no sales); status line refreshed. 90 rows, order unchanged. `COUNTRY_HOLDINGS`, `ADOPTION_INDEX_TOP20`, `ADOPTION_DATA` not due. |
| market-news | cadence (Fable) | All five themes kept and refined, none replaced. 1: Bitcoin steadies near $47,000 and ends a nine-week losing run (weekly close $47,577, up 2.5%). 2: report says the encryption weakness needs no quantum computer; developers post a first design. 3: Strategy buys 500 coins and reports no sales. 4: Fed raises a quarter point to 4%–4.25% and pencils in two more rises for 2027. 5: $570.8M returns to U.S. Bitcoin funds after six weeks of withdrawals. `HISTORICAL_HIGHLIGHTS` 14 → 14 (8 added, 8 removed to hold the cap). `FALLBACK_NEWS` all 4 replaced. |
| headlines-archive | cadence (Sonnet 5.5) | `SIX_MONTH_HIGHLIGHTS` exactly 10, window Jun 14 – Nov 16. Eight kept and re-verified; the Oct 29 Strategy item corrected against its 8-K (first sale was 1,395 BTC in Q2, so the "32 coins on June 1" clause was removed); the Jun 12 SpaceX item dropped (outside the window); the Oct 28 Fed hold (10–2) added. No price claim above `FALLBACK_ATH`. |
| deep-analysis | cadence (pinned `claude-fable-5-1`) | Gate opened. Thesis "Scare, Not Break; the Sellers Are Now Bitcoin's Own" **0.55 → 0.45** after the first positive fund-flow week in seven. Regime: reinforcing. Watch list (6): fund flows positive week ending Dec 18 (0.40); Strategy purchase in the Dec 14 or Dec 21 filing (0.85); a top-ten holder files a coin sale by Jan 29 (0.70); Friday close above $60,000 by Jan 29 (0.35, was 0.25); developers' draft proposals by Jan 31 (0.65); new: Fed raises on Jan 27 (0.85). New contrarian take at 0.30 (the calm is a pause; a Friday close below $41,000 by Jan 29). |
| forecast-ledger | with deep-analysis | Five rows scored: Fed raises Dec 9 at 0.95, happened (0.0025); a half-point rise at 0.05, did not happen (0.0025); fund flows positive week ending Dec 11 at 0.15, happened (0.7225, ties the ledger's worst); Strategy purchase at 0.70, happened (0.09); Strategy coin sale by Dec 7 at 0.35, did not happen (0.1225). **68 resolved, aggregate 0.19, last-20 0.17**, 14 open. |
| analyst memory | with deep-analysis | 20 files updated, none archived. 262,693 → 292,037 bytes (cap 300,000). `editorial-lessons.md` untouched. |
| plain-language | event (pinned `claude-opus-5-5`) | Two passes, 21 fields and about 225 words (18 in `deep-analysis.js`, 3 in `forecast-ledger.js`). `market-news.js`, `adoption.js` and `headlines.js` left as written. Reported that it did not read the memory directory or the artifacts file. No glossary additions (proposals only, in `drafter-notes.md`). |

Manifest: adoption, market-news, headlines-archive, deep-analysis and plain-language set to 2026-12-14T12:00:42Z; fallbacks kept at Nov 16. `index.html` meta not touched.

### Readability
- Cold-read test (context-free reader): 14 of 16 cards matched the Editor's intended answers. Two failed and went back to the Editor once: the Strategy watch row ("buyer of last resort" never explained) and the contrarian take (gave a confirming test but not what would change the author's mind). Both were reworded. The cold-read was not re-run after the fixes.
- Substantive cuts by the Editor:
  - "This week added seriousness without size." from cross-current 3.
  - "and said it may need no quantum computer" from the contrarian take (to stay under 150 words; the point remains in the main body and cross-current 3).
  - "to catch it" from the contrarian take.
- Edit volume (Nov 23 → Dec 6 → Dec 7 → Dec 14): 160 → 30 → 255 → 225 words. It has not fallen across the last runs that carried deep-analysis prose. Most of it is analysis jargon in cross-currents and watch-row signals, so the deep-analysis writer prompt is the place to fix it, not the Editor.

## For the owner
- **Memory is 8 KB from its cap.** The analyst memory is 292,037 of 300,000 bytes. The next-run briefing tells the analyst to condense before writing; a `/consolidate-deep-analysis` run before next Monday would be safer.
- **Conflicting counts in rendered text.** The Strategy watch row says its buying was under-rated "fourteen times in sixteen"; the ledger's corporate line says "fourteen of seventeen". Neither the Editor nor the Publisher may change a figure. It is in `drafter-notes.md`.
- **Adoption edited below its 1% gate.** Strategy's 0.25% change was written anyway so the count matches the Dec 7 8-K across tabs. `YARDSTICKS` in `fallbacks.js` still holds the Nov 15 figure (850,849, shown as "about 850,000 coins"); fallbacks is due next Monday.
- **Strategy's Dec 14 filing was not on EDGAR at about 11:40 UTC.** The purchase row (0.85) scores on it next run.
- **Aggregator figures not applied.** bitcointreasuries.net lists Strive at 44,210 BTC (stored 43,452) and Twenty One Capital at 44,035 (stored 43,514); no primary filing was found. If both are right the two rows swap order.
- **Weakly sourced archive figure.** The Oct 29 Binance item says about $3B frozen; the better sources say about $2.5B. Not edited this run.
- **Secondary sourcing.** The Dec 7 New York Times encryption report could not be fetched; the card cites it through The Block and Decrypt and says so. The stopgap bill's March 19 date is from press; the signing was not confirmed.
- **No odds key.** The cold-read reader noted that watch-row probabilities and "coin flip, leaning no" appear without a stated scale. That needs a line from a writer or the page, not the Editor.
- **Glossary proposals pending** (need sourced URLs): IBIT, NIST, ASIC, OCC, FTX, IOU, BIP, plus last week's list.
- **Model note.** The orchestrator spawned market-news with `model: fable`, which in this session resolves to the session's Fable model, not necessarily the Fable 5.1 named in the playbook.
