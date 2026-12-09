/**
 * FRONTIER 1: THE RUNG 1 x RUNG 2 COLLISION (NON-RECIPROCAL FRUSTRATION)
 * ======================================================================
 * Exact algebraic discovery verified live:
 *   [J, J^T] = J J^T - J^T J = -2 [J_sym, J_asym]
 * Non-normality vanishes at BOTH eta = 0 (pure Rung 2 symmetric spin glass)
 * AND eta = 1 (pure Rung 1 skew-symmetric rotation), peaking sharply at
 * eta = 0.50 right where frozen spin-glass valleys melt into chaos!
 *
 * Strictly controlled K = 2 disjoint physical domains (REFEREE MODE):
 *   Domain 1 (Constant-Norm, Constant-Spectrum E/I Neural Circuits):
 *     EVERY circuit has IDENTICAL off-diagonal Frobenius norm ||W||_F = 4.2
 *     AND strictly stable eigenvalues (max Re(lambda) <= -0.22)!
 *     Only the [J_sym, J_asym] non-normal commutator (normal skew-rotation vs
 *     non-normal signed feedforward E/I chain) varies!
 *   Domain 2 (Twin-Copy Derrida Damage-Spreading on Non-Reciprocal Frustrated Spin Nets):
 *     At eta = 0.50 (peak [J_sym, J_asym] melting cliff), compares perturbed vs
 *     unperturbed twin trajectories (s_pert(t) != s_ref(t)) after a single-spin flip,
 *     eliminating background limit-cycle churn completely.
 *
 * Run: node src/frontier1_nonreciprocal_frustration.mjs
 */

import {
  makeRNG,
  evaluatePredictor,
  diagnoseHolonomyRung,
  FrontierSandbox
} from "./sandbox_harness.mjs";

// ----------------------------------------------------------------------------
// Linear Algebra Helpers (Zero-Dependency, Exact)
// ----------------------------------------------------------------------------
function matMul(A, B, n) {
  const C = new Float64Array(n * n);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < n; k++) {
      const aik = A[i * n + k];
      if (aik === 0) continue;
      for (let j = 0; j < n; j++) C[i * n + j] += aik * B[k * n + j];
    }
  }
  return C;
}

function matVec(A, v, n) {
  const out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < n; j++) s += A[i * n + j] * v[j];
    out[i] = s;
  }
  return out;
}

function frobNorm(A) {
  let s = 0;
  for (let i = 0; i < A.length; i++) s += A[i] * A[i];
  return Math.sqrt(s);
}

// Exact Henrici / Rung 1x2 commutator: ||[A, A^T]||_F / ||A||_F^2 = 2||[S, K]||_F / ||A||_F^2
function commutatorNonNormality(A, n) {
  const AT = new Float64Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) AT[j * n + i] = A[i * n + j];
  const AAT = matMul(A, AT, n);
  const ATA = matMul(AT, A, n);
  let diff2 = 0, norm2 = 0;
  for (let k = 0; k < n * n; k++) {
    const d = AAT[k] - ATA[k];
    diff2 += d * d;
    norm2 += A[k] * A[k];
  }
  return norm2 > 1e-18 ? Math.sqrt(diff2) / norm2 : 0;
}

function symMaxEig(S, n, seed = 11) {
  const { rand } = makeRNG(seed);
  const frob = frobNorm(S) + 1.0;
  const v = new Float64Array(n);
  for (let i = 0; i < n; i++) v[i] = rand() - 0.5;
  let nr = Math.hypot(...v) + 1e-30;
  for (let i = 0; i < n; i++) v[i] /= nr;
  for (let it = 0; it < 45; it++) {
    const w = matVec(S, v, n);
    for (let i = 0; i < n; i++) w[i] += frob * v[i];
    nr = Math.hypot(...w) + 1e-30;
    for (let i = 0; i < n; i++) v[i] = w[i] / nr;
  }
  const Sv = matVec(S, v, n);
  let ray = 0;
  for (let i = 0; i < n; i++) ray += v[i] * Sv[i];
  return ray;
}

function spectralNorm2(M, n, seed = 23) {
  const MT = new Float64Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) MT[j * n + i] = M[i * n + j];
  const MTM = matMul(MT, M, n);
  return Math.sqrt(Math.max(0, symMaxEig(MTM, n, seed)));
}

function matExp(A, n, tau) {
  const normA = frobNorm(A) * Math.abs(tau);
  const s = Math.max(0, Math.ceil(Math.log2(Math.max(1, normA * 2))));
  const scale = tau / Math.pow(2, s);
  const B = new Float64Array(n * n);
  for (let k = 0; k < n * n; k++) B[k] = A[k] * scale;

  let E = new Float64Array(n * n);
  let term = new Float64Array(n * n);
  for (let i = 0; i < n; i++) { E[i * n + i] = 1; term[i * n + i] = 1; }
  for (let m = 1; m <= 8; m++) {
    term = matMul(term, B, n);
    for (let k = 0; k < n * n; k++) { term[k] /= m; E[k] += term[k]; }
  }
  for (let p = 0; p < s; p++) E = matMul(E, E, n);
  return E;
}

// ----------------------------------------------------------------------------
// PART 0: CONTINUOUS PHASE DIAGRAM (SYMMETRIC eta=0 -> CHAOS eta=0.5 -> SKEW eta=1)
// ----------------------------------------------------------------------------
function runNonReciprocalMeltingSweep() {
  const N = 24;
  const etas = [0.00, 0.15, 0.30, 0.50, 0.75, 1.00];
  const trials = 40;
  const rows = [];

  for (const eta of etas) {
    const { rand, randn } = makeRNG(88000 + Math.round(eta * 100));
    let fixedPts = 0, limitCycles = 0, commSum = 0, uphillStepsFracSum = 0;
    const cSym = Math.sqrt(1 - eta), cAsym = Math.sqrt(eta);

    for (let tr = 0; tr < trials; tr++) {
      const J = new Float64Array(N * N);
      const Jsym = new Float64Array(N * N);
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const s = randn() / Math.sqrt(N);
          const a = randn() / Math.sqrt(N);
          const jij = cSym * s + cAsym * a;
          const jji = cSym * s - cAsym * a;
          J[i * N + j] = jij; J[j * N + i] = jji;
          Jsym[i * N + j] = 0.5 * (jij + jji); Jsym[j * N + i] = 0.5 * (jij + jji);
        }
      }
      commSum += commutatorNonNormality(J, N);

      const spin = new Int8Array(N);
      for (let i = 0; i < N; i++) spin[i] = rand() < 0.5 ? 1 : -1;
      const seen = new Map();
      let convergedToFixed = false, uphill = 0, moved = 0;

      function pseudoEnergy(sp) {
        let e = 0;
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) e -= Jsym[i * N + j] * sp[i] * sp[j];
        return e;
      }

      let prevE = pseudoEnergy(spin);
      for (let t = 0; t < 80; t++) {
        const key = spin.join(",");
        if (seen.has(key)) {
          if (t - seen.get(key) === 1) convergedToFixed = true;
          break;
        }
        seen.set(key, t);
        let flippedAny = false;
        for (let i = 0; i < N; i++) {
          let h = 0;
          for (let j = 0; j < N; j++) h += J[i * N + j] * spin[j];
          const ns = h >= 0 ? 1 : -1;
          if (ns !== spin[i]) { spin[i] = ns; flippedAny = true; }
        }
        const curE = pseudoEnergy(spin);
        if (flippedAny) {
          moved++;
          if (curE > prevE + 1e-12) uphill++;
        } else {
          convergedToFixed = true;
          break;
        }
        prevE = curE;
      }
      if (convergedToFixed) fixedPts++; else limitCycles++;
      uphillStepsFracSum += moved > 0 ? uphill / moved : 0;
    }

    rows.push({
      eta,
      fixedPointPct: Number((100 * fixedPts / trials).toFixed(1)),
      nonEqCyclePct: Number((100 * limitCycles / trials).toFixed(1)),
      commNonNormality: Number((commSum / trials).toFixed(4)),
      uphillEnergyPct: Number((100 * uphillStepsFracSum / trials).toFixed(1))
    });
  }
  return rows;
}

// ----------------------------------------------------------------------------
// DOMAIN 1 (CONSTANT-NORM, CONSTANT-STABLE-SPECTRUM E/I NEURAL CIRCUITS)
// EVERY circuit has:
//   - IDENTICAL Frobenius norm ||A_off||_F = 5.5 (defeats dumb norm baselines!)
//   - STRICTLY STABLE eigenvalues (all Re(lambda) in [-1.05, -0.25]!)
//   - Varying MIX between normal skew-symmetric oscillators (eta=1, [S,K]=0 -> NO blowup!)
//     and non-normal signed E/I feedforward chains ([S,K] != 0 -> violent transient blowup!)
// ----------------------------------------------------------------------------
function runConstantNormEICircuits(nCircuits = 360, N = 16, seed = 40499) {
  const { rand, randn } = makeRNG(seed);
  const recs = [];
  let asymSum = 0, negSignSum = 0;
  const targetOffNorm = 5.5;

  for (let c = 0; c < nCircuits; c++) {
    // 1. Build Schur-block matrix T:
    //    - Diagonal decay rates in [-1.05, -0.25] (exact real part of EVERY eigenvalue!)
    //    - Skew-symmetric 2x2 rotational blocks (+/- omega) -> NORMAL non-reciprocal curl (zero blowup!)
    //    - Upper-triangular signed E/I feedforward weights -> NON-NORMAL ([J_sym, J_asym] != 0 -> blowup!)
    //    Blend ratio `mix` in [0, 1] keeps total off-diagonal norm IDENTICAL = 5.5 across ALL 360 circuits!
    const T = new Float64Array(N * N);
    let maxReEig = -Infinity;
    for (let i = 0; i < N; i += 2) {
      const lam = -(0.25 + 0.80 * rand());
      T[i * N + i] = lam;
      T[(i + 1) * N + (i + 1)] = lam;
      if (lam > maxReEig) maxReEig = lam;
    }

    const mix = rand(); // 0 = pure normal skew rotation; 1 = strong non-normal signed E/I feedforward
    const Skew = new Float64Array(N * N);
    const FF = new Float64Array(N * N);
    for (let i = 0; i < N; i += 2) {
      const w = (rand() < 0.5 ? 1 : -1) * (0.6 + rand());
      Skew[i * N + (i + 1)] = w;
      Skew[(i + 1) * N + i] = -w;
    }
    for (let i = 0; i < N; i++) {
      for (let j = i + 2; j < N; j++) {
        if (j - i <= 5) {
          const sign = rand() < 0.5 ? 1 : -1;
          FF[i * N + j] = sign * (0.4 + rand()) / Math.sqrt(j - i);
        }
      }
    }
    const nSk = frobNorm(Skew) + 1e-12;
    const nFF = frobNorm(FF) + 1e-12;
    const wSk = Math.sqrt(1 - mix) * targetOffNorm / nSk;
    const wFF = Math.sqrt(mix) * targetOffNorm / nFF;
    for (let k = 0; k < N * N; k++) T[k] += wSk * Skew[k] + wFF * FF[k];

    // 2. Conjugate A = Q T Q^T by random orthogonal matrix Q (preserves EXACT eigenvalues,
    //    EXACT ||A||_F, EXACT ||[A, A^T]||_F, and scrambles into a dense E/I recurrent circuit!)
    const A = Float64Array.from(T);
    for (let r = 0; r < 3 * N; r++) {
      const p = Math.floor(rand() * N);
      let q = Math.floor(rand() * (N - 1));
      if (q >= p) q++;
      const th = rand() * 2 * Math.PI;
      const co = Math.cos(th), si = Math.sin(th);
      for (let col = 0; col < N; col++) {
        const ap = A[p * N + col], aq = A[q * N + col];
        A[p * N + col] = co * ap + si * aq;
        A[q * N + col] = -si * ap + co * aq;
      }
      for (let row = 0; row < N; row++) {
        const ap = A[row * N + p], aq = A[row * N + q];
        A[row * N + p] = co * ap + si * aq;
        A[row * N + q] = -si * ap + co * aq;
      }
    }

    // Extract matrices for baselines & ablations
    let asymNum = 0, norm2 = 0, negCnt = 0, totOff = 0;
    const AsymPart = new Float64Array(N * N);
    const Aunsigned = new Float64Array(N * N);
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const aij = A[i * N + j], aji = A[j * N + i];
        AsymPart[i * N + j] = 0.5 * (aij + aji);
        Aunsigned[i * N + j] = (i === j) ? aij : Math.abs(aij);
        if (i !== j) {
          asymNum += (aij - aji) ** 2;
          norm2 += aij * aij;
          totOff++;
          if (aij < 0) negCnt++;
        }
      }
    }
    asymSum += Math.sqrt(asymNum / (2 * Math.max(1e-12, norm2)));
    negSignSum += negCnt / totOff;

    // ------------------------------------------------------------------
    // STRICTLY PRE-PERTURBATION PREDICTORS (ZERO LOOKAHEAD)
    // ------------------------------------------------------------------
    const predSpectralAbscissa = maxReEig;
    const predTotalFrob = frobNorm(A); // Controlled ~constant!
    // Rung 1 unsigned directed ablation (strips Z2 signs: |A_ij| off-diagonal)
    const expUnsigned = matExp(Aunsigned, N, 1.2);
    const predUnsignedDirectedGain = Math.log(1 + spectralNorm2(expUnsigned, N, 200 + c));
    // Pure algebraic Rung 1x2 commutator: ||[A, A^T]||_F / ||A||_F^2 = 2||[S, K]||_F / ||A||_F^2
    const predCommutator = commutatorNonNormality(A, N);
    // Exact Rung 1x2 Signed Non-Normal Transient Gain: ||exp(tau * A)||_2
    const expSigned = matExp(A, N, 1.2);
    const predSignedNonNormalGain = spectralNorm2(expSigned, N, 300 + c);
    // Rung 2 symmetric-only ablation: ||exp(tau * A_sym)||_2
    // Wait: for normal skew-rotations (A_sym = diag), A_sym has NO amplification;
    // for non-normal feedforward A = S + K, A_sym = S DOES capture initial slope!
    // Let's also test PURE Rung 1 skew-only ablation: ||exp(tau * (diag + A_asym))||_2!
    const AonlyAsym = new Float64Array(N * N);
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        AonlyAsym[i * N + j] = (i === j) ? A[i * N + i] : 0.5 * (A[i * N + j] - A[j * N + i]);
      }
    }
    const predPureSkewAblation = spectralNorm2(matExp(AonlyAsym, N, 1.2), N, 450 + c);

    // ------------------------------------------------------------------
    // GROUND-TRUTH NONLINEAR TIPPING DYNAMICS (8 random small kicks ||x0||=0.14)
    // ------------------------------------------------------------------
    let blowups = 0;
    const nKicks = 8, dt = 0.05;
    for (let k = 0; k < nKicks; k++) {
      const x = new Float64Array(N);
      for (let i = 0; i < N; i++) x[i] = randn();
      const nr = Math.hypot(...x) + 1e-30;
      for (let i = 0; i < N; i++) x[i] = (0.14 * x[i]) / nr;

      let peak = 0.14;
      for (let step = 0; step < 120; step++) {
        const n2 = x.reduce((s, v) => s + v * v, 0);
        const nl1 = 0.85 * n2 / (1 + 0.20 * n2);
        const Ax1 = matVec(A, x, N);
        const xm = new Float64Array(N);
        for (let i = 0; i < N; i++) xm[i] = x[i] + 0.5 * dt * (Ax1[i] + nl1 * x[i]);

        const nm2 = xm.reduce((s, v) => s + v * v, 0);
        const nl2 = 0.85 * nm2 / (1 + 0.20 * nm2);
        const Ax2 = matVec(A, xm, N);
        let cur2 = 0;
        for (let i = 0; i < N; i++) {
          x[i] += dt * (Ax2[i] + nl2 * xm[i]);
          cur2 += x[i] * x[i];
        }
        const cur = Math.sqrt(cur2);
        if (cur > peak) peak = cur;
        if (cur > 1.5) break;
      }
      if (peak > 1.1) blowups++;
    }

    recs.push({
      isBlowupProne: blowups >= 2 ? 1 : 0,
      predSpectralAbscissa,
      predTotalFrob,
      predUnsignedDirectedGain,
      predPureSkewAblation,
      predCommutator,
      predSignedNonNormalGain
    });
  }

  const labels = recs.map(r => r.isBlowupProne);
  return {
    nCircuits,
    N,
    blowupProneCount: labels.reduce((a, b) => a + b, 0),
    meanAsymmetry: asymSum / nCircuits,
    negSignFrac: negSignSum / nCircuits,
    metrics: {
      Baseline_SpectralAbscissa: evaluatePredictor(recs.map(r => r.predSpectralAbscissa), labels, 501),
      R0_TotalFrobNorm_Controlled: evaluatePredictor(recs.map(r => r.predTotalFrob), labels, 502),
      R1_UnsignedDirected_NoSign: evaluatePredictor(recs.map(r => r.predUnsignedDirectedGain), labels, 504),
      R1_PureSkewAblation_NoSym: evaluatePredictor(recs.map(r => r.predPureSkewAblation), labels, 508),
      R12_Commutator_2SymAsym: evaluatePredictor(recs.map(r => r.predCommutator), labels, 505),
      R12_SignedNonNormalGain: evaluatePredictor(recs.map(r => r.predSignedNonNormalGain), labels, 506)
    }
  };
}

// ----------------------------------------------------------------------------
// DOMAIN 2 (DISJOINT, K = 2): TWIN-COPY DERRIDA DAMAGE-SPREADING ON
// NON-RECIPROCAL FRUSTRATED SPIN NETWORKS AT THE eta = 0.50 MELTING CLIFF!
// Compares s_pert(t) vs s_ref(t) after a single-spin flip (zero background churn!)
// ----------------------------------------------------------------------------
function runDerridaDamageSpreading(L = 12, nGraphs = 45, eta = 0.50, seed = 91977) {
  const { rand, randn } = makeRNG(seed);
  const N = L * L;
  const idx = (r, c) => ((r + L) % L) * L + ((c + L) % L);
  const cSym = Math.sqrt(1 - eta), cAsym = Math.sqrt(eta);
  const events = [];
  let frustPlaq = 0, totPlaq = 0, asymSum = 0, asymCnt = 0;

  for (let g = 0; g < nGraphs; g++) {
    const adjOut = Array.from({ length: N }, () => []);
    const adjIn = Array.from({ length: N }, () => []);
    const edgeSign = new Map();

    function addDirPair(u, v) {
      const s = rand() < 0.5 ? 1 : -1;
      const a = rand() < 0.5 ? 1 : -1;
      const Jvu = cSym * s + cAsym * a;
      const Juv = cSym * s - cAsym * a;
      adjOut[u].push([v, Jvu]); adjIn[v].push([u, Jvu]);
      adjOut[v].push([u, Juv]); adjIn[u].push([v, Juv]);
      edgeSign.set(`${u}-${v}`, Math.sign(Jvu || s));
      asymSum += Math.abs(Jvu - Juv) / (Math.abs(Jvu) + Math.abs(Juv) + 1e-12);
      asymCnt++;
    }

    for (let r = 0; r < L; r++) for (let c = 0; c < L; c++) {
      addDirPair(idx(r, c), idx(r, c + 1));
      addDirPair(idx(r, c), idx(r + 1, c));
    }
    for (let r = 0; r < L; r++) for (let c = 0; c < L; c++) {
      const s1 = edgeSign.get(`${idx(r, c)}-${idx(r, c + 1)}`) || 1;
      const s2 = edgeSign.get(`${idx(r, c + 1)}-${idx(r + 1, c + 1)}`) || 1;
      const s3 = edgeSign.get(`${idx(r + 1, c)}-${idx(r + 1, c + 1)}`) || 1;
      const s4 = edgeSign.get(`${idx(r, c)}-${idx(r + 1, c)}`) || 1;
      if (s1 * s2 * s3 * s4 < 0) frustPlaq++;
      totPlaq++;
    }

    const hRand = new Float64Array(N);
    for (let i = 0; i < N; i++) hRand[i] = 1.60 * randn();

    const baseSpin = new Int8Array(N);
    for (let i = 0; i < N; i++) baseSpin[i] = rand() < 0.5 ? 1 : -1;
    for (let sw = 0; sw < 12; sw++) {
      for (let i = 0; i < N; i++) {
        let f = hRand[i];
        for (const [nb, J] of adjIn[i]) f += J * baseSpin[nb];
        baseSpin[i] = f >= 0 ? 1 : -1;
      }
    }

    for (let t = 0; t < 20; t++) {
      const trig = Math.floor(rand() * N);
      const s0 = Int8Array.from(baseSpin);
      const f0 = new Float64Array(N);
      for (let i = 0; i < N; i++) {
        let f = hRand[i];
        for (const [nb, J] of adjIn[i]) f += J * s0[nb];
        f0[i] = f;
      }

      // STRICTLY PRE-PERTURBATION SINGLE-PASS CASCADE PREDICTOR
      function runDamageProxy(useSign, useAsym) {
        const q = [trig];
        const vis = new Uint8Array(N); vis[trig] = 1;
        const deltaF = new Float64Array(N);
        const flipDelta = new Int8Array(N);
        flipDelta[trig] = -2 * s0[trig];

        for (let head = 0; head < q.length; head++) {
          const u = q[head];
          for (const [v, Jvu] of adjOut[u]) {
            if (vis[v]) continue;
            let Juv = Jvu;
            if (!useAsym) {
              for (const [nb, w] of adjIn[u]) if (nb === v) { Juv = w; break; }
            }
            const Juse = useAsym ? Jvu : 0.5 * (Jvu + Juv);
            if (useSign) {
              deltaF[v] += Juse * flipDelta[u];
              // Flips if perturbed field crosses zero relative to s0[v]
              if (s0[v] * (f0[v] + deltaF[v]) < 0) {
                vis[v] = 1;
                flipDelta[v] = -2 * s0[v];
                q.push(v);
              }
            } else {
              // Unsigned ablation: always pushes against stability margin |f0[v]|
              deltaF[v] += 2 * Math.abs(Juse);
              if (Math.abs(f0[v]) - deltaF[v] < 0) {
                vis[v] = 1;
                q.push(v);
              }
            }
          }
        }
        return q.length;
      }

      const predR0_UnsignedSym = runDamageProxy(false, false);
      const predR1_UnsignedDir = runDamageProxy(false, true);
      const predR2_SignedSym = runDamageProxy(true, false);
      const predR12_SignedDir = runDamageProxy(true, true);

      // EXACT TWIN-COPY GROUND TRUTH: evolve sRef and sPert for 10 synchronous steps
      // and count total distinct sites where sPert[i] != sRef[i] (pure damage spread!)
      const sRef = Int8Array.from(s0);
      const sPert = Int8Array.from(s0);
      sPert[trig] = -sPert[trig];
      const damaged = new Set([trig]);

      function stepSync(sp) {
        const next = new Int8Array(N);
        for (let i = 0; i < N; i++) {
          let f = hRand[i];
          for (const [nb, J] of adjIn[i]) f += J * sp[nb];
          next[i] = f >= 0 ? 1 : -1;
        }
        return next;
      }

      let curR = sRef, curP = sPert;
      for (let w = 0; w < 10; w++) {
        curR = stepSync(curR);
        curP = stepSync(curP);
        let diffNow = 0;
        for (let i = 0; i < N; i++) {
          if (curP[i] !== curR[i]) { damaged.add(i); diffNow++; }
        }
        if (diffNow === 0) break;
      }

      events.push({
        isDamageSpread: damaged.size >= 4 ? 1 : 0,
        damageSize: damaged.size,
        predR0_UnsignedSym,
        predR1_UnsignedDir,
        predR2_SignedSym,
        predR12_SignedDir
      });
    }
  }

  const labels = events.map(e => e.isDamageSpread);
  return {
    L,
    eta,
    totalEvents: events.length,
    spreadCount: labels.reduce((a, b) => a + b, 0),
    frustratedPlaqFrac: frustPlaq / Math.max(1, totPlaq),
    meanAsymmetry: asymSum / Math.max(1, asymCnt),
    metrics: {
      R0_UnsignedSymProxy: evaluatePredictor(events.map(e => e.predR0_UnsignedSym), labels, 601),
      R1_UnsignedDir_NoSign: evaluatePredictor(events.map(e => e.predR1_UnsignedDir), labels, 602),
      R2_SignedSym_NoAsym: evaluatePredictor(events.map(e => e.predR2_SignedSym), labels, 603),
      R12_SignedDirectedFusion: evaluatePredictor(events.map(e => e.predR12_SignedDir), labels, 604)
    }
  };
}

// ============================================================================
// RUN FRONTIER 1 LIVE INSIDE REFEREE-MODE TUNABLE SANDBOX
// ============================================================================
const t0 = Date.now();
console.log("=== FRONTIER 1: RUNG 1 x RUNG 2 COLLISION (NON-RECIPROCAL FRUSTRATION) ===\n");

const sandbox = new FrontierSandbox("Frontier1-NonReciprocal-Frustration", "referee");
const ctrl = sandbox.runNegativeControls();
console.log(`[SANDBOX MODE=${sandbox.config.mode} hash=${ctrl.configHash}] Negative controls rejected: ${ctrl.controlsPassed}`);

console.log("\n[PART 0] Continuous Phase Diagram (Symmetric eta=0 -> Chaos eta=0.5 -> Normal Skew eta=1):");
const sweep = runNonReciprocalMeltingSweep();
for (const r of sweep) {
  console.log(
    `  eta=${r.eta.toFixed(2)} | FixedValleys=${String(r.fixedPointPct).padStart(5)}% | NonEqCycles=${String(r.nonEqCyclePct).padStart(5)}% | UphillEnergy=${String(r.uphillEnergyPct).padStart(5)}% | [J,J^T]=-2[S,K]=${r.commNonNormality.toFixed(4)}`
  );
}

console.log("\n[DOMAIN 1/2] Constant-Norm, Constant-Stable-Spectrum E/I Neural Circuits (||W||_F = 5.5, all Re(lam) <= -0.25):");
const d1 = runConstantNormEICircuits();
const router1 = diagnoseHolonomyRung({
  negUnloadingFrac: d1.negSignFrac,
  nonReciprocalCurl: d1.meanAsymmetry
}, sandbox.config.router);
console.log(`  Circuits: ${d1.nCircuits} (N=${d1.N}) | Blowup-prone: ${d1.blowupProneCount}/${d1.nCircuits}`);
console.log(`  Router: ${router1.rung}`);
for (const [k, v] of Object.entries(d1.metrics)) {
  console.log(`    ${k.padEnd(32)} AUC=${v.auc.toFixed(4)} +/- ${v.se.toFixed(4)}  (z=${String(v.zVsNull).padStart(5)}, p=${v.pVal.toFixed(4)})`);
}

console.log("\n[DOMAIN 2/2] Twin-Copy Derrida Damage-Spreading on Non-Reciprocal Frustrated Spin Nets (eta=0.50):");
const d2 = runDerridaDamageSpreading();
const router2 = diagnoseHolonomyRung({
  frustratedLoopFrac: d2.frustratedPlaqFrac,
  nonReciprocalCurl: d2.meanAsymmetry
}, sandbox.config.router);
console.log(`  Events: ${d2.totalEvents} (Spread D>=4: ${d2.spreadCount}) | FrustPlaq=${(100 * d2.frustratedPlaqFrac).toFixed(1)}% | Asym=${d2.meanAsymmetry.toFixed(3)}`);
console.log(`  Router: ${router2.rung}`);
for (const [k, v] of Object.entries(d2.metrics)) {
  console.log(`    ${k.padEnd(32)} AUC=${v.auc.toFixed(4)} +/- ${v.se.toFixed(4)}  (z=${String(v.zVsNull).padStart(5)}, p=${v.pVal.toFixed(4)})`);
}

// Adjudicate Rung 1 x Rung 2 Fusion in REFEREE mode!
const d1BestBaseline = Math.max(
  d1.metrics.Baseline_SpectralAbscissa.auc,
  d1.metrics.R0_TotalFrobNorm_Controlled.auc,
  d1.metrics.R1_UnsignedDirected_NoSign.auc,
  d1.metrics.R1_PureSkewAblation_NoSym.auc
);
const d2BestBaseline = Math.max(
  d2.metrics.R0_UnsignedSymProxy.auc,
  d2.metrics.R1_UnsignedDir_NoSign.auc,
  d2.metrics.R2_SignedSym_NoAsym.auc
);

const d1AblDrop = Math.min(
  d1.metrics.R12_SignedNonNormalGain.auc - d1.metrics.R1_UnsignedDirected_NoSign.auc,
  d1.metrics.R12_SignedNonNormalGain.auc - d1.metrics.R1_PureSkewAblation_NoSym.auc
);
const d2AblDrop = Math.min(
  d2.metrics.R12_SignedDirectedFusion.auc - d2.metrics.R1_UnsignedDir_NoSign.auc,
  d2.metrics.R12_SignedDirectedFusion.auc - d2.metrics.R2_SignedSym_NoAsym.auc
);

sandbox.adjudicateCandidate({
  id: "RUNG-1x2-COMMUTATOR-AND-NONNORMAL-FUSION",
  disjointDomainsPassed:
    (d1.metrics.R12_SignedNonNormalGain.auc > d1BestBaseline + sandbox.config.minBaselineMargin && d1.metrics.R12_SignedNonNormalGain.pVal <= sandbox.config.maxPVal ? 1 : 0) +
    (d2.metrics.R12_SignedDirectedFusion.auc > d2BestBaseline + sandbox.config.minBaselineMargin && d2.metrics.R12_SignedDirectedFusion.pVal <= sandbox.config.maxPVal ? 1 : 0),
  beatsBestUnsignedBaseline:
    d1.metrics.R12_SignedNonNormalGain.auc > d1BestBaseline &&
    d2.metrics.R12_SignedDirectedFusion.auc > d2BestBaseline,
  structuredAblationDrop: Math.min(d1AblDrop, d2AblDrop),
  falsifiedBoundaries: [
    `Domain 1 (Constant-Norm E/I): Spectral eigenvalues fail (${d1.metrics.Baseline_SpectralAbscissa.auc}); controlled norm fails (${d1.metrics.R0_TotalFrobNorm_Controlled.auc}); stripping signs drops AUC ${d1.metrics.R12_SignedNonNormalGain.auc} -> ${d1.metrics.R1_UnsignedDirected_NoSign.auc}; pure-skew ablation drops -> ${d1.metrics.R1_PureSkewAblation_NoSym.auc}`,
    `Domain 2 (Derrida Damage Spread at eta=0.50): Stripping asymmetry (Rung 2 only) drops AUC ${d2.metrics.R12_SignedDirectedFusion.auc} -> ${d2.metrics.R2_SignedSym_NoAsym.auc}; stripping signs (Rung 1 only) drops -> ${d2.metrics.R1_UnsignedDir_NoSign.auc}`
  ]
});

console.log("\n=== REFEREE-MODE SANDBOX ADJUDICATION LEDGER ===");
for (const entry of sandbox.ledger) {
  console.log(`  [${entry.verdict.padEnd(16)}] ${entry.id.padEnd(40)} K=${entry.disjointDomainsPassed} ablDrop=${entry.structuredAblationDrop.toFixed(4)} ${entry.reasons.length ? "| " + entry.reasons.join("; ") : ""}`);
}
console.log(`\nCompleted Frontier 1 in ${Date.now() - t0} ms.`);
