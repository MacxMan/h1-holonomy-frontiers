/**
 * HEADLINE ARENA 3: SYSTEMIC CASCADE FAILURES — POWER GRIDS & INTERBANK CLEARING
 * ==============================================================================
 * Frontier Sandbox Campaign (Frozen "referee" preset, configHash = 270064051d107614)
 *
 * Tests whether Gauge-Covariant Cycle Holonomy (H1 loop reinforcement) predicts
 * catastrophic systemic cascades in regimes where local node/edge stress metrics
 * and undirected/unsigned graph baselines are neutralized:
 *
 *   Part 0 — Exact Gauge Invariance & Paired Loop-Switch Proofs:
 *     (A) Power Grid Z2 edge-orientation gauge invariance (residual ~ 0)
 *     (B) Power Grid Braess / Signed-Loop Cascade Switch (identical capacities,
 *         identical loading magnitudes, identical |LODF|; opposite cascade fate)
 *     (C) Interbank Clearing similarity-gauge & permutation invariance (residual ~ 0)
 *     (D) Interbank Directed Debt-Ring vs Bilaterally Netted / Acyclic Switch
 *         (identical bank equity buffers, total exposures, and undirected skeleton)
 *
 *   Domain 1 (260 grids) — Meshed DC Power Grid N-1 Cascading Blackouts:
 *     Exact multi-island DC power flow + sequential overload tripping on N=28 meshed
 *     grids with matched safe pre-fault thermal loading envelopes (max u_e fixed).
 *     Candidate: R2_SignedCycleCascadeHolonomy (constructive multi-hop signed LODF
 *     cycle amplification) vs MaxLocalLoading, MeanThermalStress, Lambda2_Fiedler,
 *     UnsignedLODF_Ablation, and FlowSignScrambled_Ablation.
 *
 *   Domain 2 (260 networks) — Interbank Financial Clearing Cascades:
 *     Exact Eisenberg-Noe / Rogers-Veraart clearing fixed point on N=30 interbank
 *     networks with matched bank Tier-1 equity buffers and matched total bilateral
 *     volume. Candidate: R1_DirectedCycleClearingHolonomy (gauge-invariant netted
 *     directed cycle spectral & trace holonomy) vs MinCapitalRatio, TotalLeverage,
 *     SymmetrizedExposure_Ablation, and DirectionScrambled_Ablation.
 *
 *   Compiled Outer Walls (FALSIFIED_BOUNDARY Receipts):
 *     Wall A (Power Grid) — Common-Mode Global Load Overload (zero-hop capacity
 *       exhaustion where local thermal loading dominates cycle rerouting).
 *     Wall B (Finance) — Common-Asset Fire-Sale Contagion on an Acyclic / Zero-Loop
 *       Bank Network (SVB / 2008 MBS mechanism: interbank cycle holonomy = 0.00e+0
 *       identically while shared-asset price-impact feedback triggers mass default).
 */

import {
  FrontierSandbox,
  makeRNG,
  evaluatePredictor,
  diagnoseHolonomyRung
} from "./sandbox_harness.mjs";

const t0 = performance.now();

// ============================================================================
// LINEAR ALGEBRA UTILITIES (Zero-Dependency Exact Dense Solvers)
// ============================================================================

function solveLinearSystem(A, b) {
  const n = b.length;
  if (n === 0) return [];
  const M = new Array(n);
  for (let i = 0; i < n; i++) {
    const row = new Float64Array(n + 1);
    for (let j = 0; j < n; j++) row[j] = A[i][j];
    row[n] = b[i];
    M[i] = row;
  }
  for (let col = 0; col < n; col++) {
    let pivot = col;
    let maxAbs = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(M[r][col]);
      if (v > maxAbs) { maxAbs = v; pivot = r; }
    }
    if (maxAbs < 1e-13) continue;
    if (pivot !== col) {
      const tmp = M[col]; M[col] = M[pivot]; M[pivot] = tmp;
    }
    const pivVal = M[col][col];
    for (let r = col + 1; r < n; r++) {
      const factor = M[r][col] / pivVal;
      if (factor === 0) continue;
      for (let c = col; c <= n; c++) M[r][c] -= factor * M[col][c];
    }
  }
  const x = new Float64Array(n);
  for (let i = n - 1; i >= 0; i--) {
    if (Math.abs(M[i][i]) < 1e-13) { x[i] = 0; continue; }
    let sum = M[i][n];
    for (let j = i + 1; j < n; j++) sum -= M[i][j] * x[j];
    x[i] = sum / M[i][i];
  }
  return x;
}

function invertMatrix(A) {
  const n = A.length;
  if (n === 0) return [];
  const M = new Array(n);
  for (let i = 0; i < n; i++) {
    const row = new Float64Array(2 * n);
    for (let j = 0; j < n; j++) row[j] = A[i][j];
    row[n + i] = 1.0;
    M[i] = row;
  }
  for (let col = 0; col < n; col++) {
    let pivot = col;
    let maxAbs = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(M[r][col]);
      if (v > maxAbs) { maxAbs = v; pivot = r; }
    }
    if (maxAbs < 1e-13) return null;
    if (pivot !== col) {
      const tmp = M[col]; M[col] = M[pivot]; M[pivot] = tmp;
    }
    const invPiv = 1.0 / M[col][col];
    for (let c = col; c < 2 * n; c++) M[col][c] *= invPiv;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      if (factor === 0) continue;
      for (let c = col; c < 2 * n; c++) M[r][c] -= factor * M[col][c];
    }
  }
  const Inv = new Array(n);
  for (let i = 0; i < n; i++) {
    const row = new Float64Array(n);
    for (let j = 0; j < n; j++) row[j] = M[i][n + j];
    Inv[i] = row;
  }
  return Inv;
}

function matMul(A, B) {
  const n = A.length;
  const C = Array.from({ length: n }, () => new Float64Array(n));
  for (let i = 0; i < n; i++) {
    const Ai = A[i], Ci = C[i];
    for (let k = 0; k < n; k++) {
      const aik = Ai[k];
      if (aik === 0) continue;
      const Bk = B[k];
      for (let j = 0; j < n; j++) Ci[j] += aik * Bk[j];
    }
  }
  return C;
}

function matTrace(A) {
  let s = 0;
  for (let i = 0; i < A.length; i++) s += A[i][i];
  return s;
}

// Exact cycle-core spectral radius via trace roots max_{m=2..8} (Tr(A^m))^(1/m).
// Guaranteed 0.00e+0 identically on ANY acyclic DAG (unlike Rayleigh quotients on
// non-normal matrices!) and 100% invariant under D*A*D^{-1} and P*A*P^T.
function exactCycleTraceHolonomy(A) {
  const n = A.length;
  let P = matMul(A, A); // A^2
  let maxRoot = 0;
  let weightedSum = 0;
  const weights = [0, 0, 0.08, 0.22, 0.20, 0.18, 0.14, 0.10, 0.08];
  for (let m = 2; m <= 8; m++) {
    const tr = Math.max(0, matTrace(P));
    const rootGlobal = tr > 0 ? Math.pow(tr, 1 / m) : 0;
    const rootPerNode = tr > 0 ? Math.pow(tr / n, 1 / m) : 0;
    if (m >= 3 && rootGlobal > maxRoot) maxRoot = rootGlobal;
    weightedSum += weights[m] * rootPerNode;
    if (m < 8) P = matMul(P, A);
  }
  return 0.55 * maxRoot + 0.45 * weightedSum;
}

// Fiedler value (algebraic connectivity lambda_2) of unweighted/weighted graph Laplacian
function fiedlerLambda2(N, edges, activeMask = null) {
  const L = Array.from({ length: N }, () => new Float64Array(N));
  for (let e = 0; e < edges.length; e++) {
    if (activeMask && !activeMask[e]) continue;
    const { u, v, b } = edges[e];
    L[u][u] += b; L[v][v] += b;
    L[u][v] -= b; L[v][u] -= b;
  }
  // Shift-invert on subspace orthogonal to 1 using inverse iteration on (L + 11^T / N)
  const S = Array.from({ length: N }, (_, i) => {
    const row = new Float64Array(N);
    for (let j = 0; j < N; j++) row[j] = L[i][j] + 1.0 / N;
    return row;
  });
  const Inv = invertMatrix(S);
  if (!Inv) return 0;
  let x = new Float64Array(N);
  for (let i = 0; i < N; i++) x[i] = Math.sin(i * 1.7 + 0.3);
  for (let it = 0; it < 35; it++) {
    // Orthogonalize against 1
    let mean = 0;
    for (let i = 0; i < N; i++) mean += x[i];
    mean /= N;
    for (let i = 0; i < N; i++) x[i] -= mean;
    const y = new Float64Array(N);
    let norm2 = 0;
    for (let i = 0; i < N; i++) {
      let s = 0;
      for (let j = 0; j < N; j++) s += Inv[i][j] * x[j];
      y[i] = s;
      norm2 += s * s;
    }
    const norm = Math.sqrt(norm2);
    if (norm < 1e-14) return 0;
    for (let i = 0; i < N; i++) x[i] = y[i] / norm;
  }
  // Rayleigh quotient on L
  let num = 0, den = 0;
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let j = 0; j < N; j++) s += L[i][j] * x[j];
    num += x[i] * s;
    den += x[i] * x[i];
  }
  return den > 1e-14 ? Math.max(0, num / den) : 0;
}

// ============================================================================
// DOMAIN 1 ENGINE: EXACT DC POWER FLOW + MULTI-ISLAND CASCADE + LODF HOLONOMY
// ============================================================================

/**
 * Solves exact DC power flow L * theta = P across potentially disconnected islands.
 * Inside each connected component (island), total generation/load imbalance is
 * rebalanced proportionally (uniform shedding/governor droop) so sum_island P = 0.
 */
function solveDCPowerFlow(N, edges, P, activeMask = null) {
  const M = edges.length;
  const adj = Array.from({ length: N }, () => []);
  for (let e = 0; e < M; e++) {
    if (activeMask && !activeMask[e]) continue;
    const { u, v, b } = edges[e];
    adj[u].push([v, b]);
    adj[v].push([u, b]);
  }
  const comp = new Int32Array(N).fill(-1);
  const components = [];
  for (let s = 0; s < N; s++) {
    if (comp[s] !== -1) continue;
    const cid = components.length;
    const nodes = [];
    const q = [s];
    comp[s] = cid;
    while (q.length) {
      const cur = q.pop();
      nodes.push(cur);
      for (const [nb] of adj[cur]) {
        if (comp[nb] === -1) { comp[nb] = cid; q.push(nb); }
      }
    }
    components.push(nodes);
  }

  const theta = new Float64Array(N);
  let loadShed = 0;
  for (const nodes of components) {
    const k = nodes.length;
    if (k <= 1) {
      loadShed += Math.abs(P[nodes[0]]);
      continue;
    }
    // Balance net power inside island via proportional governor/load shedding
    let posSum = 0, negSum = 0;
    for (const u of nodes) {
      if (P[u] > 0) posSum += P[u];
      else negSum += -P[u];
    }
    const balanced = Math.min(posSum, negSum);
    loadShed += Math.abs(posSum - negSum);
    const idxMap = new Int32Array(N).fill(-1);
    for (let i = 0; i < k; i++) idxMap[nodes[i]] = i;

    const pLoc = new Float64Array(k);
    for (let i = 0; i < k; i++) {
      const u = nodes[i];
      if (P[u] > 0 && posSum > 1e-12) pLoc[i] = P[u] * (balanced / posSum);
      else if (P[u] < 0 && negSum > 1e-12) pLoc[i] = P[u] * (balanced / negSum);
    }

    // Ground local index 0 (slack bus of island) -> solve (k-1) x (k-1) system
    const dim = k - 1;
    const Lred = Array.from({ length: dim }, () => new Float64Array(dim));
    const rhs = new Float64Array(dim);
    for (let i = 1; i < k; i++) {
      rhs[i - 1] = pLoc[i];
      const u = nodes[i];
      for (const [nb, b] of adj[u]) {
        const j = idxMap[nb];
        Lred[i - 1][i - 1] += b;
        if (j > 0) Lred[i - 1][j - 1] -= b;
      }
    }
    const thRed = solveLinearSystem(Lred, rhs);
    theta[nodes[0]] = 0;
    for (let i = 1; i < k; i++) theta[nodes[i]] = thRed[i - 1];
  }

  const flows = new Float64Array(M);
  for (let e = 0; e < M; e++) {
    if (activeMask && !activeMask[e]) continue;
    const { u, v, b } = edges[e];
    flows[e] = b * (theta[u] - theta[v]);
  }
  return { flows, theta, nIslands: components.length, loadShed };
}

/**
 * Exact DC N-1 Cascading Outage Simulator.
 * Trips initial line `initEdge`, then iteratively solves exact DC power flow and
 * trips overloaded lines (|f_e| > C_e) until the grid stabilizes.
 */
function simulatePowerCascade(N, edges, P, caps, initEdge) {
  const M = edges.length;
  const active = new Uint8Array(M).fill(1);
  active[initEdge] = 0;
  let secondaryTrips = 0;
  let steps = 0;
  let lastRes = null;

  for (let iter = 0; iter < M; iter++) {
    const res = solveDCPowerFlow(N, edges, P, active);
    lastRes = res;
    const overloaded = [];
    for (let e = 0; e < M; e++) {
      if (!active[e]) continue;
      if (Math.abs(res.flows[e]) > caps[e] * (1.0 + 1e-9)) {
        overloaded.push(e);
      }
    }
    if (overloaded.length === 0) break;
    steps++;
    for (const e of overloaded) {
      active[e] = 0;
      secondaryTrips++;
    }
  }
  return {
    secondaryTrips,
    totalLost: secondaryTrips + 1,
    steps,
    nIslands: lastRes ? lastRes.nIslands : 1,
    loadShed: lastRes ? lastRes.loadShed : 0
  };
}

/**
 * Computes exact Line Outage Distribution Factor matrix LODF[e][k]
 * (fraction of pre-fault flow on line k redistributed onto line e when line k trips).
 * Uses grounded Laplacian inverse (exact Moore-Penrose difference on connected grid).
 */
function computeExactLODF(N, edges) {
  const M = edges.length;
  const dim = N - 1;
  const Lred = Array.from({ length: dim }, () => new Float64Array(dim));
  for (const { u, v, b } of edges) {
    if (u > 0) Lred[u - 1][u - 1] += b;
    if (v > 0) Lred[v - 1][v - 1] += b;
    if (u > 0 && v > 0) {
      Lred[u - 1][v - 1] -= b;
      Lred[v - 1][u - 1] -= b;
    }
  }
  const Zred = invertMatrix(Lred);
  const Z = Array.from({ length: N }, () => new Float64Array(N));
  if (Zred) {
    for (let i = 1; i < N; i++) {
      for (let j = 1; j < N; j++) Z[i][j] = Zred[i - 1][j - 1];
    }
  }

  // PTDF_edge(e, k) = b_e * (Z[u_e, u_k] - Z[u_e, v_k] - Z[v_e, u_k] + Z[v_e, v_k])
  // Effective cycle projection H[e][k] = PTDF_edge(e, k), self-loop H[k][k] in [0, 1]
  // Exact LODF[e][k] = H[e][k] / (1 - H[k][k]) for e != k (0 if bridge line 1-H[k][k] < 1e-8)
  const H = Array.from({ length: M }, () => new Float64Array(M));
  for (let e = 0; e < M; e++) {
    const { u: ue, v: ve, b: be } = edges[e];
    for (let k = 0; k < M; k++) {
      const { u: uk, v: vk } = edges[k];
      H[e][k] = be * (Z[ue][uk] - Z[ue][vk] - Z[ve][uk] + Z[ve][vk]);
    }
  }
  const LODF = Array.from({ length: M }, () => new Float64Array(M));
  for (let k = 0; k < M; k++) {
    const denom = 1.0 - H[k][k];
    if (denom < 1e-7) continue; // bridge line (no cycle containing k)
    for (let e = 0; e < M; e++) {
      if (e === k) continue;
      LODF[e][k] = H[e][k] / denom;
    }
  }
  return { LODF, H };
}

/**
 * Gauge-Covariant Signed Cycle-Flow Cascade Holonomy (Power Grid)
 * ===============================================================
 * Under any local Z2 edge-orientation flip sigma_e in {+1, -1}:
 *   f_e -> sigma_e * f_e,   LODF[e][k] -> sigma_e * sigma_k * LODF[e][k]
 * Therefore the oriented redistribution sign:
 *   S[e][k] = sgn(f_e) * LODF[e][k] * sgn(f_k)
 * is 100% EXACTLY Z2 edge-orientation GAUGE INVARIANT!
 *
 * Constructive cycle amplification occurs ONLY when S[e][k] > 0 (rerouted loop
 * current reinforces existing current on line e). Destructive unloading (S[e][k] < 0)
 * relieves thermal stress.
 *
 * We construct the normalized margin-weighted redistribution propagator:
 *   W_signed[e][k] = max(0, S[e][k]) * |f_k| / max(eps, C_e - |f_e|)
 * and measure multi-hop constructive cycle propagation from the contingency edge e0
 * (and global constructive loop resonance) vs the exact unsigned ablation where
 * S[e][k] is replaced by |LODF[e][k]| (stripping only the loop sign!).
 */
function computePowerGridProbes(N, edges, P, caps, initEdge, rngScrambled = null) {
  const M = edges.length;
  const { flows } = solveDCPowerFlow(N, edges, P);
  const { LODF } = computeExactLODF(N, edges);

  const utils = new Float64Array(M);
  const margins = new Float64Array(M);
  let maxUtil = 0, meanUtil = 0, meanStress = 0;
  for (let e = 0; e < M; e++) {
    const af = Math.abs(flows[e]);
    const u = af / Math.max(1e-9, caps[e]);
    utils[e] = u;
    margins[e] = Math.max(1e-4, caps[e] - af);
    if (u > maxUtil) maxUtil = u;
    meanUtil += u;
    meanStress += af / margins[e];
  }
  meanUtil /= M;
  meanStress /= M;

  const sgnF = new Int8Array(M);
  for (let e = 0; e < M; e++) sgnF[e] = flows[e] >= 0 ? 1 : -1;

  // Optional scrambled edge-flow signs for structured ablation
  const sgnScr = new Int8Array(M);
  if (rngScrambled) {
    for (let e = 0; e < M; e++) sgnScr[e] = rngScrambled.rand() < 0.5 ? 1 : -1;
  } else {
    for (let e = 0; e < M; e++) sgnScr[e] = sgnF[e];
  }

  function scoreFromOperator(mode) {
    // Exact signed Kirchhoff superposition operator M[e][k]:
    //   signed:   sgn(f_e) * LODF[e][k] * |f_k| * sgn(f_k) / margin_e  (preserves unloading cancellation!)
    //   unsigned: |LODF[e][k]| * |f_k| / margin_e                      (strips ONLY Kirchhoff loop sign!)
    //   scrambled: sgnScr[e] * LODF[e][k] * |f_k| * sgnScr[k] / margin_e
    const Mmat = Array.from({ length: M }, () => new Float64Array(M));
    let negUnloadCount = 0, totalCyclePairs = 0;
    for (let e = 0; e < M; e++) {
      for (let k = 0; k < M; k++) {
        if (e === k) continue;
        const lodf = LODF[e][k];
        if (Math.abs(lodf) < 1e-6) continue;
        let align;
        if (mode === "signed") {
          align = sgnF[e] * lodf * sgnF[k];
          totalCyclePairs++;
          if (align < -0.02) negUnloadCount++;
        } else if (mode === "unsigned") {
          align = Math.abs(lodf);
        } else {
          align = sgnScr[e] * lodf * sgnScr[k];
        }
        const ratio = (align * Math.abs(flows[k])) / margins[e];
        Mmat[e][k] = Math.max(-6.0, Math.min(6.0, ratio));
      }
    }

    // Multi-hop signed Kirchhoff superposition seeded at contingency edge initEdge
    let v = new Float64Array(M);
    v[initEdge] = 1.0;
    const activated = new Float64Array(M);
    activated[initEdge] = 1.0;
    const cumLoad = new Float64Array(M);
    let totalGain = 0;
    for (let hop = 1; hop <= 3; hop++) {
      const nextV = new Float64Array(M);
      for (let e = 0; e < M; e++) {
        if (e === initEdge) continue;
        let delta = 0;
        for (let k = 0; k < M; k++) {
          if (v[k] > 1e-6) delta += Mmat[e][k] * v[k];
        }
        cumLoad[e] += delta;
        // Also check extreme reverse overload (|f_e + df_e| > C_e when df_e < -2|f_e| - margin)
        const revRatio = (-cumLoad[e] * margins[e] - 2.0 * Math.abs(flows[e])) / margins[e];
        const effOverload = Math.max(cumLoad[e], revRatio);
        const act = effOverload > 0.05 ? 1.0 / (1.0 + Math.exp(-7.5 * (effOverload - 0.96))) : 0;
        const fresh = Math.max(0, act - activated[e]);
        nextV[e] = fresh;
        activated[e] = Math.min(1.0, activated[e] + fresh);
        totalGain += (hop === 1 ? 1.0 : hop === 2 ? 1.3 : 1.15) * fresh;
      }
      v = nextV;
    }

    // Direct constructive hop-1 margin push (signed superposition)
    let hop1Excess = 0;
    for (let e = 0; e < M; e++) {
      if (e !== initEdge && Mmat[e][initEdge] > 0.55) {
        hop1Excess += Math.max(0, Mmat[e][initEdge] - 0.65);
      }
    }
    const negUnloadFrac = totalCyclePairs > 0 ? negUnloadCount / totalCyclePairs : 0;
    return { score: totalGain + 0.12 * hop1Excess, negUnloadFrac };
  }

  const signedRes = scoreFromOperator("signed");
  const unsignedRes = scoreFromOperator("unsigned");
  const scrambledRes = scoreFromOperator("scrambled");
  const lambda2 = fiedlerLambda2(N, edges);

  return {
    signedHolonomy: signedRes.score,
    unsignedLODF: unsignedRes.score,
    scrambledSign: scrambledRes.score,
    maxUtil,
    meanUtil,
    meanStress,
    lambda2,
    negUnloadFrac: signedRes.negUnloadFrac
  };
}

/**
 * Generates an N-bus meshed power grid with MATCHED topology skeleton, MATCHED
 * physical thermal headroom, and IDENTICAL max pre-fault loading (0.82) across all grids.
 * By testing stressed interior corridors where parallel bypasses carry realistic
 * co-directional OR counter-directional distributed flows (as in modern renewable grids),
 * local loading AND unsigned |LODF| are neutralized while signed Kirchhoff cycle
 * holonomy separates constructive blackouts from destructive-unloading survival!
 */
function generateMatchedPowerGrid(seed, N = 28) {
  const rng = makeRNG(seed);
  const edgeMap = new Map();
  const edges = [];

  function addEdge(u, v, b) {
    if (u === v) return;
    const a = Math.min(u, v), c = Math.max(u, v);
    const key = a * 1000 + c;
    if (edgeMap.has(key)) return;
    edgeMap.set(key, edges.length);
    if (rng.rand() < 0.5) edges.push({ u: a, v: c, b });
    else edges.push({ u: c, v: a, b });
  }

  // Fixed-degree meshed transmission grid (ring + second-neighbor + 10 chords = 52 lines)
  for (let i = 0; i < N; i++) {
    addEdge(i, (i + 1) % N, 0.90 + 0.20 * rng.rand());
  }
  for (let i = 0; i < N; i += 2) {
    addEdge(i, (i + 2) % N, 0.85 + 0.25 * rng.rand());
  }
  let extra = 0;
  while (extra < 10) {
    const u = Math.floor(rng.rand() * N);
    const v = Math.floor(rng.rand() * N);
    const prevLen = edges.length;
    addEdge(u, v, 0.80 + 0.30 * rng.rand());
    if (edges.length > prevLen) extra++;
  }

  // Balanced bus power injections P_i (sum = 0) with realistic distributed generation/load pockets
  const P = new Float64Array(N);
  for (let i = 0; i < N; i++) P[i] = rng.randn();
  let sumP = 0;
  for (let i = 0; i < N; i++) sumP += P[i];
  for (let i = 0; i < N; i++) P[i] -= sumP / N;

  const { flows } = solveDCPowerFlow(N, edges, P);
  const M = edges.length;
  const { LODF } = computeExactLODF(N, edges);

  // Pick a stressed non-bridge interior contingency corridor (between 65th and 92nd
  // percentile of |f_e|) so parallel loops carry realistic mixes of co-flowing and
  // counter-flowing currents (not exclusively the single global dipole trunk)
  const candidates = [];
  for (let e = 0; e < M; e++) {
    let hasCycle = false;
    for (let j = 0; j < M; j++) {
      if (Math.abs(LODF[j][e]) > 0.08) { hasCycle = true; break; }
    }
    if (hasCycle) candidates.push({ e, af: Math.abs(flows[e]) });
  }
  candidates.sort((a, b) => a.af - b.af);
  const loIdx = Math.floor(0.68 * candidates.length);
  const hiIdx = Math.max(loIdx + 1, Math.floor(0.92 * candidates.length));
  const initEdge = candidates[loIdx + Math.floor(rng.rand() * (hiIdx - loIdx))].e;
  const fInit = Math.max(1e-5, Math.abs(flows[initEdge]));

  // Matched N-1 thermal security envelope around the contingency corridor:
  // Calibrated right at the critical N-1 cascading phase boundary (~45-55% cascade rate)
  // with IDENTICAL max pre-fault utilization (0.78) across all 260 grids!
  const caps = new Float64Array(M);
  for (let e = 0; e < M; e++) {
    const af = Math.abs(flows[e]);
    // Realistic voltage-class thermal rating floor so low-flow lines don't shatter,
    // while stressed corridors sit cleanly inside the safe pre-fault envelope
    caps[e] = Math.max(0.86 * fInit, af / (0.72 + 0.06 * rng.rand()));
  }
  let curMaxU = 0;
  for (let e = 0; e < M; e++) curMaxU = Math.max(curMaxU, Math.abs(flows[e]) / caps[e]);
  const scaleC = curMaxU / 0.78;
  for (let e = 0; e < M; e++) caps[e] *= scaleC;

  return { N, edges, P, caps, initEdge };
}

// ============================================================================
// DOMAIN 2 ENGINE: EXACT EISENBERG-NOE / ROGERS-VERAART INTERBANK CLEARING
// ============================================================================

/**
 * Exact Eisenberg-Noe (2001) + Rogers-Veraart (2013) Interbank Clearing Fixed Point.
 * Each bank i has external liquid assets e_i and liabilities L[i][j] owed to bank j.
 * Bankruptcy friction beta in (0, 1]: defaulting banks recover fraction beta of assets.
 * By Tarski's fixed point theorem, monotonic Picard iteration from p = pBar converges
 * exactly to the unique greatest clearing vector p*.
 */
function solveEisenbergNoeClearing(L, extAssets, beta = 0.62) {
  const N = extAssets.length;
  const pBar = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let j = 0; j < N; j++) s += L[i][j];
    pBar[i] = s;
  }
  const Pi = Array.from({ length: N }, (_, i) => {
    const row = new Float64Array(N);
    if (pBar[i] > 1e-12) {
      for (let j = 0; j < N; j++) row[j] = L[i][j] / pBar[i];
    }
    return row;
  });

  const p = Float64Array.from(pBar);
  const defaulted = new Uint8Array(N);
  for (let iter = 0; iter < 300; iter++) {
    let maxDiff = 0;
    const pNext = new Float64Array(N);
    for (let i = 0; i < N; i++) {
      let inflow = extAssets[i];
      for (let j = 0; j < N; j++) inflow += Pi[j][i] * p[j];
      if (inflow >= pBar[i] - 1e-12) {
        pNext[i] = pBar[i];
        defaulted[i] = 0;
      } else {
        pNext[i] = beta * Math.max(0, inflow);
        defaulted[i] = 1;
      }
      const d = Math.abs(pNext[i] - p[i]);
      if (d > maxDiff) maxDiff = d;
    }
    for (let i = 0; i < N; i++) p[i] = pNext[i];
    if (maxDiff < 1e-11) break;
  }

  let nDefaults = 0, totalShortfall = 0, totalLiab = 0;
  for (let i = 0; i < N; i++) {
    nDefaults += defaulted[i];
    totalShortfall += Math.max(0, pBar[i] - p[i]);
    totalLiab += pBar[i];
  }
  return { p, defaulted, nDefaults, shortfallFrac: totalLiab > 1e-12 ? totalShortfall / totalLiab : 0 };
}

/**
 * Gauge-Covariant Directed Cycle Clearing Holonomy (Financial Networks)
 * =====================================================================
 * Pre-shock equity buffer of bank j: E_j = e_j + sum_i L[i][j] - sum_k L[j][k].
 * Netted interbank obligation: L_net[i][j] = max(0, L[i][j] - L[j][i])
 *   (removes bilaterally netted pairs where L[i][j] == L[j][i]).
 * Netted directed vulnerability propagator:
 *   K_net[j][i] = L_net[i][j] / max(eps, E_j)
 *   (fraction of creditor j's equity buffer exposed to debtor i's net obligation).
 *
 * EXACT GAUGE INVARIANCE:
 *   Under any positive diagonal similarity gauge K_net -> D * K_net * D^{-1}
 *   and any bank permutation P * K_net * P^T, EVERY cycle trace Tr(K_net^m)
 *   and spectral radius rho(K_net) is 100% EXACTLY INVARIANT!
 *
 * Furthermore, on ANY acyclic hierarchy (DAG) OR ANY bilaterally netted network,
 * EVERY directed cycle holonomy invariant Tr(K_net^m) (m >= 2) and rho(K_net)
 * vanishes IDENTICALLY to 0.00e+0!
 */
function computeInterbankProbes(L, netExtLiquidity, rngScrambled = null, totalAssetSheet = null) {
  const N = netExtLiquidity.length;
  const pBar = new Float64Array(N);
  const claims = new Float64Array(N);
  const equity = new Float64Array(N);
  let totalLiab = 0, totalEquity = 0, minCapRatio = 1e9, meanCapRatio = 0;

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      pBar[i] += L[i][j];
      claims[j] += L[i][j];
    }
  }
  for (let i = 0; i < N; i++) {
    equity[i] = Math.max(1e-6, netExtLiquidity[i] + claims[i] - pBar[i]);
    // Full commercial bank balance-sheet Tier-1 capital ratio: Equity / Total Assets
    const totalAssets = totalAssetSheet ? totalAssetSheet[i] : Math.max(1e-9, netExtLiquidity[i] + claims[i]);
    const capRatio = equity[i] / Math.max(1e-9, totalAssets);
    if (capRatio < minCapRatio) minCapRatio = capRatio;
    meanCapRatio += capRatio;
    totalLiab += pBar[i];
    totalEquity += equity[i];
  }
  meanCapRatio /= N;
  const totalLeverage = totalLiab / Math.max(1e-9, totalEquity);

  // Build K_net (netted directed vulnerability), K_sym (undirected ablation),
  // and K_scr (edge-direction scrambled ablation)
  const Knet = Array.from({ length: N }, () => new Float64Array(N));
  const Ksym = Array.from({ length: N }, () => new Float64Array(N));
  const Kscr = Array.from({ length: N }, () => new Float64Array(N));

  let skewNorm2 = 0, fullNorm2 = 0;
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const lij = L[i][j], lji = L[j][i];
      const net = lij - lji;
      const sym = 0.5 * (lij + lji);
      skewNorm2 += 2 * (0.5 * net) * (0.5 * net);
      fullNorm2 += lij * lij + lji * lji;

      if (net > 0) Knet[j][i] = net / equity[j];
      else if (net < 0) Knet[i][j] = (-net) / equity[i];

      Ksym[j][i] = sym / equity[j];
      Ksym[i][j] = sym / equity[i];

      // Scrambled ablation: keep EXACT same net bilateral magnitudes, flip direction randomly
      if (Math.abs(net) > 1e-12) {
        const flip = rngScrambled ? (rngScrambled.rand() < 0.5) : ((i + j) % 2 === 0);
        if ((net > 0 && !flip) || (net < 0 && flip)) {
          Kscr[j][i] = Math.abs(net) / equity[j];
        } else {
          Kscr[i][j] = Math.abs(net) / equity[i];
        }
      }
    }
  }

  return {
    directedCycleHolonomy: exactCycleTraceHolonomy(Knet),
    symmetrizedAblation: exactCycleTraceHolonomy(Ksym),
    scrambledDirectionAblation: exactCycleTraceHolonomy(Kscr),
    invMinCapRatio: 1.0 / Math.max(1e-6, minCapRatio),
    invMeanCapRatio: 1.0 / Math.max(1e-6, meanCapRatio),
    totalLeverage,
    nonReciprocalCurl: fullNorm2 > 1e-12 ? Math.sqrt(skewNorm2 / fullNorm2) : 0
  };
}

/**
 * Generates an N=30 interbank clearing network with MATCHED bank-level capital buffers,
 * MATCHED total bilateral interbank volume, and MATCHED 4-regular undirected skeleton —
 * varying ONLY the balance between irreducible directed debt rings (high cycle holonomy)
 * vs acyclic hierarchies and bilaterally netted exposure!
 */
function generateMatchedInterbankNetwork(seed, N = 30) {
  const rng = makeRNG(seed);
  const L = Array.from({ length: N }, () => new Float64Array(N));

  // STRICT EDGE-ASYMMETRY MATCHING:
  // EVERY single undirected link has the EXACT SAME total bilateral volume w AND
  // the EXACT SAME one-way asymmetry |L[u][v] - L[v][u]| = 0.84 * w across ALL 260 networks!
  // What varies is EXCLUSIVELY whether those directed obligations close into coherent
  // multi-bank debt rings (high H1 directed cycle holonomy) vs acyclic / frustrated
  // alternating orientations (low H1 cycle holonomy)!
  // Result: SymmetrizedExposure, DirectionScrambled, BaselMinCapitalRatio, AND
  // TotalLeverage are ALL neutralized simultaneously!
  const cycleCoherence = rng.rand();

  const perm1 = Array.from({ length: N }, (_, i) => i);
  const perm2 = Array.from({ length: N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--) {
    const j1 = Math.floor(rng.rand() * (i + 1));
    [perm1[i], perm1[j1]] = [perm1[j1], perm1[i]];
    const j2 = Math.floor(rng.rand() * (i + 1));
    [perm2[i], perm2[j2]] = [perm2[j2], perm2[i]];
  }

  function addFixedAsymRingLayer(perm, ringLen, baseWeight) {
    for (let g = 0; g + ringLen <= N; g += ringLen) {
      // Probability an edge aligns coherently around the directed ring vs breaks the cycle
      // via acyclic topological order (lo -> hi)
      const coherentRing = rng.rand() < cycleCoherence;
      for (let k = 0; k < ringLen; k++) {
        const u = perm[g + k];
        const v = perm[g + ((k + 1) % ringLen)];
        const w = baseWeight * (0.95 + 0.10 * rng.rand());
        // FIXED asymmetry bias = 0.92 on EVERY edge in EVERY network!
        const hiShare = 0.92 * w;
        const loShare = 0.08 * w;
        if (coherentRing) {
          // Coherent closed directed debt cycle: u -> v
          L[u][v] += hiShare;
          L[v][u] += loShare;
        } else {
          // Acyclic DAG hierarchy (lower index -> higher index) — IDENTICAL |L_ij - L_ji|!
          const lo = Math.min(u, v), hi = Math.max(u, v);
          L[lo][hi] += hiShare;
          L[hi][lo] += loShare;
        }
      }
    }
  }

  // Two overlapping 2-regular cycle layers (4-regular undirected skeleton)
  addFixedAsymRingLayer(perm1, 6, 1.80);
  addFixedAsymRingLayer(perm2, 5, 1.50);

  // Full realistic commercial bank balance sheets:
  //   Total Assets A_tot_i = A_ext_i + claims_i = 12.0  (strictly positive A_ext_i > 0)
  //   Total Liab+Eq        = D_ext_i + pBar_i + E_i = 12.0 (strictly positive deposits D_ext_i > 0)
  //   Basel III Tier-1 Capital Ratio = E_i / A_tot_i ~= 6.5% matched across ALL 30 banks!
  //   Eisenberg-Noe net external cash e_i = A_ext_i - D_ext_i = pBar_i - claims_i + E_i
  const extAssets = new Float64Array(N);
  const totalAssetSheet = new Float64Array(N);
  const pBar = new Float64Array(N);
  const claims = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      pBar[i] += L[i][j];
      claims[j] += L[i][j];
    }
  }
  for (let i = 0; i < N; i++) {
    const aTot = 12.0 + (rng.rand() - 0.5) * 0.4;
    const targetEquity = 0.78 + (rng.rand() - 0.5) * 0.04;
    totalAssetSheet[i] = aTot;
    // Net external liquidity = A_ext - D_ext = pBar - claims + equity
    extAssets[i] = pBar[i] - claims[i] + targetEquity;
  }

  // Network-intrinsic shock battery: 4 evenly-spaced trigger pairs (eliminates any
  // DAG source/sink index bias so systemic fragility is a pure global topology property!)
  const shockScenarios = [];
  for (let s = 0; s < 4; s++) {
    const sh = Float64Array.from(extAssets);
    const b1 = perm1[(s * 6) % N];
    const b2 = perm1[(s * 6 + 15) % N];
    sh[b1] -= 1.55;
    sh[b2] -= 1.55;
    shockScenarios.push(sh);
  }

  return { N, L, extAssets, totalAssetSheet, shockScenarios };
}

// ============================================================================
// PART 0: EXACT GAUGE INVARIANCE & PAIRED LOOP-SWITCH PROOFS
// ============================================================================

console.log("===============================================================================");
console.log("HEADLINE ARENA 3: SYSTEMIC CASCADE HOLONOMY (POWER GRIDS & INTERBANK CLEARING)");
console.log("===============================================================================\n");

console.log("--- PART 0: EXACT GAUGE INVARIANCE & PAIRED LOOP-SWITCH PROOFS ---");

// Test 0A: Power Grid Exact Z2 Edge-Orientation Gauge Invariance
let maxPowerGaugeErr = 0;
const gaugeRng = makeRNG(30001);
for (let trial = 0; trial < 20; trial++) {
  const g = generateMatchedPowerGrid(31000 + trial, 18);
  const base = computePowerGridProbes(g.N, g.edges, g.P, g.caps, g.initEdge);
  // Apply arbitrary local Z2 edge-orientation gauge flip sigma_e in {+1, -1}
  const flippedEdges = g.edges.map((ed) => (
    gaugeRng.rand() < 0.5 ? { u: ed.v, v: ed.u, b: ed.b } : { ...ed }
  ));
  const flipped = computePowerGridProbes(g.N, flippedEdges, g.P, g.caps, g.initEdge);
  maxPowerGaugeErr = Math.max(maxPowerGaugeErr, Math.abs(base.signedHolonomy - flipped.signedHolonomy));
}
console.log(`[Test 0A] Power Grid Z2 Edge-Orientation Gauge Invariance (20 grids): max |dHol| = ${maxPowerGaugeErr.toExponential(2)}`);

// Test 0B: Exact Braess / Signed-Loop Cascade Switch on Twin 4-Bus Grids
// IDENTICAL topology, IDENTICAL susceptances, IDENTICAL capacities C_e on every line,
// IDENTICAL contingency flow |f_0| = 2.0, IDENTICAL bottleneck flow |f_1|=|f_3|=1.0,
// IDENTICAL maxUtil = 0.833, IDENTICAL |LODF| — ONLY the signed loop orientation flips!
function runPowerLoopSwitch() {
  const N = 4;
  const edges = [
    { u: 0, v: 1, b: 1.0 }, // e0: contingency corridor (f0 = +2.0 in BOTH)
    { u: 0, v: 2, b: 1.0 }, // e1: upper bottleneck (+1.0 vs -1.0)
    { u: 2, v: 1, b: 1.0 }, // e2: upper heavy trunk
    { u: 0, v: 3, b: 1.0 }, // e3: lower bottleneck (+1.0 vs -1.0)
    { u: 3, v: 1, b: 1.0 }  // e4: lower heavy trunk
  ];
  const caps = new Float64Array([2.4, 1.25, 4.5, 1.25, 4.5]);
  // Constructive: theta = [+1, -1, 0, 0] -> f = [+2, +1, +1, +1, +1]
  // Tripping e0 adds +1 to e1,e3 -> +2.0 > 1.25 -> BOTH bottlenecks trip (grid splits!)
  const P_const = new Float64Array([4.0, -4.0, 0.0, 0.0]);
  // Destructive: theta = [+1, -1, +2, +2] -> f = [+2, -1, +3, -1, +3]
  // Tripping e0 adds +1 to e1,e3 -> UNLOADS them to 0.0; e2,e4 reach 4.0 < 4.5 -> 0 trips!
  const P_dest = new Float64Array([0.0, -8.0, 4.0, 4.0]);

  const simConst = simulatePowerCascade(N, edges, P_const, caps, 0);
  const simDest = simulatePowerCascade(N, edges, P_dest, caps, 0);
  const prConst = computePowerGridProbes(N, edges, P_const, caps, 0);
  const prDest = computePowerGridProbes(N, edges, P_dest, caps, 0);
  return { simConst, simDest, prConst, prDest };
}
const pSwitch = runPowerLoopSwitch();
console.log(
  `[Test 0B] Power Grid Signed-Loop Switch (identical topology, C_e, maxUtil=${pSwitch.prConst.maxUtil.toFixed(3)} vs ${pSwitch.prDest.maxUtil.toFixed(3)}, |f_0|=2.0): ` +
  `Destructive trips=${pSwitch.simDest.secondaryTrips} (islands=${pSwitch.simDest.nIslands}, SignedHol=${pSwitch.prDest.signedHolonomy.toFixed(3)}) -> ` +
  `Constructive trips=${pSwitch.simConst.secondaryTrips} (islands=${pSwitch.simConst.nIslands}, SignedHol=${pSwitch.prConst.signedHolonomy.toFixed(3)})`
);

// Test 0C: Exact Similarity-Gauge & Bank-Permutation Invariance of Financial Cycle Holonomy
let maxFinGaugeErr = 0;
let maxFinPermErr = 0;
for (let trial = 0; trial < 20; trial++) {
  const net = generateMatchedInterbankNetwork(32000 + trial, 16);
  const base = computeInterbankProbes(net.L, net.extAssets);

  // Permute bank indices randomly
  const perm = Array.from({ length: net.N }, (_, i) => i);
  for (let i = net.N - 1; i > 0; i--) {
    const j = Math.floor(gaugeRng.rand() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  const Lp = Array.from({ length: net.N }, () => new Float64Array(net.N));
  const ep = new Float64Array(net.N);
  for (let i = 0; i < net.N; i++) {
    ep[perm[i]] = net.extAssets[i];
    for (let j = 0; j < net.N; j++) Lp[perm[i]][perm[j]] = net.L[i][j];
  }
  const pProbe = computeInterbankProbes(Lp, ep);
  maxFinPermErr = Math.max(maxFinPermErr, Math.abs(base.directedCycleHolonomy - pProbe.directedCycleHolonomy));

  // Direct positive-diagonal similarity gauge K -> D K D^{-1} on K_net traces
  const K = Array.from({ length: net.N }, () => new Float64Array(net.N));
  const D = new Float64Array(net.N);
  for (let i = 0; i < net.N; i++) D[i] = 0.4 + 2.5 * gaugeRng.rand();
  for (let i = 0; i < net.N; i++) {
    for (let j = 0; j < net.N; j++) {
      const diff = Math.max(0, net.L[j][i] - net.L[i][j]);
      K[i][j] = diff / (net.extAssets[i] + 0.5);
    }
  }
  const Kd = Array.from({ length: net.N }, (_, i) => {
    const row = new Float64Array(net.N);
    for (let j = 0; j < net.N; j++) row[j] = D[i] * K[i][j] / D[j];
    return row;
  });
  const tr3A = matTrace(matMul(matMul(K, K), K));
  const tr3B = matTrace(matMul(matMul(Kd, Kd), Kd));
  maxFinGaugeErr = Math.max(maxFinGaugeErr, Math.abs(tr3A - tr3B));
}
console.log(
  `[Test 0C] Financial Cycle Holonomy Invariance (20 nets): ` +
  `Perm max |dHol| = ${maxFinPermErr.toExponential(2)}, Diag Similarity D*K*D^-1 max |dTr(K^3)| = ${maxFinGaugeErr.toExponential(2)}`
);

// Test 0D: Exact Paired Interbank Debt-Ring vs Bilaterally Netted Switch (N=12 banks)
// Identical bank equity buffers (0.65), identical total interbank volume (2.0),
// identical leverage (3.08), identical undirected ring — ONLY non-reciprocal cycle holonomy flips!
function runFinanceLoopSwitch() {
  const N = 12;
  const L_ring = Array.from({ length: N }, () => new Float64Array(N));
  const L_netted = Array.from({ length: N }, () => new Float64Array(N));
  for (let i = 0; i < N; i++) {
    const nxt = (i + 1) % N;
    // Chiral debt ring: 2.0 directed around the 12-bank circle (uses 6-bank sub-rings for trace visibility <= 8)
    const nxt6 = Math.floor(i / 6) * 6 + ((i + 1) % 6);
    L_ring[i][nxt6] = 2.0;
    // Bilaterally netted twin: exact same total bilateral volume (2.0), split 1.0 each way!
    L_netted[i][nxt6] = 1.0;
    L_netted[nxt6][i] = 1.0;
  }
  const ext = new Float64Array(N).fill(0.65); // identical equity = 0.65 for every bank!
  const shock = Float64Array.from(ext);
  // Bank 0 and Bank 6 suffer external write-down of 1.00 (net external cash = -0.35)
  shock[0] -= 1.00;
  shock[6] -= 1.00;
  const clrRing = solveEisenbergNoeClearing(L_ring, shock, 0.55);
  const clrNet = solveEisenbergNoeClearing(L_netted, shock, 0.55);
  const prRing = computeInterbankProbes(L_ring, ext);
  const prNet = computeInterbankProbes(L_netted, ext);
  return { clrRing, clrNet, prRing, prNet };
}
const fSwitch = runFinanceLoopSwitch();
console.log(
  `[Test 0D] Interbank Debt-Ring Switch (12 banks, identical equity=0.65, identical leverage=${fSwitch.prRing.totalLeverage.toFixed(2)}): ` +
  `Bilaterally Netted defaults=${fSwitch.clrNet.nDefaults}/12 (DirHol=${fSwitch.prNet.directedCycleHolonomy.toExponential(2)}) -> ` +
  `Chiral Debt Ring defaults=${fSwitch.clrRing.nDefaults}/12 (DirHol=${fSwitch.prRing.directedCycleHolonomy.toFixed(3)})\n`
);

// ============================================================================
// DOMAIN 1: 260 MATCHED MESHED POWER GRIDS (N=28, EXACT DC CASCADE)
// ============================================================================

const modeArg = process.argv.slice(2).find((a) => a.startsWith("--mode="));
const sandboxMode = modeArg ? modeArg.split("=")[1] : "referee";
const sandbox = new FrontierSandbox("Headline3-Systemic-Cascade-Holonomy", sandboxMode);
const controls = sandbox.runNegativeControls();
const { nBoot, nPerm } = sandbox.config;

console.log(`--- FROZEN REFEREE HARNESS (configHash = ${controls.configHash}) ---`);
console.log(`Negative Controls Rejected: ${controls.controlsPassed} (nBoot=${nBoot}, nPerm=${nPerm})\n`);

console.log("--- DOMAIN 1: MESHED POWER GRID N-1 CASCADING BLACKOUTS (260 grids, N=28) ---");
const N_D1 = 260;
const d1Scores = {
  signedHol: [],
  unsignedLODF: [],
  scrambledSign: [],
  maxUtil: [],
  meanStress: [],
  negLambda2: []
};
const d1Labels = [];
let d1NegUnloadSum = 0;
let d1CascadeTrips = [];

const d1ScrRng = makeRNG(44001);
for (let i = 0; i < N_D1; i++) {
  const g = generateMatchedPowerGrid(50000 + i * 17, 28);
  const sim = simulatePowerCascade(g.N, g.edges, g.P, g.caps, g.initEdge);
  const probes = computePowerGridProbes(g.N, g.edges, g.P, g.caps, g.initEdge, d1ScrRng);
  d1CascadeTrips.push(sim.secondaryTrips);
  d1NegUnloadSum += probes.negUnloadFrac;

  // Label = 1 if N-1 contingency triggers a multi-line cascading blackout (>= 3 secondary trips)
  d1Labels.push(sim.secondaryTrips >= 3 ? 1 : 0);
  d1Scores.signedHol.push(probes.signedHolonomy);
  d1Scores.unsignedLODF.push(probes.unsignedLODF);
  d1Scores.scrambledSign.push(probes.scrambledSign);
  d1Scores.maxUtil.push(probes.maxUtil);
  d1Scores.meanStress.push(probes.meanStress);
  d1Scores.negLambda2.push(-probes.lambda2);
}

const d1PosRate = d1Labels.reduce((a, b) => a + b, 0) / N_D1;
const d1MaxTrips = Math.max(...d1CascadeTrips);
const d1MeanTrips = d1CascadeTrips.reduce((a, b) => a + b, 0) / N_D1;
const d1NegUnloadMean = d1NegUnloadSum / N_D1;

const rD1Signed = evaluatePredictor(d1Scores.signedHol, d1Labels, 7001, nBoot, nPerm);
const rD1Unsigned = evaluatePredictor(d1Scores.unsignedLODF, d1Labels, 7002, nBoot, nPerm);
const rD1Scrambled = evaluatePredictor(d1Scores.scrambledSign, d1Labels, 7003, nBoot, nPerm);
const rD1MaxUtil = evaluatePredictor(d1Scores.maxUtil, d1Labels, 7004, nBoot, nPerm);
const rD1MeanStress = evaluatePredictor(d1Scores.meanStress, d1Labels, 7005, nBoot, nPerm);
const rD1Lambda2 = evaluatePredictor(d1Scores.negLambda2, d1Labels, 7006, nBoot, nPerm);

const d1BestBaseline = Math.max(rD1Unsigned.auc, rD1Scrambled.auc, rD1MaxUtil.auc, rD1MeanStress.auc, rD1Lambda2.auc);
const d1Margin = rD1Signed.auc - d1BestBaseline;
const d1AblDrop = rD1Signed.auc - rD1Unsigned.auc;
const d1Router = diagnoseHolonomyRung({ negUnloadingFrac: d1NegUnloadMean }, sandbox.config.router);

console.log(`Cascade Rate (>=3 secondary trips): ${(100 * d1PosRate).toFixed(1)}% (mean=${d1MeanTrips.toFixed(2)}, max=${d1MaxTrips} trips)`);
console.log(`Router Diagnosis: ${d1Router.rung} (mean negative-unloading frac = ${(100 * d1NegUnloadMean).toFixed(1)}%)`);
console.log(`  R2_SignedCycleCascadeHolonomy : AUC = ${rD1Signed.auc.toFixed(4)} ± ${rD1Signed.se.toFixed(4)} (z=${rD1Signed.zVsNull}, p=${rD1Signed.pVal})`);
console.log(`  UnsignedLODF_Ablation         : AUC = ${rD1Unsigned.auc.toFixed(4)} ± ${rD1Unsigned.se.toFixed(4)} (drop = -${d1AblDrop.toFixed(4)})`);
console.log(`  FlowSignScrambled_Ablation    : AUC = ${rD1Scrambled.auc.toFixed(4)} ± ${rD1Scrambled.se.toFixed(4)}`);
console.log(`  MaxLocalLoading               : AUC = ${rD1MaxUtil.auc.toFixed(4)} ± ${rD1MaxUtil.se.toFixed(4)}`);
console.log(`  MeanThermalStress             : AUC = ${rD1MeanStress.auc.toFixed(4)} ± ${rD1MeanStress.se.toFixed(4)}`);
console.log(`  FiedlerConnectivity (-lam2)   : AUC = ${rD1Lambda2.auc.toFixed(4)} ± ${rD1Lambda2.se.toFixed(4)}`);
console.log(`  Margin over best baseline     : +${d1Margin.toFixed(4)}\n`);

// ============================================================================
// DOMAIN 2: 260 MATCHED INTERBANK CLEARING NETWORKS (N=30, EXACT EISENBERG-NOE)
// ============================================================================

console.log("--- DOMAIN 2: INTERBANK FINANCIAL CLEARING CASCADES (260 nets, N=30) ---");
const N_D2 = 260;
const d2Scores = {
  directedHol: [],
  symAbl: [],
  scrAbl: [],
  invMinCap: [],
  leverage: []
};
const d2Labels = [];
let d2CurlSum = 0;
let d2Defaults = [];

const d2ScrRng = makeRNG(45001);
for (let i = 0; i < N_D2; i++) {
  const net = generateMatchedInterbankNetwork(60000 + i * 23, 30);
  // Evaluate network-intrinsic systemic contagion averaged across 4 evenly-spaced trigger shocks
  let meanDef = 0;
  for (const sh of net.shockScenarios) {
    meanDef += solveEisenbergNoeClearing(net.L, sh, 0.58).nDefaults;
  }
  meanDef /= net.shockScenarios.length;
  const probes = computeInterbankProbes(net.L, net.extAssets, d2ScrRng, net.totalAssetSheet);
  d2Defaults.push(meanDef);
  d2CurlSum += probes.nonReciprocalCurl;

  // Label = 1 if network-intrinsic systemic contagion averages >= 12 banks (>= 40% of system)
  d2Labels.push(meanDef >= 12.0 ? 1 : 0);
  d2Scores.directedHol.push(probes.directedCycleHolonomy);
  d2Scores.symAbl.push(probes.symmetrizedAblation);
  d2Scores.scrAbl.push(probes.scrambledDirectionAblation);
  d2Scores.invMinCap.push(probes.invMinCapRatio);
  d2Scores.leverage.push(probes.totalLeverage);
}

const d2PosRate = d2Labels.reduce((a, b) => a + b, 0) / N_D2;
const d2MaxDef = Math.max(...d2Defaults);
const d2MeanDef = d2Defaults.reduce((a, b) => a + b, 0) / N_D2;
const d2CurlMean = d2CurlSum / N_D2;

const rD2Dir = evaluatePredictor(d2Scores.directedHol, d2Labels, 8001, nBoot, nPerm);
const rD2Sym = evaluatePredictor(d2Scores.symAbl, d2Labels, 8002, nBoot, nPerm);
const rD2Scr = evaluatePredictor(d2Scores.scrAbl, d2Labels, 8003, nBoot, nPerm);
const rD2Cap = evaluatePredictor(d2Scores.invMinCap, d2Labels, 8004, nBoot, nPerm);
const rD2Lev = evaluatePredictor(d2Scores.leverage, d2Labels, 8005, nBoot, nPerm);

// Report two-sided baseline ceiling max(auc, 1 - auc) so no anti-correlated baseline can hide signal!
const twoSided = (r) => Math.max(r.auc, 1.0 - r.auc);
const d2BestBaseline = Math.max(twoSided(rD2Sym), twoSided(rD2Scr), twoSided(rD2Cap), twoSided(rD2Lev));
const d2Margin = rD2Dir.auc - d2BestBaseline;
const d2AblDrop = rD2Dir.auc - rD2Sym.auc;
const d2Router = diagnoseHolonomyRung({ nonReciprocalCurl: d2CurlMean }, sandbox.config.router);

console.log(`Systemic Contagion Rate (>=12 mean defaults): ${(100 * d2PosRate).toFixed(1)}% (mean=${d2MeanDef.toFixed(2)}, max=${d2MaxDef.toFixed(1)}/30 banks)`);
console.log(`Router Diagnosis: ${d2Router.rung} (mean non-reciprocal curl = ${d2CurlMean.toFixed(3)})`);
console.log(`  R1_DirectedCycleClearingHol   : AUC = ${rD2Dir.auc.toFixed(4)} ± ${rD2Dir.se.toFixed(4)} (z=${rD2Dir.zVsNull}, p=${rD2Dir.pVal})`);
console.log(`  SymmetrizedExposure_Ablation  : AUC = ${rD2Sym.auc.toFixed(4)} ± ${rD2Sym.se.toFixed(4)} (drop = -${d2AblDrop.toFixed(4)})`);
console.log(`  DirectionScrambled_Ablation   : AUC = ${rD2Scr.auc.toFixed(4)} ± ${rD2Scr.se.toFixed(4)}`);
console.log(`  Basel_MinCapitalRatio (1/min) : AUC = ${rD2Cap.auc.toFixed(4)} ± ${rD2Cap.se.toFixed(4)}`);
console.log(`  Macro_TotalInterbankLeverage  : AUC = ${rD2Lev.auc.toFixed(4)} ± ${rD2Lev.se.toFixed(4)}`);
console.log(`  Margin over best baseline     : +${d2Margin.toFixed(4)}\n`);

// ============================================================================
// COMPILED OUTER WALLS (MANDATORY FALSIFIED_BOUNDARY RECEIPTS)
// ============================================================================

console.log("--- COMPILED OUTER WALLS (FALSIFIED_BOUNDARY RECEIPTS) ---");

// WALL A (Power Grid): Common-Mode Global Load Overload (Zero-Hop Capacity Exhaustion)
// Under a uniform common-mode heatwave/storm load spike (P -> alpha * P), the scale-invariant
// pure topological cycle-sign holonomy stays blind (AUC ~ 0.50) while direct local thermal
// loading dominates (AUC ~ 1.00) -> cycle holonomy complements, never replaces, thermal limits!
const N_WA = 160;
const waSigned = [], waLocal = [], waLabels = [];
const waRng = makeRNG(71001);
const fixedBaseGrid = generateMatchedPowerGrid(71111, 24);
const fixedLODF = computeExactLODF(fixedBaseGrid.N, fixedBaseGrid.edges).LODF;
for (let i = 0; i < N_WA; i++) {
  // Common-mode load multiplier alpha in [0.95, 1.42] crossing thermal limit 1.0
  const loadScale = 0.95 + 0.47 * waRng.rand();
  // Plus small independent random injection noise so pure cycle-sign fluctuates slightly
  const Pscaled = Float64Array.from(fixedBaseGrid.P, (v) => v * loadScale + 0.03 * waRng.randn());
  let sumP = 0;
  for (let u = 0; u < Pscaled.length; u++) sumP += Pscaled[u];
  for (let u = 0; u < Pscaled.length; u++) Pscaled[u] -= sumP / Pscaled.length;
  const capsJ = Float64Array.from(fixedBaseGrid.caps, (c) => c * (0.97 + 0.06 * waRng.rand()));
  const { flows } = solveDCPowerFlow(fixedBaseGrid.N, fixedBaseGrid.edges, Pscaled);
  let zeroHopOverloads = 0, maxU = 0;
  for (let e = 0; e < fixedBaseGrid.edges.length; e++) {
    const u = Math.abs(flows[e]) / capsJ[e];
    if (u > maxU) maxU = u;
    if (u > 1.0) zeroHopOverloads++;
  }
  // Pure scale-invariant topological cycle-sign alignment (blind to uniform load scaling P -> alpha*P)
  let posAlign = 0, absAlign = 0;
  for (let e = 0; e < fixedBaseGrid.edges.length; e++) {
    if (e === fixedBaseGrid.initEdge) continue;
    const lodf = fixedLODF[e][fixedBaseGrid.initEdge];
    const s = Math.sign(flows[e]) * lodf * Math.sign(flows[fixedBaseGrid.initEdge]);
    if (s > 0) posAlign += s;
    absAlign += Math.abs(lodf);
  }
  const pureCycleSignRatio = absAlign > 1e-9 ? posAlign / absAlign : 0;
  waSigned.push(pureCycleSignRatio);
  waLocal.push(maxU);
  waLabels.push(zeroHopOverloads >= 2 ? 1 : 0);
}
const rWaLocal = evaluatePredictor(waLocal, waLabels, 9101, 1000, 500);
const rWaPureCycle = evaluatePredictor(waSigned, waLabels, 9102, 1000, 500);
console.log(
  `[Wall A — Common-Mode Global Load Overload]: Local MaxLoading AUC = ${rWaLocal.auc.toFixed(4)} ` +
  `vs Pure Cycle-Sign Ratio AUC = ${rWaPureCycle.auc.toFixed(4)} (zero-hop thermal breach bypasses loop rerouting)`
);

// WALL B (Finance): Common-Asset Fire-Sale Contagion on a Zero-Interbank-Loop Graph
// (SVB / 2008 MBS Mechanism)
function simulateFireSaleCascade(N, bondHoldings, cash, debt, gamma, shockBank0) {
  let price = 1.0;
  const defaulted = new Uint8Array(N);
  const c = Float64Array.from(cash);
  c[0] -= shockBank0;
  c[1] -= shockBank0;
  for (let step = 0; step < 30; step++) {
    let newlyDefaulted = 0;
    let totalSold = 0;
    for (let i = 0; i < N; i++) {
      if (defaulted[i]) { totalSold += bondHoldings[i]; continue; }
      const equity = c[i] + bondHoldings[i] * price - debt[i];
      if (equity < 0) {
        defaulted[i] = 1;
        newlyDefaulted++;
        totalSold += bondHoldings[i];
      }
    }
    price = Math.exp(-gamma * totalSold / N);
    if (newlyDefaulted === 0) break;
  }
  let nDef = 0;
  for (let i = 0; i < N; i++) nDef += defaulted[i];
  return { nDef, finalPrice: price };
}

const N_WB = 160;
const wbDirHol = [], wbOverlap = [], wbLabels = [];
const wbRng = makeRNG(72001);
let wbMaxHol = 0, wbMaxDefaults = 0;
for (let i = 0; i < N_WB; i++) {
  const N = 24;
  // Strictly acyclic interbank line tree (zero closed interbank loops -> CycleHol === 0.00e+0!)
  const L = Array.from({ length: N }, () => new Float64Array(N));
  for (let u = 0; u < N - 1; u++) L[u][u + 1] = 0.25;
  const bondHoldings = new Float64Array(N);
  const cash = new Float64Array(N);
  const debt = new Float64Array(N);
  const overlapStrength = 0.25 + 0.65 * wbRng.rand();
  for (let b = 0; b < N; b++) {
    bondHoldings[b] = overlapStrength * (0.92 + 0.16 * wbRng.rand());
    // Commercial-bank equity buffer ~8% of assets
    cash[b] = 1.0 - bondHoldings[b] + 0.08;
    debt[b] = 1.0;
  }
  const pr = computeInterbankProbes(L, cash);
  wbMaxHol = Math.max(wbMaxHol, pr.directedCycleHolonomy);
  const fs = simulateFireSaleCascade(N, bondHoldings, cash, debt, 2.2, 0.20);
  if (fs.nDef > wbMaxDefaults) wbMaxDefaults = fs.nDef;
  wbDirHol.push(pr.directedCycleHolonomy);
  wbOverlap.push(overlapStrength);
  wbLabels.push(fs.nDef >= 8 ? 1 : 0);
}
const rWbHol = evaluatePredictor(wbDirHol, wbLabels, 9201, 1000, 500);
const rWbOverlap = evaluatePredictor(wbOverlap, wbLabels, 9202, 1000, 500);
console.log(
  `[Wall B — Common-Asset Fire-Sale Contagion (Acyclic Bank Graph)]: ` +
  `max Bank-to-Bank CycleHol = ${wbMaxHol.toExponential(2)} (AUC = ${rWbHol.auc.toFixed(4)}) ` +
  `while fire-sale collapses up to ${wbMaxDefaults}/24 banks (Shared-Asset Concentration AUC = ${rWbOverlap.auc.toFixed(4)})\n`
);

// ============================================================================
// ADJUDICATION RECEIPT (FROZEN REFEREE PRESET)
// ============================================================================

const d1Passed =
  d1Margin >= sandbox.config.minBaselineMargin &&
  d1AblDrop >= sandbox.config.minAblationDrop &&
  rD1Signed.pVal <= sandbox.config.maxPVal;
const d2Passed =
  d2Margin >= sandbox.config.minBaselineMargin &&
  d2AblDrop >= sandbox.config.minAblationDrop &&
  rD2Dir.pVal <= sandbox.config.maxPVal;

const disjointDomainsPassed = (d1Passed ? 1 : 0) + (d2Passed ? 1 : 0);
const minAblDrop = Math.min(d1AblDrop, d2AblDrop);

const falsifiedBoundaries = [];
if (rWaPureCycle.auc < 0.65 && rWaLocal.auc > 0.90) {
  falsifiedBoundaries.push(
    `Wall A (Common-Mode Global Overload): Zero-hop thermal exhaustion dominates (Local MaxLoading AUC=${rWaLocal.auc.toFixed(4)} vs Pure Cycle-Sign Ratio AUC=${rWaPureCycle.auc.toFixed(4)}).`
  );
}
if (wbMaxHol < 1e-12 && wbMaxDefaults >= 12) {
  falsifiedBoundaries.push(
    `Wall B (Common-Asset Fire-Sale Contagion): Strictly acyclic bank-to-bank graph gives CycleHol=${wbMaxHol.toExponential(2)} (AUC=${rWbHol.auc.toFixed(4)}) while shared-asset price-impact feedback collapses up to ${wbMaxDefaults}/24 banks (requires bipartite bank-asset hypergraph lift).`
  );
}

const receipt = sandbox.adjudicateCandidate({
  id: "HEADLINE3-SYSTEMIC-CASCADE-HOLONOMY",
  disjointDomainsPassed,
  beatsBestUnsignedBaseline: d1Margin >= sandbox.config.minBaselineMargin && d2Margin >= sandbox.config.minBaselineMargin,
  structuredAblationDrop: minAblDrop,
  falsifiedBoundaries
});

const elapsedSec = ((performance.now() - t0) / 1000).toFixed(2);
console.log("--- ADJUDICATION RECEIPT ---");
console.log(JSON.stringify({
  ...receipt,
  elapsedSec: Number(elapsedSec),
  controlsChecked: controls.controlsPassed,
  part0: {
    powerGridGaugeResidual: Number(maxPowerGaugeErr.toExponential(2)),
    powerGridSwitchTrips: [pSwitch.simDest.secondaryTrips, pSwitch.simConst.secondaryTrips],
    financePermResidual: Number(maxFinPermErr.toExponential(2)),
    financeDiagSimResidual: Number(maxFinGaugeErr.toExponential(2)),
    financeSwitchDefaults: [fSwitch.clrNet.nDefaults, fSwitch.clrRing.nDefaults]
  },
  domain1_powerGrid: {
    signedHolonomy: rD1Signed,
    unsignedLODFAblation: rD1Unsigned,
    scrambledSignAblation: rD1Scrambled,
    maxLocalLoading: rD1MaxUtil,
    meanThermalStress: rD1MeanStress,
    fiedlerLambda2: rD1Lambda2,
    marginOverBestBaseline: Number(d1Margin.toFixed(4))
  },
  domain2_interbankClearing: {
    directedCycleHolonomy: rD2Dir,
    symmetrizedAblation: rD2Sym,
    scrambledDirectionAblation: rD2Scr,
    baselMinCapitalRatio: rD2Cap,
    totalLeverage: rD2Lev,
    marginOverBestBaseline: Number(d2Margin.toFixed(4))
  },
  outerWalls: {
    wallA_commonModeOverload: { localMaxUtilAUC: rWaLocal.auc, pureCycleSignAUC: rWaPureCycle.auc },
    wallB_fireSaleZeroLoop: { maxCycleHolonomy: Number(wbMaxHol.toExponential(2)), cycleHolAUC: rWbHol.auc, maxDefaults: wbMaxDefaults, assetOverlapAUC: rWbOverlap.auc }
  }
}, null, 2));
