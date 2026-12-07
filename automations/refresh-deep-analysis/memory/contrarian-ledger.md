# Contrarian Ledger

Past `contrarianTake` entries with **probability of vindication** at time of writing + later assessment of how they aged. Prevents drift into cheerleading. Forces honest probability-weighting of counter-narratives.

**Outcomes:** `vindicated` (1.0) / `partial` (0.5) / `wrong` (0.0) / `still-open` (no Brier yet). **Brier:** `(p − outcome)²` on the probability AT TIME OF WRITING (entries are scored as made, like watch rows; later steps are aging notes, not restatements).

**Workflow:** append the new `contrarianTake` each run with `asOf`, `probability`, a working `resolution-window` and a dated **resolution shape**; revisit entries whose window OR whose resolution shape's own date has elapsed; score and add a 1-line "what we learned". Decay: prune entries older than 52 weeks.

## Active (still-open)

### DEC 7, 2026 — "The crash was a leverage wipe-out, not a change of hands; with the fear answered, the price retakes $60,000" (leverage-reset BULL)

- **Probability of vindication (at time of writing):** 0.25 — NEW entry. The base case (THESIS-009, 0.55) says the scare was not a break but the next leg is set by Bitcoin's OWN forced sellers (margin loans, sale policies, fund redemptions), so no Friday close above $60,000 by Jan 29. This entry says the sellers were DERIVATIVES, not owners: net futures selling ~$8.3B vs ~$349M of spot since Dec 3 a.m. and >$4.48B liquidated in a day (CoinGlass via CoinDesk) — a leverage wipe-out; the trigger has been answered by the labs ("not an immediate threat") and the developers ("not aware of any concrete attacks"); the Binance theft's discount faded in a week; the price bounced +15% from the Dec 5 low by Dec 7; and the companies the base case fears are small (Metaplanet's ~6,600 sellable coins + Trump Media's few thousand ≈ one bad fund day). Resolution shape: a Friday close (CoinGecko 00:00 UTC next day) ABOVE $60,000 by Jan 29, 2027 WITH U.S. spot ETF net flows positive in at least two of the three weeks ending Jan 8 / 15 / 22 (the handoff observable the capitulation pattern demands).
- **Resolution window:** by Jun 7, 2027.
- **Vindication signals:** a positive flow week by Dec 18; Strategy buying through the crash in the Dec 7 / 14 8-Ks; a week BTC rises >10% with the Nasdaq flat; open interest and funding staying depressed after the bounce (secondary). **Invalidation:** a Friday close below $40,000; a filed coin sale by a top-ten corporate holder (the structural leg confirmed); the funds negative in the weeks ending Dec 11 AND Dec 18 (eight straight).
- **Where the analogy breaks (declared):** five "the low is in" entries (OCT 16 → NOV 23) each stepped to the floor within a week; the funds' typical buyer is now >40% under water and has sold six weeks running on three different kinds of news; the Fed raises Wednesday into the crash; Metaplanet wrote coin sales into its rules and Trump Media wrote intent to sell into a filing — the supply this entry calls small has just been made POLICY.
- **Distinct from prior:** the NOV 16 bull was calendar-gated (mechanical sellers ending Nov 30); the NOV 9 bull an analog; the NOV 2 bull a custody-shock fade; this one is MICROSTRUCTURE-gated (futures vs spot; leverage reset) with a flow conjunction in its shape (rule 10). Priced 0.25 — the >$60K row is 0.25 alone and the flow conjunction is strict, but the two legs are correlated.
- **Outcome:** still-open · **Brier:** n/a

### NOV 23, 2026 — "This is Bitcoin's own bear market, not a stock-market wobble: the leveraged-treasury model is unwinding" (structural-unwind BEAR)

- **How it aged (DEC 7, 14 days in): its own INVALIDATION fired — stepped 0.20 → 0.10 (floor), "mechanism gone" (rule 6) — AND most of its vindication signals fired the same fortnight.** Letter: "a Strategy buy of at least 1,000 BTC in the Nov 23 or Nov 30 8-K" — the Nov 30 8-K: 1,195 BTC at $59,842 (mostly from cash). Vindication signals that fired: a week BTC fell with the Nasdaq UP (Dec 4: Nasdaq +0.2% w/w, BTC −22.6% — though the 10Y also rose 15bp, so the "rates excuse" is half-present); Trump Media's margin call (Reuters) and filed intent to convert coins to cash; Metaplanet's sale policy; MSTR $64.40. Not fired: a FILED coin sale (none yet); the ATM at zero (it was $22.8M). The floor governs (rule 6, NOV 9 precedent) — but this is the FIRST entry whose thesis the following fortnight largely endorsed while its letter killed it: the invalidation named Strategy's BUYING as the counter-signal, and Strategy bought from CASH while everything else the entry predicted began. Lesson for rule 6: an invalidation should name the MECHANISM's failure (a share-funded buy of size), not an action the actor can take from a different valve. The FIFTH entry to the floor in five runs; THESIS-009 adopts this entry's mechanism as the base case. Kept open on its shape (a Friday close <$50,000 by Jan 29 WITH a filed coin sale by a top-ten holder — the first half is already met: Dec 4 closed $45,365).
- **Original (0.20, condensed; git):** Strategy's $1.76B/yr payouts against a stake 19% under water; MSCI; Trump Media's put; the preferred-funded cohort; miners selling.
- **Resolution window:** by May 23, 2027 · **Outcome:** still-open · **Brier:** n/a

### NOV 16, 2026 — mechanical-supply-exhaustion BULL (0.20 → 0.10 floor NOV 23)

- Shape: a Friday close >$75,000 by Dec 31 with two of the three weeks ending Dec 4–18 positive — the Dec 4 week was −$1.80B; needs Dec 11 AND Dec 18 positive and a +60% close: scores WRONG at Dec 31 (the Jan 4 run) barring a miracle. **DEC 7 irony:** the "machinery stops Nov 30" claim — the MSCI flow DID pass quietly (MSTR +7.3% Dec 1); the price then fell 23% on something the entry never named.
- **Resolution window:** by May 16, 2027 · **Outcome:** still-open · **Brier:** n/a

### NOV 9, 2026 — April-2025-analog BULL (0.25 → 0.10 floor NOV 16)

- Shape: a Friday close >$87,570 by Dec 31 with two of the three weeks ending Nov 27 – Dec 11 positive — Nov 27 and Dec 4 both negative: the shape FAILS on its own date (Dec 11) — **score WRONG on the Dec 14 run (pre-logged; 0.25 → Brier 0.0625).**
- **Resolution window:** by May 9, 2027 · **Outcome:** still-open (shape fails Dec 11) · **Brier:** n/a

### NOV 2, 2026 — custodial-wrapper BULL (0.25 → 0.10 floor NOV 9)

- Shape: a Friday close >$87,570 by Dec 31 with the Nov 13 AND Nov 20 weeks positive — both negative: the shape failed Nov 20. **Score WRONG now (DEC 7) — see Resolved.**

### OCT 24, 2026 — hedge-regime BULL (0.20 → 0.10 floor NOV 2)

- Shape: a Friday close >$87,570 by Dec 31 WITH Brent >$100 AND the Nasdaq below ~26,703. The Nasdaq 24,186.78 (Dec 4) satisfies the third leg; the first needs +84%; Brent ~$82–94. Scores Dec 31 (the Jan 4 run) — WRONG barring a miracle.
- **Resolution window:** by Apr 24, 2027 · **Outcome:** still-open · **Brier:** n/a

### SEP 16, 2026 — "The Fed just raised rates against oil, and this rise is the top of the cycle, not the start of a series" (peak-hawkishness BULL)

- **How it aged (DEC 7, 82 days in): HELD 0.35 — decided Wednesday.** Dec 9 priced 96–97% for a rise; the market expects the dot plot to show two 2027 rises. A rise = WRONG by its letter ("this rise is the top"); a hold with softer language = VINDICATED; a hold with the series still priced = PARTIAL. Score on the Dec 14 run. The weak November payrolls (−6K) are the entry's last argument.
- **Original (0.30, condensed; git).** · **Resolution window:** by Mar 16, 2027 · **Outcome:** still-open · **Brier:** n/a

### AUG 19 and earlier — series (STUBS; full text in git)

- **AUG 19 hollow-breakout BEAR** p=0.30 → 0.10 (SEP 13). DEC 7: MSTR $64.40 (−64% YTD) vs BTC −46% YTD; the "hollow" half reads true. HELD 0.10; resolution Feb 19, 2027.
- **AUG 7 growth-scare BEAR** p=0.25 → 0.10; Feb 7, 2027. **AUG 3 slow-top BEAR** p=0.30; Feb 3, 2027. **JUL 19 / 26 macro-re-hardening + informed-seller BEAR pair** p=0.25 → 0.30; Jan 19/26, 2027. **JUL 8 / 12 structural-break BEAR pair** p=0.30; Jan 8/12, 2027. **JUL 2 capitulation BULL (0.40) → JUL 6 bear-flip (0.35)**; Jan 2/6, 2027. **JUN 24 / 28 capitulation-bottom BULL series** p=0.35; substantially vindicated at the time — SCORE at Dec 24/28 (the Jan 4 run) on each shape's letter (check git). **JUN 5 / 13 / 20 structural-break BEAR series** p=0.30 → 0.25 → 0.30; Dec 5/13/20 — the JUN 5 entry's window ELAPSED Dec 5: score on the Dec 14 run from its exact shape in git (the structural-break claim reads VINDICATED on its face: a lower low 62% below ATH with both buyer classes gone). **MAY 18–20 early structural BEARS** (0.30 / 0.25 / 0.30); windows May 2027 / 12–18mo post-CLARITY.

## Resolved (rolling 52 weeks)

| asOf | one-line | category | window / shape date | p | outcome | brier | lesson |
|---|---|---|---|---|---|---|---|
| **MAY 29, 2026** | "Digital gold is a story, not a trade" — digital-gold BEAR: BTC trades as a risk asset, not as gold, through Nov 30 | macro / market structure | Nov 30, 2026 | 0.35 | **vindicated (1.0)** | **0.4225** | Across twelve dated tests the gold↔BTC sign was set by the driver, never by a shared "hard money" bid: tandem-up once (AUG 19), tandem-down seven times, divergence four — and the Dec 4 week was the cleanest divergence (gold +4%, BTC −23%). We gave the skeptic 35%; the skeptic was right. Scored DEC 7 from the ledger stub's claim and the NOV 23 pre-logged lesson — the original entry text was NOT re-read from git this run (git untouched per the orchestrator); if the exact shape named a price level, re-check at consolidation. |
| **JUN 1, 2026** | "Bitcoin is an AI-era opportunity cost" — AI-opportunity-cost BEAR: BTC lags AI-led equities as capital rotates, through Nov 30 | macro / ETF | Nov 30, 2026 | 0.35 | **vindicated (1.0)** | **0.4225** | BTC −46% YTD vs the Nasdaq +4.1% YTD (Dec 4); eight dated days of same-sign beta and a −$7.8B six-week fund exit. Asterisk: the November low was made on RATES and the December low on Bitcoin's OWN code, not on an AI rotation — the direction was right, the named mechanism only sometimes. Scored DEC 7. |
| **OCT 16, 2026** | "This is the flush before a priced pause, not the end of the rally" — pre-FOMC-flush BULL: a Friday close >$87,570 by Nov 27 WITH the Nov 6 week positive | macro / ETF | Nov 27, 2026 | 0.30 | wrong (0.0) | 0.09 | Neither leg: the Nov 6 week −$1.28B; the Nov 27 close $59,872. The priced hold passed and the money left faster. Pre-logged NOV 16; scored DEC 7. |
| **NOV 2, 2026** | "The theft was the bottom, not the warning" — custodial-wrapper BULL: a Friday close >$87,570 by Dec 31 WITH the Nov 13 AND Nov 20 weeks positive | market structure / ETF | Nov 20, 2026 (shape) | 0.25 | wrong (0.0) | 0.0625 | Both flow weeks negative (−$1.07B; −$1.79B) — the shape failed on its own date. The theft was a warning. Scored DEC 7 (rule 7). |
| SEP 13, 2026 | rates-regime BEAR: a weekly close <$70,000 by Oct 31 | macro / market structure | Oct 31, 2026 | 0.30 | wrong (0.0) | 0.09 | Lowest Friday close before Oct 31 was $77,275. Half right on inflation, wrong on price. Scored NOV 2. |
| SEP 26, 2026 | structural-decoupling BULL: a Friday close >$90,000 by Oct 30 WHILE October hike odds >50% | macro / ETF | Oct 30, 2026 | 0.30 | wrong (0.0) | 0.09 | Neither leg. "Ignoring the Fed" was pricedness. Scored NOV 2. |
| OCT 7, 2026 | long-end BEAR: two Friday closes <$80,000 by Oct 30 WITH the 30Y par ≥5.60% | macro | Oct 30, 2026 | 0.25 | wrong (0.0) | 0.0625 | The 30Y par fell 5.67 → 5.31. One session promoted to a fortnight. Scored NOV 2. |

_Resolved Σ Brier 1.24 / 7 = **0.18** (five bulls/bears wrong at 0.25–0.30; two early bears right at 0.35 — the two vindications cost more than the five misses combined, which is the ledger saying our bears were under-priced and our bulls about right). Next scheduled: the SEP 16 bull (Dec 9 → the Dec 14 run); the NOV 9 analog bull (shape fails Dec 11 → Dec 14 run, WRONG pre-logged); the JUN 5 structural-break bear (window Dec 5 → Dec 14 run, check git); the JUN 13 / 20 bears (Dec 13 / 20); the JUN 24 / 28 bulls (Dec 24 / 28); the OCT 24 and NOV 16 bulls (Dec 31)._

## Pruned (>52 weeks)

_(none yet)_

## Hygiene rules

1. **Probability is mandatory.**
2. **A contrarian take with p ≤ 0.10 is not a real contrarian take** — it's a strawman.
3. **A contrarian take with p ≥ 0.50 is no longer the contrarian take** — it's the base case in disguise.
4. **Distinct from prior weeks.** If `contrarianTake` recycles the same skepticism for 3+ runs without new evidence, that's drift.
5. **Vindication / invalidation signals are concrete.**
6. **When an entry's own invalidation fires, step it to the floor and say "mechanism gone", not "wrong" (OCT 16).** NOV 9: the floor governs even when a vindication signal fired the same week. **DEC 7 corollary: write the invalidation on the MECHANISM, not on an action the actor can take through another valve** — the NOV 23 bear was floored by a cash-funded buy while its thesis came true around it.
7. **Score on the resolution shape's own date, not only the six-month window (NOV 2).**
8. **An analog entry declares where the analogy breaks (NOV 9).**
9. **Bulls to the floor are information (NOV 16; NOV 23: four in four).** DEC 7: five in five, the fifth a BEAR floored on a technicality — the next entry is a bull again only because the base case turned bearish (a bull is now the genuine other side); its shape carries a FLOW observable.
10. **A contrarian's structural claim needs an observable other than price (NOV 23).** Mirror for bulls (DEC 7): a bottom call needs a flow or holder observable, not price alone.
