# Thesis Tracker

**Active primary theses + their falsification conditions.** Auto-flags theses for retirement when conditions are met or when stalled without new evidence for 4+ weeks.

Anti-confirmation-bias scaffolding: the analyst can't quietly drop a thesis when it stops working — it has to be explicitly retired with a reason.

## Active

### THESIS-009 — Scare, Not Break; the Sellers Are Now Bitcoin's Own (the rendered primary from DEC 7)

- **Initiated:** DEC 7, 2026 (registered the run slot 1 turned on the Dec 2 encryption warning; THESIS-008 stays active to its Dec 31 horizon — theses don't compete)
- **Theme slug:** `protocol-security` (slot 2 — the driver) with `corporate-treasuries` (slot 3) and `etfs` (slots 1/5) as anchors.
- **One-line:** The Dec 2 U.S. encryption warning was a CONFIDENCE shock, not a demonstrated weakness in Bitcoin's signature math (secp256k1 ECDSA/Schnorr) — the agencies named no algorithm and judged "no immediate and widespread threat"; the labs said the weaknesses "have always existed" and are "not an immediate threat"; nine developers know of "no concrete attacks" and intend drafts by Jan 31. The 23% fall it triggered (−30.7% peak-to-trough in 3.5 days) was amplified by leverage (>$4.48B liquidated; futures selling 24× spot) and has moved the MARGINAL SELLER from stock-market allocators to Bitcoin's own holders: bitcoin-secured borrowers (Trump Media — a margin call four days after a 74%-LTV loan; filed intent to "convert unencumbered bitcoin to cash"), treasury companies with sale policies (Metaplanet — up to ~6,600 BTC, staged, to fund buybacks at mNAV <1.0×) and fund redeemers (six negative weeks ≈ −$7.8B; the cohort >40% under water). So through Jan 29, 2027: no confirmed attack; at least one top-ten corporate holder FILES a coin sale; and Bitcoin does not retake $60,000 (its level before the warning) on a Friday close — a benign stock market no longer lifts it, because the sellers are not watching the stock market.
- **Initial probability:** `p = 0.55` (decomposition: P(#1 confirmed attack) ~0.05; P(#2 no filed top-ten sale by Jan 29) ~0.30 — Metaplanet's policy is explicit and its mNAV is 0.765×, Trump Media's intent is filed, Strategy's reserve covers ~2 years so IT is unlikely to sell; P(#3 a Friday close >$60,000 by Jan 29, +26% in eight weeks) ~0.25 — scares without a broken mechanism have faded in weeks (the Binance theft) and the price is already +15% from the low, against six weeks of fund selling and three holders leaning toward sales; P(#4 three positive flow weeks by Jan 29) ~0.10, mostly inside #3 → P(any) ≈ 0.45–0.50 → 0.55 after the overlap.)
- **Arc:** 0.55 (DEC 7).
- **Current probability:** **0.55** (DEC 7 — initiation).
- **Falsification conditions** (any one retires the thesis):
  1. Bitcoin Core developers (a BIP, a bitcoincore.org notice or a second signed statement) or NIST confirm a published attack that weakens secp256k1 signatures, on or before Mar 31, 2027. **DEC 7: none — the labs' methods are withheld; interpretation (Valsorda) is not confirmation.**
  2. No company among the ten largest corporate Bitcoin holders (Strategy, Metaplanet, Twenty One, Strive, MARA, Trump Media, CleanSpark, American Bitcoin, GD Culture, Silvia — mnav.com's Dec 7 ranking, or bitcointreasuries.net's) discloses a coin SALE in a regulatory filing (8-K / 10-Q / 10-K / TSE notice) on or before Jan 29, 2027. **DEC 7: none filed; Metaplanet's policy and Trump Media's intent are filed, sales are not.**
  3. Bitcoin's Friday close (CoinGecko 00:00 UTC the next day) is above $60,000 on any Friday on or before Jan 29, 2027. **DEC 7: Dec 4 closed $45,365; spot $47,601.**
  4. U.S. spot ETF net flows (TFTC, Farside basis) are positive in three consecutive weeks ending on or before Jan 29, 2027. **DEC 7: six negative weeks running; the count starts from the week ending Dec 11.**
- **Supporting evidence (DEC 7):** the joint statement's words (no algorithm; "no immediate and widespread threat"); the labs' and developers' statements; the futures/spot ratio ($8.3B vs $349M) and $4.48B of liquidations; the Nasdaq +0.2% w/w and gold UP while BTC −22.6% (the macro channels benign — the fall was Bitcoin's own); Trump Media's Dec 2 8-K (the $450M loans at 70–74% LTV) and the Reuters-reported margin call; Metaplanet's Dec 4 policy; MSTR $64.40 with the ATM at $22.8M; −$1.80B from the funds with IBIT 85%.
- **Counter-evidence:** the +15% bounce from the Dec 5 low within 48 hours; Strategy BOUGHT 1,195 from cash through the pre-crash week (and may have bought through the crash — the Dec 7 8-K pending); Dec 2 was an inflow day (+$190.2M); the sellable supply of the named holders is small (~6,600 + a few thousand BTC ≈ one bad fund day); the Fed's quarter point is fully priced (no new macro shock pending); the labs and agencies both said "not immediate".
- **Catalysts to watch:** the Dec 7 8-K (today, ~13:00 UTC — purchases/sales during the fall; row 0.70 for Dec 7 / 14); Dec 8–9 FOMC + SEP (row 0.95); Dec 10 CPI; Dec 11 CR; Dec 11 / 18 / 25 flow prints (#4; row 0.15 for Dec 11); Dec 14 Trump Media meetings (row 0.40 by Dec 15); any Metaplanet TSE notice (the top-ten sale row 0.70 by Jan 29); the Fridays to Jan 29 (#3; row 0.25); the developers' drafts by Jan 31 (row 0.65); any published cryptanalysis (row 0.05; #1).
- **Stalled-run counter:** 0.
- **Pre-named paths (rule 9, TIERED):** UP — a filed top-ten coin sale by Dec 21 → 0.65; a Friday close <$40,000 on Dec 11 or Dec 18 → 0.65 (both → 0.70). DOWN — a Friday close >$55,000 on Dec 11 or Dec 18 → 0.45; the Dec 11 flow week positive → 0.45 (both → 0.35); a Friday close >$60,000 → #3 fires, RETIRE. Neither → hold 0.55.

### THESIS-008 — Buyers Withdrawn, Beta Exposed (active to Dec 31; no longer the rendered primary)

- **Initiated:** NOV 2, 2026 · **Theme slug:** `etfs`; anchors `fed-monetary-policy` + `corporate-treasuries`.
- **One-line (AMENDED NOV 16, NOV 23 and DEC 7 — rule 8; earlier texts in git):** Bitcoin spends the rest of 2026 below its yearly open ($87,570) because the two 2026 buyer classes are withdrawn or small — the U.S. spot ETFs net sellers (SIX straight negative weeks ≈ −$7.8B; the cohort >40% under water) and Strategy's buying small (457 / 1,195, the second mostly from cash) — while the price trades as a NON-YIELDING asset whose weekly sign is set by whichever channel is hostile: rates (Nov 13), equities (Nov 20), **or — DEC 7 amendment — a Bitcoin-specific shock (Dec 4: the Nasdaq +0.2% w/w, gold up, BTC −22.6% on the encryption warning)**. The "macro-beta" label is narrowed to the day scale when equities are the marginal narrative; the claim that a benign macro channel does not LIFT Bitcoin survives (it has now failed to lift it under benign rates, benign equities and benign gold in turn). Horizon Dec 31, 2026.
- **Arc:** 0.55 (NOV 2) → 0.65 (NOV 9) → 0.80 (NOV 16) → 0.85 (NOV 23) → **0.90 (DEC 7)**.
- **Current probability:** **0.90** (DEC 7 — the pre-named DOWN path fired exactly as written: a Friday close <$55,000 on Nov 27 or Dec 4 — Dec 4 closed $45,365 → 0.90. The second DOWN path (a Strategy or Trump Media coin SALE filed by Dec 7) did NOT fire — no filed sale (the Dec 7 8-K pending). No UP path fired (Nov 27 closed $59,872; the Nov 27 week negative). Decomposition: P(#1) ~0.01 (+89% in 3.5 weeks); P(#2) ~0.04 (Dec 11 / 18 / 25 all positive from six negative weeks); P(#3) ~0.05 (a BTC +2% day on a Nasdaq −2% day — more plausible now that BTC trades on its own news, but three weeks); P(#4) ~0.00 (a HOLD at 96% AND a Dec 11 close >$75,000) → P(any) ≈ 0.10 → 0.90. The lookup worked (rule 9).)
- **Falsification conditions** (any one retires the thesis):
  1. A Friday close (CoinGecko 00:00 UTC next day) above $87,570 on or before Dec 31. **DEC 7: $45,365 — clear (48% below).**
  2. U.S. spot ETF net flows positive in three consecutive weeks ending between Nov 6 and Dec 25. **DEC 7: Nov 27 (−$1,643.4M) and Dec 4 (−$1,798.9M) negative — the only remaining completion is Dec 11 / 18 / 25 all positive.**
  3. On any U.S. trading day before Dec 31, the Nasdaq Composite falls ≥2% while Bitcoin rises ≥2% on the same UTC day. **DEC 7: Dec 4 Nasdaq −2.4% / BTC −14% — not fired; no BTC +2% UTC day Nov 23 – Dec 4 (Dec 6 → 7 +7.8% was a Sunday).**
  4. The FOMC holds on Dec 9 AND Bitcoin's Friday close on Dec 11 is above $75,000. **DEC 7: impossible on price (+58% needed); the HOLD leg alone (4%) does not fire it.**
- **Stalled-run counter:** 0 (material evidence both ways).
- **Pre-named paths (for the DEC 14 run):** UP — none realistic; a Friday close >$60,000 on Dec 11 → 0.85 (the mechanism weakening, not the price letter). DOWN — a filed coin sale by Strategy, Trump Media or Metaplanet by Dec 14 → 0.95 (the ceiling). Otherwise hold 0.90. **Retirement at Dec 31 (the Jan 4 run): CONFIRMED if all four falsifiers survive — log the lesson that the PRICE letter was right from NOV 2 while the MECHANISM was amended three times (equity beta → hostile channel → any shock); a thesis whose letter outlives its mechanism is a price call wearing a model.**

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
9. **Pre-name the paths (NOV 2) — including a PRICE path (NOV 9) — in TIERS (NOV 16).** DEC 7: both tiers were needed again (the −23% week overshot the single $55,000 level by $10,000).
10. **A thesis built on a conjunction prices the conjunction (DEC 7).** THESIS-009's 0.55 is the product of four legs with overlap; do not drift it toward the strongest leg's number (0.95) because that leg feels certain.
