# publish-weekly — last run

**2026-12-07 (Mon) 12:05 UTC / 07:05 ET — scheduled run (`btc-publish-weekly`, started about 06:08 ET). Published.**

- Pushed: **yes** — commit `65f671e` on `master`, `Weekly refresh (Dec 7): bitcoin falls to its lowest since early 2024 after a u.s. encryption warning; thesis 0.55, Brier 0.19 over 63`.
- Deploy: pages.yml run 47816207555 — https://github.com/jakeperc/btc-live-dashboard/actions/runs/47816207555 — **success**.
- Site: `HTTP 200`, `Last-Modified: Mon, 07 Dec 2026 12:04:36 GMT`. The served `llms.txt` reads "data as of 2026-12-07", thesis 55%, 63 forecasts scored, Brier 0.19.
- Gates:
  - preflight clean (`master` at 8db8dd8, level with origin; only last week's record modified)
  - `npm run build` exit 0 (build stamp 2026-12-07T12:03:27Z; no `llms:` warnings)
  - `npm test` exit 0 (schema clean on 10 modules; 32 + 17 passed; check:llms clean)
  - `check:plain -- --verify` exit 1 (structural 0, hard 0, soft 22; 85 cards, no numeric drift)

## Refresh report
| agent | run type | result |
|---|---|---|
| fallbacks | skipped (20.9 d of 30) | — |
| adoption | skipped (ran by hand Dec 7 03:12 UTC) | — |
| market-news | skipped (ran by hand Dec 7 03:12 UTC) | `last-run-artifacts.md` was 8 hours old; deep-analysis read it |
| headlines-archive | skipped (18.3 d of 25) | — |
| deep-analysis | cadence (covers Nov 23 – Dec 7; pinned `claude-fable-5-1`) | Gate opened. New thesis "a scare, not a break; the sellers are now Bitcoin's own" at **0.55** (was 0.85), horizon Jan 29, 2027, four conditions that would prove it wrong. Regime: contagion. Six new watch rows: Fed raises Dec 9 (0.95), fund flows positive week ending Dec 11 (0.15), Strategy purchase in the Dec 7 or Dec 14 filing (0.70), a top-ten holder files a coin sale by Jan 29 (0.70), Friday close above $60,000 by Jan 29 (0.25), developers publish signature drafts by Jan 31 (0.65). Contrarian take 0.25 (borrowed bets wiped out, price back above $60,000). |
| forecast-ledger | with deep-analysis | Four rows scored: fund flows positive week ending Nov 27 at 0.20, did not happen (0.04); Strategy purchase at 0.70, happened (0.09); Friday close under $55,000 at 0.40, happened Dec 4 at $45,365 (0.36); BBIT lists on SIX at 0.70, happened (0.09). **63 resolved, aggregate 0.19, last-20 0.17**, 15 open. |
| analyst memory | with deep-analysis | 14 files updated; archived `themes/clarity-act.md`, `themes/us-crypto-policy.md`, `actors/msci.md`; restored `themes/protocol-security.md`. 299,495 → 262,693 bytes (cap 300,000). `editorial-lessons.md` untouched. |
| plain-language | event | Two passes, about 15 distinct fields and 255 words in `deep-analysis.js` (plus two category lines in `forecast-ledger.js`). Did not read the memory directory or the artifacts file. |

### Readability
- Cold-read test (context-free reader): the main card and the contrarian card passed. Cross-currents 1 and 2 failed "what would change the author's mind" (not stated); cross-current 3 was partial. All three went back to the Editor once and now carry a "What would change this read" sentence. The reader also misread "Metaplanet's 6,600 coins" as its whole holding and could not reconcile 23% with the Monday price; both reworded. The cold-read was not re-run after the fixes.
- Substantive cuts by the Editor:
  - The buy/sell direction on the $349 million spot figure (the source gives no direction).
  - "then an October hold we called likely" from the ledger's macro line.
  - "Friday's $4.5 billion of force-closed bets was the same loop at higher speed" from cross-current 2 (to make room; the figure stays in the main body).
  - A cross-current title that stated the 95% Fed forecast as fact now says "very likely".
- Edit volume (Nov 16 → Nov 23 → Dec 6 → Dec 7): 480 → 160 → 30 → 255 words. Dec 6 had no deep-analysis prose, so it is not a like-for-like low; against Nov 23, the last run with deep-analysis, volume rose. About half of this week's came from the cold-read return pass.

## For the owner
- **One forecast was left unscored by choice.** The Oct 16 row "mNAV.com headline under 1.0× by Nov 30" (0.35) is recorded as no-resolution because the site was rebuilt and shows no history. The analyst's own reconstruction (about 0.94×) would have made it a hit costing 0.42, so leaving it out flatters the aggregate by about 0.004. The choice is logged in `calibration.md`. Decide whether it should be scored.
- **Strategy's Dec 7 filing was not on EDGAR at about 12:25 UTC.** The page says the filing "due today will show whether it kept buying". The "Strategy sale by Dec 7" row (0.35, memory-only) scores on that filing next run.
- **Headline says "two-year low"; the body says "lowest since early 2024"**, which is nearly three years. Same looseness as last week's commit subject. The headline is the writer's field; it is in `drafter-notes.md`.
- **Metaplanet "up to 15%"** appears in two places; the company's notice says "approximately 15%" and that the amount may vary.
- **"Trump Media a few thousand"** in the contrarian card now reads as coins it could sell; not confirmed against a source.
- **Secondary-only facts, presented as such:** the NSA advisory (nsa.gov refuses automated fetches; the Dec 2 joint statement itself was read from the whitehouse.gov PDF), Trump Media's margin call (Reuters via CoinDesk), Strategy's $64.40 close (The Block), gold and dollar levels (FXStreet), "record month" and "second-largest week" (derived).
- The Analysis tab is back in step with the Dashboard. Adoption's Strategy count is still 850,849 (under the 1% gate) while the Analysis tab uses 852,500 from the Nov 30 filing.
- Glossary candidates from the Editor: futures, spot market, collateral / margin call, payrolls, Nasdaq, quarter-point. Acronyms seen without a glossary entry: IBIT, NIST, BBIT.
- `/consolidate-deep-analysis` is due about late December.
- `fallbacks` comes due Dec 16; next Monday (Dec 14) it will still be skipped at 28 days.
