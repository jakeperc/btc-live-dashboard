# Actor: Strategy (formerly MicroStrategy / MSTR)

- **Slug:** `strategy-mstr`
- **Category:** Corporate
- **Role:** Largest corporate Bitcoin holder; sets cadence + capital-raise patterns for the cohort
- **First tracked:** MAY 18, 2026
- **Last updated:** DEC 7, 2026

## Snapshot

- **DEC 7, 2026 — TWO MORE BUYS, THE SECOND MOSTLY FROM CASH; THE SHARE VALVE DOWN TO $22.8M; THE STAKE 37% UNDER WATER; THE SHARES $64.40.** **Nov 23 8-K (Nov 16–22):** 457 BTC / $29.6M / $64,898; 851,305; the preferred-repurchase program raised $3.0B → $4.0B; up to $1.0B moved USD Reserve → USD Cash ($3.73B / $1.09B after). **Nov 30 8-K (Nov 23–29): 1,195 BTC / $71.5M / $59,842 — $22.8M from MSTR ATM sales + $48.7M from USD Cash; STRC repurchased 2,316,243 / $227.1M FROM USD CASH; 852,500 / $64.30B / $75,424; USD Reserve $3.71B; USD Cash $810.6M; no sales; no MSCI mention.** Tape: MSTR $79.55 (Nov 30, deletion effective) → $85.39 (Dec 1, +7.3% — the passive flow absorbed) → $70.96 (Dec 3, −15.5%) → **$64.40 (Dec 4; The Block; −20% w/w; first close <$70 since Feb 2024)**. Premium: mnav.com live (Dec 7) 1.03× on its EV basis (market cap $27.4B vs BTC NAV $40.6B → 0.67× equity-only; implied fixed claims ≈ $14B). **Spot $47,601 = −37% vs basis** (−45% at the $41,334 low); unrealized loss ≈ $23.7B. **No Dec 7 8-K at ~12:00 UTC** (latest Nov 30, accession 0001193125-26-480940, accepted 13:00 UTC). **Ledger:** the Nov 23/30 purchase row **HIT at 0.70 (0.09)**; the SALE-by-Dec-7 row (0.35) scores on the Dec 7 8-K (pending); NEW: a purchase in the Dec 7 / Dec 14 8-K **0.70**. **Model note (three valves):** with the premium ~gone the ATM shrank 10× ($244.7M → $22.8M) and the company switched to the CASH valve — buying 1,195 at $59,842 and repurchasing $227.1M of STRC from the same cash; the reserve fell $4.75B → $3.71B in two weeks ($1.0B moved to cash). At this pace (~$300M/week to STRC + coins) the $4.5B of USD assets lasts ~15 weeks, not 2.6 years — the reserve was sized for DIVIDENDS, and it is now funding BUYBACKS and COINS too. The SELL leg's three conditions: below basis (YES, 37%), the premium gone by the issuer's measure (NEARLY — 1.03× EV), a dividend clock (daily STRC) — all three are closer than at any time since August. [Nov 30 8-K](https://www.sec.gov/Archives/edgar/data/1050446/000119312526480940/mstr-20261130.htm) · [Nov 23 8-K](https://www.sec.gov/Archives/edgar/data/1050446/000119312526470961/mstr-20261123.htm) · [EDGAR submissions](https://data.sec.gov/submissions/CIK0001050446.json) · [The Block Dec 4](https://theblock.co/news/markets/2026-12-04-strategy-mstr-stock-lowest-since-2024-bitcoin-unrealized-losses-450739)
- **NOV 23, 2026 (condensed DEC 7; git) — 485 COINS BELOW BASIS ON A $245M ATM, 84% TO STRC; HEURISTICS #3 RETIRED.** Nov 16 8-K: 485 / $33.4M / $68,887; ATM $244.7M ($33.4M coins / $206.3M STRC / $5.0M cash); 850,849 / $75,452; reserve $4.75B; STRC held 12%; MSTR −9.7% Nov 20. The purchase row HIT at 0.55; Candidate C1 born.
- **NOV 16 / NOV 9 / NOV 2, 2026 (condensed; git):** 1,036 on a $283.8M ATM (above basis; MSCI confirmed Nov 11); 811 on $164.0M (the first ATM-to-cash routing; the stake fell below cost); the idle Oct 26 filing (zero ATM) and the Q3 8-K (5,552 sold for dividends/buybacks; daily STRC dividends from Nov 1).
- **OCT 24 – SEP 13, 2026 (condensed; git):** the six above-basis trickle buys (4,603 → 267) and the STRC buyback at 8–9× the coin spend; the Sep 21 cash buy (950); the Sep 1 MSCI letter.
- **JUN – AUG / MAY 2026 (condensed):** the first net sale (32, Jun 1); the three below-cost dividend sales (~6,948 in 2026); the May accumulation burst (24,869); the $1.5B convert repurchase.
- Lead: Michael Saylor (executive chairman); Phong Le (CEO).

## Pattern: weekly disclosure cadence

- The Monday 8-K (~13:00 UTC) is the tell in ALL directions: the BTC line (buy / sale / none), the ATM line (size and split), the USD Cash line, the USD Reserve line, and the preferred-repurchase line. Read all five.
- Social posts are not disclosures; only 8-K filings count. No cadence break (>2 weeks) observed in 2026.

## Capital-markets reflexivity (model — MAY 20; REFINED SEP 13 / SEP 26 / OCT 16; REWRITTEN NOV 23; THREE VALVES DEC 7)

- **WHETHER (buy) — valve 1, the ATM:** a filing with common-ATM proceeds has carried a coin purchase in 11 of 12 since Aug 24 (the one idle, Oct 26, had ZERO ATM); the ATM opens on the issuer's OWN premium measure. Price-vs-basis does NOT gate it (Nov 16; Nov 23; Nov 30 — all below basis).
- **WHETHER (buy) — valve 2, cash:** when the ATM is thin, the company buys from USD Cash (Sep 21: 950; Nov 30: $48.7M of $71.5M) — and now repurchases STRC from cash too. The cash valve's gate is the reserve's size vs the dividend clock, not the premium.
- **HOW MUCH:** ATM proceeds minus the preferred-buyback claim, plus designated cash. Nov 30: coins $71.5M vs STRC $227.1M (3.2×).
- **WHETHER (sell) — valve 3:** below basis + the premium gone by the issuer's measure + a dividend clock → coins sold (Jun / Jul / Aug; 5,552 in Q3). All three conditions are near (37% below; ~1.03× EV; daily STRC); the reserve ($4.5B of USD assets) argues against — but it is being spent on buybacks at ~$230M/week.
- **Falsifiers of Candidate C1:** two filings with ATM proceeds and no purchase; a purchase with the ATM shut and USD Cash flat; a coin sale with the ATM open. Supporting instances: Nov 16, Nov 23, Nov 30 (3).
- **Index risk:** RESOLVED — the Nov 30 deletion was a one-day non-event (MSTR +7.3% Dec 1); the lasting effect is on the premium, hence the ATM. `actors/msci.md` archived.

## Causal links

- → `themes/corporate-treasuries.md` (dominant holder) · ← share-price premium (the ATM valve) · ← the USD reserve (the cash valve) · ← the dividend clock (the sell valve) · → float-compression (two-way in 2026)

## Open questions

1. **The Dec 7 8-K (Nov 30 – Dec 6, the crash week):** a buy at $45–50K from cash (C1's 4th; row 0.70)? Idle with ATM proceeds (C1's first counter)? A SALE (row 0.35 HITs; the preferred-supply edge's Strategy instance; THESIS-008 → 0.95)? Read the five lines; compute the premium from the share count, never from mnav.com.
2. The reserve's trajectory: $4.75B → $3.71B (+$810.6M cash) in two weeks — at what level does the buyback stop, and does the $1.0B common buyback ever start?
3. Does the STRC rate (12% for December) hold for January, and does STRC trade below par (the coupon's cost of capital)?
4. Saylor succession; treasury policy at 1M BTC — long-tail.

## Source priority for this actor

1. `sec.gov/edgar` — 8-Ks (the Ex. 99.1 carries the release); `data.sec.gov/submissions/CIK0001050446.json` for presence.
2. `strategy.com` dashboard (403) / mnav.com (live level only, basis stated) — never for a row.
3. The Block / Bitcoin.com News for dated MSTR closes (two outlets before rendering).
4. Saylor public statements — unconfirmed until a filing corroborates.
