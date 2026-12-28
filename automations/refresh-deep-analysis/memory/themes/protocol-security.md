# Theme: Bitcoin Protocol & Adjacent-Layer Security

- **Slug:** `protocol-security` (the matrix row; sub-themes: quantum / post-quantum migration — THE LIVE ONE — the August forks, Coldcard, the Liquid exploit)
- **Category:** Protocol / technical / adjacent-layer security
- **First tracked:** MAY 18, 2026 · **ARCHIVED SEP 26 → RESTORED DEC 7, 2026**
- **Last updated:** DEC 28, 2026
- **Status (DEC 28):** Active, **slot 2** (PROTOCOL — 'Anthropic Publishes a Review of Bitcoin's Upgrade Plan; the Encryption Worry Persists'; market-news's gate closed this run) — **A FACT-FREE REVIEW MOVED THE PRICE UP; THE FORUM SPRAWLS; STILL NO SIGNER DRAFT AND NO NAMED CURVE.** **Dec 22 — Anthropic's notes (GitHub `anthropics/crypto-notes` 000011 — a company primary; "rough notes and working ideas"):** seventeen chapters on the Dec 7 design; wallets could satisfy the rules without a working SHRINCS backup; the backup signature 5,777 bytes (~90× today's 64); worst-case verification 3s → 33s under one rule change; ~300 vs ~4,700 payments a block (CoinDesk's restatement); **silent on secp256k1 and on the companies' findings**. BTC +5% in two hours (CoinDesk) — the confidence-shock edge's 4th datum, in the positive direction. **Delving (latest.json, Dec 28 11:15 UTC):** Waystone (3789) 283 posts, last Dec 28 10:48; Hashstone (3835) 261; new since Dec 22: 'Waystone in the Fog of War' (63), 'Qsecp512k1' (a 512-bit alternative curve), 'Satp521d1' (a transparently generated P-521 replacement), 'Case for VAULT', 'RegScript' (Rubin), **'[BIP Draft] P2MR fields for PSBT' (4051 — jeanpablojp, NOT a signer)**, 'Unmigrated coins: getting the data on the table' (37). **bips PRs (Dec 17–27):** #2437 BIP 77 PQ encryption (Gould), #2435 P2MR delegation (Rubin), #2434 MSE-1 (EslaM-X), BIP 360 edits #2428/2430/2431 — **none by one of the nine**. Optech: still #436. **House Financial Services / Intelligence letter (Dec 22):** firms urged to adopt PQC — "leaders in this cryptographic sprint"; no deadline; no Bitcoin mention. **Bitmax** cites "cryptographic security concerns" in a filed full sale (551.5 BTC) — the scare's first named seller. **Rows:** the drafts row **HELD 0.70** (no signer draft; rule 7 on Waystone; five weeks to Jan 31); the confirmed-attack row **HELD 0.10** (no publication; alternative-curve designs are not attacks). Matrix final 0.70. [Anthropic notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000011-bitcoin-upgrade) · [Delving latest](https://delvingbitcoin.org/latest.json) · [bips pulls](https://github.com/bitcoin/bips/pulls?q=is%3Apr+sort%3Acreated-desc) · [CoinDesk Dec 23](https://www.coindesk.com/tech/2026/12/23/anthropic-s-claude-flags-gaps-in-bitcoin-s-plan-to-guard-against-quantum-computers) · [House FSC Dec 22](https://financialservices.house.gov/news/documentsingle.aspx?DocumentID=411285)
- **Status (DEC 21 — condensed DEC 28; git):** Waystone (Wuille, Dec 17 — P2MR; P-521 / SHRINCS / hybrid; secp256k1-alone excluded; tripwire removed; no activation or timeline); bips PR #2407 BIP 363 SHRINCS (conduition — not a signer); the Zhang AI-written L[1/2] preprint (slower than rho); Bernstein–Lange Dec 14; exposed-key supply −1.56M BTC/30d (Glassnode via CoinDesk); the drafts row 0.65 → 0.70; the attack row HELD 0.10.
- **Status (DEC 14 — condensed DEC 21; git):** the NYT Dec 7 ("a serious mathematical attack"; non-quantum per some sources; no curve named — via The Block/Decrypt); the Dec 7 design post (Poinsot + nine; SHRINCS + P-521 leaves; a tripwire; 216 posts) and its Optech #435 critics (Black, Sanders, Chow); Ruffing Dec 12 ("seriously concerned"; "top priority"); the Google QAI resource estimate; BTC +2.5%, the funds +$571M — the second wave ABSORBED; the drafts row HELD 0.65 (rule 7); the attack row 0.05 → 0.10.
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

1. Do formal proposals BY A SIGNER land by Jan 31 (row 0.70) — a Waystone BIP PR, or the signers adopting conduition's BIP 363? (The tripwire is dead — answered DEC 21.) Does the "standalone secp256k1 excluded" rule survive O'Beirne / Pouliot, or does Hashcover's option win?
2. Does any lab, agency or academic publish the method, name the curve, or state whether secp256k1 is affected (row 0.10 — THESIS-009 #1)? The Zhang paper and Bernstein–Lange sharpened the rumor's SHAPE (a P-256 / smaller-curve claim; cube-root cost) without a fact.
3. Does a sovereign or large holder comment on migration — the dormant edge's trigger? Exchanges (Binance, Upbit) have acted without comment.
4. Fade dynamics: three waves absorbed — does the exposed-key migration (−1.56M BTC/30d) become a PRICE story (custodian moves read as selling) or stay a custody story? A row candidate: exposed-key supply <5.0M BTC by Jan 31 (Glassnode via press — needs a primary series; rule 17).

## Upcoming catalysts

| Date / window | Catalyst | Why it matters |
|---|---|---|
| any day | a published attack / a named curve / a second government advisory | row 0.10; THESIS-009 #1 |
| by Jan 31, 2027 | the developers' draft proposals (a BIP PR or spec by a signer) | row 0.70; check PR authors on `github.com/bitcoin/bips/pulls` |
| Mar 15, 2027 | Chrome / Microsoft stop trusting P-256 CA keys | the web PKI's own migration clock — a headline-risk date |
| H1 2027 | the labs' own PQC migration; EO 14412 milestones | recurring headline risk |

## Press / source bias notes

- nytimes.com blocked to fetches — cite via The Block / Decrypt (both Dec 8) and say so. Delving Bitcoin and bitcoinops.org fetched (primary for the FACT of a post). Valsorda / Back / Joyce / Schneier are INTERPRETATION — never render as fact. The Ethereum Foundation's BN254 warning (Decrypt) is adjacent, not Bitcoin.
