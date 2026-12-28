# Heuristics

**Distilled rules learned across multiple observation cycles.** Promoted from patterns by `/consolidate-deep-analysis` (quarterly), not by individual runs.

Each entry: rule statement, supporting evidence (cite run dates), counter-evidence, current confidence (`low` / `medium` / `high`), and what would retire it.

## Active heuristics

### Candidate

#### C1. Strategy's buying follows its share valve, not its cost basis (CANDIDATE — proposed NOV 23, 2026, replacing retired #3)

- **Rule:** WHETHER Strategy buys in a week is governed by whether its common-stock ATM sold shares that week (the valve open by the issuer's OWN premium measure, read from the 8-K, never from mnav.com): 9 buys in the 10 filings with ATM proceeds since Aug 24 (the one idle filing, Oct 26, had ZERO ATM); the Sep 21 cash buy is the second valve. Price-vs-basis does NOT gate buying — Nov 16: 485 BTC at $68,887 vs a $75,452 basis. HOW MUCH = ATM proceeds minus the preferred-buyback claim (coins' share of ATM proceeds: 40% Nov 2 → 29% Nov 9 → 14% Nov 16 — trending to zero). SELLING keeps the old form (below basis + the premium gone by the issuer's measure + a dividend clock) — untested since August; the $4.75B reserve is the counter-weight.
- **Evidence:** 3 cycles — NOV 23 (the re-read #3 record) + **DEC 7: the Nov 23 8-K (457 BTC; ATM proceeds) and the Nov 30 8-K (1,195 BTC at $59,842 — $22.8M ATM + $48.7M USD Cash; STRC $227.1M repurchased FROM CASH) — supporting instances 2 and 3 (ATM proceeds + a buy in both), with a refinement: when the ATM shrinks (the premium thin — mnav.com's EV-basis 1.03×), the CASH reserve ($810.6M USD Cash after moving $1.0B from the $3.71B reserve) becomes the operative valve, and SIZE then follows the cash line, not the ATM line (1,195 > 457 while the ATM fell). Three valves: ATM (WHETHER-by-premium), cash (WHETHER-by-reserve), coin sales (the SELL leg).** **DEC 14 — instance 4: the Dec 7 8-K (the crash week): 500 BTC at $48,270 from a $319.7M ATM (coins 7.5%; STRC $292.7M; cash +$2.9M) — ATM proceeds + a buy; and a refinement: the valves ALTERNATE — the share valve reopened wide (MSTR $79–85 Nov 30 – Dec 2) and the cash valve went idle; under stress the company sold shares, not coins (the SALE row MISSED).** **DEC 21 — instance 5: the Dec 14 8-K (Dec 7–13): 500 BTC at $47,590 ($23.8M) from a $364.9M ATM (STRC $307.2M — 13×; USD Cash +$33.9M) — ATM proceeds + a buy; coins 6.5% of ATM proceeds (40 → 29 → 14 → 7.5 → 6.5%). Refinement: when the ATM is wide it funds everything (coins, STRC, a cash top-up) and cash is a SINK, not a buy valve — alternation holds as "the ATM when open, cash when not".** **DEC 28 — instance 6: the Dec 21 8-K (Dec 14–20): 1,500 BTC at $45,551 ($68.3M) from a $629.5M ATM (STRC $328.3M — 4.8×; USD Cash +$232.9M — 37%) — ATM proceeds + a buy; coins' share ROSE to 10.8% (the first rise since October) while the share valve funded a cash build. Six supporting instances, zero counter.** Promotion-eligible at consolidation. **Retire if:** two filings with ATM proceeds and no purchase; or a purchase with the ATM shut and USD Cash flat; or a coin sale with the ATM open. The Dec 28 and Jan 4 8-Ks are tests 7 and 8.

_Cross-current patterns below their 3-cycle floor stay in `cross-current-patterns.md` as candidates, not here._

## Promoted heuristics

_(promoted at the Q3 2026 consolidation — the first-ever consolidation pass, run SEP 26, 2026 covering MAY 18 – SEP 26, 2026 / 17 weekly cycles. Each cites its supporting run dates; re-test at the next consolidation.)_

#### 1. Buyer-class convergence dominates when ETFs and corporate treasuries accumulate together

- **Rule:** When U.S. spot ETF flows AND at least one major corporate treasury are both net-accumulating in the same cycle, float scarcity is the dominant pricing dynamic and the move tends to be the year's largest. The two classes converging is a stronger signal than either alone.
- **Evidence (3 cycles):** MAY 18 seed · SEP 13 (ETFs +$3.52B + Strategy +4,603 above cost → +25% on the month) · SEP 26 (ETFs +$2.98B/7d + Strategy 950 + Strive 1,355 + a statutory reserve-lock bill → +11% to an 8-month high).
- **Counter-evidence:** none — the inverse (both classes paused together) has approached twice but never fully fired; see #2.
- **Confidence:** medium. See `cross-current-patterns.md` "Buyer-class convergence on scarce float".
- **Retire if:** a cycle where both classes accumulate together produces a flat or negative week with no offsetting macro shock.

#### 2. ETF flows and corporate treasury buying run on independent clocks

- **Rule:** Spot ETF flows answer the market's NEXT-move repricing (rate or policy) within a day. Corporate treasury buying (Strategy) answers its own price-vs-cost-basis and share-premium calendar, on a weekly filing cadence. The two pillars converging (both buying, or both pausing) is a stronger tell than either one's direction alone — but convergence is not automatic, because the clocks differ.
- **Evidence (15 cycles):** MAY (divergence) → JUN–JUL (convergence in retreat) → AUG 3–19 (corporate distributes below cost while flows whipsaw) → AUG 31 (valve reopens above cost) → SEP 13–16 (a near dual-pause: −$753M/6 sessions + two covering 8-Ks) → SEP 26 (reverses on one Friday print — both buy together, feeding #1) → **OCT 16 (a clean divergence: the funds sold on the Fed's next move — −$487M on the minutes, −$262M on CPI — while Strategy bought in a fourth straight above-basis filing, sized to its premium; two clocks, same fortnight).**
- **Confidence:** high — the best-evidenced pattern in memory. Default frame before reaching for a single-pillar explanation.
- **Retire if:** the two pillars move in lockstep on the SAME clock for 3+ consecutive cycles (would mean the independent-clocks premise has broken down).

#### 3. Corporate treasury capital allocation is price-vs-basis gated, not doctrine — RETIRED NOV 23, 2026 (see Retired; successor: Candidate C1)

#### 4. Energy re-shock hardens the Fed's rate path every time; de-escalation does not buy a pivot when core inflation binds

- **Rule:** An oil/energy geopolitical RE-SHOCK (supply disruption, tanker/pipeline strikes) reliably feeds through to PPI/CPI within one data cycle and hardens the Fed's hawkish path. The mirror does NOT hold with the same strength: energy RELIEF (a ceasefire, a de-escalation) does not buy a dovish pivot once core inflation is already binding — the asymmetry is the pattern, not either direction alone.
- **Evidence (5 cycles incl. the mirror):** JUN 17 (US–Iran deal, same day as a hawkish FOMC — relief bought no pivot) · JUL 24 (ceasefire collapse → Brent >$100 → re-hardened) · SEP 9–10 (Iran tanker/missile strikes → Brent $100→$107.63 → PPI/CPI reaccelerate → the Sep hike) · SEP 11 (Saudi pipeline strike fed the same hike) · SEP 16 (Warsh: the Fed "cannot affect any individual price… whether it be oil" — hiked anyway).
- **Confidence:** high. Named mechanism, 5 consistent cycles, zero counter-instances. OCT 16 — 6th cycle at the data level (September CPI energy +5.2% m/m → December ~90%). **NOV 16 — the MIRROR at the data level: Brent fell $108 → ~$94 through late October/early November, yet October CPI energy still printed +0.7% m/m and core +0.3% a third month → the path hardened to 97–100% (and a 50bp question opened). Relief bought nothing because core binds — the asymmetry holds; log as mirror instance 3 (JUN 17, NOV 9, NOV 16).**
- **Retire if:** a confirmed energy re-shock (Brent sustained >$10 above its pre-shock level for 2+ weeks) fails to move CPI/PPI expectations or the Fed's priced path within one data cycle.

#### 5. Regulatory clarity and monetary ease are reinforcing complements, not substitutes — but each can now act alone

- **Rule:** A structural regulatory unlock (legislative or administrative) landing within ~2 weeks of a Fed policy pivot compounds; the inverse (a regulatory setback landing with a hawkish Fed action) compounds the other way. Across most of 2026 this held as the dominant framing. **Scope-narrowed at the Q3 2026 consolidation:** the rule describes how allocators behave AT THE MARGIN when neither leg is independently strong — it stops predicting the outcome once one leg (here, ETF/corporate demand) is strong enough to act without the other's support.
- **Evidence (14 cycles):** MAY 18 seed → JUN 24/28 (hawkish Fed + ethics collapse, mirrored) → JUL 26 (regulatory leg dead, monetary leg live-hike) → AUG 7 (convergence literalized into Sep 15–16) → AUG 19 (the administrative 3rd leg) → SEP 13 (the priced inverse) → SEP 16 (fired literally: a hike a day after cloture failed) → **SEP 26, first clean counter-instance: no clarity, a MORE hostile rate path, AND the funds' best week of 2026** — the marginal buyer wasn't allocating on policy or rates; it was buying a breakout.
- **Confidence:** medium-high on the original form (13 cycles); the Sep 26 case is a scope limit, not a falsification — log further counter-instances before re-widening.
- **Retire if:** 2 more clean counter-instances fire within the next 2 quarters (would mean the "reinforcing complements" frame has stopped being the default case).

## Retired heuristics

_(kept for audit so a future run doesn't re-propose the same rule. Retired at the Q3 2026 consolidation unless noted.)_

#### Corporate treasury capital allocation is price-vs-basis gated (#3 — RETIRED NOV 23, 2026 on its own pre-named falsifier)

- **Original rule (rewritten 3×: May 20 → Sep 13 → Sep 26):** buy/sell/idle is governed by spot vs the average cost basis plus an open valve — above basis + the ATM at a premium or designated cash → buy; below basis + a thin premium + a dividend due → sell coins. Evidence: JUN–AUG ~6,948 sold below basis; AUG 31 – NOV 9 eight buys in nine above-basis filings; the Sep 21 cash buy.
- **Retirement trigger:** the Nov 16 8-K — 485 BTC bought Nov 9–15 at $68,887 against a $75,452 basis, the first fully below-basis week since August, with the ATM selling $244.7M (84% to STRC buybacks). The NOV 16 run pre-committed: "a BUY retires it as written." Hygiene rule 4.
- **Lesson:** the rule confused a correlate (price above basis) with the mechanism (the ATM valve open by the issuer's own measure). Above-basis weeks and ATM-open weeks coincided Aug–Nov; the first week they diverged, the valve won. Successor: Candidate C1 (the valve gates WHETHER; the buyback claim sizes HOW MUCH; the old three-condition form survives for SELLING only). Ledger cost of the old frame: the 0.55 row scored 0.2025 (Corporate N=14, −0.36 — twelve of fourteen under-priced).

#### Float scarcity buffers ETF outflows unconditionally (RETIRED — decisive contradiction JUN 5, 2026; formally closed at Q3 consolidation)

- **Original rule:** When ≥18M of 19.7M mined BTC sits in long-term-holder cohorts, marginal ETF inflows/corporate buys move price more than equivalent outflows pressure it — asymmetry is the dominant dynamic regardless of leverage.
- **Retirement trigger:** JUN 5, 2026 — a 13-day/$4.4B outflow streak plus $1.8B of leveraged forced liquidations cascaded price ~17% further to sub-$60K. The buffer holds for passive/discretionary selling; it fails once leverage is in the loop, because the marginal seller stops being discretionary.
- **Why closed now, not carried as a scope-corrected candidate:** the file carried a "passive-only" form for 16 subsequent runs with zero fresh supporting cycles (no clean passive-only outflow week has recurred). Re-propose fresh rather than resurrecting an untested carry-over.
- **Lesson:** never cite a contained drawdown under passive outflows as evidence a floor holds under a leveraged cascade. Preserved in `cross-current-patterns.md`'s "Leverage-cascade × ETF-outflow feedback loop" and the `etf-passive-outflow + leverage → reflexive-liquidation-cascade` edge (`strong`).

#### Sovereign reserves lead institutional product launches (RETIRED — stale, thin, contradicted-in-miniature)

- **Original rule:** Sovereign Bitcoin reserve announcements precede institutional product launches by ~8–12 weeks.
- **Retirement reason:** seeded MAY 18 on one weak instance (the Trump EO → first pension allocation, ~12 weeks) plus one instance that undermined its own claimed lag (Texas reserve → SEC 401(k) guidance in ~12 days, far too fast). Seventeen subsequent runs — including active sovereign-reserve tracking (Bhutan's drawdown, the Sep 26 reserve-lock bill) — produced zero fresh engagement with this claim. A pattern that never recurs in 4+ months of active coverage of its own subject is dead, not dormant.
- **Lesson:** don't seed a heuristic from a single ambiguous instance where the counter-evidence arrived in the SAME observation. Wait for the pattern to repeat before naming it.

## Promotion protocol

- **Candidate** — proposed by a single run from observed evidence. No analytical weight.
- **Promoted** — `/consolidate-deep-analysis` confirms ≥3 cycles of supporting evidence and <50% counter-evidence ratio. Now usable as a prior in Phase 3 drafting.
- **Retired** — counter-evidence accumulates or a single decisive contradiction. Stays in retired section.

## Hygiene rules

1. **Heuristics are not theses.** Theses are the current week's bet; heuristics are durable patterns.
2. **Cite run dates as evidence.** Anyone reading should be able to find the supporting run in `theme-history.jsonl`.
3. **Two cycles is not three.** Don't promote on flimsy evidence — the cost of a bad heuristic is biased priors for months.
4. **One decisive contradiction retires a heuristic.** Don't keep limping along. Better to retire and re-propose later than to apply a known-broken rule.
