# publish-weekly — last run

**2026-11-30 (Monday) 11:08 UTC / 06:08 ET — scheduled firing. NOT published: preflight stop.**

- Pushed: **no**. Nothing was refreshed, built, committed or pushed.
- Why: the checkout was on branch `fix/bug-sweep-perf`, not `master`. The Publisher works only on `master` and never switches branches itself, so it stopped at step 1.
- State found: `fix/bug-sweep-perf` is 16 commits ahead of local `master` (`6341c24`, the Nov 23 refresh). The only modified file was this one (last week's record). No fetch or pull was run.
- Live page: still the Nov 23 deploy. This week's refresh (adoption, market-news, deep-analysis all due) has not run.
- To publish this week: finish or park the branch work, `git switch master`, then run `/publish-weekly` by hand. The Nov 23 record below is kept because it was never committed; it rides along with the next weekly commit.

---

## Previous run (kept, uncommitted)

**2026-11-23 (Monday) 12:05 UTC / 07:05 ET — scheduled firing (started 11:08 UTC). Published.**

- Pushed: **yes** — commit `6341c24` on `master`, `Weekly refresh (Nov 23): bitcoin at a two-year low as tech stocks slump and fund withdrawals grow; thesis 0.85, Brier 0.19 over 59`.
- Deploy: pages.yml run 45170819068 — https://github.com/jakeperc/btc-live-dashboard/actions/runs/45170819068 — **success**.
- Site: `HTTP 200`, `Last-Modified: Mon, 23 Nov 2026 12:04:42 GMT`.
- Gates: preflight clean (`master`, only last week's `last-run.md` modified, pull already up to date); `npm run build` exit 0, no `llms:` warnings; `npm test` exit 0 (32 passed, check:llms clean); `check:plain -- --verify` exit 1 (structural 0, hard 0, style only; 80 cards verified, no numeric drift).
- Manifest: adoption, market-news, deep-analysis and plain-language bumped to this run. fallbacks (Nov 16) and headlines-archive (Nov 19) kept.

## Refresh report

Cadence gate: adoption, market-news, deep-analysis due (7.0 days). fallbacks (7 of 30 days) and headlines-archive (4 of 25 days) skipped.

**market-news — updated.** All five slots refined, none replaced.
1. Markets: low of about $55,130 on Nov 21, the lowest since September 2024; weekly close $61,172, down 6.3%, a seventh losing week; Nasdaq about 10% lower on the week; funds lost $1.79 billion.
2. Macro: quarter-point December rise about 90% priced; the half point priced out after the slump. Next test is the Nov 25 inflation reading.
3. Corporate treasury: Strategy bought 485 Bitcoin (8-K filed Nov 16), holdings 850,849, coins 19% below cost; MSCI exit and Trump Media's $977 million demand both fall on Nov 30.
4. Regulation: Senate passed its permitting bill 62–33 on Nov 19; no vote on the crypto bill.
5. Access: Russia's retail rule in force Nov 17; Swiss fund still unlisted.
- `HISTORICAL_HIGHLIGHTS` 14 to 14: 8 added (Nov 16–21), 8 dropped for the cap, 6 kept. `FALLBACK_NEWS` 4 replaced. `SIX_MONTH_HIGHLIGHTS` untouched.

**deep-analysis — updated (gate opened).** `asOf` NOV 23, 2026.
- Thesis 0.80 to 0.85: last week's run pre-named a Friday close below $62,000 as the trigger; Nov 20 closed at $58,818.
- Three watch rows resolved: fund flows positive in the week to Nov 20 (said 30%, did not happen); a Strategy purchase in the Nov 16 or Nov 23 filing (said 55%, happened); a Friday close below $62,000 (said 45%, happened).
- Ledger: 56 to 59 scored; aggregate Brier 0.19 unchanged; rolling-20 0.18 to 0.16.
- Rendered watch list (6): funds positive in the week ending Nov 27, 0.20 (new); Strategy purchase in the Nov 23 or Nov 30 filing, 0.70 (new); Friday close below $55,000 by Dec 18, 0.40 (new); Fed rise of at least a quarter point Dec 9, 0.95 to 0.90; half point Dec 9, 0.25 to 0.15; CLARITY vote by Dec 18, 0.10 held.
- Contrarian take replaced: last week's bullish case failed its own test within four days; the new one is a bearish case at 0.20 (forced selling by indebted corporate holders), tested by a Friday close below $50,000 by Jan 29 together with a filed coin sale by a top-ten holder.
- Memory: 21 files updated; `actors/sec.md` and `actors/strive.md` moved to `memory-archive/`; directory 299,495 bytes against the 300 KB cap.

**adoption — polled, no edits.** Nothing crossed the 1% gate: Strategy 850,364 stored against 850,849 (+0.06%), Strive 43,000 against about 43,404 (+0.94%), Twenty One 43,514 against about 43,668 (+0.35%). Country, index and percentage tables unchanged.

**Readability.**
- Editor: 17 fields (12 in `deep-analysis.js`, 5 in `forecast-ledger.js`), about 160 words, no substantive cuts, no read-only field touched. It did not read the analyst memory or the market-news artifacts. Edit volume is falling: 28 fields / 290 words on Nov 9, 24 / 480 on Nov 16, 17 / 160 now.
- Cold-read test: every card answered "what happened" and "why it matters" from its own text. Residue, written to `drafter-notes.md`: the three cross-currents carry no "what would change our mind" line; "Last time: 30%" and "Last time: 95%" in two watch rows were read as this week's odds (20% and 90%); MSCI, preferred shares, index funds and the 10-year borrowing rate are named without explanation. Not sent back to the Editor, because fixing these means adding content only the writer can supply.

## For the owner

- **Strategy's count differs across tabs.** The market card and Analysis tab say 850,849 (Nov 16 8-K); the Adoption table still says 850,364 because the 0.06% change is under its 1% gate. This week's 8-K (Nov 16–22) was not on EDGAR by 11:50 UTC; nothing on the page asserts purchases for that week.
- **Two figures for one event.** `MARKET_THEME.narrative` says about $1.8 billion of borrowed-money bets were force-closed "in a day"; the Analysis body says $2.4 billion "in 24 hours". Both are sourced to CoinGlass via CoinDesk, over different windows.
- **"Worst week for technology shares since March 2020"** is in the market card and one headline, on CoinDesk's word. The analyst could not confirm it (the April 2025 tariff week was also about 10%) and left it out of the Analysis tab.
- **Secondary-source only:** Waller's half-point remark (press reports of a television interview); the 62–33 vote is tied to the permitting bill through the Senate roll-call chain, with no news report found.
- `FALLBACK_PRICE` (64,578) is about 5% above the market; fallbacks is next due Dec 16.
- The stored US government holding (328,372) could not be confirmed; one on-chain estimate puts it near 306,800. bitcointreasuries.net could not be fetched this run.
- Analyst memory is within 500 bytes of its 300 KB cap; `/consolidate-deep-analysis` would give it room.
- Carried from Nov 19, still not acted on: `automations/refresh-all/README.md` names 850K as Strategy's next milestone (crossed Nov 9); the four-week list and monthly archive leave a gap for stories aging out between archive runs.
