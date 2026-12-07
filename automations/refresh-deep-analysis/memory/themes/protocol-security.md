# Theme: Bitcoin Protocol & Adjacent-Layer Security

- **Slug:** `protocol-security` (the matrix row; sub-themes: quantum / post-quantum migration — NOW THE LIVE ONE — the August forks, Coldcard, the Liquid exploit)
- **Category:** Protocol / technical / adjacent-layer security
- **First tracked:** MAY 18, 2026 · **ARCHIVED SEP 26 → RESTORED DEC 7, 2026** (trigger: a consensus/BIP-level event — the nine developers' post-quantum statement and the U.S. encryption warning that moved the price 23%)
- **Last updated:** DEC 7, 2026
- **Status (DEC 7):** Active, **slot 2** (PROTOCOL — 'U.S. Encryption Warning Never Names Bitcoin; Developers Pledge New Signatures by January') and the DRIVER of slot 1 — **A CONFIDENCE SHOCK ABOUT SIGNATURE MATH, WITH NO DEMONSTRATED ATTACK, TOOK 23% OFF THE PRICE IN A WEEK.** **Dec 2 — ONCD/NSA/CISA joint statement (whitehouse.gov PDF — PRIMARY, read):** frontier "SI" models "demonstrated the capability to solve some of the most complex and previously unsolved problems in the field of mathematics"; "American SI companies have disclosed discoveries that impact the security of some cryptography currently in use. Our current assessment … is that recent SI advances do not present an immediate and widespread threat to that cryptography"; EO 14412 (June) accelerates post-quantum readiness. **No algorithm, curve, company or Bitcoin named.** The NSA advisory ("immediate transition to PQC" for national security systems) and press release are nsa.gov (403 — not read; CoinDesk for the words). **Dec 3 — nine developers (Poinsot, Fields, Sanders, Nick, Corallo, Ford, Murch, Wuille, Ruffing; Delving Bitcoin — PRIMARY):** post-quantum signatures "our top priority"; "We intend to draft a set of proposals by the end of January 2027" (a signature scheme, Script integration, at least one new output type); "We are not aware of any concrete attacks, and have no non-public information". **Dec 5 — Anthropic/OpenAI joint statement (PRIMARY):** weaknesses "are in the underlying mathematics and have always existed"; "do not affect NIST's post-quantum standards and they aren't an immediate threat to the public"; methods withheld; reported to the U.S. government; own migration H1 2027; no mention of Bitcoin or elliptic curves. Interpretation (secondary, NOT rendered): Valsorda reads the advisory as implying 256-bit elliptic curves may be weaker than thought; Back and Joyce disagree; Standard Chartered: ~2M BTC in wallets with exposed public keys; year-end target $60K from $100K. Bitcoin signs with secp256k1 (ECDSA / Schnorr); BIP-360 / BIP-361 remain drafts. **Rows:** NEW rendered — the developers publish their draft proposals by Jan 31, 2027 — **0.65** (a self-set, dated, scheduled publication by named engineers with existing drafts to build on; dev deadlines slip). NEW memory-only — a published attack confirmed by Core developers or NIST weakening secp256k1 signatures by Mar 31, 2027 — **0.05** (the protocol floor; THESIS-009 #1). Matrix: novel-in-matrix? NO — the row/column exists (→ etfs −0.02; → corporate +0.04; → clarity +0.03); standalone 0.65; final 0.65 (corporate's +0.028 sympathy nudge ZEROED by extension of rule 4 — no mechanism links Strategy's buying to a developers' schedule; flag for consolidation). **The protocol → etfs sign question (FLAGGED since SEP) is ANSWERED for a confidence shock: a protocol scare SOLD the funds (−$1.80B) with the equity tape benign — the adjacent-layer wrapper edge's first unconfounded flow test, and the funds sold; the `custodial-wrapper advantage` edge is DEMOTED to `weak`.** [Joint statement PDF](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [Developers' statement](https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166) · [Anthropic/OpenAI](https://www.anthropic.com/news/joint-statement-cryptography) · [CoinDesk Dec 3](https://www.coindesk.com/tech/2026/12/03/u-s-says-ai-discoveries-affect-cryptography-in-use-is-bitcoin-s-math-at-risk)
- **Status (SEP 13 – SEP 16 — condensed DEC 7; git):** the fork threads closed as priced (BIP-110 dead at 2.53%; eCash alpha/beta/mainnet — the 0.05 row MISS NOV 16, the fifth non-event at the floor); Coldcard closed (~1,816 BTC); the Liquid exploit (peg-outs suspended past Oct 15 — row MISS at 0.35; `themes/liquid-sidechain.md` archived); BIP-361 quiet (0.35 → 0.05). Protocol calibration N=6 +0.13.
- **Statuses JUN 24 – AUG 19 (condensed; git):** BIP-110's flag day; the Coldcard RNG bug; the eCash spinoff's split-tail letter.

## Sub-threads (state)

- **Post-quantum migration (LIVE from DEC 7).** The question moved from "when" to "how fast": a dated developer commitment (Jan 31) and a government PQC push (EO 14412; the NSA advisory). The open technical facts: no demonstrated attack on secp256k1; the labs' findings are withheld and said to be about pre-existing mathematical weaknesses; ~2M BTC with exposed public keys (secondary) are the exposure if signatures weaken; any change needs broad node-operator agreement (years). Scam standing: never move coins to a "quantum-safe" wallet on anyone's urging.
- **Forks.** Closed. **Adjacent-layer security.** Three incidents (Coldcard, Liquid, Binance), base layer untouched each time; the wrapper-advantage edge now 0-for-3 on flows with the Dec 4 week UNCONFOUNDED → `weak`.

## Causal links

- `protocol-confidence-shock → fund-redemptions + leverage-cascade` (NEW `medium` — one instance, large and unconfounded: the Dec 2 warning → −$1.80B / −22.6% with the Nasdaq flat; the cascade loop's 5th activation, the first on a protocol ignition)
- `core-non-endorsement + low-miner-signaling → contested-fork-unlikely` (`strong`)
- `adjacent-layer-security-failure → base-layer / custodial-wrapper advantage` (`weak` — DEMOTED DEC 7)
- `quantum-migration-bip-progress → sovereign-holder-engagement` (`weak`; no sovereign comment yet — watch for one after the warning)
- ↔ `themes/etfs.md` (the matrix's protocol→etfs −0.02 sign CONFIRMED negative for a confidence shock)

## Open questions

1. Do the proposals land by Jan 31 (row 0.65), and in what form (a BIP for a PQ signature scheme + output type)? Does a timeline for activation follow?
2. Does any lab, agency or academic publish a concrete result on elliptic-curve security (row 0.05) — or does the "always existed" framing hold?
3. Does a sovereign or large holder (the U.S. reserve; a pension) comment on migration — the dormant edge's trigger?
4. Does the scare fade like the Binance theft (one week) or recur on each new disclosure (the labs' H1 2027 migration; the January drafts)?

## Upcoming catalysts

| Date / window | Catalyst | Why it matters |
|---|---|---|
| any day | a published attack / a second government advisory | the 0.05 tail; THESIS-009 #1 |
| by Jan 31, 2027 | the developers' draft proposals | row 0.65; the theme's exit from slot 2 if delivered quietly |
| H1 2027 | the labs' own PQC migration; EO 14412 milestones | recurring headline risk |

## Press / source bias notes

- The whitehouse.gov PDF is the reachable primary for the joint statement (nsa.gov / media.defense.gov 403); Delving Bitcoin and anthropic.com fetched. Valsorda / Back / Joyce are INTERPRETATION — never render as fact. Standard Chartered's exposed-key estimate is a bank note via CoinDesk (secondary).
