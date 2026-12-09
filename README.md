# H1-Holonomy Ladder & Outer Wall — Frontier Referee Suite

**Author:** `macxman`  
**Runtime:** Zero external dependencies — pure Node.js (`>= 18.0.0`)  
**Frozen Referee Config Receipt:** `configHash = 270064051d107614`

A self-contained, deterministic, zero-dependency discovery and falsification benchmark suite auditing **all five cross-regime static collisions on the H1-Holonomy Ladder** (`Rung 1 x Rung 2`, `Rung 1 x Rung 3`, `Rung 1 x Rung 4`, `Rung 2 x Rung 3`, `Rung 2 x Rung 4`), the **Rung 2 Escalation Proof**, **Frontier 6: The Outer Wall** (Spacetime / Moving-Target Holonomy & Minimax Adversarial Boundary), plus **three Headline Application Arenas** (**P vs NP Satisfiability Phase Cliff**, **Quantum Error Correction under Coherent `SU(2)` Drift**, and **Systemic Cascade Failures in Power Grids & Interbank Clearing**).

Every campaign is gated by the same tunable two-track engine (`src/sandbox_harness.mjs`), which enforces:
- **Zero-lookahead predictors** (no matrix inversions, matrix exponentials, or eigensolves inside any predictor).
- **Disjoint `K = 2` domain replication** before any `PROMOTED_TRACK_1` verdict.
- **Structured dual/triple ablations** (proving both colliding rungs — and parallel transport / gauge invariance — are jointly necessary).
- **Anti-gaming floor:** three built-in negative controls (`CTRL-ELASTIC-CRANK`, `CTRL-SINGLE-DOMAIN-OVERFIT`, `CTRL-WEAK-NOISE-ABLATION`) must all be rejected before any candidate is scored.
- **Explicit self-falsified boundaries:** every frontier ships with live counterexamples showing exactly where its invariant vanishes or breaks (e.g., girth-4 bipartite squares, uniform chiral damping, figure-8 order-2 Magnus stealth drives, and an active online Goodhart opponent).

---

## Quick Start (Zero `npm install` Needed)

Requires only Node.js 18+:

```bash
# Run all 10 campaigns end-to-end (~42s wall time in parallel) and write receipts/latest_verification.json
node scripts/run_all.mjs

# Or run via npm scripts
npm test
```

Run any individual campaign directly:

```bash
npm run rung2
npm run frontier1
npm run frontier2
npm run frontier3
npm run frontier4
npm run frontier5
npm run frontier6
npm run headline1
npm run headline2
npm run headline3
```

Switch adjudication strictness (`explore`, `standard`, `referee`):

```bash
node src/frontier6_outer_wall_spacetime_holonomy.mjs --mode=referee
node scripts/run_all.mjs --mode=standard
```

---

## Adjudicated Referee Ledger

All six Frontier campaigns and all three Headline Arenas pass under the identical frozen `referee` preset (`configHash = 270064051d107614`), rejecting all three anti-gaming negative controls.

| Campaign | Collision / Arena | Mode & Hash | Domains (`K`) | Winning Zero-Lookahead Invariant | Min Ablation Drop | Verdict |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| **Campaign 0** | `RUNG_2_Z2_SIGNED_FRUSTRATION` | `standard` | `2 / 2` | `O(N)` 18-step Sparse-CG Non-Affine Shear Modulus + Signed `Z2` Bootstrap Web | `0.0724` | `PROMOTED_TRACK_1` |
| **Frontier 1** | `RUNG_1x2_NONRECIPROCAL_FRUSTRATION` | `referee` (`270064051d107614`) | `2 / 2` | Non-Normal Commutator `[J, J^T] = -2[S, K]` & Signed Directed Fusion | `0.1001` | `PROMOTED_TRACK_1` |
| **Frontier 2** | `RUNG_1x3_NONHERMITIAN_U1_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Double-Commutator Chiral Flow `Im((-1/2[H1,[H1,H2]])_{ij} H1_{ji})` | `0.2331` | `PROMOTED_TRACK_1` |
| **Frontier 3** | `RUNG_1x4_NONHERMITIAN_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Yang-Mills Parallel-Transported Pauli Double-Commutator Flow | `0.1015` | `PROMOTED_TRACK_1` |
| **Frontier 4** | `RUNG_2x3_FRUSTRATED_U1_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Orthogonal Hermitian Quadrature Pair: Real Frustration `1 - Tr(K^3)/Tr(abs(K)^3)` & Velocity-Commutator `(1/12i) Tr(K[[X,K],[Y,K]])` | `0.2792` | `PROMOTED_TRACK_1` |
| **Frontier 5** | `RUNG_2x4_FRUSTRATED_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Non-Abelian Kramers-TRS Quadrature Pair: Real `SU(2)` Frustration & Yang-Mills Pauli Velocity-Commutator | `0.0809` | `PROMOTED_TRACK_1` |
| **Frontier 6** | `OUTER_WALL_SPACETIME_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Pairwise Spacetime Commutator `mean norm_F([A_{k+1}, A_k])` & Stroboscopic Gauge-Invariant Cyclic Loop Commutator `M_cyc = sum [H_{k+1}, H_k]` | `0.1282` | `PROMOTED_TRACK_1` |
| **Headline 1** | `P_VS_NP_SAT_HOLONOMY_CLIFF` | `referee` (`270064051d107614`) | `2 / 2` | `Z2` Parallel-Transported `O(nnz)` Hypergraph Cavity Holonomy (`0.00e+0` local `Z2` gauge invariance) | `0.2054` | `PROMOTED_TRACK_1` |
| **Headline 2** | `QEC_COHERENT_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Dual-Syndrome `(sZ, sX)` Coherent Non-Abelian `SU(2)` Logical Holonomy (`0.00e+0` stabilizer gauge invariance) | `0.1834` | `PROMOTED_TRACK_1` |
| **Headline 3** | `SYSTEMIC_CASCADE_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Signed Kirchhoff LODF Cycle Superposition (`1.78e-15` `Z2` gauge invariance) & Directed Netted Interbank Cycle-Trace Holonomy (`8.88e-16` similarity invariance) | `0.2904` | `PROMOTED_TRACK_1` |

Full mathematical derivations, Round-1 rejections, ablation tables, and compiled falsified boundaries for every campaign live in [`docs/FRONTIER_FINDINGS_LOG.md`](docs/FRONTIER_FINDINGS_LOG.md).

---

## Operator-Commutator Hierarchy at a Glance

1. **Frontier 1 (`R1 x R2` — Non-Reciprocal Frustration):** Strictly stable eigenvalues (`Re(lambda) <= -0.25`) hide massive transient blow-ups whenever symmetric rivalry `S` and antisymmetric one-way drive `K` fail to commute (`[J, J^T] = -2[S, K]`).
2. **Frontier 2 (`R1 x R3` — Non-Hermitian `U(1)` Holonomy):** With 100% two-way bonds, Frontier 1's first commutator freezes blind to magnetic `U(1)` phase; the double commutator `D = -1/2[H1, [H1, H2]]` predicts both optical isolation (`0.9808` AUC) and the 360-degree 2D Non-Hermitian Skin Effect compass (`0.8960` AUC).
3. **Frontier 3 (`R1 x R4` — Non-Hermitian `SU(2)` Holonomy):** Pure `SU(2)` waveplates + scalar loss identically zero Frontier 2's Abelian trace (`0.0e+0`) and scramble naive lab-frame sums; `O(N)` BFS Yang-Mills parallel transport restores gauge-invariant spin sorting (`0.9281` D1, `0.8894` D2) and uncovers a dichroic `0 -> 20.57 dB` net-isolation switch with zero `U(1)` flux.
4. **Frontier 4 (`R2 x R3` — Hermitian Frustrated `U(1)` Holonomy):** 100% Hermitian (`||[H, H^\dagger]||_F = 0`, knocking out Frontiers 1–3). Demonstrates Magnetic Unfrustration (`(-1) * e^{i pi} = +1 -> 0.0000` defect) and Zero-Net Rectified Chern Insulators (`81/81 = 100%` Hall sign accuracy without eigensolves).
5. **Frontier 5 (`R2 x R4` — Hermitian Class AII `SU(2)` Holonomy):** 100% Hermitian AND Kramers time-reversal symmetric (simultaneously knocking out Frontiers 1–4!). Demonstrates Spinor `2*pi` Unfrustration (`(-1)(-I_2) = +I_2 -> 0.0000` defect) and Zero-Net Rectified Quantum Spin Hall Insulators (`mean cos = 0.8567` 3D Bloch axis alignment without eigensolves).
6. **Frontier 6 (The Outer Wall — Spacetime & Minimax Holonomy):** 100% real, 100% symmetric at every frozen instant (knocking out all 5 static frontiers!). Closing the time loop into the stroboscopic gauge-invariant cyclic commutator `M_cyc` eliminates cyclic-palindrome false positives (`max = 1.24e-15`), hits `0.9893` AUC (`89/90 = 98.9%` pumping direction accuracy), catches switched-network blow-ups (`0.9685` AUC), and compiles both Outer Walls:
   - **Wall A:** Figure-8 higher-order drive zeroes 1st-order `M_cyc` (`5.37e-15`) while pumping live current via 2nd-order `[H, [H, H]]`.
   - **Wall B:** Active online Goodhart adversary crushes static (`6.8%`) and deterministic chasing (`4.8%`) auditors, while a randomized Minimax Exp3 holonomy auditor holds the theoretical `25%` von Neumann floor (`24.5%`).
7. **Headline Arena 1 (P vs NP Hardness Cliff — Balanced `3-SAT` & Discontinuous `(2+p)`-SAT):** At strictly fixed `(N, M)` (clause density identically `0.5000`) and neutralized node polarity (`0.5084`), `Z2` parallel-transported `O(nnz)` Hypergraph Cavity Holonomy hits `0.7869` AUC on Balanced `3-SAT` (`+0.2054`), `0.9289` on Discontinuous `(2+p)`-SAT (`+0.3286`), and `0.8411` on Community `3-SAT` (`+0.2382`), while explicitly compiling both P vs NP Walls (fixed-topology `3-XOR-SAT` global `GF(2)` parity stealth + the glassy shattering trap marching `34.5% -> 100.0%` from `N = 22 -> 44`).
8. **Headline Arena 2 (Quantum Error Correction Under Coherent `SU(2)` Drift — Exact `[[9,1,3]]` Surface & `[[7,1,3]]` Steane Color Codes):** At strictly fixed physical error budget AND fixed `p_XY`, exact `2^n` quantum simulation reveals a `47.2x` coherent logical-error swing where standard Pauli-twirl models lag (`0.7114` Surface, `0.8053` Steane). Our zero-lookahead Dual-Syndrome `(sZ, sX)` Coherent `SU(2)` Holonomy hits **`0.9983` AUC on Surface `[[9,1,3]]`** (`+0.2120`) and **`0.9887` on Steane `[[7,1,3]]`** (`+0.1834`), while compiling both QEC Outer Walls (Randomized Compiling Pauli-twirl collapse + 2-qubit entangling `XX` crosstalk escaping 1-body holonomy).
9. **Headline Arena 3 (Systemic Cascade Failures — Meshed DC Power Grids & Eisenberg–Noe Interbank Clearing):** With pre-fault thermal limits (`maxUtil = 0.78`), Basel III Tier-1 capital buffers, and per-edge exposure asymmetry neutralized, Signed Kirchhoff LODF Cycle Holonomy predicts N-1 cascading blackouts at **`0.9022` AUC** (`-0.2904` drop when stripping loop signs via `UnsignedLODF_Ablation`, `+0.2564` over best baseline) and Directed Netted Cycle-Trace Holonomy predicts systemic interbank contagion at **`0.9351` AUC** (`-0.4279` drop on `SymmetrizedExposure_Ablation`, `+0.3387` over best two-sided baseline), while compiling both Cascade Outer Walls (Wall A: common-mode global thermal overload; Wall B: SVB/2008-style common-asset fire-sale collapse on a strictly acyclic `0.00e+0`-holonomy bank tree).

---

## Scope, Round-1 Kills, & Honest Limitations

To match strict referee standards, this suite documents what failed alongside what passed:

- **Synthetic / Computational Benchmarks:** All 10 campaigns run on deterministic, self-contained synthetic physical and economic models (soft-disk AQS DEM, Ising/XY/`SU(2)` gauge glasses, tight-binding photonic/Chern/QSH lattices, switched linear systems, Floquet rings, exact DPLL SAT, exact `2^n` CSS quantum codes, exact multi-island DC power flow, and exact Eisenberg–Noe interbank clearing) rather than live hardware or proprietary market datasets.
- **Why `Rung 3 x Rung 4` (`U(1) x SU(2)`) Has No Separate Frontier:** In `U(2) = (U(1) x SU(2)) / Z2`, the Abelian `U(1)` center and traceless `su(2)` Lie algebra decouple cleanly into the scalar trace channel (Frontier 4) and Pauli channel (Frontier 5).
- **Campaign 0 (`N = 64` DEM) Finite-Size Tie:** On small `N = 64` soft-disk packs, global shear stress ties our `O(N)` sparse-CG non-affine modulus (`AUC = 0.6416` vs `0.6386`, with the dense `2N x 2N` Hessian min-eigenvalue gold standard at `0.6554`), and Campaign 0 runs under `standard` mode whereas Frontiers 1–6 and Headlines 1–3 all share the frozen `referee` receipt (`configHash = 270064051d107614`).
- **Round-1 Rejections Preserved:** Naive local Rung-2 softness metrics (Campaign 0), uncontrolled-norm neural circuits (Frontier 1), finite-size `PBC->OBC` standing-wave confounds (Frontier 2), and start-time-dependent open-interval Magnus sums fooled by cyclic palindromes (Frontier 6) all failed earlier rounds and are recorded explicitly in [`docs/FRONTIER_FINDINGS_LOG.md`](docs/FRONTIER_FINDINGS_LOG.md).
- **Explicit Self-Falsifications:** Every static triangle-order operator (`F2`, `F4`, `F5`) is verified to vanish identically (`0.00e+0`) on bipartite girth-4 square lattices (requiring girth-matched 4-step operators), and Frontier 6's 1st-order cyclic commutator vanishes identically on figure-8 drives (`5.37e-15`) where 2nd-order nested commutators still pump current.

---

## Repository Layout

```text
.
├── README.md
├── LICENSE
├── CITATION.cff
├── package.json
├── .gitignore
├── .github/workflows/verify.yml
├── docs/
│   └── FRONTIER_FINDINGS_LOG.md
├── receipts/
│   └── latest_verification.json
├── scripts/
│   └── run_all.mjs
└── src/
    ├── sandbox_harness.mjs
    ├── prove_rung2_eshelby.mjs
    ├── frontier1_nonreciprocal_frustration.mjs
    ├── frontier2_nonhermitian_u1_holonomy.mjs
    ├── frontier3_nonhermitian_su2_holonomy.mjs
    ├── frontier4_frustrated_u1_holonomy.mjs
    ├── frontier5_frustrated_su2_holonomy.mjs
    ├── frontier6_outer_wall_spacetime_holonomy.mjs
    ├── headline1_p_vs_np_sat_holonomy.mjs
    ├── headline2_qec_coherent_su2_holonomy.mjs
    └── headline3_systemic_cascade_holonomy.mjs
```

---

## License

MIT — Copyright (c) 2026 `macxman`.
