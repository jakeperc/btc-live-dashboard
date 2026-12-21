# Actor: Strategy (formerly MicroStrategy / MSTR)

- **Slug:** `strategy-mstr`
- **Category:** Corporate
- **Role:** Largest corporate Bitcoin holder; sets cadence + capital-raise patterns for the cohort
- **First tracked:** MAY 18, 2026
- **Last updated:** DEC 21, 2026

## Snapshot

- **DEC 21, 2026 — BOUGHT 500 AGAIN AT $47,590 FROM A $365M ATM; 84% OF THE SHARE MONEY TO STRC, 9% TO CASH, 6.5% TO COINS; THE PROGRAM RAISED TO $5B; NO SALES; THE DEC 21 8-K PENDING.** **Dec 14 8-K (Dec 7–13; accession 0001193125-26-495265):** 500 BTC / $23.8M / **$47,590**; 5,548,373 MSTR shares sold for **$364.9M net** (≈ $66 average); $307.2M → 3,341,810 STRC repurchased (13× the coin spend); **$33.9M → USD Cash**; the digital-credit repurchase program **$4.0B → $5.0B** ($1.29B left); **853,500 / $64.35B / $75,392**; USD Reserve **$3.68B** (−$15.7M dividends); USD Cash **$847.4M**; no bitcoin sales mentioned. **Dec 16 8-K:** STRC 12.00% for January record dates; daily dividends on all four series. Spot $45,096 (Dec 21) = **−40% vs basis** (≈ $26B unrealized loss). MSTR's price NOT pulled again (compute the premium from the share count, never mnav.com). **Secondary (Cointelegraph Dec 16):** the IR head Chaitanya Jain, on a Dec 14 podcast — the company "did overissue" STRC and may hold back more cash; ~$2.3B of STRC retired since Oct 1 vs ~$402M of coins. **Ledger:** the Dec 14/21 purchase row **HIT at 0.85 (0.0225 — residual −0.15)**; NEW: a purchase in the Dec 21 / Dec 28 8-K **0.85 (final)**; memory-only: a SALE in any 8-K by Jan 25 **0.25 HELD**. **Model note (three valves) — refinement:** when the ATM is WIDE it funds everything — coins, STRC AND a cash top-up — so cash is a sink while the share valve runs and a buy valve only when it is shut (Sep 21; Nov 30); "alternation" = the ATM when open, cash when not. Coins' share of ATM proceeds: 40% → 29% → 14% → 7.5% → **6.5%**. **Candidate C1 instance 5.** The SELL leg: below basis (YES, 40%), the premium gone by the issuer's measure (UNKNOWN — the ATM ran $365M, so NO by inference), a dividend clock (daily STRC) — the open ATM argues AGAINST a sale. **The Dec 21 8-K (Dec 14–20) was NOT on EDGAR at ~11:40 UTC** — filings since Dec 14: Form 144 + Form 4 (Dec 15), 8-K + Form 144 (Dec 16), Form 4 (Dec 17); lands ~13:00 UTC. [Dec 14 8-K](https://www.sec.gov/Archives/edgar/data/1050446/000119312526495265/mstr-20261214.htm) · [Dec 16 8-K](https://www.sec.gov/Archives/edgar/data/1050446/000119312526498519/mstr-20261215.htm) · [EDGAR submissions](https://data.sec.gov/submissions/CIK0001050446.json)
- **DEC 14, 2026 (condensed DEC 21; git) — BOUGHT 500 THROUGH THE CRASH AT $48,270 FROM A $319.7M ATM; 92% TO STRC; NO SALES.** 853,000 / $75,409; reserve $3.70B; cash $813.5M (+$2.9M — idle); C1 instance 4; the purchase row HIT 0.70; the SALE row MISS 0.35.
- **DEC 7, 2026 (condensed DEC 14; git) — TWO BUYS, THE SECOND MOSTLY FROM CASH; THE ATM $22.8M; MSTR $64.40.** Nov 23 8-K: 457 / $64,898; the program → $4.0B; $1.0B reserve → cash. Nov 30 8-K: 1,195 / $59,842 ($22.8M ATM + $48.7M cash); STRC $227.1M from cash; 852,500 / $75,424; reserve $3.71B; cash $810.6M. MSTR $79.55 (Nov 30) → $85.39 (Dec 1) → $64.40 (Dec 4; The Block). The purchase row HIT at 0.70.
- **NOV 23 / NOV 16 / NOV 9 / NOV 2, 2026 (condensed; git):** 485 below basis on a $245M ATM (heuristics #3 RETIRED; C1 born); 1,036 on $283.8M; 811 on $164.0M; the idle Oct 26 filing; the Q3 8-K (5,552 sold).
- **OCT 24 – SEP 13 / JUN – AUG / MAY 2026 (condensed):** the six above-basis trickle buys; the Sep 21 cash buy (950); the Sep 1 MSCI letter; the three below-cost dividend sales (~6,948); the May burst (24,869).
- Lead: Michael Saylor (executive chairman); Phong Le (CEO).

## Pattern: weekly disclosure cadence

- The Monday 8-K (~13:00 UTC) is the tell in ALL directions: the BTC line (buy / sale / none), the ATM line (size and split), the USD Cash line, the USD Reserve line, and the preferred-repurchase line. Read all five.
- Social posts are not disclosures; only 8-K filings count. No cadence break (>2 weeks) observed in 2026.

## Capital-markets reflexivity (model — MAY 20; REFINED through NOV 23; THREE VALVES DEC 7; ALTERNATION DEC 14)

- **WHETHER (buy) — valve 1, the ATM:** a filing with common-ATM proceeds has carried a coin purchase in 12 of 13 since Aug 24 (the one idle, Oct 26, had ZERO ATM); the ATM opens on the issuer's OWN premium measure. Price-vs-basis does NOT gate it (Nov 16 → Dec 6: four below-basis buys, the last at $48,270).
- **WHETHER (buy) — valve 2, cash:** when the ATM is thin, the company buys from USD Cash (Sep 21; Nov 30) — and repurchases STRC from cash too. DEC 14: with the ATM back on, cash went idle — the valves ALTERNATE, they do not stack.
- **HOW MUCH:** ATM proceeds minus the preferred-buyback claim (now 92%), plus designated cash. Dec 7: coins $24.1M vs STRC $292.7M (12.1×).
- **WHETHER (sell) — valve 3:** below basis + the premium gone by the issuer's measure + a dividend clock → coins sold (Jun / Jul / Aug; 5,552 in Q3). Untested since August; the open ATM in the crash week is the strongest evidence yet that the company sells SHARES, not coins, under stress.
- **Falsifiers of Candidate C1:** two filings with ATM proceeds and no purchase; a purchase with the ATM shut and USD Cash flat; a coin sale with the ATM open. Supporting instances: Nov 16, Nov 23, Nov 30, **Dec 7** (4) — promotion-eligible.
- **Index risk:** RESOLVED (the Nov 30 deletion a one-day non-event; `actors/msci.md` archived).

## Causal links

- → `themes/corporate-treasuries.md` (dominant holder) · ← share-price premium (the ATM valve) · ← the USD reserve (the cash valve) · ← the dividend clock (the sell valve) · → float-compression (two-way in 2026) · → `preferred-funded → conditional supply` (7 observations)

## Open questions

1. **The Dec 21 8-K (Dec 14–20, the −2.4% week):** a buy (C1's 6th; the 0.85 row HITs)? Did the ATM stay wide with MSTR near its lows (pull a dated close from two outlets), and did the "overissue" remark show up as less STRC retirement / more cash?
2. The reserve's trajectory: $3.68B + $847.4M cash (cash RISING from the ATM); with STRC funded from shares, the reserve is on a dividends-only clock (~2.1 years) — does the $5.0B program ever draw on it?
3. STRC held 12% for January (Dec 16 8-K) — does it trade below par, and does the repurchase pace (~$300M/week) continue after the "overissue" admission?
4. Saylor succession; treasury policy at 1M BTC — long-tail.

## Source priority for this actor

1. `sec.gov/edgar` — 8-Ks (the Ex. 99.1 carries the release); `data.sec.gov/submissions/CIK0001050446.json` for presence.
2. `strategy.com` dashboard (403) / mnav.com (live level only, basis stated) — never for a row.
3. The Block / Bitcoin.com News for dated MSTR closes (two outlets before rendering).
4. Saylor public statements — unconfirmed until a filing corroborates.
