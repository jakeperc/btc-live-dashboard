# Thesis Tracker

**Active primary theses + their falsification conditions.** Auto-flags theses for retirement when conditions are met or when stalled without new evidence for 4+ weeks.

Anti-confirmation-bias scaffolding: the analyst can't quietly drop a thesis when it stops working — it has to be explicitly retired with a reason.

## Active

### THESIS-009 — Scare, Not Break; the Sellers Are Now Bitcoin's Own (the rendered primary from DEC 7)

- **Initiated:** DEC 7, 2026 (registered the run slot 1 turned on the Dec 2 encryption warning; THESIS-008 stays active to its Dec 31 horizon — theses don't compete)
- **Theme slug:** `protocol-security` (the driver) with `corporate-treasuries` and `etfs` as anchors.
- **One-line:** The Dec 2 U.S. encryption warning was a CONFIDENCE shock, not a demonstrated weakness in Bitcoin's signature math (secp256k1 ECDSA/Schnorr) — the agencies named no algorithm; the labs said the weaknesses "have always existed" and are "not an immediate threat"; the developers know of "no concrete attacks" and intend drafts by Jan 31. The 23% fall it triggered was amplified by leverage (>$4.48B liquidated; futures selling 24× spot) and moved the MARGINAL SELLER from stock-market allocators to Bitcoin's own holders: bitcoin-secured borrowers (Trump Media), treasury companies with sale policies (Metaplanet — ~15%, staged) and fund redeemers (six negative weeks ≈ −$7.8B). So through Jan 29, 2027: no confirmed attack; at least one top-ten corporate holder FILES a coin sale; and Bitcoin does not retake $60,000 on a Friday close — a benign stock market no longer lifts it. **DEC 14 texture:** the week tested the claim both ways — the funds turned POSITIVE (+$570.8M, FBTC-led — a dip-buy through the adviser channel, pre-registered as such) and no holder filed a sale; the NYT/Ruffing reports made the scare SOUND worse without measuring it and the price did not make a new low; Bitcoin +2.5% while the Nasdaq −2.5% (a hostile stock market did not sink it either — the "own story" claim holds in both directions at week scale).
- **Initial probability:** `p = 0.55` (DEC 7 decomposition in git).
- **Arc:** 0.55 (DEC 7) → 0.45 (DEC 14) → **0.45 (DEC 21, HELD)**.
- **Current probability:** **0.45** (DEC 21 — NO pre-named path fired: the Dec 18 week was NEGATIVE (−$902.3M) but Friday Dec 18 closed $45,715, above the $45,000 the UP path required; no filed top-ten sale; no Friday >$55,000. HELD by the lookup (rule 9). Decomposition check: P(#1) ~0.07 (the Zhang preprint and Bernstein–Lange add nothing confirmatory); P(#2 no filed top-ten sale by Jan 29) ~0.40 (three weeks of silence through Trump Media's two post-crash 8-Ks; the row 0.70 → 0.65); P(#3 >$60,000, +33% in six Fridays with flows negative) ~0.20; P(#4 three positive weeks by Jan 29 — count RESET to 0; needs Jan 8/15/22 or Jan 15/22/29) ~0.08 → P(any) ≈ 0.57 → ~0.43 — consistent with the held 0.45. DEC 14 texture in git.)
- **Falsification conditions** (any one retires the thesis):
  1. Bitcoin Core developers (a BIP, a bitcoincore.org notice or a second signed statement) or NIST confirm a published attack that weakens secp256k1 signatures, on or before Mar 31, 2027. **DEC 21: none — the Dec 16 Zhang AI-written preprint is slower than Pollard's rho by the developers' own reading; Bernstein–Lange (Dec 14) call the rumored 2^86 P-256 attack impractical; the row holds 0.10.**
  2. No company among the ten largest corporate Bitcoin holders (Strategy, Metaplanet, Twenty One, Strive, MARA, Trump Media, CleanSpark, American Bitcoin, GD Culture, Silvia — mnav.com's Dec 7 ranking, or bitcointreasuries.net's) discloses a coin SALE in a regulatory filing (8-K / 10-Q / 10-K / TSE notice) on or before Jan 29, 2027. **DEC 21: none filed — Trump Media's Dec 14 (votes) and Dec 17 (merger closed) 8-Ks silent on coins; Strategy's Dec 14 8-K no sales; no Metaplanet notice. The row 0.70 → 0.65.**
  3. Bitcoin's Friday close (CoinGecko 00:00 UTC the next day) is above $60,000 on any Friday on or before Jan 29, 2027. **DEC 21: Dec 18 closed $45,715.**
  4. U.S. spot ETF net flows (TFTC, Farside basis) are positive in three consecutive weeks ending on or before Jan 29, 2027. **DEC 21: the week ending Dec 18 −$902.3M — count RESET to 0; the earliest completion is now the week ending Jan 22 (Jan 8 / 15 / 22) or Jan 29.**
- **Supporting evidence (DEC 21):** the funds sold $902.3M with BOTH channels negative — the adviser dip-buy was a one-week event; Strategy's coins 6.5% of its ATM proceeds (the buyer-of-last-resort still token); the price fell 2.4% in the stock market's best week since April (own-story claim, hostile direction); Metaplanet's and Trump Media's sale machinery unchanged; the Senate left with no statute.
- **Counter-evidence:** three weeks since the crash and no top-ten holder has filed a sale (Trump Media's merger closed without a word on its coins); Strategy bought again (500 at $47,590) and topped up cash; Waystone and the BIP 363 PR show the protocol answer forming; the Zhang paper was a non-event; the Dec 5 low untested.
- **Catalysts to watch:** the Dec 21 8-K (~13:00 UTC; the purchase row 0.85); the Dec 24 flow print (row 0.30; #4 count); Metaplanet / Trump Media filings (row 0.65); the Fridays to Jan 29 (#3; row 0.35); the developers' drafts by Jan 31 (row 0.70); any published cryptanalysis (row 0.10; #1); November PCE Dec 23; Jan 27 FOMC (row 0.85).
- **Stalled-run counter:** 0.
- **Pre-named paths (rule 9, TIERED — for DEC 28):** UP — a filed top-ten coin sale → 0.55; the Dec 24 week NEGATIVE AND a Friday close <$44,000 on Dec 25 (CoinGecko 00:00 UTC Dec 26) → 0.55 (both → 0.60). DOWN — the Dec 24 week positive → 0.40; a Friday close >$55,000 on Dec 25 → 0.35 (both → 0.30); a Friday close >$60,000 → #3 fires, RETIRE. Neither → hold 0.45. (#4 cannot fire before the Jan 25 run.)

### THESIS-008 — Buyers Withdrawn, Beta Exposed (active to Dec 31; no longer the rendered primary)

- **Initiated:** NOV 2, 2026 · **Theme slug:** `etfs`; anchors `fed-monetary-policy` + `corporate-treasuries`.
- **One-line (AMENDED NOV 16, NOV 23 and DEC 7 — rule 8; earlier texts in git):** Bitcoin spends the rest of 2026 below its yearly open ($87,570) because the two 2026 buyer classes are withdrawn or small — the U.S. spot ETFs net sellers (six straight negative weeks ≈ −$7.8B through Dec 4) and Strategy's buying small — while the price trades as a NON-YIELDING asset whose weekly sign is set by whichever channel is hostile: rates, equities, or a Bitcoin-specific shock; a benign macro channel does not LIFT it. **DEC 14 texture: the first positive flow week in seven (+$570.8M) and a +2.5% week with the Nasdaq −2.5% — the "benign channel never lifts it" clause is intact (no benign channel this week: the Fed hiked, the dollar rose), but the "buyers withdrawn" clause took its first dent.** Horizon Dec 31, 2026.
- **Arc:** 0.55 (NOV 2) → 0.65 (NOV 9) → 0.80 (NOV 16) → 0.85 (NOV 23) → 0.90 (DEC 7) → 0.90 (DEC 14) → **0.95 (DEC 21)**.
- **Current probability:** **0.95** (DEC 21 — the pre-named DOWN path fired exactly: the Dec 18 week NEGATIVE (−$902.3M) → #2 DEAD (three consecutive positive weeks ending by Dec 25 is now impossible). Remaining falsifiers: #1 (a Friday close >$87,570 by Dec 31 — needs +89% from $46,416 in two Fridays, ~0.00) and #3 (a Nasdaq −2% day with BTC +2% on the same UTC day — Dec 14–18: the only BTC +2% UTC day was Dec 18 (+2.1%) and the Nasdaq rose 1.9% that day; the week was +5.5%, no −2% day plausible but Dec 14–17 closes not individually pulled). Retirement at Dec 31 (the Jan 4 run) — CONFIRMED barring a miracle; write the pre-drafted lesson. DEC 14 texture in git.)
- **Falsification conditions** (any one retires the thesis):
  1. A Friday close (CoinGecko 00:00 UTC next day) above $87,570 on or before Dec 31. **DEC 14: $46,947 — clear.**
  2. U.S. spot ETF net flows positive in three consecutive weeks ending between Nov 6 and Dec 25. **DEC 21: DEAD — Dec 18 NEGATIVE (−$902.3M) after Dec 11's +$570.8M; no three-week run can end by Dec 25.**
  3. On any U.S. trading day before Dec 31, the Nasdaq Composite falls ≥2% while Bitcoin rises ≥2% on the same UTC day. **DEC 21: not fired — Dec 18 Nasdaq +1.9% / BTC +2.1% (the only BTC +2% UTC day of the week); the Nasdaq +5.5% w/w.**
  4. The FOMC holds on Dec 9 AND Bitcoin's Friday close on Dec 11 is above $75,000. **DEAD (DEC 14) — the Fed raised 12–0.**
- **Stalled-run counter:** 0.
- **Pre-named paths (for the JAN 4 run — retirement):** #1 needs a Friday close >$87,570 on Dec 25 or Jan 1; #3 needs a −2% Nasdaq day with BTC +2% on Dec 21–31 (check AP/WTOP closes + CoinGecko 00:00 UTC). Neither → RETIRE at the horizon with the pre-drafted lesson: a price letter that outlived three mechanism amendments (equity beta → hostile channel → any shock) — a thesis whose letter outlives its mechanism is a price call wearing a model; its successor (THESIS-009) was registered on the new mechanism instead of a fourth amendment (hygiene rule 8).

## Retired

_(stubs; full text in git — kept ≤26 weeks after retirement)_

- **THESIS-007 — Demand-Led Breakout, October-Gated.** SEP 26 → NOV 2 (horizon Oct 31). RETIRED on #2's letter (ETF flows negative in three of five October weeks). Lesson: the "demand-led" claim was about September's buyers, who became October's sellers; the only gate that mattered was the flow print. (condensed)
- **THESIS-006 — Priced-In Hike, Guidance-Gated Flows.** SEP 13 → NOV 2. #5 (≥$1B of longs liquidated) crossed on the horizon's last day. Lesson: a cascade falsifier on the final day tests noise. (condensed)
- **THESIS-005 — Policy-Led Re-Rating.** AUG 19 → SEP 13 on #5. Lesson: cascade falsifiers DOWNSIDE-only. · **THESIS-004 — Rate-Gated Range, Bounded Corporate Leak.** AUG 3 → AUG 19 on #2. · **THESIS-003 — Cyclical Deleveraging vs Structural Break.** JUN 5 → AUG 3 on #3. · **THESIS-001 — CLARITY as the institutional unlock.** MAY 18 → JUL 26 on #2. · **THESIS-002 — Tactical Distribution, Structural Floor.** MAY 29 → JUN 5 on #5/#1.

## Hygiene rules

1. **Every `DEEP_ANALYSIS.primaryAnalysis` is logged here.**
2. **Falsification conditions must be concrete and observable.**
3. **Probability is updated every run.**
4. **Stalled-run counter increments when no new material evidence affects the thesis.** At 4 runs, auto-flag for retirement consideration.
5. **Retirement requires a stated trigger.**
6. **Theses don't compete.** DEC 7: THESIS-008 (price, Dec 31) and THESIS-009 (mechanism, Jan 29) run together; only 009 is rendered.
7. **A falsifier is a wrongness test, not a noise test (SEP 13).** Cascade conditions are downside-only or round-trip-conditioned; a bearish thesis carries no cascade falsifier.
8. **Mechanism amendments are logged, not hidden (OCT 7 / OCT 16 / NOV 9 / DEC 7).** Three amendments to one thesis's mechanism (THESIS-008) is the signal to register a successor on the NEW mechanism rather than amend a fourth time.
9. **Pre-name the paths (NOV 2) — including a PRICE path (NOV 9) — in TIERS (NOV 16) — and a FLOW path for every thesis with a flow falsifier (DEC 14).** THESIS-008's DEC 7 paths omitted the flow leg, so a materially changed decomposition had to be held at the old number by the lookup.
10. **A thesis built on a conjunction prices the conjunction (DEC 7).** THESIS-009's number is the product of four legs with overlap; do not drift it toward the strongest leg's number because that leg feels certain. DEC 14: the lookup moved it 0.55 → 0.45 on one leg's evidence, which the decomposition then confirmed.
11. **A rendered primary may sit below 0.50 (DEC 14).** The band phrase ("close to a coin flip, leaning no") attaches to the WHOLE conjunction in the plain field, never to the thesis's first clause alone.
