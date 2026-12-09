# H1-Holonomy Ladder & Outer Wall — Frontier Referee Suite

**Author:** `macxman`  
**Runtime:** Zero external dependencies — pure Node.js (`>= 18.0.0`)  
**Frozen Referee Config Receipt:** `configHash = 270064051d107614` (`16/16 PROMOTED_TRACK_1`)  
**Formal Preprint & Proofs:** [`docs/FORMAL_THEOREMS_AND_PROOFS.md`](docs/FORMAL_THEOREMS_AND_PROOFS.md) | [`docs/h1_to_causal_homotopy_paper.tex`](docs/h1_to_causal_homotopy_paper.tex)

A self-contained, deterministic, zero-dependency discovery and falsification benchmark suite auditing **all five cross-regime static collisions on the H1-Holonomy Ladder** (`Rung 1 x Rung 2`, `Rung 1 x Rung 3`, `Rung 1 x Rung 4`, `Rung 2 x Rung 3`, `Rung 2 x Rung 4`), the **Rung 2 Escalation Proof**, **Frontier 6: The Outer Wall** (Spacetime / Moving-Target Holonomy & Minimax Adversarial Boundary), plus **nine Headline Application Arenas** spanning:
- **1-Graph `H1`:** P vs NP SAT Cliff, QEC Coherent `SU(2)` Drift, Synthetic Power-Grid & Interbank Cascades, and **Verbatim Real Published Networks** (IEEE 14/30/39-Bus Power Grids & *S. cerevisiae* / *E. coli* Transcriptional Regulatory Networks)
- **Higher-Order & Non-Abelian Extensions:** Bipartite Hypergraph `H1(B)` Lift, 2-Simplex `H2` Hypergraph Holonomy, **2-Form Plaquette Surface Holonomy for Correlated `XX`/`YY` QEC Crosstalk + Real Hardware Syndrome-CSV Adapter**, Non-Abelian Causal Path-Order Monodromy (`[T_A, T_B] != 0`), and **Neural Network Internals** (Riemannian-SGD `SO(4)` Modular Grokking & 3-Layer Multi-Head Self-Attention Circuits)
- **The Theorem Foundry:** Five exact analytic theorems and impossibility proofs in Markdown and arXiv-ready LaTeX, each backed directly by the frozen-referee executable verifier.

Every campaign is gated by the same tunable two-track engine (`src/sandbox_harness.mjs`), which enforces:
- **Zero-lookahead predictors** (no eigensolves or future-trajectory peeks inside any predictor).
- **Disjoint `K = 2` domain replication** before any `PROMOTED_TRACK_1` verdict.
- **Structured dual/triple ablations** (proving both colliding rungs — and parallel transport / gauge invariance / sign or causal ordering — are jointly necessary).
- **Anti-gaming floor:** three built-in negative controls (`CTRL-ELASTIC-CRANK`, `CTRL-SINGLE-DOMAIN-OVERFIT`, `CTRL-WEAK-NOISE-ABLATION`) must all be rejected before any candidate is scored.
- **Explicit self-falsified boundaries:** every frontier and headline ships with live counterexamples proving exactly where its invariant vanishes or breaks (3-XOR-SAT global parity, Pauli-twirled incoherence, 3-body spectator crosstalk, real IEEE 33-Bus radial trees, real *E. coli* acyclic FFL DAGs, additive OR-gates, commutative limits, stochastic timing-jitter races, underfitting, and dead-ReLU saturation).

---

## Quick Start (Zero `npm install` Needed)

Requires only Node.js 18+:

```bash
# Run all 16 campaigns end-to-end (~60s wall time in parallel) and write receipts/latest_verification.json
node scripts/run_all.mjs

# Or run via npm scripts
npm test
```

Run any individual campaign directly:

```bash
npm run rung2
npm run frontier1   # through frontier6
npm run headline1   # through headline9
```

Run the **QEC Hardware Bridge** directly on a real Stim or Google Quantum AI binary detector-event CSV log:

```bash
node src/headline7_qec_2form_crosstalk_holonomy.mjs --syndrome-csv=/path/to/detector_events.csv
```

Switch adjudication strictness (`explore`, `standard`, `referee`):

```bash
node src/headline9_real_network_benchmarks.mjs --mode=referee
node scripts/run_all.mjs --mode=standard
```

---

## Adjudicated Referee Ledger (16/16 `PROMOTED_TRACK_1`)

All six Frontier campaigns and all nine Headline Arenas pass under the identical frozen `referee` preset (`configHash = 270064051d107614`), rejecting all three anti-gaming negative controls.

| Campaign | Collision / Arena | Mode & Hash | Domains (`K`) | Winning Invariant | Min Ablation Drop | Verdict |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| **Campaign 0** | `RUNG_2_Z2_SIGNED_FRUSTRATION` | `standard` | `2 / 2` | `O(N)` 18-step Sparse-CG Non-Affine Shear Modulus + Signed `Z2` Bootstrap Web | `0.0724` | `PROMOTED_TRACK_1` |
| **Frontier 1** | `RUNG_1x2_NONRECIPROCAL_FRUSTRATION` | `referee` (`270064051d107614`) | `2 / 2` | Non-Normal Commutator `[J, J^T] = -2[S, K]` & Signed Directed Fusion | `0.1001` | `PROMOTED_TRACK_1` |
| **Frontier 2** | `RUNG_1x3_NONHERMITIAN_U1_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Double-Commutator Chiral Flow `Im((-1/2[H1,[H1,H2]])_{ij} H1_{ji})` | `0.2331` | `PROMOTED_TRACK_1` |
| **Frontier 3** | `RUNG_1x4_NONHERMITIAN_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Yang-Mills Parallel-Transported Pauli Double-Commutator Flow | `0.1015` | `PROMOTED_TRACK_1` |
| **Frontier 4** | `RUNG_2x3_FRUSTRATED_U1_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Orthogonal Hermitian Quadrature Pair: Real Frustration & Velocity-Commutator | `0.2792` | `PROMOTED_TRACK_1` |
| **Frontier 5** | `RUNG_2x4_FRUSTRATED_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Non-Abelian Kramers-TRS Quadrature Pair: Real `SU(2)` Frustration & Yang-Mills Velocity-Commutator | `0.0809` | `PROMOTED_TRACK_1` |
| **Frontier 6** | `OUTER_WALL_SPACETIME_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Pairwise Spacetime Commutator & Stroboscopic Gauge-Invariant Cyclic Loop Commutator `M_cyc` | `0.1282` | `PROMOTED_TRACK_1` |
| **Headline 1** | `P_VS_NP_SAT_HOLONOMY_CLIFF` | `referee` (`270064051d107614`) | `2 / 2` | `Z2` Parallel-Transported `O(nnz)` Hypergraph Cavity Holonomy (`0.00e+0` gauge residual) | `0.2054` | `PROMOTED_TRACK_1` |
| **Headline 2** | `QEC_COHERENT_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Dual-Syndrome `(sZ, sX)` Coherent Non-Abelian `SU(2)` Logical Holonomy (`0.00e+0` gauge residual) | `0.1834` | `PROMOTED_TRACK_1` |
| **Headline 3** | `SYSTEMIC_CASCADE_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Signed Kirchhoff LODF Cycle Superposition & Directed Netted Interbank Cycle-Trace Holonomy | `0.2904` | `PROMOTED_TRACK_1` |
| **Headline 4** | `BIPARTITE_HYPERGRAPH_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Zero-Diagonal Directed Bipartite Cycle-Trace Holonomy `T = D_buf^{-1} H D_gamma S^T` | `0.2625` | `PROMOTED_TRACK_1` |
| **Headline 5** | `HIGHER_ORDER_H2_SIMPLICIAL_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Higher-Order 2-Simplex Transfer Operator `M^(2)` (`K_{4,4}` dual-slot theorem: 1D `H1(B)` blind at `~0.50`) | `0.3833` | `PROMOTED_TRACK_1` |
| **Headline 6** | `NONABELIAN_CAUSAL_PATH_ORDER_MONODROMY` | `referee` (`270064051d107614`) | `2 / 2` | Non-Abelian `3x3` Causal Path-Order Monodromy (`[T_A, T_B] != 0`; BOTH static `H1` & `H2` blind at `0.5000`) | `0.3164` | `PROMOTED_TRACK_1` |
| **Headline 7** | `QEC_2FORM_CROSSTALK_AND_HARDWARE_BRIDGE` | `referee` (`270064051d107614`) | `2 / 2` | 2-Form Plaquette Surface Holonomy (`3.12e-17` gauge residual; Surface `0.9999` / Steane `1.0000` at zero 1-body drift) + Spitz CSV Adapter | `0.4300` | `PROMOTED_TRACK_1` |
| **Headline 8** | `NEURAL_INTERNALS_TRANSPORT_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Non-Abelian `O(4)/SO(4)` Transport Loop Flatness & 3-Layer Attention Holonomy (`2.22e-16` basis invariance; `0.8361` Grokking / `0.9994` Attn) | `0.2902` | `PROMOTED_TRACK_1` |
| **Headline 9** | `REAL_PUBLISHED_NETWORK_BENCHMARKS` | `referee` (`270064051d107614`) | `2 / 2` | Signed Kirchhoff LODF Holonomy on real IEEE 14/30/39-Bus (`0.9336`) & Thomas Signed Cycle Holonomy on real *S. cerevisiae* / *E. coli* TRNs (`0.9924`) | `0.1477` | `PROMOTED_TRACK_1` |

Full mathematical proofs live in [`docs/FORMAL_THEOREMS_AND_PROOFS.md`](docs/FORMAL_THEOREMS_AND_PROOFS.md) and [`docs/h1_to_causal_homotopy_paper.tex`](docs/h1_to_causal_homotopy_paper.tex). Detailed findings and Round-1 kills live in [`docs/FRONTIER_FINDINGS_LOG.md`](docs/FRONTIER_FINDINGS_LOG.md). The architectural multi-repo carving blueprint lives in [`docs/PROJECT_BOUNDARY_REPORT.md`](docs/PROJECT_BOUNDARY_REPORT.md).

---

## Operator-Commutator Hierarchy at a Glance

1. **Frontiers 1–6 (The Complete `H1` Cross-Regime Ladder & Spacetime Outer Wall):** Establishes `[J, J^T]`, double-commutator `U(1)` chiral flow, `O(N)` BFS Yang-Mills `SU(2)` parallel transport, Hermitian frustrated `U(1)` / Kramers-TRS `SU(2)` quadrature pairs, and Floquet cyclic commutator `M_cyc` plus the `2^{-r}` / `1/K` minimax adversarial auditing floor.
2. **Headlines 1–3 (1-Graph `H1` Application Arenas):** Balanced `3-SAT` / `(2+p)`-SAT (`0.7869` / `0.9289` vs 3-XOR-SAT global parity Wall A), exact `2^n` `[[9,1,3]]` & `[[7,1,3]]` coherent `SU(2)` QEC (`0.9983` / `0.9887` vs 2-qubit crosstalk Wall B), and synthetic power-grid / Eisenberg–Noe interbank cascades (`0.9022` / `0.9351` vs acyclic SVB fire-sale Wall B).
3. **Headline 4 (Bipartite Hypergraph `H1(B)` Lift):** Breaks Headline 3's SVB fire-sale Wall B with strictly zero direct agent-to-agent edges (`0.9659` fire sales, `0.9805` microbial cross-feeding), compiling the 3-uniform AND-gate hypergraph wall.
4. **Headline 5 (Higher-Order 2-Simplex `H2` Lift):** Breaks Headline 4's `H1 -> H2` barrier using the exact `K_{4,4}` dual-slot BOM partition theorem (`H[i][a] === 0.25` entry-for-entry identical across every graph!), hitting `0.9128` (supply-chain BOM) and `0.9380` (gene synthetic lethality) while compiling the non-commutative arrival-order hysteresis wall.
5. **Headline 6 (Non-Abelian Causal Path-Order Monodromy `[T_A, T_B] != 0`):** Breaks static Abelian homology altogether (holding BOTH static `H1` and `H2` strictly at `0.5000`), hitting `0.9108` (failover deadlocks) and `0.8807` (epigenetic chromatin arrest) while compiling both the commutative limit and the exact Gaussian timing-jitter race wall `P_race = Phi(-dt / sqrt(2)*sigma)`.
6. **Headline 7 (Breaking QEC Wall B — 2-Form Plaquette Crosstalk Holonomy + Hardware Bridge):** Breaks Headline 2's 2-qubit crosstalk Wall B at **zero 1-body drift** (`OneBody_AUC === 0.5000`) and fixed 2-qubit budget (`Surface 0.9999`, `+0.4300`; `Steane 1.0000`, `+0.4636`), includes the exact Spitz / Google Quantum AI binary syndrome-CSV detector-correlation adapter (`--syndrome-csv=<path>`), and compiles both the Pauli-twirled incoherent wall (`0.4518` vs `0.9898`) and the 3-body weight-3 spectator crosstalk wall (`0.5000` vs `0.9766`).
7. **Headline 8 (Neural Network Internals — Real Riemannian-SGD `SO(4)` Grokking & 3-Layer Attention):** Trains 260 real two-stream positional frame networks on `Z_7` modular arithmetic via exact `SO(4)` Riemannian geodesic SGD at matched training loss and fixed `O(4)` weight norms (`NonAbelianTransportFlatness = 0.8361`, `+0.1292`), plus 260 real 3-layer Haar-`O(4)` multi-head softmax self-attention relational circuits (`NonAbelianAttnLoopDefect = 0.9994`, `+0.4244`, collapsing to `0.5448` when layer order is reversed), compiling both Underfitting (Wall A) and Dead-ReLU nonlinear saturation (Wall B: linear weight holonomy `0.5000` vs dead-neuron fraction `0.9973`).
8. **Headline 9 (Real Published Network Benchmarks — Verbatim IEEE 14/30/39-Bus Grids & *S. cerevisiae* / *E. coli* TRNs):** Runs directly on verbatim published real-world network topologies — IEEE 14-Bus (20 branches), IEEE 30-Bus (41 branches), IEEE 39-Bus New England (46 branches), *S. cerevisiae* cell-cycle network (Li et al. 2004, *PNAS*), and *E. coli* global stress/metabolic core (RegulonDB) — hitting **`0.9336` AUC** on IEEE blackouts (`+0.1477`, `MaxLocalLoading = 0.5147`) and **`0.9924` AUC** on biological bistable lock-in (`+0.2256`, `-0.4491` structured ablation drop), while compiling two verbatim published acyclic outer walls: **IEEE 33-Bus Radial Feeder (Baran & Wu 1989)** (`H = 0.00e+0`, `0.5000` vs `1.0000`) and ***E. coli* Acyclic FFL Operon DAG (Shen-Orr et al. 2002)** (`H = 0.00e+0`, `0.5000` vs `1.0000`).

---

## Scope, Round-1 Kills, & Honest Limitations

- **What Is Real vs. Computational:** Headline 9 uses verbatim published electrical transmission topologies (IEEE 14/30/39/33-Bus) and published signed biological TRNs (Li et al. 2004 *PNAS*, RegulonDB, Shen-Orr et al. 2002) driven by simulated dispatches/ODE perturbations; Headline 8 runs genuine Riemannian-SGD training and multi-head softmax attention on synthetic modular-arithmetic / relational-retrieval tasks; Headline 7 ships a live binary syndrome-CSV adapter (`--syndrome-csv`) validated on synthetic correlated detector streams and ready for external Stim / Google Quantum AI datasets; Campaigns 0–6 & Headlines 1–6 run on exact deterministic computational physical/economic models.
- **Why `Rung 3 x Rung 4` (`U(1) x SU(2)`) Has No Separate Frontier:** In `U(2) = (U(1) x SU(2)) / Z2`, the Abelian `U(1)` center and traceless `su(2)` Lie algebra decouple cleanly into Frontier 4 and Frontier 5.
- **Campaign 0 (`N = 64` DEM) Finite-Size Tie:** Runs under `standard` mode whereas all 15 Frontier and Headline campaigns share the identical frozen `referee` receipt (`configHash = 270064051d107614`).
- **Round-1 Rejections Preserved:** Every structural leak caught by the referee across all 16 campaigns (including non-`K_{4,4}` 1D leaks in Headline 5, Spitz inversion approximation in Headline 7, Euclidean L2/parallelogram-law/single-stream trace leaks in Headline 8, and species-imbalance / corridor-selection leaks in Headline 9) was fixed at the mathematical root without ever relaxing `configHash = 270064051d107614`.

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
│   ├── FORMAL_THEOREMS_AND_PROOFS.md
│   ├── h1_to_causal_homotopy_paper.tex
│   ├── FRONTIER_FINDINGS_LOG.md
│   └── PROJECT_BOUNDARY_REPORT.md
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
    ├── headline3_systemic_cascade_holonomy.mjs
    ├── headline4_bipartite_hypergraph_holonomy.mjs
    ├── headline5_higher_order_h2_simplicial_holonomy.mjs
    ├── headline6_hysteretic_path_order_monodromy.mjs
    ├── headline7_qec_2form_crosstalk_holonomy.mjs
    ├── headline8_neural_transport_holonomy.mjs
    └── headline9_real_network_benchmarks.mjs
```

---

## License

MIT — Copyright (c) 2026 `macxman`.
