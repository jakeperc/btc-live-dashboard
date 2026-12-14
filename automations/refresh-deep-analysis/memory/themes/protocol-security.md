# Theme: Bitcoin Protocol & Adjacent-Layer Security

- **Slug:** `protocol-security` (the matrix row; sub-themes: quantum / post-quantum migration — THE LIVE ONE — the August forks, Coldcard, the Liquid exploit)
- **Category:** Protocol / technical / adjacent-layer security
- **First tracked:** MAY 18, 2026 · **ARCHIVED SEP 26 → RESTORED DEC 7, 2026**
- **Last updated:** DEC 14, 2026
- **Status (DEC 14):** Active, **slot 2** (PROTOCOL — 'Report Says the Encryption Weakness Needs No Quantum Computer; Developers Post a First Design') — **THE SCARE GOT LOUDER WITHOUT GETTING MEASURABLE, AND THE PRICE DID NOT MAKE A NEW LOW.** **Dec 7 — The New York Times (NOT fetched — blocked; via The Block and Decrypt, Dec 8):** Anthropic's models found the weakness in October, OpenAI largely replicated it in November; "a serious mathematical attack" on elliptic-curve cryptography; the Times could not determine severity; some sources: neither theoretical nor quantum-dependent; one: affects only a weaker version of the standard; **no curve named**; the NSA reportedly asked both labs to keep further work to small teams. **Dec 7 — 'Design for a Bitcoin cryptography upgrade' (Delving topic 3338 — PRIMARY, fetched by market-news):** Antoine Poinsot with nine named collaborators (Andrew, Cory, Greg, Jonas, Matt, Michael, Murch, Pieter, Tim — ten in all): a new output type committing to a Merkle tree of scripts (like BIP-360's P2MR) with a post-quantum leaf (SHRINCS — hash-based, "security rests only on SHA256", optionally with P-521 and/or secp256k1) and an elliptic-curve leaf (P-521); a "tripwire" consensus rule to disable the curve leaf later; "Confidence in one of these assumptions, secp256k1's ECDLP, seems to be eroding today"; "limited to making a new secure output type available"; "We do not take a stance as a group on … 'freezing' or burning vulnerable coins"; BIP drafts with code intended; edited Dec 8 (secp256k1 hybrids); 216 posts by Dec 13. **Dec 11 — Optech #435 (PRIMARY):** objections — Brandon Black (the mandatory tripwire), Greg Sanders (P-521 verification ~3.6× secp256k1's per-byte cost), Ava Chow (stateful SHRINCS in restored wallets); alternatives (Posner, benthecarman, Orlovsky); Google and Microsoft to stop trusting P-256 CA keys by **March 15, 2027**. **Dec 12 — Tim Ruffing (Delving topic 3588 — PRIMARY):** "I am seriously concerned about the recently discovered attack on elliptic curves"; "We really don't know how bad it is, but we can assume that it needs no quantum computer"; "moving off secp256k1 quickly has to be Bitcoin's top priority"; no first-hand knowledge; the worst case not the most likely. **Dec 8 — Google Quantum AI preprint (arXiv 2612.13694):** a resource ESTIMATE — at most 13 quantum-networked or 37 classically networked future machines could recover a secp256k1 key in ~21 seconds; the Bitcoin Security Consortium (via Cointelegraph): "Not even one such machine is known to exist today" — a separate, quantum line. Also: Wuille's "The need for an expectation of ECC disabling in new output types" (topic 3485, Dec 10, 93 posts — not fetched). **Market response: BTC +2.5% on the week, no new low (the Dec 5 $41,334 untested), the funds +$570.8M — the second disclosure wave was ABSORBED.** Read: Dec 2 priced "a weakness of unknown size"; Dec 7–12 added seriousness and names but no measurement — no new information in the pricing sense; the leverage that amplified Dec 3–5 had been flushed. **Rows:** the drafts-by-Jan-31 row **HELD 0.65** (hygiene rule 7 — the Dec 7 design is a partial realisation of the row's own letter: a design outline, not the formal proposals; score HIT only on a BIP PR / a draft spec post by a signer); the confirmed-attack row (THESIS-009 #1) **0.05 → 0.10** (exogenous: the NYT's "serious" + Ruffing's "we can assume" — still no primary publication, so not above the first band). Matrix final 0.65 (REINFORCING; corporate→protocol +0.032 ZEROED by rule 4 as extended). **Edge:** `protocol-confidence-shock → redemptions + cascade` — 2nd data point: a louder disclosure WITHOUT a new quantitative fact produced no second cascade; refine the edge's condition to "a NEW fact (a named curve, a published method, an official naming Bitcoin)". [Design post](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) · [Ruffing](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588) · [Optech #435](https://bitcoinops.org/en/newsletters/2026/12/11/) · [arXiv](https://arxiv.org/abs/2612.13694) · [The Block Dec 8](https://theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185)
- **Status (DEC 7 — condensed DEC 14; git):** the Dec 2 ONCD/NSA/CISA joint statement (whitehouse.gov PDF read — no algorithm, company or Bitcoin named; "no immediate and widespread threat"); the Dec 3 nine-developer statement ("top priority"; drafts by Jan 31; "not aware of any concrete attacks"); the Dec 5 Anthropic/OpenAI statement ("always existed"; "not an immediate threat"); a 23% week; the funds −$1.80B; the wrapper-advantage edge DEMOTED; the new confidence-shock edge.
- **Statuses SEP 13 – SEP 16 / JUN 24 – AUG 19 (condensed; git):** the fork threads closed as priced (BIP-110; eCash — five non-events at the floor); Coldcard; the Liquid exploit (row MISS at 0.35); BIP-361 quiet.

## Sub-threads (state)

- **Post-quantum (and now post-ECC) migration (LIVE).** The question is "how fast": a dated developer commitment (drafts by Jan 31), a first design (Dec 7) with live objections, a government PQC push (EO 14412; the NSA advisory), and the web PKI's P-256 CA deprecation (Mar 15, 2027). Open technical facts: no demonstrated attack on secp256k1; the labs' findings withheld; the NYT says serious and non-quantum, curve unnamed; ~2M BTC with exposed public keys (secondary) is the exposure if signatures weaken; any change needs broad node-operator agreement (years); the group takes no stance on freezing vulnerable coins. Scam standing: never move coins to a "quantum-safe" wallet on anyone's urging.
- **Forks.** Closed. **Adjacent-layer security.** Three incidents, base layer untouched each time; the wrapper-advantage edge `weak`.

## Causal links

- `protocol-confidence-shock → fund-redemptions + leverage-cascade` (`medium` — 2 data points: the Dec 2 shock sold the funds and ignited the cascade; the Dec 7–12 wave, louder but fact-free, did not — the trigger is a NEW fact, not volume)
- `core-non-endorsement + low-miner-signaling → contested-fork-unlikely` (`strong`)
- `adjacent-layer-security-failure → base-layer / custodial-wrapper advantage` (`weak`)
- `quantum-migration-bip-progress → sovereign-holder-engagement` (`weak`; no sovereign comment yet)
- ↔ `themes/etfs.md` (protocol→etfs −0.02 — sign confirmed DEC 7; magnitude open)

## Open questions

1. Do formal proposals (a BIP PR for the output type / SHRINCS / Script integration) land by Jan 31 (row 0.65) — and does the tripwire survive the objections?
2. Does any lab, agency or academic publish the method, name the curve, or state whether secp256k1 is affected (row 0.10 — THESIS-009 #1)? Does NIST or the NSA say anything further?
3. Does a sovereign or large holder comment on migration — the dormant edge's trigger?
4. Fade dynamics: the second wave was absorbed — does a THIRD disclosure (the labs' H1 2027 migration; a published paper) move the price, or only a new fact?

## Upcoming catalysts

| Date / window | Catalyst | Why it matters |
|---|---|---|
| any day | a published attack / a named curve / a second government advisory | row 0.10; THESIS-009 #1 |
| by Jan 31, 2027 | the developers' draft proposals (a BIP PR) | row 0.65 |
| Mar 15, 2027 | Chrome / Microsoft stop trusting P-256 CA keys | the web PKI's own migration clock — a headline-risk date |
| H1 2027 | the labs' own PQC migration; EO 14412 milestones | recurring headline risk |

## Press / source bias notes

- nytimes.com blocked to fetches — cite via The Block / Decrypt (both Dec 8) and say so. Delving Bitcoin and bitcoinops.org fetched (primary for the FACT of a post). Valsorda / Back / Joyce / Schneier are INTERPRETATION — never render as fact. The Ethereum Foundation's BN254 warning (Decrypt) is adjacent, not Bitcoin.
