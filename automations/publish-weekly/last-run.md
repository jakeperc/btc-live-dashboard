# publish-weekly — last run

**2026-12-17 (Thu) 11:21 UTC / 06:21 ET — scheduled run (`btc-publish-weekly`, started about 06:08 ET). Published.** First Thursday run of the Monday + Thursday cadence.

- Pushed: **yes** — commit `30e75ef` on `master`, `Weekly refresh (Dec 17): bitcoin gives back last week's gain and dips near $42,500; thesis 0.45, Brier 0.19 over 68`.
- Deploy: pages.yml run 50040942793 — https://github.com/jakeperc/btc-live-dashboard/actions/runs/50040942793 — **success**.
- Site: `HTTP 200`, `Last-Modified: Thu, 17 Dec 2026 11:21:02 GMT`.
- Gates:
  - preflight clean (`master` at 4ad62eb, only Monday's record modified; fast-forwarded to 0f5208e, which brought in pull requests #6 and #7, including the Thursday cadence and an updated publisher playbook; the run followed the updated playbook)
  - `npm run build` exit 0 (build stamp 2026-12-17T11:20:07Z; no `llms:` warnings in the build tail; `llms.txt` data as of 2026-12-14, as expected on a Thursday)
  - `npm test` exit 0 (32 + 17 + 10 passed; check:llms clean)
  - `check:plain -- --verify` exit 1 (structural 0, hard 0, soft 20; 90 cards, no numeric drift)

## Refresh report
| agent | run type | result |
|---|---|---|
| fallbacks | cadence (Haiku; 30.9 d of 30) | The five last-resort constants were polled and left unchanged, each inside its playbook threshold: price $45,632 against stored $47,204 (3.3%, threshold 5%); block 980,538 against 976,110 (+4,428, threshold 5,000); mined +4,466 (threshold 5,000); record high unchanged at $126,080. `YARDSTICKS`: Strategy holdings 850,849 → 853,500 (8-K filed Dec 14, as of Dec 13); U.S. M2 $23.3T → $23.5T (Fed H.6, Nov 24). `ETF_COMPLEX_FALLBACK` and `GLOBAL_CRYPTO_HOLDERS_FALLBACK` not verified, left as stored. |
| adoption | cadence (Sonnet 5.5) | `COMPANY_HOLDINGS`: three rows, count unchanged. Strategy 853,000 → 853,500 (8-K Dec 14; 500 BTC bought Dec 7–13, no sales). Strive 43,452 → 44,310 (8-K Dec 14), now second. Twenty One Capital 43,514 → 44,035 (company release of Dec 4, read through a syndicated copy). Metaplanet unchanged at 44,000, now fourth; its status label was corrected from "Second-largest" to "Fourth-largest". Sort verified. `COUNTRY_HOLDINGS`, `ADOPTION_INDEX_TOP20`, `ADOPTION_DATA` not due. |
| market-news | cadence (Fable) | Four themes refined, one kept, none replaced. 1: Bitcoin gives back last week's gain; about $47,600 on Dec 13, low near $42,500 on Dec 16, about $45,600 on Dec 17; the Dec 5 low of about $41,300 held. 2: an AI-written paper claims a new attack on the signature math; its author and Bitcoin developers call it impractical. 3: Strategy buys 500 coins, none sold, 853,500 held. 4: Fed card unchanged (no development since Dec 11). 5: $825.5M left U.S. Bitcoin funds on Dec 14–16, more than the prior week's $570.8M return. `HISTORICAL_HIGHLIGHTS` 14 → 14 (4 added, 4 removed to hold the cap). `FALLBACK_NEWS` all 4 replaced. |
| headlines-archive | skipped (3.0 d of 25) | — |
| deep-analysis | skipped (3.0 d of 6; Monday-only) | Thesis 0.45, watch list and forecast ledger are as Monday wrote them. |
| plain-language | event (pinned `claude-opus-5-5`) | Light pass: four fields in `market-news.js`, about 20 words added, no cuts. `adoption.js`, `headlines.js`, `fallbacks.js` left as written. Reported that it did not read the memory directory, the artifacts file, `deep-analysis.js` or `forecast-ledger.js`. No glossary additions. |

Manifest: fallbacks, adoption, market-news and plain-language set to 2026-12-17T11:20:07Z; headlines-archive and deep-analysis kept at Dec 14. `index.html` meta not touched.

### Readability
- Cold-read test (context-free reader): 15 of 15 answers matched the Editor's intended answers; no card went back to the Editor. The reader still flagged spots it could not follow, listed under "For the owner".
- Substantive cuts by the Editor: none.
- Editor additions worth a look: the encryption card now says the best attack already known "has not broken Bitcoin's math". The Editor says this restates the card's own source and the headline card; it is new wording in that card.
- Edit volume (Dec 6 → Dec 7 → Dec 14 → Dec 17): 30 → 255 → 225 → about 20 words. Today is not comparable: no deep-analysis prose was written, and that is where most edits land.

## For the owner
- **Analysis tab is three days behind the cards, by design.** The price fell and fund withdrawals resumed after Monday's thesis was written. The watch row "fund flows positive for the week ending Dec 18" (0.40) now has three days of withdrawals against it; it scores on Monday.
- **Twenty One Capital rests on a syndicated copy.** The 44,035 figure is from the company's Dec 4 release as carried by a news site; the company's own page and an SEC filing were not opened.
- **Metaplanet not re-verified.** 44,000 is the stored figure; no December count was found. Its status text still describes July–September buying, while the market-news card says it may sell about 15% of its coins.
- **Fund-flow figures are from a tracker, not Farside.** farside.co.uk returned 403 again. One outlet gives Dec 14 as −$288.9M against the tracker's −$293.1M.
- **Stale last-resort figures.** `ETF_COMPLEX_FALLBACK` (as of Sep 16) could not be refreshed for the same reason. `GLOBAL_CRYPTO_HOLDERS_FALLBACK` (660M, 8%) is not supported by the Triple-A page the agent could reach, which shows only 2024 data (about 560M, 6.8%). Not changed; needs a decision.
- **Record-high timestamp differs from CoinGecko.** Stored `FALLBACK_ATH_DATE` is 2025-10-06T18:57:42Z; CoinGecko now reports 10:57:42Z for the same $126,080. Left alone.
- **Fed card is slightly dated.** It says "about 84 chances in 100" for a January rise (Dec 11 reading); the Dec 16 reading was 81.1%. The card's gate was closed, so it was not edited.
- **Paper's posting day.** One outlet says Dec 15, the preprint's own notes say Dec 16; the cards use Dec 16. Expert reactions are quoted through press, not the original posts.
- **Left out as secondary-only:** wallet-tracker reports of Trump Media and Metaplanet moving coins to exchanges.
- **Cold-read reader's unanswered questions** (for the writers, not the Editor): why fund withdrawals move the price is explained only in the funds card, not the headline card; "one day of new supply" is not explained; the Fed card does not say why the 10-year rate or the shutdown belongs there; "five trading days of withdrawals in a row" beside a week of money returning reads as a contradiction without a linking clause.
- **Carried from Monday, still open:** analyst memory near its 300,000-byte cap (a `/consolidate-deep-analysis` run before Monday would be safer); "fourteen times in sixteen" against "fourteen of seventeen" in rendered Analysis text; glossary proposals pending (now also elliptic curve, quantum computer, Trump Media, Metaplanet).
- **Playbook text is behind.** `automations/publish-weekly/README.md` still lists the cron as `0 6 * * 1`; `automations/README.md` still lists the Publisher as Monday-only.
- **Model note.** market-news was spawned with `model: fable`, which resolves to this session's Fable model, not necessarily the Fable 5.1 named in the playbook.
