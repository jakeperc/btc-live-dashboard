# Actor: Strategy (formerly MicroStrategy / MSTR)

- **Slug:** `strategy-mstr`
- **Category:** Corporate
- **Role:** Largest corporate Bitcoin holder; sets cadence + capital-raise patterns for the cohort
- **First tracked:** MAY 18, 2026
- **Last updated:** DEC 14, 2026

## Snapshot

- **DEC 14, 2026 — BOUGHT 500 THROUGH THE CRASH AT $48,270 FROM A WIDE-OPEN ATM; 92% OF THE SHARE MONEY WENT TO STRC; NO SALES; THE DEC 14 8-K PENDING.** **Dec 7 8-K (Nov 30 – Dec 6):** 500 BTC / $24.1M / **$48,270** (the first buy ever below $55,000); 4,371,371 MSTR shares sold for **$319.7M net** (≈ $73 average — the sales preceded the Dec 3–4 collapse to $64.40); $292.7M → 3,033,157 STRC repurchased (12.1× the coin spend); $2.9M → USD Cash; **853,000 / $64.32B / $75,409**; USD Reserve **$3.70B** (−$17.2M of preferred dividends); USD Cash **$813.5M**; $600.6M left on the $4.0B program; no sales. Spot $46,861 (Dec 14) = **−38% vs basis** (≈ $24B unrealized loss). MSTR's price this week NOT pulled (do before any premium claim; compute from the share count, never mnav.com). **Ledger:** the Dec 7/14 purchase row **HIT at 0.70 (0.09)** on this filing; the SALE-by-Dec-7 row **MISS at 0.35 (0.1225)**; NEW: a purchase in the Dec 14 / Dec 21 8-K **0.85 (final)**; memory-only: a SALE in any 8-K by Jan 25 **0.25**. **Model note (three valves):** the SHARE valve reopened wide in the crash week ($22.8M → $319.7M) and the CASH valve went idle (+$2.9M) — the valves alternate with the premium: when MSTR trades rich enough the ATM funds everything; when it does not, cash does. Coins' share of ATM proceeds: 40% → 29% → 14% → **7.5%** — the ATM is now a preferred-retirement machine with a coin rounding error. **Candidate C1 instance 4** (ATM proceeds + a buy). The SELL leg: below basis (YES, 38%), the premium gone by the issuer's measure (UNKNOWN this week — MSTR not pulled; the $73 ATM average says it was open Nov 30 – Dec 2), a dividend clock (daily STRC) — two of three near; the ATM being open argues AGAINST a sale (C1: a coin sale with the ATM open retires it). **The Dec 14 8-K (Dec 7–13) was NOT on EDGAR at 11:25 UTC** — filings since Dec 7: Form 144 (Dec 8, Dec 11), Form 4 (Dec 9); lands ~13:00 UTC. [Dec 7 8-K](https://www.sec.gov/Archives/edgar/data/1050446/000119312526488929/mstr-20261207.htm) · [EDGAR submissions](https://data.sec.gov/submissions/CIK0001050446.json)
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

1. **The Dec 14 8-K (Dec 7–13, the rebound week):** a buy (C1's 5th; the 0.85 row HITs)? From the ATM (MSTR this week — pull a dated close from two outlets) or cash? Did the STRC claim stay at ~12×?
2. The reserve's trajectory: $3.70B + $813.5M cash; with the ATM funding STRC again, is the reserve back to a dividends-only clock (~2.1 years)?
3. Does the STRC rate (12% for December) hold for January, and does STRC trade below par?
4. Saylor succession; treasury policy at 1M BTC — long-tail.

## Source priority for this actor

1. `sec.gov/edgar` — 8-Ks (the Ex. 99.1 carries the release); `data.sec.gov/submissions/CIK0001050446.json` for presence.
2. `strategy.com` dashboard (403) / mnav.com (live level only, basis stated) — never for a row.
3. The Block / Bitcoin.com News for dated MSTR closes (two outlets before rendering).
4. Saylor public statements — unconfirmed until a filing corroborates.
