# Frontier Sandbox Research Log (H1-Holonomy Ladder Extensions)

**Author:** `macxman`  
**Engine:** `src/sandbox_harness.mjs` (Zero-Dependency Tunable Two-Track Discovery Engine, Anti-Gaming Floor + SHA-256 Frozen Config Receipts)  
**Status:** Sixteen live sandbox campaigns adjudicated and archived (`Rung 2 Escalation`, `Frontiers 1–6`, and `Headline Arenas 1–9`) — all `16/16 PROMOTED_TRACK_1` under frozen `configHash = 270064051d107614`.

---

## Summary Ledger

| Campaign | Collision / Rung | Mode & Config Hash | Domains Passed (`K`) | Winning Invariant (Zero-Lookahead) | Min Ablation Drop | Verdict | Script |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **Rung 2 Proof** | `RUNG_2_Z2_SIGNED_FRUSTRATION` | `standard` | `2 / 2` | `O(N)` 18-step Sparse-CG Maloney–Lemaître Non-Affine Shear Modulus + Signed `Z2` Bootstrap Web | `0.0724` | `PROMOTED_TRACK_1` | `src/prove_rung2_eshelby.mjs` |
| **Frontier 1** | `RUNG_1x2_NONRECIPROCAL_FRUSTRATION` | `referee` (`270064051d107614`) | `2 / 2` | Non-Normal Commutator `[J, J^T] = -2[S, K]` & Signed Directed Fusion | `0.1001` | `PROMOTED_TRACK_1` | `src/frontier1_nonreciprocal_frustration.mjs` |
| **Frontier 2** | `RUNG_1x3_NONHERMITIAN_U1_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Double-Commutator Gauge-Dissipation Chiral Flow `J_{ij} = Im((-1/2[H1,[H1,H2]])_{ij} H1_{ji})` | `0.2331` | `PROMOTED_TRACK_1` | `src/frontier2_nonhermitian_u1_holonomy.mjs` |
| **Frontier 3** | `RUNG_1x4_NONHERMITIAN_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Yang-Mills Parallel-Transported Pauli Double-Commutator Flow `Im Tr_2(sigma_a P_{0<-i} D_{ij} H1_{ji} P_{0<-i}^\dagger)` | `0.1015` | `PROMOTED_TRACK_1` | `src/frontier3_nonhermitian_su2_holonomy.mjs` |
| **Frontier 4** | `RUNG_2x3_FRUSTRATED_U1_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Orthogonal Hermitian Quadrature Pair: Real Frustration `1 - Tr(K^3)/Tr(abs(K)^3)` & Velocity-Commutator Chirality `(1/12i) Tr(K [[X,K],[Y,K]])` | `0.2792` | `PROMOTED_TRACK_1` | `src/frontier4_frustrated_u1_holonomy.mjs` |
| **Frontier 5** | `RUNG_2x4_FRUSTRATED_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Non-Abelian Hermitian Quadrature Pair: Real `SU(2)` Frustration & Yang-Mills Pauli Velocity-Commutator | `0.0809` | `PROMOTED_TRACK_1` | `src/frontier5_frustrated_su2_holonomy.mjs` |
| **Frontier 6** | `OUTER_WALL_SPACETIME_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Spacetime Pairwise Commutator & Stroboscopic Gauge-Invariant Cyclic Loop Commutator `M_cyc = sum_k [H_{(k+1) mod M}, H_k]` | `0.1282` | `PROMOTED_TRACK_1` | `src/frontier6_outer_wall_spacetime_holonomy.mjs` |
| **Headline 1** | `P_VS_NP_SAT_HOLONOMY_CLIFF` | `referee` (`270064051d107614`) | `2 / 2` | `Z2` Parallel-Transported `O(nnz)` Hypergraph Cavity Holonomy (`0.00e+0` exact local `Z2` gauge invariance) | `0.2054` | `PROMOTED_TRACK_1` | `src/headline1_p_vs_np_sat_holonomy.mjs` |
| **Headline 2** | `QEC_COHERENT_SU2_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Dual-Syndrome `(sZ, sX)` Coherent Non-Abelian `SU(2)` Logical Holonomy (`0.00e+0` exact stabilizer gauge invariance) | `0.1834` | `PROMOTED_TRACK_1` | `src/headline2_qec_coherent_su2_holonomy.mjs` |
| **Headline 3** | `SYSTEMIC_CASCADE_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Signed Kirchhoff LODF Cycle Superposition & Directed Netted Interbank Cycle-Trace Holonomy | `0.2904` | `PROMOTED_TRACK_1` | `src/headline3_systemic_cascade_holonomy.mjs` |
| **Headline 4** | `BIPARTITE_HYPERGRAPH_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Zero-Diagonal Directed Bipartite Cycle-Trace Holonomy on `T = D_buf^{-1} H D_gamma S^T` | `0.2625` | `PROMOTED_TRACK_1` | `src/headline4_bipartite_hypergraph_holonomy.mjs` |
| **Headline 5** | `HIGHER_ORDER_H2_SIMPLICIAL_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Higher-Order 2-Simplex Transfer Operator `M^(2)` (`K_{4,4}` dual-slot theorem: entry-identical 1D `H1(B)` blind at `~0.50`) | `0.3833` | `PROMOTED_TRACK_1` | `src/headline5_higher_order_h2_simplicial_holonomy.mjs` |
| **Headline 6** | `NONABELIAN_CAUSAL_PATH_ORDER_MONODROMY` | `referee` (`270064051d107614`) | `2 / 2` | Non-Abelian `3x3` Causal Path-Order Monodromy (`[T_A, T_B] != 0`; BOTH static `H1` & `H2` blind at `0.5000`) | `0.3164` | `PROMOTED_TRACK_1` | `src/headline6_hysteretic_path_order_monodromy.mjs` |
| **Headline 7** | `QEC_2FORM_CROSSTALK_AND_HARDWARE_BRIDGE` | `referee` (`270064051d107614`) | `2 / 2` | 2-Form Plaquette Surface Holonomy (`3.12e-17` gauge residual) + Spitz / Google QAI Syndrome-CSV Adapter | `0.4300` | `PROMOTED_TRACK_1` | `src/headline7_qec_2form_crosstalk_holonomy.mjs` |
| **Headline 8** | `NEURAL_INTERNALS_TRANSPORT_HOLONOMY` | `referee` (`270064051d107614`) | `2 / 2` | Non-Abelian `O(4)/SO(4)` Transport Flatness & 3-Layer Attention Loop Holonomy (`2.22e-16` basis invariance) | `0.2902` | `PROMOTED_TRACK_1` | `src/headline8_neural_transport_holonomy.mjs` |
| **Headline 9** | `REAL_PUBLISHED_NETWORK_BENCHMARKS` | `referee` (`270064051d107614`) | `2 / 2` | Signed Kirchhoff LODF on real IEEE 14/30/39-Bus Grids & Thomas Signed Cycle Holonomy on real *S. cerevisiae* / *E. coli* TRNs | `0.1477` | `PROMOTED_TRACK_1` | `src/headline9_real_network_benchmarks.mjs` |

All sixteen runs rejected all three built-in anti-gaming negative controls (`CTRL-ELASTIC-CRANK`, `CTRL-SINGLE-DOMAIN-OVERFIT`, `CTRL-WEAK-NOISE-ABLATION`).

---

## Campaign 0: Rung 2 Escalation (`Z2` Signed Frustration)
**Script:** `node src/prove_rung2_eshelby.mjs`

### Plain-English Summary
Unsigned force-chain / cluster predictors (Rung 0) fail on jammed amorphous solids because mechanical rearrangements have signed four-lobe (Eshelby) stress fields that load some neighbors while unloading others.

### Round 1 Kills (Honestly Rejected)
Three naive local Rung 2 candidates failed to beat baselines on 4-seed off-lattice 2D soft-disk AQS DEM (800 steady steps, 49 plastic drops):
- Static Eshelby stress convolution: `AUC = 0.5529`
- Single-grain `2x2` caged softness: `AUC = 0.5863`
- Single-grain non-affine susceptibility: `AUC = 0.5928`

### Round 2 Promotion (`PROMOTED_TRACK_1`, `K = 2`)
Escalated to strictly `O(N)` 18-step sparse Conjugate-Gradient Maloney–Lemaître non-affine shear modulus (`F_aff^T H^{-1} F_aff / L^2`):
- **Domain 1 (Off-lattice 2D Soft-Disk AQS DEM, 49 drops):**
  - Unsigned cluster baseline: `0.4939`
  - Force-chain backbone baseline: `0.5711`
  - `R2_SparseCG_NonAffine_ON`: **`0.6386 ± 0.0410` (`p = 0.0010`)**
  - Sign-strip ablation (`kT -> 0`): collapses to `0.5662 ± 0.0470` (`p = 0.0979`, drop `-0.0724`)
  - *Honest scope note:* On small `N = 64` packs, global shear stress ties at `0.6416` (gold-standard dense `2N x 2N` Hessian min-eigenvalue is `0.6554`).
- **Domain 2 (2D Frustrated `Z2` Spin-Glass Barkhausen Avalanches, 6,176 events):**
  - Global mean baseline: `0.7135`
  - Rung 0 unsigned web baseline: `0.7666`
  - `R2_SignedZ2BootstrapWeb`: **`0.9375 ± 0.0075` (`p = 0.0010`)**

---

## Frontier 1: Rung 1 x Rung 2 — The Non-Reciprocal Frustration Collision
**Script:** `node src/frontier1_nonreciprocal_frustration.mjs`  
**Router Branch:** `RUNG_1x2_NONRECIPROCAL_FRUSTRATION`  
**Referee Preset:** `referee` (`configHash = 270064051d107614`, runtime `6.07 s`)

### Plain-English Intuition ("BODMAS Order Matters")
When a network has BOTH signed push/pull rivalry (Rung 2, symmetric part `S`) AND one-way arrows (Rung 1, antisymmetric part `K`), no global downhill energy valley exists anymore, and textbook stability eigenvalues lie: a circuit whose eigenvalues all say "strictly stable" can still unleash massive transient explosions because applying `S` then `K` gives a different result than applying `K` then `S`.

### Exact Algebraic Law
Decompose any real coupling matrix `J = S + K` (`S = S^T`, `K = -K^T`):
```
[J, J^T] = -2 [S, K]
```
- At pure Rung 2 (`eta = 0.00`, `K = 0`): `[S, K] = 0.0000`, `100%` frozen valleys.
- At pure Rung 1 skew rotation (`eta = 1.00`, `S = 0`): `[S, K] = 0.0000`, normal rotation (`100%` cycles, zero non-normality).
- Peaks sharply at the collision **`eta = 0.50`**: `[S, K] = 0.2941`, frozen valleys collapse `75% -> 2.5%`, uphill energy moves surge to `46.1%`.

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min dual-ablation drop `0.1001`)
1. **Domain 1 — 360 Constant-Norm (`||W||_F = 5.5`), Strictly Stable (`Re(lambda) <= -0.25`) Balanced E/I Neural Circuits:**
   - Controlled Frobenius norm: `0.3644`
   - Rung 1 unsigned directed baseline: `0.4306` (`p = 0.1479`)
   - Textbook maximum eigenvalue (`Re(lambda_max)`): `0.6608`
   - Pure skew ablation: `0.8245`
   - Pure commutator `||[A, A^T]||_F / ||A||_F^2`: `0.8591 ± 0.0217`
   - **`R12_SignedNonNormalGain`: `0.9634 ± 0.0090` (`p = 0.0010`)**
2. **Domain 2 — 900 Twin-Copy Derrida Damage-Spreading Probes in Asymmetric Frustrated Spin Glasses (`eta = 0.50`, `49.8%` frustrated plaquettes):**
   - Rung 0 unsigned symmetric: `0.5406`
   - Rung 2 signed symmetric only: `0.6043`
   - Rung 1 unsigned directed only: `0.8533`
   - **`R12_SignedDirectedFusion`: `0.9534 ± 0.0078` (`p = 0.0010`)**

### Compiled Falsified Boundaries (Frontier 1)
- Round 1 confounds (uncontrolled `||W||_F` and unsubtracted background limit-cycle churn) were caught and removed via constant-norm orthogonal Schur circuits and twin-copy Derrida damage spreading (`s_pert(t) != s_ref(t)`).
- Eigenvalue stability (`Re(lambda_max)`) is falsified as a surge predictor under non-normal Rung 1 x Rung 2 collision (`AUC = 0.6608`).

---

## Frontier 2: Rung 1 x Rung 3 — The Non-Hermitian U(1) Holonomy Collision
**Script:** `node src/frontier2_nonhermitian_u1_holonomy.mjs`  
**Router Branch:** `RUNG_1x3_NONHERMITIAN_U1_HOLONOMY`  
**Referee Preset:** `referee` (`configHash = 270064051d107614`, runtime `5.74 s`)

### Plain-English Intuition ("Double-BODMAS Around a Triangle")
Build a network using ONLY 100% two-way symmetric doorways (`|H_{ij}| = |H_{ji}|` everywhere). Add local "sponge/boost" rooms on individual nodes (Rung 1 diagonal gain/loss `H_2`) and loop wave-timing twists around triangles (Rung 3 magnetic `U(1)` phase flux `Phi` in `H_1`).
- Sponge rooms alone (`Phi = 0` or `pi`): zero one-way isolation (`0.00 dB`), zero wall pile-up (`0.0000`).
- Timing twists alone (`gamma = 0`): zero one-way isolation (`0.00 dB`), zero wall pile-up (`0.0000`).
- **Both together**: a macroscopic one-way highway ("synthetic optical isolation", `51.52 dB`) and the Non-Hermitian Skin Effect (`SkinDipole_x = -2.7342`, flipping cleanly to `+2.7342` when `Phi -> -Phi`) materialize with zero one-way bonds!

### Exact Algebraic Law (And Why Frontier 1's First Commutator Fails)
Write `H = H_1 + i H_2` (`H_1 = H_1^\dagger`, `H_2 = H_2^\dagger`).
1. **Frontier 1's first commutator fails:** For diagonal `H_2 = diag(gamma)`, `[H, H^\dagger]_{ij} = -2i H_{1,ij}(\gamma_j - \gamma_i)`, whose squared modulus `4 |H_{1,ij}|^2 (\gamma_j - \gamma_i)^2` cancels every `U(1)` phase `e^{i A_{ij}}`. Numerically, `||[H, H^\dagger]||_F = 8.7636` stays **strictly frozen** across `Phi = 0, pi/6, pi/3, pi/2, pi, -pi/2`.
2. **New Rung 1 x Rung 3 Invariant — Double-Commutator Gauge-Dissipation Chiral Flow (`O(nnz)`, zero inversion, zero eigensolve):**
```
D = -1/2 [H_1, [H_1, H_2]] = H_1 H_2 H_1 - 1/2 (H_1^2 H_2 + H_2 H_1^2)
J^{R1xR3}_{ij} = Im( D_{ij} * H_{1,ji} )
```
Verified algebraically to `8.38e-16` (eigensolver residual `<= 2.96e-13`):
- Strictly antisymmetric directed graph 1-cochain (`J_{ji} = -J_{ij}`).
- Identically `0` for Pure Rung 3 (`H_2 = 0`), Uniform Loss (`H_2 = gamma_0 I`), and Pure Rung 1+2 (`Phi = 0, pi`).
- Tracks `sin(Phi)` across the sweep (`0.0000 -> -4.2000 -> -7.2746 -> -8.4000 -> 0.0000 -> +8.4000`).

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min dual-ablation drop `0.2331`)
1. **Domain 1 — 320 Disordered 1D Photonic Coupled-Resonator Isolator Arrays (`N = 16`, predicting steady-state directional isolation `|Iso_dB(E=0)| >= 15.30 dB`):**
   - `R0_UnsignedCoupling`: `0.5089 ± 0.0337` (`p = 0.7954`)
   - `R1_FirstCommutator` (Frontier 1's invariant): `0.5953 ± 0.0339`
   - `R1_PhaseStripped`: `0.5953 ± 0.0332`
   - `R3_PureU1Flux` (dissipation-stripped): `0.7415 ± 0.0278`
   - **`R13_DoubleCommChiralFlow`: `0.9808 ± 0.0068` (`z = 70.56`, `p = 0.0003`, `+0.2393` margin)**
2. **Domain 2 — 320 Disordered 2D Triangulated Open-Quantum Metamaterial Slabs (`3x4 = 12` sites, predicting 2D Biorthogonal Skin Dipole `D_skin`):**
   - `R0_UnsignedCoupling`: `0.4490 ± 0.0325` (`p = 0.1496`)
   - `R1_FirstCommutator`: `0.4813 ± 0.0322` (`p = 0.5761`)
   - `R1_PhaseStripped`: `0.4813 ± 0.0319` (`p = 0.5891`)
   - `R3_PureU1Flux`: `0.6629 ± 0.0297`
   - **`R13_2DChiralFlowVector`: `0.8960 ± 0.0180` (`z = 21.94`, `p = 0.0003`, `+0.2331` margin)**
   - **360-degree 2D Compass Direction Prediction (no eigensolve):** `mean cos = +0.8148`, `82.5%` aligned (`|cos| > 0.7`) across `n = 126` strong-skin 2D slabs.

### Four Compiled Falsified Boundaries (Frontier 2)
1. **Finite-Size `PBC->OBC` Confound (Round 1 Rejection):** On short `N = 16` chains, raw ring-cut spectral distance is contaminated by `O(1/L)` standing-wave shifts and local `PT` edge splittings (`0.0919` at `g = 0`, `0.1156` at `Phi = 0`), causing Round 1 to honestly fail referee mode (`margin +0.0232 < 0.06`). Switching to exact steady-state optical isolation (`0.00 dB` identically at `g = 0` and `Phi = 0, pi`) resolved the finite-size confound cleanly.
2. **Frontier 1 First-Commutator Blindness:** `||[H, H^\dagger]||_F` is frozen at `8.7636` across all `Phi` and fails both domains (`AUC = 0.5953` in D1, `0.4813` in D2).
3. **Uniform-Loss Chiral Damping Channel (`[H_1, H_2] = 0`, `{H_1, H_2} != 0`):** Uniform loss (`H_2 = -0.8 I`) yields `SkinDipole = 0.0000` and `J^{R1xR3} = 0.0000`, yet still produces `-133.59 dB` steady-state Green's-function asymmetry via the anticommutator `{H_1, H_2}` (chiral group-velocity damping `v_R != v_L`), cleanly separating uniform chiral damping from the topological Non-Hermitian Skin Effect.
4. **Self-Falsification at Bipartite Girth `g = 4`:** On a triangle-free `2x4` square-plaquette ladder (`Phi = pi/2`, staggered `+-0.5i` rails), the 3-step triangle operator `J^{(3)}` vanishes identically (`0.00e+0`) despite a live bipolar skin effect (`per-mode |D_n| = 1.2362`, `Iso(E = 0.3) = 8.84 dB`). Generalizing to girth-matched order `J^{(g)}_{ij} = Im(D_{ij} (H_1^{g-2})_{ji})` immediately rescues `g = 4` (`signal = 6.0000`).

---

## Frontier 3: Rung 1 x Rung 4 — The Non-Hermitian Non-Abelian SU(2) Holonomy Collision
**Script:** `node src/frontier3_nonhermitian_su2_holonomy.mjs`  
**Router Branch:** `RUNG_1x4_NONHERMITIAN_SU2_HOLONOMY`  
**Referee Preset:** `referee` (`configHash = 270064051d107614`, runtime `4.93 s`)

### Plain-English Intuition ("Waveplate Twist Order Matters + Compass Unwinding")
Replace scalar magnetic `U(1)` phase shifts with pure `SU(2)` polarization/spin waveplates (`det(U_{ij}) = 1`, zero `U(1)` flux) arranged in group-commutator triangles `W = (U_1 U_2)^\dagger (U_2 U_1)` alongside completely polarization-blind scalar loss (`H_2 = diag(gamma_i I_2)`, zero polarizing filters).
- If the waveplate axes align (`a = 0`, commuting `U_1 U_2 = U_2 U_1`, `W = I_2`): zero spin non-reciprocity (`0.0000`), zero spin-skin pile-up (`0.0000`).
- If loss is turned off (`g = 0`): zero spin non-reciprocity (`0.0000`), zero spin-skin pile-up (`0.0000`).
- **When non-commuting waveplates (`[U_1, U_2] != 0`) collide with non-uniform scalar loss:** a bidirectional **polarization-locked one-way sorter** emerges (`SpinNR = 0.6545`, `||SpinSkin|| = 0.5230`) — sending one spin/polarization one way and the orthogonal polarization the exact opposite way — with ZERO net scalar isolation (`0.00 dB`) and ZERO `U(1)` flux!

### Exact Algebraic Law (Why BOTH Frontier 1 AND Frontier 2 AND Naive Lab-Frame Sums Fail)
Write `H = H_1 + i H_2` as a `2N x 2N` block matrix with `2x2` `SU(2)` link blocks `H_{1,ij} = t_{ij} U_{ij}` and scalar loss `H_2 = diag(gamma_i I_2)`.
1. **Frontier 1 fails:** `||[H, H^\dagger]||_F = 10.6132` stays **strictly frozen** across all waveplate axis angles `a = 0, pi/6, pi/3, pi/2, -pi/2`.
2. **Frontier 2 fails identically:** Because `Tr_2(U_1 U_2 U_3) = Tr_2((U_1 U_2 U_3)^\dagger) \in \mathbb{R}` for pure `SU(2)`, Frontier 2's Abelian scalar trace `J_0 = Im Tr_2(D_{ij} H_{1,ji})` vanishes **identically (`max = 0.0e+0`)** everywhere!
3. **Naive lab-frame Pauli sum fails:** Summing local Pauli components `Im Tr_2(sigma_a D_{ij} H_{1,ji})` in the lab frame scrambles directions across hops because every `SU(2)` bond rotates the local `su(2)` spin basis (`AUC = 0.7826` in D1, *worse* than pure R4 `0.8266`; lab alignment `cos = 0.0978` in D2).
4. **New Rung 1 x Rung 4 Invariant — `O(nnz)` Yang-Mills Parallel-Transported Pauli Double-Commutator Flow:**
   Build an `O(N)` BFS spanning tree of `SU(2)` parallel transporters `P_{0<-i}` back to root site `0`, transport every directed `2x2` double-commutator link matrix `M_{ij} = D_{ij} H_{1,ji}` into the common gauge frame, and extract its `su(2)` Pauli vector:
```
D = -1/2 [H_1, [H_1, H_2]]
M^{(0)}_{ij} = P_{0<-i} (D_{ij} H_{1,ji}) P_{0<-i}^\dagger
J^{(0)}_{ij, a} = Im Tr_2( sigma_a * M^{(0)}_{ij} ),   a in {x, y, z}
```
- **Part 0 Axis Alignment:** `YM_cos = +0.964` at `a = pi/6`, `+0.879` at `a = pi/3`, `+0.700` at `a = pi/2`; identically `0.0000` at `g = 0` and `a = 0`.
- **Exact Non-Abelian Flat-Gauge Invariance (`n = 55` random `U_{vu} = V_v V_u^\dagger` 2D slabs):** `max ||S||_F = 2.13e-15`, `max ||P_YM|| = 1.72e-17`.

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min triple-ablation drop `0.1015`)
1. **Domain 1 — 260 Disordered 1D Non-Abelian `SU(2)` Photonic Polarization Sorters (`28x28 H`, target: Gauge-Invariant Spin Non-Reciprocity `||P_fwd - P_bwd||_F / (||P_fwd||_F + ||P_bwd||_F) >= 0.4108`):**
   - `R0_UnsignedCoupling`: `0.4859 ± 0.0381` (`p = 0.7024`)
   - `R13_Frontier2_AbelianU1` (Frontier 2): `0.6132 ± 0.0386` (`p = 0.0037`)
   - `R1_FirstCommutator` (Frontier 1): `0.6978 ± 0.0327`
   - `R14_NaiveLabFrame_NoYM` (no Yang-Mills transport): `0.7826 ± 0.0330`
   - `R4_PureSU2Curvature` (dissipation-stripped): `0.8266 ± 0.0251`
   - **`R14_YangMillsSpinFlow`: `0.9281 ± 0.0160` (`z = 26.73`, `p = 0.0003`, `+0.1015` margin over best baseline, `+0.1455` over naive lab-frame)**
2. **Domain 2 — 220 Disordered 2D Non-Abelian `SU(2)` Spin-Orbit Open-Quantum Slabs (`18x18 H`, target: Gauge-Invariant 2D Spin-Skin Tensor `||S^{(0)}_{alpha,a}||_F >= 0.1883`):**
   - `R0_UnsignedCoupling`: `0.4559 ± 0.0408` (`p = 0.2776`)
   - `R1_FirstCommutator`: `0.5286 ± 0.0386` (`p = 0.4835`)
   - `R13_Frontier2_AbelianU1`: `0.6164 ± 0.0371` (`p = 0.0033`)
   - `R4_PureSU2Curvature`: `0.7809 ± 0.0300`
   - `R14_NaiveLabFrame_NoYM`: `0.8848 ± 0.0222` (6D lab alignment `cos = 0.0978`)
   - **`R14_YangMills2DTensor`: `0.8894 ± 0.0216` (`z = 18.05`, `p = 0.0003`, `+0.1085` margin; 6D tensor alignment `cos = 0.2344`, 2.4x higher than lab frame)**

### Four Compiled Falsified Boundaries (Frontier 3)
1. **Frontier 2 Abelian `U(1)` Trace Blindness:** `Im Tr_2(D_{ij} H_{1,ji})` vanishes identically (`max = 0.0e+0`) on pure `SU(2)` + scalar loss and fails both domains (`AUC = 0.6132` D1, `0.6164` D2).
2. **Naive Lab-Frame `SU(2)` Sum Breakdown (Without Yang-Mills Transport):** Summing Pauli flows without `P_{0<-i}` parallel transport degrades Domain 1 to `0.7826` (below pure R4 `0.8266`) and collapses 6D Space-x-Spin alignment in Domain 2 (`0.0978` vs `0.2344`).
3. **Pure Non-Abelian Flat-Gauge Zero (`U_{vu} = V_v V_u^\dagger`, `W = I_2`):** 55 random 3D `SU(2)` gauge-transformed slabs with strong non-uniform loss yield `max ||S||_F = 2.13e-15` and `max ||P_YM|| = 1.72e-17` — zero false positives.
4. **Dichroic Net-Isolation Switch (Zero `U(1)` Flux!):** Replacing scalar loss (`H_2 = gamma I_2`, giving `J_0 = 0.0000`, `NetIso = 0.00 dB`, `SpinNR = 0.6545`) with polarization-selective dichroic loss (`H_2 = -0.6 sigma_z`) immediately unlocks `J_0 = 4.5000`, converting a bidirectional spin-splitter into a **`20.57 dB` net unpolarized isolator** (`ScalarSkin_x = 1.2518`) using ZERO `U(1)` magnetic flux! (Plus uniform scalar loss `-0.8 I_2` again isolates the anticommutator `{H_1, H_2}` chiral spin-damping channel: `SpinNR = 0.6847` with `||SpinSkin|| = 0.0000`.)

---

## Frontier 4: Rung 2 x Rung 3 — The Frustrated Gauge-Holonomy Collision (`Z2` x `U(1)`)
**Script:** `node src/frontier4_frustrated_u1_holonomy.mjs`  
**Router Branch:** `RUNG_2x3_FRUSTRATED_U1_HOLONOMY`  
**Referee Preset:** `referee` (`configHash = 270064051d107614`, runtime `4.11 s`)

### Plain-English Intuition ("Two Opposites Cancel Frustration — and Two Alternating Wrongs Rectify a Quantum Hall Insulator")
Here the system is **100% Hermitian (`H = H^\dagger`, zero gain/loss, zero non-reciprocal bonds)** — so EVERY non-Hermitian invariant from Frontiers 1, 2, and 3 is identically `0.0000`. Instead, we collide Rung 2 (`Z2` sign flips `s_{ij} in {+1, -1}`, like `0`- vs `pi`-Josephson junctions) directly with Rung 3 (continuous `U(1)` magnetic loop fluxes `Phi`). Two startling interferences happen:
1. **Magnetic Unfrustration:** Take a maximally `Z2`-frustrated antiferromagnet (`sigma = -1`, XY frustration `0.4779`) and thread a half-flux-quantum magnetic field (`Phi = pi`) through every triangle. Pure Rung 2 screams `2.00` frustration, Pure Rung 3 screams `2.00` frustration, yet `(-1) * e^{i pi} = +1` — **they cancel out to EXACTLY `0.0000` frustration!**
2. **Zero-Net Rectified Chern Insulator (and Chiral Annihilation):** A uniform quarter-flux magnetic field (`Phi = +pi/2`) with random/alternating `Z2` signs gets **annihilated** (`Bulk Chern = 0.0000`). Flip the recipe — take a **zero-average staggered magnetic field (`+pi/2, -pi/2, +pi/2, -pi/2`, net flux = 0)** and match it with checkerboard `Z2` signs (`+1, -1, +1, -1`). Pure Rung 3 sees zero net magnetic field (`0.00`), Pure Rung 2 sees zero phase (`0.00`), yet `sigma * sin(Phi) = +1` on every triangle — **rectifying zero-average flux into a FULL Quantum Hall Chern phase (`Bulk Chern = 0.4730`, bit-for-bit identical to a uniform magnetic field)!**

### Exact Algebraic Law (The Orthogonal Hermitian Quadrature Pair, `O(nnz)`, Zero Eigensolve)
For any 100% Hermitian coupling matrix `K_{ij} = |t_{ij}| s_{ij} e^{i A_{ij}}` (`H = -K`):
1. **Non-Hermitian commutators vanish identically:** `||[H, H^\dagger]||_F = 0.00e+0`.
2. **Naive `Im Tr(K^3)` vanishes identically** because every triangle is traversed both CW and CCW.
3. **Two Orthogonal `O(nnz)` Gauge-Invariant Operator Quadratures** (verified to machine precision **`5.26e-16`**, Hermitian Jacobi residual `1.40e-12`, under 100% random local `U(1) x Z2` gauge scrambling):
```
Real Frustration Quadrature:         F^{R2xR3}     = 1 - Tr(K^3) / Tr(|K|^3)          = < 1 - sigma_tri cos(Phi_tri) >
Imaginary Velocity-Commutator Flow:  Omega^{R2xR3} = (1 / 12i) Tr(K [[X, K], [Y, K]]) = sum_tri Area(tri) |t_tri| sigma_tri sin(Phi_tri)
```
Since `V_x = -i[X, K]` and `V_y = -i[Y, K]` are the quantum velocity operators, `Omega^{R2xR3} = -(1/12i) Tr(K [V_x, V_y])` is literally the **energy-weighted velocity-commutator trace** — zero eigensolve, exact gauge invariance!

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min dual-quadrature drop `0.2792`)
1. **Domain 1 — 260 Disordered 2D `0-pi` Josephson Junction XY Gauge-Glass Arrays (`4x4`, 18 triangles, target: Exact Nonlinear XY Frustration Energy Defect `>= 0.3632`):**
   - `R0_UnsignedCoupling`: `0.5410 ± 0.0391` (`p = 0.2719`)
   - `R2_PureZ2_PhaseStripped`: `0.5093 ± 0.0399` (`p = 0.7891`)
   - `R3_PureU1_SignStripped`: `0.5031 ± 0.0430` (`p = 0.9294`)
   - `R23_ImChirality_WrongQuad` (orthogonal quadrature): `0.6073 ± 0.0370`
   - **`R23_RealFrustrationTrace`: `0.9810 ± 0.0066` (`z = 72.79`, `p = 0.0003`, `+0.3737` margin)**
2. **Domain 2 — 220 Disordered 2D Quantum Random-Sign Hofstadter / Rectified Chern Slabs (`5x5`, 32 triangles, target: Exact Bianco-Resta Bulk Local Chern Marker `|C_bulk| >= 0.2651`):**
   - Pure `U(1) x Z2` Flat-Gauge Control (`n = 30`): `max |C_bulk| = 9.69e-16`, `max |Omega_R23| = 4.72e-17`.
   - **Exact Chiral Hall Sign Prediction (no eigensolve):** **`81 / 81 (100.0%)`** on all strong Chern slabs (`|C_bulk| > 0.25`)!
   - `R0_UnsignedCoupling`: `0.4535 ± 0.0418` (`p = 0.2416`)
   - `R2_PureZ2_PhaseStripped`: `0.5742 ± 0.0388` (`p = 0.0733`)
   - `R3_PureU1_SignStripped`: `0.6483 ± 0.0363`
   - `R23_RealFrust_WrongQuad` (orthogonal quadrature): `0.5836 ± 0.0378`
   - **`R23_VelocityCommChirality`: `0.9275 ± 0.0172` (`z = 24.83`, `p = 0.0003`, `+0.2792` margin)**

### Five Compiled Falsified Boundaries (Frontier 4)
1. **Non-Hermitian Frontiers 1–3 Blindness:** `||[H, H^\dagger]||_F = 0.00e+0` identically on all Hermitian Rung 2 x Rung 3 lattices.
2. **Pure Rung 2 & Pure Rung 3 Ablations:** Stripping `U(1)` phase fails D1 (`0.5093`) & D2 (`0.5742`); stripping `Z2` signs fails D1 (`0.5031`) & D2 (`0.6483`).
3. **Orthogonal Quadrature Separation:** Imaginary Chirality fails XY frustration D1 (`0.6073`); Real Frustration fails Quantum Chern D2 (`0.5836`) — proving a single real scalar cannot govern both observables.
4. **Exact `U(1) x Z2` Flat-Gauge Zero:** 30 randomly gauge-scrambled flat slabs give `max |C_bulk| = 9.69e-16` and `max |Omega| = 4.72e-17`.
5. **Self-Falsification at Bipartite Girth `g = 4` (Triangle-Free `5x5` Square Hofstadter Lattice):** 3-step `Omega^{(3)} = 0.00e+0` vanishes identically despite live Quantum Hall Chern Marker `C_bulk = 0.8344`, and 4-step sign-stripped `U(1)` sees `0.0000`, whereas the girth-matched 4-step velocity-commutator rescue `Im Tr(K^2 [[X,K],[Y,K]]) = 128.0000` cleanly captures all 16 rectified squares!

---

## Frontier 5: Rung 2 x Rung 4 — The Non-Abelian Frustrated Holonomy Collision (`Z2` x `SU(2)`)
**Script:** `node src/frontier5_frustrated_su2_holonomy.mjs`  
**Router Branch:** `RUNG_2x4_FRUSTRATED_SU2_HOLONOMY`  
**Referee Preset:** `referee` (`configHash = 270064051d107614`, runtime `4.78 s`)

### Plain-English Intuition ("A Full 360-Degree Spinor Twist Cancels Antiferromagnetism — and Alternating Waveplates Rectify a Quantum Spin Hall Insulator")
Here the system is **100% Hermitian AND Kramers Time-Reversal Symmetric (`T^2 = -1`, Class AII)** — zero gain/loss, zero one-way bonds, and zero magnetic `U(1)` flux! That knocks out **ALL FOUR** prior frontier invariants simultaneously (`Frontiers 1–3` vanish because `H = H^\dagger`, and `Frontier 4`'s charge-Hall velocity commutator vanishes identically because `Tr_2(su(2)) = 0` / Kramers TRS forces `C_charge = 0`!).
Colliding `Z2` sign flips (`s_{ij} in {+1, -1}`) with pure 3D `SU(2)` spin-orbit waveplates (`U_{ij} in SU(2)`) creates two remarkable non-abelian interferences:
1. **Spinor `2*pi` Unfrustration:** Rotate a quantum spinor by a full `360` degrees around a triangle (`theta = pi` -> `W_{SU2} = -I_2`!). Pure Rung 4 screams maximal frustration (`2.00`), Pure Rung 2 (`sigma = -1`) screams maximal frustration (`2.00`), yet `(-1)(-I_2) = +I_2` — **the nonlinear `S^3` `SU(2)` gauge-glass frustration defect drops straight to `0.0000`!**
2. **Zero-Net Rectified Quantum Spin Hall Insulator:** A uniform `SU(2)` spin-orbit twist with checkerboard `Z2` signs gets **annihilated** (`||C_spin|| = 0.0000`). Flip it — take a **zero-average staggered `SU(2)` spin twist** (`+pi/2, -pi/2`) matched with checkerboard `Z2` signs (`+1, -1`). Pure Rung 4 sees zero net spin flux, Pure Rung 2 sees zero spin rotation, Frontier 4 sees `0.0000` charge Chern — **yet together they rectify into a full Class AII Quantum Spin Hall insulator (`||C_spin|| = 0.4730`, `YM_cos = +1.000`, bit-for-bit identical to a uniform spin-orbit field, and still active even under `S_z`-breaking non-abelian spin canting `[W_L, W_U] != 0`)!**

### Exact Algebraic Law (Non-Abelian Yang-Mills Quadrature Pair, `O(nnz)`, Zero Eigensolve)
For any 100% Hermitian `2N x 2N` spinful coupling matrix `K_{ij} = |t_{ij}| s_{ij} U_{ij}` (`H = -K`), under 100% random local `SU(2) x Z2` site gauges (`U_{ij} -> V_i U_{ij} V_j^\dagger`, `s_{ij} -> g_i s_{ij} g_j`):
1. **All 4 prior frontiers vanish:** `max ||[H, H^\dagger]||_F = 0.00e+0`, `max |Omega_0^{F4}| = 9.16e-16`, `max |C_charge| = 2.93e-13` (Jacobi residual `2.07e-12`).
2. **Two Orthogonal `O(nnz)` Non-Abelian Gauge-Invariant Quadratures:**
```
Real SU(2) Frustration:           F^{R2xR4}       = 1 - Tr(K^3) / Tr(|K|^3) = < 1 - sigma_tri cos(theta_tri) >
Yang-Mills Pauli Spin-Chirality:  Omega_YM,a^{R24} = (1/24) sum_i Im Tr_2( sigma_a * P_{0<-i} (K[[X,K],[Y,K]])_{ii} P_{0<-i}^\dagger )
```
Without Yang-Mills parallel transport `P_{0<-i}`, random local `SU(2)` site frames `V_i` scramble local Pauli blocks across sites and degrade Domain 2 from `0.9249` down to `0.8440` (`-0.0809`).

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min non-abelian drop `0.0809`)
1. **Domain 1 — 260 Disordered 2D Non-Abelian `SU(2) x Z2` Gauge-Glass Arrays (`4x4`, 100% gauge-scrambled, target: Exact `S^3` Frustration Defect `>= 0.3009`):**
   - `R0_UnsignedCoupling`: `0.5113 ± 0.0372` (`p = 0.7594`)
   - `R2_PureZ2_SU2Stripped`: `0.5595 ± 0.0377` (`p = 0.1023`)
   - `R4_PureSU2_SignStripped`: `0.4985 ± 0.0397` (`p = 0.9713`)
   - `R24_YMChirality_WrongQuad`: `0.5533 ± 0.0372` (`p = 0.1659`)
   - **`R24_RealSU2Frustration`: `0.9752 ± 0.0076` (`z = 62.92`, `p = 0.0003`, `+0.4157` margin)**
2. **Domain 2 — 200 Disordered 2D Non-Abelian Rectified Quantum Spin-Hall Slabs (`4x4 -> 32x32` Kramers `H`, 100% gauge-scrambled, target: Gauge-Invariant Bulk Spin-Chern Marker `||C_spin|| >= 0.3200`):**
   - Pure Non-Abelian Flat-Gauge Control (`n = 30`): `max ||C_spin|| = 9.93e-13`, `max ||Om_YM|| = 2.72e-17`.
   - **3D Spin-Chern Bloch-Sphere Axis Prediction (no eigensolve):** **`mean cos = +0.8567` (`88.5%` with `cos > 0.7`)** across `n = 87` strong QSH slabs!
   - `R0_UnsignedCoupling`: `0.4902 ± 0.0440` (`p = 0.8207`)
   - `R2_PureZ2_SU2Stripped`: `0.6042 ± 0.0403` (`p = 0.0177`)
   - `R4_PureSU2_SignStripped`: `0.6709 ± 0.0376`
   - `R24_RealFrust_WrongQuad`: `0.5932 ± 0.0384`
   - `R24_NaiveLabFrame_NoYM` (no Yang-Mills transport): `0.8440 ± 0.0264`
   - **`R24_YangMillsSpinChern`: `0.9249 ± 0.0183` (`z = 23.19`, `p = 0.0003`, `+0.0809` over naive lab-frame, `+0.2540` over pure R4)**

### Five Compiled Falsified Boundaries (Frontier 5)
1. **Simultaneous Blindness of Frontiers 1–4:** On Hermitian Class AII `Rung 2 x Rung 4` lattices, `||[H, H^\dagger]||_F = 0.00e+0` AND Frontier-4 scalar velocity-commutator `|Omega_0| = 9.16e-16` vanish identically.
2. **Naive Lab-Frame `SU(2)` Sum Degradation:** Omitting Yang-Mills transport `P_{0<-i}` drops D2 from `0.9249` to `0.8440` (`-0.0809`).
3. **Orthogonal Quadrature & Single-Rung Ablations:** Pure R2 fails D1 (`0.5595`) & D2 (`0.6042`); Pure R4 fails D1 (`0.4985`) & D2 (`0.6709`); wrong quadratures fail D1 (`0.5533`) & D2 (`0.5932`).
4. **Pure Non-Abelian `SU(2) x Z2` Flat-Gauge Zero:** 30 random gauge-scrambled flat slabs yield `max ||C_spin|| = 9.93e-13` and `max ||Om_YM|| = 2.72e-17`.
5. **Self-Falsification at Bipartite Girth `g = 4` (Triangle-Free `4x4` Square Rectified QSH Lattice):** 3-step `||Om_YM^(3)|| = 0.00e+0` and 4-step Frontier-4 scalar `1.83e-15` vanish identically despite live `||C_spin|| = 0.7924` (`C_charge = 4.28e-15`), rescued cleanly by 4-step Yang-Mills Pauli trace `||Om4_YM|| = 144.0000` (vs sign-stripped pure `SU(2)` `16.0000`, capturing all 9 rectified squares `9x` stronger!).

---

## Frontier 6: The Outer Wall — Spacetime / Moving-Target Holonomy & Minimax Adversarial Boundary
**Script:** `node src/frontier6_outer_wall_spacetime_holonomy.mjs`  
**Router Branch:** `OUTER_WALL_SPACETIME_HOLONOMY`  
**Referee Preset:** `referee` (`configHash = 270064051d107614`, runtime `4.27 s`)

### Plain-English Intuition ("Time-Order Holonomy — Every Frozen Snapshot Looks Harmless, Yet the Sequence Generates One-Way Currents and Blow-Ups")
What happens when a network changes over time — or an active opponent rewrites its links faster than any static snapshot auditor can catch?
- Take a ring whose bonds are **100% real and 100% two-way symmetric at every single instant `t`** (`H(t) = H(t)^T`, zero gain/loss, zero magnetic `U(1)` phase, zero `SU(2)` spin-orbit twist). Every static snapshot invariant from **Frontiers 1, 2, 3, 4, and 5 vanishes identically (`0.00e+0`)**!
- Yet cycling those real symmetric doors around the ring in a chiral time sequence (`H0 -> H1 -> H2 -> H3`) turns time itself into a synthetic magnetic flux, pumping waves strictly clockwise (`Exact Drift = -0.2507`) — and reversing the schedule (`3 -> 2 -> 1 -> 0`) reverses the pump cleanly to `+0.2507`!
- Crucially, frantic change alone is NOT enough: a **cyclic palindrome schedule `[H0, H1, H2, H1]`** has huge temporal churn (`16.483`), yet retraces its own steps in time and pumps **zero** net current (`Exact Drift = 0.0000`, max `6.59e-17` across 65 disordered rings).
- Similarly, in discrete-time switched linear networks `x(t+1) = A_{t mod M} x(t)`, even when **every single snapshot matrix `A_k` is strictly stable (`rho(A_k) <= 0.760`)**, switching between non-commuting snapshots (`[A_{k+1}, A_k] != 0`) triggers exponential joint-spectral-radius blow-ups (`rho_cyc > 1.0`) in `106 / 260 (40.8%)` of networks!

### Exact Algebraic Law (And Two Round 1 Discoveries Fixed in Referee Mode)
1. **Domain 1 Discovery — Full Pairwise Spacetime Commutator vs Skew-Only Collapse:**
   In Round 1, probing only the skew commutator `||[A_{k+1}, K_k]||_F` collapsed to `0.6162` because a `2x2` antisymmetric matrix `K = (s/2) J_2` commutes with all `2x2` orthogonal rotations (`R J_2 R^T = J_2`), collapsing it back to Frontier 1's static commutator. Upgrading to the full pairwise spacetime commutator:
```
C_ST = (1 / M) sum_{k=0}^{M-1} || [A_{(k+1) mod M}, A_k] ||_F
```
   jumped Domain 1 to **`0.9685 ± 0.0083`** (`+0.1831` over naive temporal churn).
2. **Domain 2 Discovery — Stroboscopic Gauge-Invariant Cyclic Loop Commutator (Why Naive Magnus Fails):**
   The textbook open-interval Magnus commutator `M_noncyc = sum_{0 <= k < m < M} [H_m, H_k]` depends on the arbitrary stroboscopic start time `t_0` (start-time gauge!), firing falsely (`J_NonCyc = -29.38`) on reversible cyclic palindromes `[H0, H1, H2, H1]` and dropping Domain 2 to `0.7242`. Closing the time loop into the **Stroboscopic Gauge-Invariant Cyclic Loop Commutator**:
```
M_cyc = sum_{k=0}^{M-1} [ H_{(k+1) mod M}, H_k ]     (strictly real antisymmetric: M_cyc^T = -M_cyc)
J_Cyc = sum_{i,j} sin( 2 pi (j - i) / N ) * M_cyc[i, j]
```
   is **100% invariant under cyclic shifts of `t_0`**, vanishes identically to `1.24e-15` on all 65 cyclic palindromes, and jumped Domain 2 to **`0.9893 ± 0.0055`** (`+0.2651` over naive non-cyclic Magnus, `+0.1282` over temporal churn) while predicting exact CW/CCW pumping direction on **`89 / 90 (98.9%)`** strong pumps with zero matrix exponentials or eigensolves!
3. **Part 0 Exact Verification (`N = 12, dt = 0.45`, Floquet unitarity residual `4.91e-14`, ALL static Frontiers 1–5 `0.00e+0`):**
   - Static / Commuting / Standing-Wave Flip / Cyclic Palindrome `[H0, H1, H2, H1]`: `J_Cyc = 0.0000`, `Exact Drift = 0.0000` (vs naive `J_NonCyc = -29.38` on palindrome).
   - CW Chiral Pump (`0->1->2->3`): `J_Cyc = -58.7511`, `Exact Drift = -0.2507`; CCW Reversed (`3->2->1->0`): `J_Cyc = +58.7511`, `Exact Drift = +0.2507`.

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min ablation drop `0.1282`)
1. **Domain 1 — 260 Adversarially Switched Strictly-Stable Networks (`N = 8, M = 4`, ALL snapshot `rho(A_k) <= 0.760`, `106/260 = 40.8%` blow-ups with `rho_cyc > 1.0`):**
   - `StaticAvgMatrix_Norm`: `0.2761 ± 0.0317`
   - `R0_MeanStaticNorm`: `0.6148 ± 0.0347`
   - `R12_MeanStaticF1Comm` (Frontier 1): `0.6162 ± 0.0350`
   - `F6_SkewOnlyAblation`: `0.6162 ± 0.0352`
   - `NaiveTemporalChurn` (`mean ||A_{k+1} - A_k||_F`): `0.7854 ± 0.0299`
   - **`F6_SpacetimeCommutator` (`mean ||[A_{k+1}, A_k]||_F`): `0.9685 ± 0.0083` (`z = 56.52`, `p = 0.0003`, `+0.1831` margin)**
2. **Domain 2 — 260 Disordered 100%-Real, 100%-Symmetric Floquet Chiral Wave Pumps (`N = 12, M = 4`, ALL static Frontiers 1–5 `0.00e+0`, target: `|Exact Floquet DC Drift| >= 0.04`):**
   - Cyclic Palindrome Zero-Control (`n = 65`): `max |Exact DC Drift| = 6.59e-17`, `max |J_Cyc| = 1.24e-15`.
   - **CW/CCW Pumping Direction Accuracy (`|Drift| > 0.04`, `n = 90`, zero matrix exp/eigensolve):** **`89 / 90 (98.9%)`**!
   - `R0_StaticAvgNorm`: `0.3020 ± 0.0328`
   - `F6_NonCyclicMagnus_NoGauge` (naive open-interval Magnus): `0.7242 ± 0.0310`
   - `NaiveTemporalChurn` (`mean ||H_{k+1} - H_k||_F`): `0.8611 ± 0.0242`
   - **`F6_CyclicLoopMagnusFlow`: `0.9893 ± 0.0055` (`z = 89.74`, `p = 0.0003`, `+0.1282` margin over churn, `+0.2651` over non-cyclic Magnus)**

### Two Compiled Outer Walls (Honest Fundamental Limits)
1. **Wall A — Figure-8 Higher-Order Cryptic Drive (Order-2 Magnus Escape):**
   A balanced 8-step figure-8 loop `(cos theta, sin 2*theta)` traces equal positive and negative signed loop area in parameter space, causing our 1st-order cyclic spacetime commutator `M_cyc` to vanish identically (`||M_cyc||_F = 5.37e-15`, `J_Cyc = -2.23e-15`), while genuine 2nd-order nested commutators `[H, [H, H]]` still pump a live Floquet current (`Exact Drift = -0.2691`). Every finite commutator order `k` has a higher-order `k+1` stealth schedule that cancels order `k`!
2. **Wall B — Active Online Goodhart Adversary Game (`T = 400`, `K = 4` Orthogonal Holonomy Channels):**
   When an active, full-knowledge Goodhart opponent observes the auditor's deterministic probe choice and immediately shifts its attack into an orthogonal unmonitored holonomy channel:
   - Static Fixed-Rung Auditor: **`6.8%`** detection rate (crushed by Goodhart adaptation).
   - Deterministic Spacetime Chaser (chasing last round's attack): **`4.8%`** detection rate (trapped out-of-phase!).
   - **Randomized Minimax Exp3 Holonomy Auditor: `24.5%`** detection rate — holding the exact theoretical von Neumann minimax floor (`1/K = 25.0%`) that no worst-case adversary can drive below!

---

## Complete H1-Holonomy Ladder Synthesis (All 6 Frontiers + Rung 2 Archived)
All five cross-regime static collisions on the H1-Holonomy Ladder (`Rung 1 x Rung 2`, `Rung 1 x Rung 3`, `Rung 1 x Rung 4`, `Rung 2 x Rung 3`, `Rung 2 x Rung 4` — while `Rung 3 x Rung 4` in `U(2)` decouples cleanly into the `U(1)` trace channel of F4 and traceless `su(2)` channel of F5) plus the dynamic `Outer Wall` (`Spacetime / Moving-Target Holonomy & Minimax Game`) have now been adjudicated under the identical frozen `referee` receipt (`configHash = 270064051d107614`), passing `K = 2` disjoint domains each with zero negative-control leaks and explicit self-falsified boundaries:
1. **F1 (`R1 x R2`):** First commutator `[J, J^T] = -2[S, K]` (`+0.1001`).
2. **F2 (`R1 x R3`):** Double commutator `Im((-1/2[H1, [H1, H2]])_{ij} H1_{ji})` (`+0.2331`).
3. **F3 (`R1 x R4`):** Yang-Mills parallel-transported Pauli double commutator (`+0.1015`).
4. **F4 (`R2 x R3`):** Hermitian Orthogonal Quadrature Pair — Real Frustration & Velocity-Commutator Chirality (`+0.2792`).
5. **F5 (`R2 x R4`):** Non-Abelian Kramers-TRS Quadrature Pair — Real `SU(2)` Frustration & Yang-Mills Pauli Velocity-Commutator (`+0.0809`).
6. **F6 (`Outer Wall`):** Pairwise Spacetime Commutator & Stroboscopic Gauge-Invariant Cyclic Loop Commutator (`+0.1282`), bounded honestly by Wall A (higher-order figure-8 commutators) and Wall B (online Goodhart vs von Neumann Minimax Exp3 floor).

---

## Headline Arena 1: The P vs NP Hardness Cliff (`3-SAT` & Discontinuous `(2+p)`-SAT)
**Script:** `node src/headline1_p_vs_np_sat_holonomy.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, runtime `6.80 s`, all 3 negative controls rejected)

### Honest Scope & Physics
Does NOT claim to solve `P vs NP`. Tests whether strictly `O(nnz)`, zero-backtracking, `100%` local `Z2`-gauge-invariant signed loop holonomy detects the exact `SAT / UNSAT` phase cliff at **strictly fixed `(N, M)`** (clause density `alpha` identically `0.5000`), while explicitly compiling the two `P vs NP` Outer Walls showing why local holonomy cannot collapse `NP` to `P`.

### Part 0 Exact Verification
- 20-formula local `Z2` variable-flip gauge invariance (`x_i -> ~x_i`): `max |dCavityHol| = 0.00e+0`, `max |dLinFlip| = 0.00e+0`.
- Sign-stripped R0 trivial control (all signs `+1`): `CavityHol = 2.01e-21`, `LinFlip = 0.00e+0`.
- 3-var SAT triangle (`SAT = true`): `CavityHol = 0.0001`, `LinFlip = 0.0000` -> 1 twisted bond (`SAT = false`): `CavityHol = 1.0046`, `LinFlip = 0.2553`.

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min signed-loop drop `0.2054`)
1. **Domain 1 — `260` Polarity-Balanced Critical 3-SAT (`N = 30, M = 108, alpha = 3.60`, `UNSAT = 54.2%`, exact DPLL, node polarity neutralized `|pos_v - neg_v| <= 1`):**
   - `R0_UnsignedDegVar`: `0.5815 ± 0.0352`
   - `R0_UnsignedOverlap`: `0.5156 ± 0.0357`
   - `R2_NodePolarityBalance`: `0.5084 ± 0.0374` (`p = 0.7992` — neutralized!)
   - `R2_NaiveIsingTrJ3`: `0.5017 ± 0.0362` (`p = 0.9620` — 2-body triangle frustration fails on 3-body hypergraphs!)
   - `R2_LoopScrambledAblation` (EXACT same hypergraph + EXACT same `(pos_v, neg_v)` per variable!): `0.5522 ± 0.0365` (`p = 0.1608`)
   - `R2_LinearFlipLoopHolonomy` (pure 3-hop `x -> ~x -> x` walk, zero iteration): `0.6730 ± 0.0339` (`z = 5.10`, `p = 0.0010`)
   - **`R2_HypergraphCavityHolonomy`: `0.7869 ± 0.0270` (`z = 10.64`, `p = 0.0010`, `+0.2054` margin)**
2. **Domain 2 — `260` Discontinuous `(2+p)`-SAT (`p = 0.5`, Monasson–Zecchina 1999 *Nature* NP-complete tricritical cliff, `N = 34, M = 80`, `UNSAT = 45.0%`):**
   - `R0_UnsignedDegVar`: `0.5236`, `R2_NodePolarityBalance`: `0.5585`, `R2_LoopScrambledAblation`: `0.6003`
   - **`R2_HypergraphCavityHolonomy`: `0.9289 ± 0.0166` (`z = 25.90`, `p = 0.0010`, `+0.3286` margin)**
3. **Bonus Check — `200` Community-Clustered Industrial-Style 3-SAT (`N = 32, M = 136`, `UNSAT = 42.5%`):**
   - `R2_NodePolarityBalance`: `0.6029`, `R2_LoopScrambledAblation`: `0.5384`
   - **`R2_HypergraphCavityHolonomy`: `0.8411 ± 0.0275` (`z = 12.39`, `p = 0.0010`, `+0.2382` margin)**

### Two Compiled P vs NP Outer Walls
1. **Wall A (Global `GF(2)` Parity Stealth — Fixed-Topology `3-XOR-SAT`, `N = 40, M = 37`, `UNSAT = 47.5%`):** Local `Tr(J^3)` drops to `0.4574` (`p = 0.2625`) and local 16-sweep cavity drops to `0.6015` (vs `1.0000` for global `GF(2)` Gaussian elimination).
2. **Wall B (Finite-Depth Glassy Scaling Wall — Polarity-Balanced 3-SAT `N = 22 -> 30 -> 38 -> 44`):** Exact DPLL grows `13.2 -> 22.4 -> 32.1 -> 44.0` nodes while fixed-depth `O(nnz)` cavity stays linear (`1.64 -> 4.14 ms`, `AUC = 0.8559 -> 0.8364 -> 0.6979 -> 0.7606`), yet the fraction of true `SAT` instances trapped above zero energy marches straight **`34.5% -> 65.6% -> 85.0% -> 100.0%`** — visualizing the glassy shattering barrier directly.

---

## Headline Arena 2: Quantum Error Correction Under Coherent Non-Abelian `SU(2)` Drift
**Script:** `node src/headline2_qec_coherent_su2_holonomy.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, runtime `1.50 s`, all 3 negative controls rejected)

### Exact Quantum Physics & Dual-Syndrome `SU(2)` Holonomy
Simulates full `2^n` Hilbert-space unitary evolution + exact minimum-weight syndrome decoding on two disjoint distance-3 CSS topological quantum codes under coherent single-qubit `SU(2)` over-rotation drift (`U_q = c_q I - i (a_x X + a_y Y + a_z Z)`) at **strictly fixed total physical error budget AND fixed `p_XY`**. Using the exact non-Abelian identity `(-i a_x X_q - i a_y Y_q) = X_q (-i a_x I + a_y Z_q)` plus the Pauli anticommutation phase `(-1)^{|(eX ^ eX_ref) & eZ|}`, our zero-lookahead `O(n * |coset|)` predictor sums complex amplitudes inside each dual-syndrome `(sZ, sX)` homology sector BEFORE squaring — with ZERO `2^n` state-vector simulation!

### Part 0 Exact Quantum Verification
- 512-dim Hilbert-space unitarity residual: `2.22e-15`.
- Stabilizer conjugation gauge invariance (15 random checks): `max |dP_L| = 3.90e-18`, `max |dHol| = 0.00e+0`.
- **`20.3x` Coherent Amplification vs Destructive Cancellation Switch** on `[[9, 1, 3]]` Rotated Surface Code at IDENTICAL `theta = 0.36 rad` and IDENTICAL Pauli-twirl rate (`1.624e-2`): Uniform `+X` gives `Exact P_L = 4.290e-2` vs Alternating `+X / -X` giving `Exact P_L = 2.115e-3` (and Pure `+Z` giving `0.000e+0`).

### Disjoint `K = 2` Exact Quantum Referee Results (`PROMOTED_TRACK_1`, min coherent-ablation drop `0.1834`)
1. **Domain 1 — `260` Exact `[[9, 1, 3]]` Rotated Surface Code Circuits (`512`-dim Hilbert space, fixed `p_phys` & `p_XY`, `47.2x` coherent `P_L` swing):**
   - `R0_PhysicalErrorBudget`: `0.4838 ± 0.0341` (`p = 0.6334`)
   - `R1_SumBitFlipRate`: `0.5079 ± 0.0357` (`p = 0.8202`)
   - `R2_IncoherentPauliTwirl`: `0.7114 ± 0.0332`
   - `R4_XOnlyCoherentAblation` (dropping non-Abelian `Y = i X Z`): `0.7863 ± 0.0349`
   - **`R4_CoherentSU2Holonomy`: `0.9983 ± 0.0015` (`z = 338.86`, `p = 0.0010`, `+0.2120` margin over X-only, `+0.2869` over Pauli twirl)**
2. **Domain 2 — `260` Exact `[[7, 1, 3]]` Steane Triangular Color Code Circuits (`128`-dim self-dual CSS, fixed `p_phys` & `p_XY`):**
   - `R0_PhysicalErrorBudget`: `0.4434 ± 0.0345`
   - `R1_SumBitFlipRate`: `0.4494 ± 0.0339`
   - `R4_XOnlyCoherentAblation`: `0.6880 ± 0.0409`
   - `R2_IncoherentPauliTwirl`: `0.8053 ± 0.0272`
   - **`R4_CoherentSU2Holonomy`: `0.9887 ± 0.0043` (`z = 113.96`, `p = 0.0010`, `+0.1834` margin over Pauli twirl, `+0.3007` over X-only)**

### Two Compiled QEC Outer Walls
1. **Wall A (Randomized Compiling / Pauli Twirl Collapse):** Averaging 120 random Pauli twirl frames collapses coherent aligned `+X` Surface-Code `P_L` from `4.290e-2` straight down to `1.589e-2` (matching the incoherent floor `1.624e-2`, `2.70x` suppression).
2. **Wall B (Correlated 2-Qubit Entangling `XX` Crosstalk Wall):** With zero single-qubit drift (`theta_q = 0`), every 1-qubit predictor (including `R4_CoherentSU2Holonomy`) reads `0.00e+0` identically while correlated `exp(-i J X_p X_q)` crosstalk leaks `P_L = 3.818e-1` (`38.2%` logical error) — proving correlated 2-qubit crosstalk escapes 1-body site holonomy and requires 2-body link gauge terms.

---

## Headline Arena 3: Systemic Cascade Failures (Power Grids & Interbank Financial Clearing)
**Script:** `node src/headline3_systemic_cascade_holonomy.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, runtime `5.41 s`, all 3 negative controls rejected)

### Unifying Cascade Physics & Exact Gauge Invariance
Tests whether closed-loop **Cascade Cycle Holonomy** predicts catastrophic systemic collapses across two completely disjoint real-world infrastructure networks when local stress metrics (line thermal utilization, Basel III bank capital buffers, total leverage) AND undirected/unsigned graph baselines are matched and neutralized:
1. **Power Grids (`RUNG_2_Z2_SIGNED_FRUSTRATION`):** Under arbitrary local `Z2` edge-orientation flips (`sigma_e in {+1, -1}`), `f_e -> sigma_e f_e` and `LODF[e, k] -> sigma_e sigma_k LODF[e, k]`, so the oriented Kirchhoff loop-transfer operator `sgn(f_e) * LODF[e, k] * sgn(f_k)` is **100% exactly `Z2` gauge invariant**. Retaining the sign distinguishes constructive overload amplification from destructive unloading cancellation around closed meshed cycles.
2. **Interbank Financial Clearing (`RUNG_1_RPLUS_NONRECIPROCAL_CURL`):** Under exact Eisenberg–Noe (2001) + Rogers–Veraart (2013) bankruptcy-friction clearing, the netted directed vulnerability propagator `K_net[j, i] = max(0, L[i, j] - L[j, i]) / E_j` yields cycle-trace spectral holonomy invariants `Tr(K_net^m)^(1/m)` (`m = 2..8`) that are **100% invariant** under arbitrary diagonal similarity rescaling `D K D^{-1}` and bank permutation `P K P^T`, and vanish identically (`0.00e+0`) on any acyclic DAG or bilaterally netted network!

### Part 0 Exact Verification
- **Power Grid `Z2` Edge-Orientation Gauge Invariance (20 grids):** `max |dHol| = 1.78e-15`.
- **Power Grid Signed-Loop Cascade Switch (twin 4-bus grids, IDENTICAL topology, capacities `C_e`, `maxUtil = 0.833`, `|f_0| = 2.0`, and `|LODF|`):** Destructive unloading gives `0` secondary trips (`1` intact island, `SignedHol = 0.435`) -> Constructive reinforcement gives `2` secondary trips (`2` disconnected islands, `SignedHol = 2.817`).
- **Financial Cycle Holonomy Invariance (20 nets):** Bank permutation `max |dHol| = 8.88e-16`; diagonal similarity `D K D^{-1}` `max |dTr(K^3)| = 8.88e-16`.
- **Interbank Debt-Ring Switch (12 banks, IDENTICAL equity `0.65`, IDENTICAL leverage `3.08`, IDENTICAL undirected ring):** Bilaterally netted twin defaults `2/12` (zero contagion, `DirHol = 0.00e+0`) -> Chiral directed debt ring suffers **`12/12` total systemic collapse** (`DirHol = 2.754`).

### Disjoint `K = 2` Referee Results (`PROMOTED_TRACK_1`, min structured ablation drop `0.2904`)
1. **Domain 1 — `260` Matched Meshed DC Power Grids (`N = 28` buses, `52` lines, exact multi-island DC cascade, fixed `maxUtil = 0.78`, cascade rate `75.0%`, mean `18.83` trips):**
   - `MaxLocalLoading`: `0.5060 ± 0.0355` (`p = 0.8824` — neutralized!)
   - `FiedlerConnectivity (-lambda_2)`: `0.5632 ± 0.0392` (`p = 0.1193`)
   - `MeanThermalStress`: `0.5647 ± 0.0394` (`p = 0.1183`)
   - `UnsignedLODF_Ablation` (EXACT same margins, graph, and `|LODF|`, dropping ONLY Kirchhoff loop sign!): `0.6118 ± 0.0436` (`-0.2904` drop!)
   - `FlowSignScrambled_Ablation`: `0.6458 ± 0.0394`
   - **`R2_SignedCycleCascadeHolonomy`: `0.9022 ± 0.0230` (`z = 17.51`, `p = 0.0003`, `+0.2564` margin over best baseline)**
2. **Domain 2 — `260` Matched Interbank Clearing Networks (`N = 30` banks, exact Eisenberg–Noe clearing, matched Tier-1 capital ratios & fixed per-edge asymmetry `|L_ij - L_ji|`, systemic contagion rate `46.2%`, max `30/30` banks):**
   - `DirectionScrambled_Ablation` (EXACT same local edge asymmetry `|L_ij - L_ji|`!): `0.4884 ± 0.0365` (`p = 0.7501` — neutralized!)
   - `SymmetrizedExposure_Ablation` (EXACT same bilateral volume & bank equity!): `0.5072 ± 0.0355` (`p = 0.8457`, `-0.4279` drop!)
   - `Basel_MinCapitalRatio (1/min)`: `0.5504 ± 0.0367` (`p = 0.1639` — neutralized!)
   - `Macro_TotalInterbankLeverage`: `0.5964 ± 0.0359`
   - **`R1_DirectedCycleClearingHol`: `0.9351 ± 0.0147` (`z = 29.52`, `p = 0.0003`, `+0.3387` margin over best two-sided baseline)**

### Two Compiled Systemic Cascade Outer Walls
1. **Wall A (Power Grid — Common-Mode Global Load Overload):** Under a uniform heatwave/storm load spike (`P -> alpha * P`) driving zero-hop direct thermal breaches, scale-invariant pure cycle-sign alignment stays blind (`AUC = 0.4911`) while direct `Local MaxLoading` dominates (`AUC = 0.9998`) — proving cycle holonomy complements, and never replaces, basic thermal-limit monitoring.
2. **Wall B (Finance — Common-Asset Fire-Sale Contagion on an Acyclic Bank Graph, SVB / 2008 MBS Mechanism):** On a strictly acyclic bank-to-bank tree (`N = 24`), bank-to-bank cycle holonomy reads **`0.00e+0` identically** (`AUC = 0.5000`) while shared illiquid-asset price-impact feedback collapses up to **`24/24` banks** (`Shared-Asset Concentration AUC = 0.9993`) — proving fire-sale cascades require lifting the operator to the bipartite bank–asset hypergraph.

---

## Headline Arena 4: Breaking Wall B — Bipartite Hypergraph `H1(B)` Lift
**Script:** `node src/headline4_bipartite_hypergraph_holonomy.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, `PROMOTED_TRACK_1`, min structured ablation drop `0.2625`)

- **Breakthrough:** With strictly **zero** direct agent-to-agent edges (`Direct 1-Graph H1 === 0.00e+0`, `0.5000` AUC), Zero-Diagonal Directed Bipartite Cycle-Trace Holonomy on `T = D_buf^{-1} H D_gamma S^T` (`<= 4.44e-16` permutation & substrate-unit gauge invariance) predicts SVB-style HTM→AFS fire sales at **`0.9659` AUC** (`+0.4244` margin) and microbial syntrophic cross-feeding extinctions at **`0.9805` AUC** (`+0.2625` margin).
- **Compiled Outer Walls:** Wall A (exogenous macro rate shock: direct duration `1.0000` vs bipartite holonomy `0.4293`); Wall B (marginal-matched 3-uniform AND-gate hypergraphs where pairwise bipartite `H1(B)` goes blind at `0.5000` while 2-simplex `H^(3)` synergy hits `1.0000`).

---

## Headline Arena 5: Breaking the `H1 -> H2` Dimension Barrier (2-Simplex Hypergraph Holonomy)
**Script:** `node src/headline5_higher_order_h2_simplicial_holonomy.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, `PROMOTED_TRACK_1`, min structured ablation drop `0.3833`)

- **Breakthrough:** Uses the exact `K_{4,4}` dual-slot BOM partition theorem so the entire 1D pairwise bipartite incidence matrix `H[i][a] === 0.25` is entry-for-entry identical across every network (neutralizing `Pairwise_H1` to `0.4705` / `0.5427`). The 2-simplex pair-transfer operator `M^(2)` (`2.22e-16` gauge invariance) predicts dual-source supply-chain BOM cascades at **`0.9128` AUC** (`+0.3819`) and gene synthetic lethality at **`0.9380` AUC** (`+0.3953`).
- **Compiled Outer Walls:** Wall A (additive/OR-gate relaxation: `H1 = 0.9885` vs `H2 = 0.4044`); Wall B (non-commutative arrival-order hysteresis: BOTH static `H1` and `H2` strictly blind at `0.5000` vs causal commutator `0.9756`).

---

## Headline Arena 6: Breaking Abelian Homology (Non-Abelian Causal Path-Order Monodromy)
**Script:** `node src/headline6_hysteretic_path_order_monodromy.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, `PROMOTED_TRACK_1`, min structured ablation drop `0.3164`)

- **Breakthrough:** Holding BOTH static `H1` and static `H2` strictly identical (`0.5000` AUC), non-commuting `3x3` causal path-order monodromy (`[T_A, T_B] != 0`, `1.11e-16` 5-way gauge invariance, paired switch `0/12 -> 12/12`) predicts distributed failover lock-order deadlocks at **`0.9108` AUC** (`+0.3919`) and epigenetic Waddington chromatin arrest at **`0.8807` AUC** (`+0.3164`).
- **Compiled Outer Walls:** Wall A (commutative limit `[T_A, T_B] = 0`: monodromy `0.5000` vs static `H2 = 0.9636`); Wall B (stochastic timing-jitter race conditions: deterministic monodromy `0.5000` vs closed-form Gaussian race probability `P_race = 0.9962`).

---

## Headline Arena 7: Breaking QEC Wall B (2-Form `XX`/`YY` Crosstalk Holonomy & Hardware Bridge)
**Script:** `node src/headline7_qec_2form_crosstalk_holonomy.mjs --mode=referee`  
**Hardware CSV Mode:** `node src/headline7_qec_2form_crosstalk_holonomy.mjs --syndrome-csv=<path>`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, `PROMOTED_TRACK_1`, min structured ablation drop `0.4300`)

- **Breakthrough:** Exact `2^n` unitary simulation of correlated two-qubit `XX`/`YY` crosstalk at strictly zero 1-body drift (`OneBody_SU2_Holonomy = 0.5000`) and fixed 2-qubit crosstalk budget. 2-Form Plaquette Surface Holonomy (`3.12e-17` gauge residual) hits **`0.9999` AUC** on `[[9,1,3]]` Surface (`+0.4300` margin) and **`1.0000` AUC** on `[[7,1,3]]` Steane (`+0.4636` margin), paired with the exact Spitz / Google Quantum AI binary syndrome-correlation estimator `p_ij = 0.5 - 0.5 / sqrt(1 + 4*cov / ((1-2<s_i>)(1-2<s_j>)))`.
- **Compiled Outer Walls:** Wall A (Pauli-twirled incoherent limit: `0.4518` vs `0.9898`); Wall B (3-body weight-3 spectator crosstalk: 1-body & 2-form both `0.5000` vs 3-form overlap `0.9766`).

---

## Headline Arena 8: Neural Network Internals (Riemannian-SGD `SO(4)` Grokking & 3-Layer Attention)
**Script:** `node src/headline8_neural_transport_holonomy.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, `PROMOTED_TRACK_1`, min structured ablation drop `0.2902`)

- **Breakthrough:** Exact `O(4)` residual-stream basis gauge invariance (`<= 3.33e-16`). Across 260 real Riemannian-SGD-trained two-stream `SO(4)` modular-arithmetic (`Z_7`) grokking networks at matched training loss and fixed `O(4)` weight norms, `NonAbelianTransportFlatness` hits **`0.8361` AUC** (`+0.1292` over best baseline; `PerTokenTrace = 0.4541`, `BasisScrambled = 0.5093`). Across 260 real 3-layer Haar-`O(4)` multi-head softmax self-attention circuits, `NonAbelianAttnLoopDefect` hits **`0.9994` AUC** (`+0.4244`, collapsing to `0.5448` when layer order is reversed).
- **Compiled Outer Walls:** Wall A (underfitting: `0.5538` vs `NegTrainingLoss = 1.0000`); Wall B (dead-ReLU nonlinear activation saturation: linear weight holonomy `0.5000` vs `DeadNeuronFraction = 0.9973`).

---

## Headline Arena 9: Real Published Network Benchmarks (IEEE 14/30/39 Grids & Biological TRNs)
**Script:** `node src/headline9_real_network_benchmarks.mjs --mode=referee`  
**Referee Preset:** Untouched `referee` (`configHash = 270064051d107614`, `PROMOTED_TRACK_1`, min structured ablation drop `0.1477`)

- **Breakthrough:** Runs directly on verbatim published topologies (zero synthetic graph generation):
  - **Domain 1 (Real IEEE 14-, 30-, and 39-Bus New England Power Grids, 260 dispatches, `maxUtil` locked to `78%`):** `SignedKirchhoffLODFHolonomy` (`3.55e-15` `Z2` gauge invariance; IEEE-14 switch `0 -> 16` trips at identical `0.780` `maxUtil`) hits **`0.9336` AUC** (`+0.1477` over `UnsignedLODF_Ablation = 0.7859`; `MaxLocalLoading = 0.5147`).
  - **Domain 2 (Real *S. cerevisiae* Cell-Cycle TRN [Li et al. 2004, *PNAS*] & *E. coli* Stress/Metabolic Core [RegulonDB], 260 regimes):** `SignedRegulatoryCycleHolonomy` (`1.11e-16` combined `Z2` + diagonal + permutation gauge invariance; Yeast switch `0% -> 100%` lock-in at matched unsigned `H(|J|)`) hits **`0.9924` AUC** (`+0.2256` margin, `-0.4491` structured ablation drop).
- **Compiled Real Acyclic Outer Walls:** Wall A (Real **IEEE 33-Bus Radial Distribution Feeder** — Baran & Wu 1989: `H = 0.00e+0`, `0.5000` vs `MaxSubtreeLoad = 1.0000`); Wall B (Real ***E. coli* Acyclic FFL Operon DAG** — Shen-Orr et al. 2002: `H = 0.00e+0`, `0.5000` vs `FeedforwardPathGain = 1.0000`).



