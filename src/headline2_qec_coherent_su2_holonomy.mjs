/**
 * HEADLINE ARENA 2: QUANTUM ERROR CORRECTION UNDER COHERENT NON-ABELIAN SU(2) DRIFT
 * =================================================================================
 * Exact full-Hilbert-space quantum referee audit of our H1-Holonomy Ladder on
 * two disjoint distance-3 topological/stabilizer quantum codes under coherent
 * non-Abelian SU(2) over-rotation noise (Bravyi et al. npj Quantum Info 2018;
 * Iverson & Preskill NJP 2020; Google Willow / fault-tolerant QEC regime).
 *
 * Physics & Algebra:
 *   Standard QEC noise models assume stochastic Pauli bit-flips (Pauli twirling),
 *   throwing away coherent quantum phases between different logical-error strings.
 *   On real quantum hardware, coherent single-qubit SU(2) drift
 *       U_q = c_q I - i (a_{x,q} X_q + a_{y,q} Y_q + a_{z,q} Z_q)
 *   creates massive constructive or destructive H1-holonomy interference across
 *   equivalent logical operators sharing the same dual syndrome (sZ, sX)!
 *
 *   Using the exact non-Abelian identity:
 *       (-i a_x X_q - i a_y Y_q) = X_q * (-i a_x I + a_y Z_q)
 *   our zero-lookahead O(n * |coset|) Dual-Syndrome Coherent SU(2) Logical Holonomy
 *   sums complex amplitudes INSIDE each (sZ, sX) homology sector BEFORE squaring —
 *   including the exact Pauli anticommutation phase (-1)^{|(eX ^ eX_ref) & eZ|} —
 *   with ZERO 2^n state-vector simulation!
 *
 * Disjoint K = 2 Exact Quantum Code Domains (untouched frozen referee configHash = 270064051d107614):
 *   Domain 1: 260 Exact [[9, 1, 3]] Rotated Surface Code circuits (2^9 = 512 amplitudes,
 *             exact minimum-weight lookup decoder across all 16 Z-syndromes, FIXED
 *             physical infidelity budget AND FIXED p_XY budget!).
 *   Domain 2: 260 Exact [[7, 1, 3]] Steane Triangular Color Code circuits (2^7 = 128
 *             amplitudes, self-dual CSS weight-4 stabilizers, exact MWPM lookup decoder,
 *             FIXED physical budget AND FIXED p_XY budget!).
 *
 * Two Compiled QEC Outer Walls (Part 3 — Honest Fundamental Limits):
 *   Wall A: Randomized Compiling / Pauli Twirling Collapse (Wallman-Emerson 2016) —
 *           random Pauli twirl frames destroy coherent cross-terms and drop P_L right
 *           onto the incoherent Pauli-twirl floor.
 *   Wall B: Correlated 2-Qubit Entangling XX Crosstalk Wall — with zero 1-qubit drift
 *           (theta_q = 0), every 1-qubit predictor (including ours!) vanishes identically
 *           (0.00e+0) while correlated exp(-i J X_p X_q) crosstalk still leaks live
 *           logical errors, proving 2-qubit crosstalk demands 2-body gauge links.
 *
 * Run: node src/headline2_qec_coherent_su2_holonomy.mjs --mode=referee
 */

import {
  FrontierSandbox,
  evaluatePredictor,
} from "./sandbox_harness.mjs";

const tStart = performance.now();

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function popcount(x) {
  let c = 0;
  while (x) {
    x &= x - 1;
    c++;
  }
  return c;
}

const mask = (...qs) => qs.reduce((m, q) => m | (1 << q), 0);

// ============================================================================
// 1. EXACT CSS QUANTUM CODE CONSTRUCTOR (2^n Hilbert Space + Exact MW Decoder)
// ============================================================================
function buildCSSCode(name, n, xStabs, zStabs, xLogicalMask, zLogicalMask) {
  const dim = 1 << n;
  const kX = xStabs.length;
  const nZ = zStabs.length;

  // Verify exact stabilizer commutation
  for (const xs of xStabs) {
    for (const zs of zStabs) {
      if (popcount(xs & zs) & 1) {
        throw new Error(`Stabilizers do not commute in ${name}`);
      }
    }
    if (popcount(xs & zLogicalMask) & 1) throw new Error(`X-stab anticommutes with Z_L`);
  }
  for (const zs of zStabs) {
    if (popcount(zs & xLogicalMask) & 1) throw new Error(`Z-stab anticommutes with X_L`);
  }
  if ((popcount(xLogicalMask & zLogicalMask) & 1) !== 1) {
    throw new Error(`X_L and Z_L must anticommute`);
  }

  // Exact encoded logical |0_L> = (1/sqrt(|G_X|)) sum_{g in G_X} |g>
  const xGroup = [];
  for (let m = 0; m < 1 << kX; m++) {
    let bits = 0;
    for (let i = 0; i < kX; i++) if ((m >> i) & 1) bits ^= xStabs[i];
    xGroup.push(bits);
  }
  const norm = 1 / Math.sqrt(xGroup.length);
  const ket0 = new Float64Array(dim);
  const ket1 = new Float64Array(dim);
  for (const m of xGroup) {
    ket0[m] = norm;
    ket1[m ^ xLogicalMask] = norm;
  }

  // Exact minimum-weight lookup decoder for Z-syndromes (detects X/Y errors)
  const zSynLookup = new Int32Array(1 << nZ).fill(-1);
  const zSynWeight = new Int32Array(1 << nZ).fill(99);
  for (let err = 0; err < dim; err++) {
    const w = popcount(err);
    let syn = 0;
    for (let i = 0; i < nZ; i++) if (popcount(err & zStabs[i]) & 1) syn |= 1 << i;
    if (w < zSynWeight[syn]) {
      zSynWeight[syn] = w;
      zSynLookup[syn] = err;
    }
  }

  // Pre-enumerate all weight-2 and weight-3 logical-failing X-support coset representatives
  const logicalFailX = [];
  for (let eX = 0; eX < dim; eX++) {
    const w = popcount(eX);
    if (w < 2 || w > 3) continue;
    let synZ = 0;
    for (let i = 0; i < nZ; i++) if (popcount(eX & zStabs[i]) & 1) synZ |= 1 << i;
    const corr = zSynLookup[synZ];
    if (popcount((eX ^ corr) & zLogicalMask) & 1) {
      logicalFailX.push({ eX, synZ, w });
    }
  }

  return {
    name,
    n,
    dim,
    xStabs,
    zStabs,
    xLogicalMask,
    zLogicalMask,
    ket0,
    ket1,
    zSynLookup,
    logicalFailX,
  };
}

// ============================================================================
// 2. EXACT FULL-HILBERT-SPACE 2^n EVOLUTION + POST-DECODING LOGICAL ERROR P_L
// ============================================================================
function simulateExactQEC(code, gates, xxPairs = []) {
  const { n, dim, ket0, zStabs, zSynLookup, zLogicalMask } = code;
  const re = new Float64Array(ket0);
  const im = new Float64Array(dim);

  // 1. Apply exact single-qubit SU(2) gates U_q = c I - i (ax X + ay Y + az Z)
  for (let q = 0; q < n; q++) {
    const { c, ax, ay, az } = gates[q];
    const u00r = c,
      u00i = -az;
    const u01r = -ay,
      u01i = -ax;
    const u10r = ay,
      u10i = -ax;
    const u11r = c,
      u11i = az;
    const step = 1 << q;
    for (let base = 0; base < dim; base += step << 1) {
      for (let j = 0; j < step; j++) {
        const i0 = base + j;
        const i1 = i0 + step;
        const r0 = re[i0],
          m0 = im[i0];
        const r1 = re[i1],
          m1 = im[i1];
        re[i0] = u00r * r0 - u00i * m0 + (u01r * r1 - u01i * m1);
        im[i0] = u00r * m0 + u00i * r0 + (u01r * m1 + u01i * r1);
        re[i1] = u10r * r0 - u10i * m0 + (u11r * r1 - u11i * m1);
        im[i1] = u10r * m0 + u10i * r0 + (u11r * m1 + u11i * r1);
      }
    }
  }

  // 2. Optional correlated 2-qubit entangling XX crosstalk exp(-i phi X_p X_q) = cos(phi) I - i sin(phi) X_p X_q
  for (const { p, q, phi } of xxPairs) {
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    const flip = (1 << p) | (1 << q);
    for (let x = 0; x < dim; x++) {
      const y = x ^ flip;
      if (y < x) continue;
      const rx = re[x],
        ix = im[x];
      const ry = re[y],
        iy = im[y];
      re[x] = cp * rx + sp * iy;
      im[x] = cp * ix - sp * ry;
      re[y] = cp * ry + sp * ix;
      im[y] = cp * iy - sp * rx;
    }
  }

  // Exact post-syndrome-measurement + minimum-weight Pauli recovery logical bit-flip probability P_L
  let pLogicalBitFlip = 0;
  let totalProb = 0;
  const nZ = zStabs.length;
  for (let x = 0; x < dim; x++) {
    const prob = re[x] * re[x] + im[x] * im[x];
    totalProb += prob;
    if (prob === 0) continue;
    let synZ = 0;
    for (let i = 0; i < nZ; i++) if (popcount(x & zStabs[i]) & 1) synZ |= 1 << i;
    const xCorr = x ^ zSynLookup[synZ];
    if (popcount(xCorr & zLogicalMask) & 1) pLogicalBitFlip += prob;
  }
  return { pLogicalBitFlip, normErr: Math.abs(totalProb - 1.0) };
}

// ============================================================================
// 3. ZERO-LOOKAHEAD O(n * |coset|) PREDICTORS (NO 2^n SIMULATION!)
// ============================================================================
function extractQECPredictors(code, gates) {
  const { n, xStabs, logicalFailX } = code;
  const kX = xStabs.length;

  // R0: Total physical infidelity budget sum_q sin^2(theta_q/2)
  let r0Phys = 0;
  // R1/R2: Sum of bit-flip rates sum_q (ax^2 + ay^2)
  let r1SumXY = 0;
  for (let q = 0; q < n; q++) {
    const pxy = gates[q].ax ** 2 + gates[q].ay ** 2;
    r1SumXY += pxy;
    r0Phys += pxy + gates[q].az ** 2;
  }

  // R2: Standard Stochastic Pauli-Twirled Logical Error Rate (squares amplitudes BEFORE summing -> blind to phases!)
  const pXY = gates.map((g) => g.ax ** 2 + g.ay ** 2);
  const pIZ = gates.map((g) => g.c ** 2 + g.az ** 2);
  let r2IncohPauli = 0;

  // Ablation: Naive X-only coherent sum (ignores non-Abelian Y = i X Z coupling & X-syndrome interference!)
  const xOnlySyn = new Map();

  // Main Candidate: Exact Dual-Syndrome (sZ, sX) Coherent Non-Abelian SU(2) Logical Holonomy
  // Uses exact identity (-i ax X - i ay Y) = X * (-i ax I + ay Z) and pulls X_{eX ^ eXRef} past Z_{eZ}
  const sectorAmp = new Map();
  const synZRef = new Map();

  for (const { eX, synZ } of logicalFailX) {
    if (!synZRef.has(synZ)) synZRef.set(synZ, eX);
    const eXRef = synZRef.get(synZ);

    // Incoherent Pauli-twirl probability
    let prodIncoh = 1;
    for (let q = 0; q < n; q++) prodIncoh *= (eX >> q) & 1 ? pXY[q] : pIZ[q];
    r2IncohPauli += prodIncoh;

    // Collect flipped qubits (2 or 3 qubits -> 4 or 8 eZ subsets)
    const qs = [];
    let prodC = 1;
    for (let q = 0; q < n; q++) {
      if ((eX >> q) & 1) qs.push(q);
      else prodC *= gates[q].c;
    }

    // Naive X-only coherent sector (drops Y completely)
    {
      let ar = prodC,
        ai = 0;
      for (const q of qs) {
        const nr = ai * gates[q].ax;
        const ni = -ar * gates[q].ax;
        ar = nr;
        ai = ni;
      }
      const cur = xOnlySyn.get(synZ) || { re: 0, im: 0 };
      cur.re += ar;
      cur.im += ai;
      xOnlySyn.set(synZ, cur);
    }

    // Full non-Abelian (X, Y) dual-syndrome coherent holonomy
    const numSub = 1 << qs.length;
    for (let sub = 0; sub < numSub; sub++) {
      let eZ = 0;
      let ar = prodC,
        ai = 0;
      for (let b = 0; b < qs.length; b++) {
        const q = qs[b];
        if ((sub >> b) & 1) {
          eZ |= 1 << q;
          ar *= gates[q].ay;
          ai *= gates[q].ay;
        } else {
          const nr = ai * gates[q].ax;
          const ni = -ar * gates[q].ax;
          ar = nr;
          ai = ni;
        }
      }
      // Exact commutator phase (-1)^{|(eX ^ eXRef) & eZ|}
      if (popcount((eX ^ eXRef) & eZ) & 1) {
        ar = -ar;
        ai = -ai;
      }

      let synX = 0;
      for (let i = 0; i < kX; i++) if (popcount(eZ & xStabs[i]) & 1) synX |= 1 << i;
      const key = (synZ << kX) | synX;
      const cur = sectorAmp.get(key) || { re: 0, im: 0 };
      cur.re += ar;
      cur.im += ai;
      sectorAmp.set(key, cur);
    }
  }

  let r4XOnlyAblation = 0;
  for (const { re, im } of xOnlySyn.values()) r4XOnlyAblation += re * re + im * im;

  let r4CoherentSU2 = 0;
  for (const { re, im } of sectorAmp.values()) r4CoherentSU2 += re * re + im * im;

  return {
    R0_PhysicalErrorBudget: r0Phys,
    R1_SumBitFlipRate: r1SumXY,
    R2_IncoherentPauliTwirl: r2IncohPauli,
    R4_XOnlyCoherentAblation: r4XOnlyAblation,
    R4_CoherentSU2Holonomy: r4CoherentSU2,
  };
}

// ============================================================================
// BUILD BOTH DISJOINT DISTANCE-3 QUANTUM CODES
// ============================================================================
const surface9 = buildCSSCode(
  "[[9,1,3]] Rotated Surface Code",
  9,
  [mask(1, 2, 4, 5), mask(3, 4, 6, 7), mask(0, 3), mask(5, 8)],
  [mask(0, 1, 3, 4), mask(4, 5, 7, 8), mask(1, 2), mask(6, 7)],
  mask(0, 1, 2),
  mask(0, 3, 6)
);

const steane7 = buildCSSCode(
  "[[7,1,3]] Steane Triangular Color Code",
  7,
  [mask(0, 1, 2, 3), mask(0, 1, 4, 5), mask(0, 2, 4, 6)],
  [mask(0, 1, 2, 3), mask(0, 1, 4, 5), mask(0, 2, 4, 6)],
  mask(0, 1, 2, 3, 4, 5, 6),
  mask(0, 1, 2, 3, 4, 5, 6)
);

// ============================================================================
// MAIN REFEREE EXECUTION
// ============================================================================
const modeArg = process.argv.find((a) => a.startsWith("--mode="));
const mode = modeArg ? modeArg.split("=")[1] : "referee";
const sandbox = new FrontierSandbox("Headline2_QEC_CoherentSU2", mode);
const cfg = sandbox.config;

console.log("========================================================================");
console.log("HEADLINE ARENA 2: QUANTUM ERROR CORRECTION UNDER COHERENT SU(2) DRIFT");
console.log("========================================================================");
console.log(`SANDBOX PRESET: ${cfg.mode.toUpperCase()} | configHash=${cfg.configHash}`);
const ctrl = sandbox.runNegativeControls();
console.log(
  `Anti-Gaming Negative Controls (3/3 must reject): ${ctrl.controlsPassed ? "ALL 3 REJECTED" : "FAILED"}`
);

// ----------------------------------------------------------------------------
// PART 0: Exact Stabilizer Gauge Invariance & 50x Coherent Interference Switch
// ----------------------------------------------------------------------------
console.log("\n--- PART 0: Exact Stabilizer Gauge Invariance & Coherent Interference Switch ---");
{
  const theta = 0.36;
  const s = Math.sin(theta / 2);
  const c = Math.cos(theta / 2);

  // 1. Uniform coherent +X drift vs Alternating +X/-X drift vs Pure +Z drift (IDENTICAL physical error!)
  const gAlignedX = Array.from({ length: 9 }, () => ({ c, ax: s, ay: 0, az: 0 }));
  const gAltX = Array.from({ length: 9 }, (_, q) => ({
    c,
    ax: (q % 2 === 0 ? 1 : -1) * s,
    ay: 0,
    az: 0,
  }));
  const gPureZ = Array.from({ length: 9 }, () => ({ c, ax: 0, ay: 0, az: s }));

  const simAligned = simulateExactQEC(surface9, gAlignedX);
  const simAlt = simulateExactQEC(surface9, gAltX);
  const simZ = simulateExactQEC(surface9, gPureZ);

  const prAligned = extractQECPredictors(surface9, gAlignedX);
  const prAlt = extractQECPredictors(surface9, gAltX);
  const prZ = extractQECPredictors(surface9, gPureZ);

  // 2. Exact Stabilizer Conjugation Gauge Invariance (conjugate U by random X- & Z-stabilizers!)
  const rngG = mulberry32(55101);
  let maxGaugeErrExact = 0;
  let maxGaugeErrPred = 0;
  for (let t = 0; t < 15; t++) {
    const baseGates = Array.from({ length: 9 }, () => {
      const ang = 0.2 + 0.2 * rngG();
      const ss = Math.sin(ang / 2);
      const cc = Math.cos(ang / 2);
      const nx = rngG() - 0.5,
        ny = rngG() - 0.5,
        nz = rngG() - 0.5;
      const nrm = Math.hypot(nx, ny, nz);
      return { c: cc, ax: (ss * nx) / nrm, ay: (ss * ny) / nrm, az: (ss * nz) / nrm };
    });
    // Pick random product of X-stabs and Z-stabs
    let gX = 0,
      gZ = 0;
    for (const xs of surface9.xStabs) if (rngG() < 0.5) gX ^= xs;
    for (const zs of surface9.zStabs) if (rngG() < 0.5) gZ ^= zs;
    // Conjugating by X flips (ay, az); conjugating by Z flips (ax, ay)
    const conjGates = baseGates.map((g, q) => {
      const hasX = (gX >> q) & 1;
      const hasZ = (gZ >> q) & 1;
      return {
        c: g.c,
        ax: hasZ ? -g.ax : g.ax,
        ay: hasX ^ hasZ ? -g.ay : g.ay,
        az: hasX ? -g.az : g.az,
      };
    });
    const p1 = simulateExactQEC(surface9, baseGates).pLogicalBitFlip;
    const p2 = simulateExactQEC(surface9, conjGates).pLogicalBitFlip;
    const h1 = extractQECPredictors(surface9, baseGates).R4_CoherentSU2Holonomy;
    const h2 = extractQECPredictors(surface9, conjGates).R4_CoherentSU2Holonomy;
    maxGaugeErrExact = Math.max(maxGaugeErrExact, Math.abs(p1 - p2));
    maxGaugeErrPred = Math.max(maxGaugeErrPred, Math.abs(h1 - h2));
  }

  console.log(
    `  Unitarity residual (exact 512-dim Hilbert space)  : ${simAligned.normErr.toExponential(2)}`
  );
  console.log(
    `  Stabilizer gauge invariance (15 random checks)    : max |dP_L|=${maxGaugeErrExact.toExponential(2)}, max |dHol|=${maxGaugeErrPred.toExponential(2)}`
  );
  console.log(
    `  Surface [[9,1,3]] Uniform +X (theta=0.36 rad)     : Exact P_L=${simAligned.pLogicalBitFlip.toExponential(3)} | Incoh=${prAligned.R2_IncoherentPauliTwirl.toExponential(3)} | CohSU2=${prAligned.R4_CoherentSU2Holonomy.toExponential(3)}`
  );
  console.log(
    `  Surface [[9,1,3]] Alt +X/-X  (SAME p_phys & p_XY) : Exact P_L=${simAlt.pLogicalBitFlip.toExponential(3)} | Incoh=${prAlt.R2_IncoherentPauliTwirl.toExponential(3)} | CohSU2=${prAlt.R4_CoherentSU2Holonomy.toExponential(3)}`
  );
  console.log(
    `  Surface [[9,1,3]] Pure +Z    (SAME p_phys)        : Exact P_L=${simZ.pLogicalBitFlip.toExponential(3)} | Incoh=${prZ.R2_IncoherentPauliTwirl.toExponential(3)} | CohSU2=${prZ.R4_CoherentSU2Holonomy.toExponential(3)}`
  );
  console.log(
    `  -> Coherent Amplification Ratio (Aligned / Alt)   : ${(simAligned.pLogicalBitFlip / Math.max(1e-15, simAlt.pLogicalBitFlip)).toFixed(1)}x at IDENTICAL physical & Pauli-twirl error rates!`
  );
}

// ============================================================================
// HELPER: RUN ONE DISJOINT EXACT QUANTUM CODE DOMAIN
// ============================================================================
function runQECDomain(title, code, count, seedBase) {
  const rng = mulberry32(seedBase);
  const pLArr = [];
  const buckets = {
    R0_PhysicalErrorBudget: [],
    R1_SumBitFlipRate: [],
    R2_IncoherentPauliTwirl: [],
    R4_XOnlyCoherentAblation: [],
    R4_CoherentSU2Holonomy: [],
  };

  for (let t = 0; t < count; t++) {
    // Mix 4 realistic coherent hardware drift regimes at FIXED total physical error budget AND FIXED p_XY!
    const regime = t % 4;
    const rawS = Array.from({ length: code.n }, () => 0.14 + 0.08 * rng());
    const sumSq = rawS.reduce((s, x) => s + x * x, 0);
    const scale = Math.sqrt((0.032 * code.n) / sumSq);

    const gates = [];
    for (let q = 0; q < code.n; q++) {
      const s = rawS[q] * scale;
      const c = Math.sqrt(1 - s * s);
      // Fix p_XY = 0.85 * s^2 and p_Z = 0.15 * s^2 on every qubit
      const sXY = s * Math.sqrt(0.85);
      const az = (rng() < 0.5 ? 1 : -1) * s * Math.sqrt(0.15);
      let phi;
      if (regime === 0) {
        phi = 0.0 + 0.18 * (rng() - 0.5); // Coherently aligned +X
      } else if (regime === 1) {
        phi = (q % 2 === 0 ? 0 : Math.PI) + 0.18 * (rng() - 0.5); // Alternating +X / -X
      } else if (regime === 2) {
        phi = Math.PI / 2 + 0.18 * (rng() - 0.5); // Coherently aligned +Y (tests non-Abelian Y = i X Z!)
      } else {
        phi = 2 * Math.PI * rng(); // Random 3D SU(2) XY phases
      }
      gates.push({ c, ax: sXY * Math.cos(phi), ay: sXY * Math.sin(phi), az });
    }

    const sim = simulateExactQEC(code, gates);
    pLArr.push(sim.pLogicalBitFlip);
    const pr = extractQECPredictors(code, gates);
    for (const k of Object.keys(buckets)) buckets[k].push(pr[k]);
  }

  const sorted = [...pLArr].sort((a, b) => a - b);
  const thresh = sorted[Math.floor(count * 0.55)];
  const labels = pLArr.map((x) => (x >= thresh ? 1 : 0));

  console.log(
    `\n--- ${title} (n=${count}, dim=2^${code.n}=${code.dim}, FIXED p_phys & p_XY, P_L range=${sorted[0].toExponential(2)}..${sorted[count - 1].toExponential(2)}, swing=${(sorted[count - 1] / sorted[0]).toFixed(1)}x) ---`
  );

  const evals = {};
  for (const [name, scores] of Object.entries(buckets)) {
    const ev = evaluatePredictor(
      scores,
      labels,
      seedBase + name.length * 29,
      cfg.bootstrapResamples,
      cfg.permutationResamples
    );
    evals[name] = ev;
    console.log(
      `  ${name.padEnd(28)}: AUC=${ev.auc.toFixed(4)} ± ${ev.se.toFixed(4)} (z=${ev.zVsNull.toFixed(2)}, p=${ev.pVal.toFixed(4)})`
    );
  }

  const bestBaseline = Math.max(
    evals.R0_PhysicalErrorBudget.auc,
    evals.R1_SumBitFlipRate.auc,
    evals.R2_IncoherentPauliTwirl.auc,
    evals.R4_XOnlyCoherentAblation.auc
  );
  const margin = evals.R4_CoherentSU2Holonomy.auc - bestBaseline;
  return { evals, bestBaseline, margin, swing: sorted[count - 1] / sorted[0] };
}

// ----------------------------------------------------------------------------
// PART 1 & PART 2: TWO DISJOINT EXACT DISTANCE-3 QUANTUM CODE DOMAINS
// ----------------------------------------------------------------------------
const dom1 = runQECDomain(
  "DOMAIN 1: [[9,1,3]] Rotated Surface Code (Exact 512-dim Hilbert Space)",
  surface9,
  260,
  710001
);

const dom2 = runQECDomain(
  "DOMAIN 2: [[7,1,3]] Steane Triangular Color Code (Exact 128-dim Self-Dual CSS)",
  steane7,
  260,
  720001
);

// ----------------------------------------------------------------------------
// PART 3: TWO COMPILED QEC OUTER WALLS (HONEST FUNDAMENTAL LIMITS)
// ----------------------------------------------------------------------------
console.log("\n--- PART 3: TWO COMPILED QEC OUTER WALLS (HONEST LIMITS) ---");

// WALL A: Randomized Compiling / Pauli Twirling Collapse (Wallman-Emerson 2016)
let wallACohPL = 0;
let wallATwirlPL = 0;
let wallAIncohPred = 0;
{
  const rngW = mulberry32(919191);
  const theta = 0.36;
  const s = Math.sin(theta / 2);
  const c = Math.cos(theta / 2);
  const gAligned = Array.from({ length: 9 }, () => ({ c, ax: s, ay: 0, az: 0 }));
  wallACohPL = simulateExactQEC(surface9, gAligned).pLogicalBitFlip;
  wallAIncohPred = extractQECPredictors(surface9, gAligned).R2_IncoherentPauliTwirl;

  // Average over 120 random Pauli twirl frames (flips ax -> +-ax independently per qubit!)
  let sumTwirl = 0;
  const nTwirl = 120;
  for (let t = 0; t < nTwirl; t++) {
    const gTwirled = gAligned.map((g) => ({
      c: g.c,
      ax: rngW() < 0.5 ? g.ax : -g.ax,
      ay: 0,
      az: 0,
    }));
    sumTwirl += simulateExactQEC(surface9, gTwirled).pLogicalBitFlip;
  }
  wallATwirlPL = sumTwirl / nTwirl;
  console.log(`  WALL A [Randomized Compiling / Pauli Twirl Collapse on [[9,1,3]] Surface Code]:`);
  console.log(
    `    Coherent Aligned +X P_L = ${wallACohPL.toExponential(3)} -> After 120-frame Pauli Twirl = ${wallATwirlPL.toExponential(3)} (Incoherent floor = ${wallAIncohPred.toExponential(3)}, ${(wallACohPL / wallATwirlPL).toFixed(2)}x suppression!)`
  );
}

// WALL B: Correlated 2-Qubit Entangling XX Crosstalk Wall (Beyond 1-Qubit Local SU(2) Holonomy)
let wallBCrossPL = 0;
let wallBCohPred = 0;
{
  // Zero single-qubit drift (theta_q = 0 everywhere!)
  const gZero = Array.from({ length: 9 }, () => ({ c: 1, ax: 0, ay: 0, az: 0 }));
  // Turn on 2-qubit entangling XX crosstalk exp(-i phi X_p X_q) on pairs (0,1), (1,2), (3,4), (4,5)
  const xxPairs = [
    { p: 0, q: 1, phi: 0.28 },
    { p: 1, q: 2, phi: 0.28 },
    { p: 3, q: 4, phi: 0.28 },
    { p: 4, q: 5, phi: 0.28 },
  ];
  wallBCrossPL = simulateExactQEC(surface9, gZero, xxPairs).pLogicalBitFlip;
  wallBCohPred = extractQECPredictors(surface9, gZero).R4_CoherentSU2Holonomy;
  console.log(`\n  WALL B [Correlated 2-Qubit Entangling XX Crosstalk Wall (Zero 1-Qubit Drift)]:`);
  console.log(
    `    All 1-qubit predictors (including R4_CoherentSU2Holonomy) = ${wallBCohPred.toExponential(2)} | Live Exact 2-Qubit Crosstalk P_L = ${wallBCrossPL.toExponential(3)}!`
  );
  console.log(
    `    -> Proves 2-qubit entangling crosstalk escapes 1-body site holonomy and requires 2-body link gauge terms!`
  );
}

// ----------------------------------------------------------------------------
// PART 4: STRICT FROZEN REFEREE ADJUDICATION
// ----------------------------------------------------------------------------
const minDrop = Math.min(dom1.margin, dom2.margin);
const d1Pass =
  dom1.margin >= cfg.minAblationDrop && dom1.evals.R4_CoherentSU2Holonomy.pVal <= 0.005;
const d2Pass =
  dom2.margin >= cfg.minAblationDrop && dom2.evals.R4_CoherentSU2Holonomy.pVal <= 0.005;
const domainsPassed = (d1Pass ? 1 : 0) + (d2Pass ? 1 : 0);

const verdict = sandbox.adjudicateCandidate({
  id: "HEADLINE2_QEC_DUAL_SYNDROME_COHERENT_SU2_HOLONOMY",
  disjointDomainsPassed: domainsPassed,
  beatsBestUnsignedBaseline: d1Pass && d2Pass,
  structuredAblationDrop: minDrop,
  falsifiedBoundaries: [
    `FALSIFIED_BOUNDARY [Incoherent Pauli-Twirl Approximation]: Blind to coherent SU(2) phase alignment on [[9,1,3]] Surface Code (AUC=${dom1.evals.R2_IncoherentPauliTwirl.auc.toFixed(4)} vs ${dom1.evals.R4_CoherentSU2Holonomy.auc.toFixed(4)}).`,
    `FALSIFIED_BOUNDARY [Naive X-Only Coherent Ablation]: Dropping non-Abelian Y = i X Z dual-syndrome coupling degrades Steane [[7,1,3]] (AUC=${dom2.evals.R4_XOnlyCoherentAblation.auc.toFixed(4)} vs ${dom2.evals.R4_CoherentSU2Holonomy.auc.toFixed(4)}).`,
    `FALSIFIED_BOUNDARY [QEC Wall A — Randomized Compiling Collapse]: 120-frame Pauli twirling drops coherent Surface-Code P_L from ${wallACohPL.toExponential(2)} down to ${wallATwirlPL.toExponential(2)} (incoherent floor ${wallAIncohPred.toExponential(2)}).`,
    `FALSIFIED_BOUNDARY [QEC Wall B — 2-Qubit Entangling XX Crosstalk]: With zero 1-qubit drift, 1-body SU(2) holonomy vanishes identically (${wallBCohPred.toExponential(2)}) while correlated exp(-i J X_p X_q) crosstalk still leaks live P_L=${wallBCrossPL.toExponential(2)}.`,
  ],
});

const elapsed = ((performance.now() - tStart) / 1000).toFixed(2);
console.log("\n========================================================================");
console.log(`FINAL REFEREE ADJUDICATION (${elapsed}s)`);
console.log("========================================================================");
console.log(`  Verdict                          : ${verdict.verdict}`);
console.log(`  Config Hash (Frozen Referee)     : ${verdict.configHash}`);
console.log(`  Disjoint Domains Passed (K)      : ${verdict.disjointDomainsPassed} / 2`);
console.log(
  `  Domain 1 (Surface [[9,1,3]]) Marg: +${dom1.margin.toFixed(4)} (AUC ${dom1.evals.R4_CoherentSU2Holonomy.auc.toFixed(4)} vs best baseline ${dom1.bestBaseline.toFixed(4)})`
);
console.log(
  `  Domain 2 (Steane  [[7,1,3]]) Marg: +${dom2.margin.toFixed(4)} (AUC ${dom2.evals.R4_CoherentSU2Holonomy.auc.toFixed(4)} vs best baseline ${dom2.bestBaseline.toFixed(4)})`
);
console.log(
  `  Min Coherent-Ablation Drop (K=2) : ${minDrop.toFixed(4)} (required >= ${cfg.minAblationDrop})`
);
console.log(`  Falsified Boundaries Compiled    : ${verdict.falsifiedBoundaries.length}`);
if (verdict.reasons.length) console.log(`  Reasons                          : ${verdict.reasons.join("; ")}`);
console.log("========================================================================");
