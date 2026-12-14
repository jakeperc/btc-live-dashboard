# Actor: Federal Reserve

- **Slug:** `fed`
- **Category:** Macro / central bank
- **Role:** Primary macro driver for the risk-asset correlation regime. (Theme-level status lives in `themes/fed-monetary-policy.md`.)
- **First tracked:** MAY 18, 2026
- **Last updated:** DEC 14, 2026

## Snapshot

- **DEC 14, 2026 — THE SEVENTH SET-PIECE: A QUARTER POINT, 12–0, TWO 2027 RISES PENCILED IN; AS PRICED.** Dec 9: the target range raised to **4.00%–4.25%** ("Economic activity is expanding at a strong pace"; "Inflation remains elevated"); SEP median 4.1% (2026) / **4.6% (2027; Sept 4.1%)** / 4.1% (2028) / 3.6% (2029) / 3.4% longer run (3.2%); PCE 3.7% / 2.4%; core 3.3% / 2.7%; unemployment 4.1% / 4.2%. Presser (secondary — Crypto Briefing / Cointelegraph): not "terribly focused on stocks"; financial conditions "extend beyond equity valuations"; falling energy prices and improving market-based inflation measures cited; a warning about bad actors misusing new technologies against the financial system (not crypto by name); no Bitcoin mention found. Market: the dollar erased a 0.5% gain during the presser; gold −1% then +0.8% (secondary); stocks flat Dec 9, then **−3% Dec 10**. CPI Dec 10: −0.1% m/m, 3.7% y/y; core 2.9%. Par Dec 11: 4.74 / 4.88 / 5.26. **CentralBank.watch Dec 11: 83.8% for 25bp on Jan 27; 16.2% hold; 94.4% higher by Mar 17.** **Rows:** the HIKE row **HIT at 0.95 (0.0025)** — the first 0.90–1.00-band row scored; the 50bp row **MISS at 0.05 (0.0025)**; NEW: a rise ≥25bp on Jan 27 **0.85** (rule 14; triggers in the theme file). Record: five tough surprises, one as-expected hold (Oct 28), one as-expected rise (Dec 9) — the SEP 16 peak-hawkishness bull scored WRONG (0.30 → 0.09). Texture: a priced near-term decision is sticky (the −6K payroll print five days before did not move it); the SEP matched consensus exactly (two 2027 rises) — no hawkish SURPRISE, which is why stocks' −3% came a day late and Bitcoin's response was a spike-and-fade rather than a fall. [FOMC statement](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm) · [SEP](https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm) · [BLS CPI](https://www.bls.gov/news.release/cpi.nr0.htm) · [CentralBank.watch](https://centralbank.watch/federal-reserve/) · [FOMC calendar](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm)
- **DEC 7, 2026 (condensed DEC 14; git):** the blackout; PCE at consensus; payrolls −6K; FedWatch 96.3%; the HIKE row 0.90 → 0.95; the 50bp row 0.15 → 0.05.
- **NOV 23 / NOV 16 / NOV 9 / NOV 2, 2026 (condensed; git):** the Oct 28 minutes ("almost all" further increases) + Waller's CNBC 50bp remark, then the −10% Nasdaq week priced the half point out; Waller's London remark + October CPI +0.4% → 97–100%; October payrolls +165K → 77.1%; the Oct 28 hold 10–2.
- **OCT 24 – SEP 13 / JUN 17 – AUG 19 / MAY 2026 (condensed; git):** the Oct 22 equity rout; the Oct 7 minutes; the Sep 16 hike (12–0); Warsh's first FOMC (the SEVEN dot-plot MISSES); the June-jobs dovish leg (HIT 0.25); the Jul 29 hold 9–3; Warsh confirmed May 13.
- Fed funds target: **4.00%–4.25%** (since Dec 9, 2026).

## Warsh-specific notes

- Divested Bitcoin-infrastructure and prediction-market holdings as a confirmation condition; sensitivity to optics is real.
- **Set-piece record: 0-for-5 on "softer than expected"**, then Oct 28 and Dec 9 as-expected. Rule: ANY "this Fed signals softer than the market" row ≤0.35 until one resolves soft; hawkish-outcome rows matched to futures (0.85 for Jan 27).
- Odds move faster on DATA than on speeches; a priced near-term decision is sticky inside the blackout. "Not terribly focused on stocks" (Dec 9) — a −3% equity day did not change January's pricing.

## Causal links

- → `fed-rate-cut-signaling → btc-correlated-equities-bid` (medium; Fed-marginal days only — observation 21: a partial relief instance on Dec 9)
- → `non-sovereign-asset co-movement` (sign set by the driver; DEC 14 divergence — gold down on the dots/dollar, BTC up)
- → `higher-for-longer-rates → corporate-treasury-financing-window-compression`
- ← `bls.gov` CPI/PPI/NFP; `bea.gov` PCE

## Behavioral patterns

- FOMC every ~6 weeks; SEP/dot plot quarterly (next March 2027).
- "Data dependent": CPI/PPI/NFP move expectations more than statements; Governor speeches (Waller) move them within hours; the chair's set-pieces resolve at or hawkish of expectations — never soft.

## Open questions

1. Jan 27 (row 0.85): does the first negative monthly CPI print (−0.1%) start a pause debate, or does "two more in 2027" hold through the December data?
2. Did any official reference the crypto crash or Bitcoin in the Dec 9 presser (transcript not fetched — check federalreserve.gov's transcript when posted)?
3. Does the −3% Dec 10 equity day (financial conditions) draw any Fed-speak before the January blackout?

## Upcoming catalysts

| Date / window | Catalyst |
|---|---|
| ~Dec 23, 2026 | November PCE |
| Jan 8, 2027 | December payrolls (rule-15 trigger for the Jan 27 row) |
| ~Jan 13, 2027 | December CPI (rule-15 trigger) |
| Jan 26–27, 2027 | FOMC (row 0.85) |

## Source priority for this actor

1. `federalreserve.gov` — statements, SEP, minutes, transcripts, calendar. 2. `bls.gov` / `bea.gov`. 3. `home.treasury.gov` par curve. 4. CentralBank.watch (note the snapshot time) / CME FedWatch via two outlets.
