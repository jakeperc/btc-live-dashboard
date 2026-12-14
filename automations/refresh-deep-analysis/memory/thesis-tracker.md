# Thesis Tracker

**Active primary theses + their falsification conditions.** Auto-flags theses for retirement when conditions are met or when stalled without new evidence for 4+ weeks.

Anti-confirmation-bias scaffolding: the analyst can't quietly drop a thesis when it stops working — it has to be explicitly retired with a reason.

## Active

### THESIS-009 — Scare, Not Break; the Sellers Are Now Bitcoin's Own (the rendered primary from DEC 7)

- **Initiated:** DEC 7, 2026 (registered the run slot 1 turned on the Dec 2 encryption warning; THESIS-008 stays active to its Dec 31 horizon — theses don't compete)
- **Theme slug:** `protocol-security` (the driver) with `corporate-treasuries` and `etfs` as anchors.
- **One-line:** The Dec 2 U.S. encryption warning was a CONFIDENCE shock, not a demonstrated weakness in Bitcoin's signature math (secp256k1 ECDSA/Schnorr) — the agencies named no algorithm; the labs said the weaknesses "have always existed" and are "not an immediate threat"; the developers know of "no concrete attacks" and intend drafts by Jan 31. The 23% fall it triggered was amplified by leverage (>$4.48B liquidated; futures selling 24× spot) and moved the MARGINAL SELLER from stock-market allocators to Bitcoin's own holders: bitcoin-secured borrowers (Trump Media), treasury companies with sale policies (Metaplanet — ~15%, staged) and fund redeemers (six negative weeks ≈ −$7.8B). So through Jan 29, 2027: no confirmed attack; at least one top-ten corporate holder FILES a coin sale; and Bitcoin does not retake $60,000 on a Friday close — a benign stock market no longer lifts it. **DEC 14 texture:** the week tested the claim both ways — the funds turned POSITIVE (+$570.8M, FBTC-led — a dip-buy through the adviser channel, pre-registered as such) and no holder filed a sale; the NYT/Ruffing reports made the scare SOUND worse without measuring it and the price did not make a new low; Bitcoin +2.5% while the Nasdaq −2.5% (a hostile stock market did not sink it either — the "own story" claim holds in both directions at week scale).
- **Initial probability:** `p = 0.55` (DEC 7 decomposition in git).
- **Arc:** 0.55 (DEC 7) → **0.45 (DEC 14)**.
- **Current probability:** **0.45** (DEC 14 — the pre-named DOWN path fired exactly: the Dec 11 flow week positive → 0.45; the second DOWN path (a Friday close >$55,000 on Dec 11) did NOT fire — Dec 11 closed $46,947; no UP path fired (no filed sale; no Friday <$40,000). Decomposition now: P(#1) ~0.07 (the NYT says the attack is serious and non-quantum; Ruffing "seriously concerned"; still no publication); P(#2 no filed top-ten sale by Jan 29) ~0.35 (Trump Media silent through its Dec 14 meetings; Metaplanet no notice; smaller holders selling per trade press — not top-ten); P(#3 a Friday close >$60,000, +28% in seven Fridays) ~0.25; P(#4 three positive weeks by Jan 29 — count 1 of 3) ~0.30, largely inside #3 → P(any) ≈ 0.55 → 0.45. The lookup worked (rule 9).)
- **Falsification conditions** (any one retires the thesis):
  1. Bitcoin Core developers (a BIP, a bitcoincore.org notice or a second signed statement) or NIST confirm a published attack that weakens secp256k1 signatures, on or before Mar 31, 2027. **DEC 14: none — the NYT report (via The Block) and Ruffing's "we can assume" are not confirmation; the memory row 0.05 → 0.10.**
  2. No company among the ten largest corporate Bitcoin holders (Strategy, Metaplanet, Twenty One, Strive, MARA, Trump Media, CleanSpark, American Bitcoin, GD Culture, Silvia — mnav.com's Dec 7 ranking, or bitcointreasuries.net's) discloses a coin SALE in a regulatory filing (8-K / 10-Q / 10-K / TSE notice) on or before Jan 29, 2027. **DEC 14: none filed (EDGAR CIK 1849635 nothing after Dec 2; Strategy's Dec 7 8-K "no sales"; no Metaplanet notice).**
  3. Bitcoin's Friday close (CoinGecko 00:00 UTC the next day) is above $60,000 on any Friday on or before Jan 29, 2027. **DEC 14: Dec 11 closed $46,947.**
  4. U.S. spot ETF net flows (TFTC, Farside basis) are positive in three consecutive weeks ending on or before Jan 29, 2027. **DEC 14: the week ending Dec 11 +$570.8M — count 1 of 3 (Dec 18 and Dec 25 would complete it).**
- **Supporting evidence (DEC 14):** the price absorbed worse protocol headlines without a new low (the fear priced, not resolved); IBIT +$42.2M only — the institutional channel still absent; Strategy's coins 7.5% of its ATM proceeds (the buyer-of-last-resort is token); Metaplanet's and Trump Media's sale machinery unchanged; Nasdaq −2.5% w/w did not drag BTC (own-story claim).
- **Counter-evidence:** +$570.8M returned (the first positive week in seven; Dec 8 +$418.1M the largest day since Oct 21); Strategy BOUGHT through the crash (500 at $48,270); no holder filed a sale in the first week after the crash; the Dec 9 hike passed with a $50,894 spike; the Fed is done until Jan 27.
- **Catalysts to watch:** the Dec 14 8-K (~13:00 UTC; the purchase row 0.85); the Dec 18 flow print (row 0.40; #4 count); Trump Media's post-meeting filings (row 0.40 by Dec 15); any Metaplanet TSE notice; the Fridays to Jan 29 (#3; row 0.35); the developers' drafts by Jan 31 (row 0.65); any published cryptanalysis (row 0.10; #1); Jan 27 FOMC (row 0.85).
- **Stalled-run counter:** 0.
- **Pre-named paths (rule 9, TIERED — for DEC 21):** UP — a filed top-ten coin sale → 0.55; the Dec 18 week NEGATIVE AND a Friday close <$45,000 on Dec 18 → 0.55 (both → 0.60). DOWN — the Dec 18 week positive → 0.35; a Friday close >$55,000 on Dec 18 → 0.35 (both → 0.25); a Friday close >$60,000 → #3 fires, RETIRE; Dec 18 AND Dec 25 positive → #4 fires (the Jan 4 run). Neither → hold 0.45.

### THESIS-008 — Buyers Withdrawn, Beta Exposed (active to Dec 31; no longer the rendered primary)

- **Initiated:** NOV 2, 2026 · **Theme slug:** `etfs`; anchors `fed-monetary-policy` + `corporate-treasuries`.
- **One-line (AMENDED NOV 16, NOV 23 and DEC 7 — rule 8; earlier texts in git):** Bitcoin spends the rest of 2026 below its yearly open ($87,570) because the two 2026 buyer classes are withdrawn or small — the U.S. spot ETFs net sellers (six straight negative weeks ≈ −$7.8B through Dec 4) and Strategy's buying small — while the price trades as a NON-YIELDING asset whose weekly sign is set by whichever channel is hostile: rates, equities, or a Bitcoin-specific shock; a benign macro channel does not LIFT it. **DEC 14 texture: the first positive flow week in seven (+$570.8M) and a +2.5% week with the Nasdaq −2.5% — the "benign channel never lifts it" clause is intact (no benign channel this week: the Fed hiked, the dollar rose), but the "buyers withdrawn" clause took its first dent.** Horizon Dec 31, 2026.
- **Arc:** 0.55 (NOV 2) → 0.65 (NOV 9) → 0.80 (NOV 16) → 0.85 (NOV 23) → 0.90 (DEC 7) → **0.90 (DEC 14, HELD)**.
- **Current probability:** **0.90** (DEC 14 — no pre-named path fired: Dec 11 closed $46,947 (not >$60,000); no filed coin sale. HELD by the lookup (rule 9). Decomposition drift logged: P(#1) ~0.00 (+84% in 2.5 weeks); P(#2) ~0.12 (Dec 11 positive — count 1 of 3; needs Dec 18 AND Dec 25, Christmas week); P(#3) ~0.04; P(#4) 0.00 (DEAD — the Fed raised) → P(any) ≈ 0.15 → arithmetic 0.85. The DEC 7 paths omitted a FLOW path; the lookup governs this run and the DEC 21 paths below add it.)
- **Falsification conditions** (any one retires the thesis):
  1. A Friday close (CoinGecko 00:00 UTC next day) above $87,570 on or before Dec 31. **DEC 14: $46,947 — clear.**
  2. U.S. spot ETF net flows positive in three consecutive weeks ending between Nov 6 and Dec 25. **DEC 14: Dec 11 POSITIVE (+$570.8M) — count 1 of 3; Dec 18 AND Dec 25 must both be positive.**
  3. On any U.S. trading day before Dec 31, the Nasdaq Composite falls ≥2% while Bitcoin rises ≥2% on the same UTC day. **DEC 14: not fired — Dec 7 Nasdaq −1.5% / BTC +2.2% (the Nasdaq short of −2%); Dec 10 Nasdaq −3.0% / BTC −7.0% (same sign — a day-scale beta instance); Dec 9 Nasdaq +0.2% / BTC +6.6%.**
  4. The FOMC holds on Dec 9 AND Bitcoin's Friday close on Dec 11 is above $75,000. **DEC 14: DEAD — the Fed raised 12–0.**
- **Stalled-run counter:** 0.
- **Pre-named paths (for the DEC 21 run):** UP — the Dec 18 week positive → 0.80 (#2 live at 2 of 3); a Friday close >$60,000 on Dec 18 → 0.80 (both → 0.70). DOWN — the Dec 18 week negative → 0.95 (#2 dead; only #1 and #3 remain); a filed coin sale by Strategy / Trump Media / Metaplanet → 0.95. **Retirement at Dec 31 (the Jan 4 run): CONFIRMED if the surviving falsifiers hold — write the pre-drafted lesson (a price letter that outlived three mechanism amendments: equity beta → hostile channel → any shock; a thesis whose letter outlives its mechanism is a price call wearing a model).**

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
