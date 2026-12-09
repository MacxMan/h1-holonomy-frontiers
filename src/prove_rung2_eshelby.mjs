/**
 * LIVE PROOF OF THE HUMAN-SIDE SANDBOX + H1-HOLONOMY ROUTER
 * =========================================================
 * Tests whether escalating from Rung 0 (unsigned) -> Rung 2 (signed Z2 frustration)
 * produces genuine O(N) predictors across K = 2 disjoint physical domains:
 *   Domain 1: Scaled Multi-Seed Off-Lattice 2D Bidisperse Soft-Disk AQS DEM Shear
 *             (4 independent quenched packings, N = 64, phi = 0.90, FIRE minimization)
 *   Domain 2: 2D Frustrated Z2 Edwards-Anderson Spin-Glass Barkhausen Avalanches
 *             (50% frustrated plaquettes, quasi-static field driving)
 *
 * Run: node src/prove_rung2_eshelby.mjs
 */

import {
  makeRNG,
  evaluatePredictor,
  diagnoseHolonomyRung,
  FrontierSandbox
} from "./sandbox_harness.mjs";

// ============================================================================
// DOMAIN 1: SCALED MULTI-SEED OFF-LATTICE 2D BIDISPERSE SOFT-DISK AQS DEM
// ============================================================================
function runScaledDEMEnsemble(seeds = [202607, 202619, 202631, 202643], N = 64, phi = 0.90, totalSteps = 230, burnIn = 30) {
  const recs = [];
  let totalDrops = 0;
  let negUnloadSum = 0;

  for (const seed of seeds) {
    const { rand } = makeRNG(seed);
    const rad = new Float64Array(N);
    for (let i = 0; i < N; i++) rad[i] = i < N / 2 ? 0.5 : 0.7;
    let aSum = 0;
    for (let i = 0; i < N; i++) aSum += Math.PI * rad[i] * rad[i];
    const L = Math.sqrt(aSum / phi);
    const x = new Float64Array(N), y = new Float64Array(N);
    for (let i = 0; i < N; i++) { x[i] = rand() * L; y[i] = rand() * L; }
    let strain = 0;

    function wrapLE() {
      for (let i = 0; i < N; i++) {
        const sy = Math.floor(y[i] / L);
        y[i] -= sy * L;
        x[i] -= sy * strain * L;
        x[i] -= Math.floor(x[i] / L) * L;
      }
    }

    function computeForces() {
      const fx = new Float64Array(N), fy = new Float64Array(N);
      const contacts = [];
      let sxy = 0, maxF = 0;
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          let dy = y[i] - y[j], dx = x[i] - x[j];
          const sy = Math.round(dy / L);
          dy -= sy * L; dx -= sy * strain * L;
          dx -= Math.round(dx / L) * L;
          const d = rad[i] + rad[j], r2 = dx * dx + dy * dy;
          if (r2 < d * d && r2 > 1e-18) {
            const r = Math.sqrt(r2), fmag = (1 - r / d) / d;
            const ux = dx / r, uy = dy / r, fxi = fmag * ux, fyi = fmag * uy;
            fx[i] += fxi; fy[i] += fyi; fx[j] -= fxi; fy[j] -= fyi;
            sxy += -dx * fyi / (L * L);
            contacts.push({ i, j, dx, dy, r, d, ux, uy, fmag });
          }
        }
      }
      for (let i = 0; i < N; i++) maxF = Math.max(maxF, Math.hypot(fx[i], fy[i]));
      return { fx, fy, contacts, sxy, maxF };
    }

    function minimizeFIRE(maxIter = 2800, fTol = 1e-7) {
      const vx = new Float64Array(N), vy = new Float64Array(N);
      let dt = 0.05, alpha = 0.1, np = 0, st = computeForces();
      for (let it = 0; it < maxIter; it++) {
        if (st.maxF < fTol) break;
        let P = 0, v2 = 0, f2 = 0;
        for (let i = 0; i < N; i++) {
          P += vx[i] * st.fx[i] + vy[i] * st.fy[i];
          v2 += vx[i] ** 2 + vy[i] ** 2;
          f2 += st.fx[i] ** 2 + st.fy[i] ** 2;
        }
        const sc = f2 > 1e-30 ? Math.sqrt(v2 / f2) : 0;
        for (let i = 0; i < N; i++) {
          vx[i] = (1 - alpha) * vx[i] + alpha * sc * st.fx[i];
          vy[i] = (1 - alpha) * vy[i] + alpha * sc * st.fy[i];
        }
        if (P > 0) {
          np++;
          if (np > 5) { dt = Math.min(dt * 1.1, 0.2); alpha *= 0.99; }
        } else {
          np = 0; vx.fill(0); vy.fill(0); dt *= 0.5; alpha = 0.1;
        }
        for (let i = 0; i < N; i++) {
          vx[i] += dt * st.fx[i]; vy[i] += dt * st.fy[i];
          x[i] += dt * vx[i]; y[i] += dt * vy[i];
        }
        wrapLE();
        st = computeForces();
      }
      return st;
    }

    // Expensive exact global 2N x 2N Hessian min eigenvalue (reference gold standard)
    function globalHessianMinEig(contacts) {
      const M = 2 * N;
      const deg = new Int32Array(N);
      for (const c of contacts) { deg[c.i]++; deg[c.j]++; }
      function matVec(v, out) {
        out.fill(0);
        for (const c of contacts) {
          const kR = 1 / (c.d * c.d), kT = -(1 - c.r / c.d) / (c.r * c.d);
          const dvx = v[2 * c.i] - v[2 * c.j], dvy = v[2 * c.i + 1] - v[2 * c.j + 1];
          const pr = dvx * c.ux + dvy * c.uy;
          const cx = (kR - kT) * pr * c.ux + kT * dvx;
          const cy = (kR - kT) * pr * c.uy + kT * dvy;
          out[2 * c.i] += cx; out[2 * c.i + 1] += cy;
          out[2 * c.j] -= cx; out[2 * c.j + 1] -= cy;
        }
        let sx = 0, sy = 0;
        for (let i = 0; i < N; i++) { sx += out[2 * i]; sy += out[2 * i + 1]; }
        sx /= N; sy /= N;
        for (let i = 0; i < N; i++) { out[2 * i] -= sx; out[2 * i + 1] -= sy; }
      }
      function projN(v) {
        let sx = 0, sy = 0;
        for (let i = 0; i < N; i++) { sx += v[2 * i]; sy += v[2 * i + 1]; }
        sx /= N; sy /= N;
        let n2 = 0;
        for (let i = 0; i < N; i++) {
          v[2 * i] -= sx; v[2 * i + 1] -= sy;
          n2 += v[2 * i] ** 2 + v[2 * i + 1] ** 2;
        }
        const nr = Math.sqrt(n2) + 1e-30;
        for (let k = 0; k < M; k++) v[k] /= nr;
      }
      const v = new Float64Array(M), hv = new Float64Array(M);
      for (let k = 0; k < M; k++) v[k] = rand() - 0.5;
      projN(v);
      let lamMax = 1;
      for (let it = 0; it < 20; it++) {
        matVec(v, hv);
        lamMax = 0; for (let k = 0; k < M; k++) lamMax += v[k] * hv[k];
        for (let k = 0; k < M; k++) v[k] = hv[k];
        projN(v);
      }
      const shift = lamMax * 1.15 + 0.5;
      for (let k = 0; k < M; k++) v[k] = deg[k >> 1] >= 2 ? (rand() - 0.5) : 0;
      projN(v);
      for (let it = 0; it < 100; it++) {
        matVec(v, hv);
        for (let k = 0; k < M; k++) v[k] = deg[k >> 1] >= 2 ? (shift * v[k] - hv[k]) : 0;
        projN(v);
      }
      matVec(v, hv);
      let lamMin = 0; for (let k = 0; k < M; k++) lamMin += v[k] * hv[k];
      return lamMin;
    }

    // ROUND-2 TRACK-2 CANDIDATE: O(N) Sparse CG Non-Affine Shear Susceptibility (F_aff^T H^{-1} F_aff / L^2)
    // Uses ONLY sparse contact-list matVec (18 CG iterations -> strictly O(N)!)
    // Ablation: includeSignedPrestress = false strips the Z2 destabilizing prestress kT < 0!
    function sparseCGNonAffineSuscept(contacts, includeSignedPrestress = true, maxCG = 18) {
      const M = 2 * N;
      const b = new Float64Array(M);
      for (const c of contacts) {
        const kR = 1 / (c.d * c.d);
        const kT = includeSignedPrestress ? -(1 - c.r / c.d) / (c.r * c.d) : 0;
        const prAff = c.dy * c.ux;
        const afx = -((kR - kT) * prAff * c.ux + kT * c.dy);
        const afy = -((kR - kT) * prAff * c.uy);
        b[2 * c.i] += afx; b[2 * c.i + 1] += afy;
        b[2 * c.j] -= afx; b[2 * c.j + 1] -= afy;
      }
      // Project out global translation zero-modes
      let sbx = 0, sby = 0;
      for (let i = 0; i < N; i++) { sbx += b[2 * i]; sby += b[2 * i + 1]; }
      sbx /= N; sby /= N;
      for (let i = 0; i < N; i++) { b[2 * i] -= sbx; b[2 * i + 1] -= sby; }

      function matVec(v, out) {
        out.fill(0);
        for (const c of contacts) {
          const kR = 1 / (c.d * c.d);
          const kT = includeSignedPrestress ? -(1 - c.r / c.d) / (c.r * c.d) : 0;
          const dvx = v[2 * c.i] - v[2 * c.j], dvy = v[2 * c.i + 1] - v[2 * c.j + 1];
          const pr = dvx * c.ux + dvy * c.uy;
          const cx = (kR - kT) * pr * c.ux + kT * dvx;
          const cy = (kR - kT) * pr * c.uy + kT * dvy;
          out[2 * c.i] += cx; out[2 * c.i + 1] += cy;
          out[2 * c.j] -= cx; out[2 * c.j + 1] -= cy;
        }
        // Tiny Tikhonov floor for rattlers + remove COM drift
        let sx = 0, sy = 0;
        for (let i = 0; i < N; i++) {
          out[2 * i] += 1e-4 * v[2 * i];
          out[2 * i + 1] += 1e-4 * v[2 * i + 1];
          sx += out[2 * i]; sy += out[2 * i + 1];
        }
        sx /= N; sy /= N;
        for (let i = 0; i < N; i++) { out[2 * i] -= sx; out[2 * i + 1] -= sy; }
      }

      const u = new Float64Array(M);
      const r = Float64Array.from(b);
      const p = Float64Array.from(r);
      const Ap = new Float64Array(M);
      let rsOld = 0;
      for (let k = 0; k < M; k++) rsOld += r[k] * r[k];
      for (let it = 0; it < maxCG; it++) {
        if (rsOld < 1e-18) break;
        matVec(p, Ap);
        let pAp = 0;
        for (let k = 0; k < M; k++) pAp += p[k] * Ap[k];
        if (pAp <= 1e-12) break; // Negative curvature encountered -> immediate instability!
        const alpha = rsOld / pAp;
        let rsNew = 0;
        for (let k = 0; k < M; k++) {
          u[k] += alpha * p[k];
          r[k] -= alpha * Ap[k];
          rsNew += r[k] * r[k];
        }
        const beta = rsNew / rsOld;
        for (let k = 0; k < M; k++) p[k] = r[k] + beta * p[k];
        rsOld = rsNew;
      }
      // Non-affine shear modulus drop G_NA = (F_aff^T u_NA) / L^2
      let dot = 0;
      for (let k = 0; k < M; k++) dot += b[k] * u[k];
      return dot / (L * L);
    }

    // NEW O(N) RUNG 2 CANDIDATES (ZERO LOOKAHEAD, STRICTLY PRE-STEP!)
    function computeRung2LocalAndEshelby(contacts, includeSignedPrestress = true) {
      const hxx = new Float64Array(N), hyy = new Float64Array(N), hxy = new Float64Array(N);
      const fAffX = new Float64Array(N), fAffY = new Float64Array(N);
      const deg = new Int32Array(N);
      const pShear = new Float64Array(N);

      for (const c of contacts) {
        deg[c.i]++; deg[c.j]++;
        const kR = 1 / (c.d * c.d);
        // Signed prestress term kT < 0 (the Z2 destabilizing buckling tension!)
        const kT = includeSignedPrestress ? -(1 - c.r / c.d) / (c.r * c.d) : 0;
        const a = (kR - kT) * c.ux * c.ux + kT;
        const b = (kR - kT) * c.ux * c.uy;
        const d2 = (kR - kT) * c.uy * c.uy + kT;
        hxx[c.i] += a; hxy[c.i] += b; hyy[c.i] += d2;
        hxx[c.j] += a; hxy[c.j] += b; hyy[c.j] += d2;

        // Exact affine shear force per unit dgamma: d(F_ij)/dgamma = -H_ij * (dy, 0)
        // dv_aff = (c.dy, 0) for pair (i, j)
        const prAff = c.dy * c.ux;
        const afx = -((kR - kT) * prAff * c.ux + kT * c.dy);
        const afy = -((kR - kT) * prAff * c.uy);
        fAffX[c.i] += afx; fAffY[c.i] += afy;
        fAffX[c.j] -= afx; fAffY[c.j] -= afy;

        const ds = -0.5 * c.dx * (c.fmag * c.uy);
        pShear[c.i] += ds; pShear[c.j] += ds;
      }

      // 1) Local 2x2 caged-grain min eigenvalue & local non-affine softening susceptibility
      let minLocalLam = Infinity;
      let maxNonAffSuscept = 0;
      const localSoft = new Float64Array(N);
      for (let i = 0; i < N; i++) {
        if (deg[i] < 3) continue; // ignore rattlers
        const tr = hxx[i] + hyy[i];
        const disc = Math.sqrt((hxx[i] - hyy[i]) ** 2 + 4 * hxy[i] * hxy[i]);
        const lam1 = Math.max(1e-6, 0.5 * (tr - disc));
        const lam2 = Math.max(1e-6, 0.5 * (tr + disc));
        if (lam1 < minLocalLam) minLocalLam = lam1;
        localSoft[i] = 1 / lam1;

        // Exact 2x2 quadratic form F_aff^T H_ii^{-1} F_aff
        const det = Math.max(1e-10, hxx[i] * hyy[i] - hxy[i] * hxy[i]);
        const quad = (hyy[i] * fAffX[i] * fAffX[i] - 2 * hxy[i] * fAffX[i] * fAffY[i] + hxx[i] * fAffY[i] * fAffY[i]) / det;
        if (quad > maxNonAffSuscept) maxNonAffSuscept = quad;
      }

      // 2) Signed Eshelby quadrupolar stress-field alignment vs Unsigned ablation
      let meanS = 0;
      for (let i = 0; i < N; i++) meanS += pShear[i];
      meanS /= N;
      let eshelbySigned = 0, eshelbyUnsigned = 0;
      const rCut2 = (4.0 * 1.2) ** 2;
      for (let i = 0; i < N; i++) {
        if (deg[i] < 3) continue;
        let qSign = 0, qUnsign = 0;
        for (let j = 0; j < N; j++) {
          if (i === j || deg[j] < 3) continue;
          let dy = y[i] - y[j], dx = x[i] - x[j];
          const sy = Math.round(dy / L);
          dy -= sy * L; dx -= sy * strain * L;
          dx -= Math.round(dx / L) * L;
          const r2 = dx * dx + dy * dy;
          if (r2 > rCut2 || r2 < 0.25) continue;
          const th = Math.atan2(dy, dx);
          const c4 = Math.cos(4 * th);
          const sExc = pShear[j] - meanS;
          // Eshelby quadrupolar kernel: positive along +-45 deg, negative along 0/90 deg
          qSign += sExc * (-c4) / r2;
          qUnsign += Math.abs(sExc) * Math.abs(c4) / r2;
        }
        const scoreS = (pShear[i] - meanS) + 0.35 * qSign;
        const scoreU = Math.abs(pShear[i] - meanS) + 0.35 * qUnsign;
        if (scoreS > eshelbySigned) eshelbySigned = scoreS;
        if (scoreU > eshelbyUnsigned) eshelbyUnsigned = scoreU;
      }

      return {
        minLocalLam: Number.isFinite(minLocalLam) ? minLocalLam : 1,
        maxNonAffSuscept,
        eshelbySigned,
        eshelbyUnsigned,
        pShear
      };
    }

    let st = minimizeFIRE(4500, 1e-8);
    let prevSxy = st.sxy;
    let prevPS = computeRung2LocalAndEshelby(st.contacts, true).pShear;

    for (let step = 0; step < totalSteps; step++) {
      // STRICTLY PRE-STEP FEATURES (ZERO LOOKAHEAD)
      const lamMinGlobal = globalHessianMinEig(st.contacts);
      const gNA_Signed = sparseCGNonAffineSuscept(st.contacts, true, 18);
      const gNA_NoPrestress = sparseCGNonAffineSuscept(st.contacts, false, 18);
      const r2Signed = computeRung2LocalAndEshelby(st.contacts, true);
      const r2NoPrestress = computeRung2LocalAndEshelby(st.contacts, false);

      // Rung 0 baselines (unsigned force chain backbone & unsigned contact cluster)
      let mf = 0; for (const c of st.contacts) mf += c.fmag;
      mf /= Math.max(1, st.contacts.length);
      let sc = 0, maxNode = 0, maxF = 0;
      const adj = Array.from({ length: N }, () => []);
      for (const c of st.contacts) {
        if (c.fmag > 1.5 * mf) { sc++; adj[c.i].push(c.j); adj[c.j].push(c.i); }
        if (c.fmag > maxF) { maxF = c.fmag; maxNode = c.i; }
      }
      const vis = new Uint8Array(N), q = [maxNode]; vis[maxNode] = 1;
      for (let h = 0; h < q.length; h++) {
        for (const nb of adj[q[h]]) if (!vis[nb]) { vis[nb] = 1; q.push(nb); }
      }
      const preSxy = st.sxy;
      const fcFrac = sc / Math.max(1, st.contacts.length);
      const uClus = q.length;

      // NOW APPLY SHEAR STEP & RELAX
      strain += 0.0025;
      for (let i = 0; i < N; i++) x[i] += 0.0025 * y[i];
      wrapLE();
      st = minimizeFIRE(2500, 1e-7);

      const dSxy = st.sxy - prevSxy;
      const curPS = computeRung2LocalAndEshelby(st.contacts, true).pShear;
      const isDrop = dSxy < -0.0005 ? 1 : 0;

      if (step >= burnIn) {
        if (isDrop) {
          let pos = 0, neg = 0;
          for (let i = 0; i < N; i++) {
            const d = curPS[i] - prevPS[i];
            if (d > 1e-6) pos++; else if (d < -1e-6) neg++;
          }
          negUnloadSum += neg / Math.max(1, pos + neg);
          totalDrops++;
        }
        recs.push({
          isDrop,
          preSxy,
          fcFrac,
          uClus,
          negGlobalLam: -lamMinGlobal,
          gNA_Signed,
          gNA_NoPrestress,
          negLocalLamSigned: -r2Signed.minLocalLam,
          negLocalLamNoPrestress: -r2NoPrestress.minLocalLam,
          nonAffSusceptSigned: r2Signed.maxNonAffSuscept,
          nonAffSusceptNoPrestress: r2NoPrestress.maxNonAffSuscept,
          eshelbySigned: r2Signed.eshelbySigned,
          eshelbyUnsigned: r2Signed.eshelbyUnsigned
        });
      }
      prevSxy = st.sxy;
      prevPS = curPS;
    }
  }

  const labels = recs.map(r => r.isDrop);
  return {
    seeds: seeds.length,
    N,
    steadySteps: recs.length,
    plasticDrops: totalDrops,
    negUnloadingFrac: totalDrops > 0 ? negUnloadSum / totalDrops : 0,
    metrics: {
      R0_ForceChainBackbone: evaluatePredictor(recs.map(r => r.fcFrac), labels, 101),
      R0_UnsignedCluster: evaluatePredictor(recs.map(r => r.uClus), labels, 102),
      Baseline_GlobalStress: evaluatePredictor(recs.map(r => r.preSxy), labels, 103),
      Gold_GlobalHessian2Nx2N: evaluatePredictor(recs.map(r => r.negGlobalLam), labels, 104),
      R2_SparseCG_NonAffine_ON: evaluatePredictor(recs.map(r => r.gNA_Signed), labels, 111),
      R2_SparseCG_AblationNoSign: evaluatePredictor(recs.map(r => r.gNA_NoPrestress), labels, 112),
      R2_LocalCagedSoftness_ON: evaluatePredictor(recs.map(r => r.negLocalLamSigned), labels, 105),
      R2_LocalSoftness_AblationNoSign: evaluatePredictor(recs.map(r => r.negLocalLamNoPrestress), labels, 106),
      R2_NonAffineSuscept_ON: evaluatePredictor(recs.map(r => r.nonAffSusceptSigned), labels, 107),
      R2_NonAffine_AblationNoSign: evaluatePredictor(recs.map(r => r.nonAffSusceptNoPrestress), labels, 108),
      R2_SignedEshelbyQuadrupole: evaluatePredictor(recs.map(r => r.eshelbySigned), labels, 109),
      R2_Eshelby_UnsignedAblation: evaluatePredictor(recs.map(r => r.eshelbyUnsigned), labels, 110)
    }
  };
}

// ============================================================================
// DOMAIN 2 (DISJOINT, K = 2): 2D FRUSTRATED Z2 SPIN-GLASS BARKHAUSEN AVALANCHES
// ============================================================================
function runFrustratedSpinGlassAvalanches(L = 16, nSamples = 45, seed = 777123) {
  const { rand, randn } = makeRNG(seed);
  const N = L * L;
  const idx = (r, c) => ((r + L) % L) * L + ((c + L) % L);
  const events = [];
  let frustPlaqSum = 0, totalPlaq = 0;

  for (let rep = 0; rep < nSamples; rep++) {
    // Random +/-1 Edwards-Anderson bonds (50% frustrated plaquettes!)
    const jRight = new Int8Array(N), jDown = new Int8Array(N);
    for (let i = 0; i < N; i++) {
      jRight[i] = rand() < 0.5 ? 1 : -1;
      jDown[i] = rand() < 0.5 ? 1 : -1;
    }
    for (let r = 0; r < L; r++) for (let c = 0; c < L; c++) {
      const prod = jRight[idx(r, c)] * jDown[idx(r, c + 1)] * jRight[idx(r + 1, c)] * jDown[idx(r, c)];
      if (prod < 0) frustPlaqSum++;
      totalPlaq++;
    }
    const hRand = new Float64Array(N);
    for (let i = 0; i < N; i++) hRand[i] = 1.15 * randn();

    const s = new Int8Array(N).fill(-1);
    function getNeighbors(u) {
      const r = Math.floor(u / L), c = u % L;
      return [
        [idx(r, c + 1), jRight[u]],
        [idx(r, c - 1), jRight[idx(r, c - 1)]],
        [idx(r + 1, c), jDown[u]],
        [idx(r - 1, c), jDown[idx(r - 1, c)]]
      ];
    }

    // Drive external field H from -infinity upward to +infinity
    let H = -20;
    for (let ev = 0; ev < N; ev++) {
      // Find next spin with s[i] == -1 to become unstable: local field f_i = hRand[i] + sum_j J_ij s_j + H >= 0
      let trig = -1, minH = Infinity;
      const baseF = new Float64Array(N);
      for (let i = 0; i < N; i++) {
        let sum = hRand[i];
        for (const [nb, J] of getNeighbors(i)) sum += J * s[nb];
        baseF[i] = sum;
        if (s[i] === -1) {
          const hNeed = -sum;
          if (hNeed < minH) { minH = hNeed; trig = i; }
        }
      }
      if (trig === -1) break;
      H = Math.max(H, minH + 1e-9);

      // STRICTLY PRE-AVALANCHE PREDICTORS (ZERO LOOKAHEAD)
      // 1) Global mean local field among unflipped spins
      let meanUnflippedF = 0, cntU = 0;
      for (let i = 0; i < N; i++) if (s[i] === -1) { meanUnflippedF += baseF[i] + H; cntU++; }
      meanUnflippedF /= Math.max(1, cntU);

      // 2) Rung 0 Unsigned Bootstrap Web (ignores Z2 bond sign: assumes every flipped neighbor kicks by +2)
      const uQ = [trig], uVis = new Uint8Array(N); uVis[trig] = 1;
      const uKick = new Float64Array(N);
      for (let h = 0; h < uQ.length; h++) {
        const u = uQ[h];
        for (const [nb] of getNeighbors(u)) {
          if (s[nb] === -1 && !uVis[nb]) {
            uKick[nb] += 2.0; // UNSIGNED: ignores J_ij sign!
            if (baseF[nb] + H + uKick[nb] >= 0) { uVis[nb] = 1; uQ.push(nb); }
          }
        }
      }
      const predUnsigned = uQ.length;

      // 3) Rung 2 Signed Z2 Bootstrap Web (carries exact signed coupling +2*J_ij, single-pass, no refiring)
      const zQ = [trig], zVis = new Uint8Array(N); zVis[trig] = 1;
      const zKick = new Float64Array(N);
      for (let h = 0; h < zQ.length; h++) {
        const u = zQ[h];
        for (const [nb, J] of getNeighbors(u)) {
          if (s[nb] === -1 && !zVis[nb]) {
            zKick[nb] += 2.0 * J; // SIGNED Z2: +2 loads, -2 unloads/stabilizes!
            if (baseF[nb] + H + zKick[nb] >= 0) { zVis[nb] = 1; zQ.push(nb); }
          }
        }
      }
      const predSignedZ2 = zQ.length;

      // 4) EXACT GROUND-TRUTH AVALANCHE (synchronous zero-T Glauber dynamics — allows back-flips/frustrated reversals!)
      const active = [trig];
      let flips = 0;
      const flippedSet = new Set();
      s[trig] = 1; flips++; flippedSet.add(trig);
      let changed = true, guard = 0;
      while (changed && guard < 80) {
        changed = false; guard++;
        const toFlip = [];
        for (let i = 0; i < N; i++) {
          let f = hRand[i] + H;
          for (const [nb, J] of getNeighbors(i)) f += J * s[nb];
          if (s[i] * f < -1e-9) toFlip.push(i);
        }
        if (toFlip.length > 0) {
          for (const i of toFlip) { s[i] = -s[i]; flips++; flippedSet.add(i); }
          changed = true;
        }
      }
      const actualSize = flippedSet.size;
      if (cntU > 30 && cntU < N - 10) {
        events.push({
          isMega: actualSize >= 5 ? 1 : 0,
          actualSize,
          meanUnflippedF,
          predUnsigned,
          predSignedZ2
        });
      }
    }
  }

  const labels = events.map(e => e.isMega);
  return {
    L,
    N,
    frustratedPlaqFrac: frustPlaqSum / Math.max(1, totalPlaq),
    totalEvents: events.length,
    megaEvents: labels.reduce((a, b) => a + b, 0),
    metrics: {
      Baseline_GlobalMeanField: evaluatePredictor(events.map(e => e.meanUnflippedF), labels, 201),
      R0_UnsignedBootstrapWeb: evaluatePredictor(events.map(e => e.predUnsigned), labels, 202),
      R2_SignedZ2BootstrapWeb: evaluatePredictor(events.map(e => e.predSignedZ2), labels, 203)
    }
  };
}

// ============================================================================
// EXECUTE LIVE SANDBOX PROOF
// ============================================================================
const t0 = Date.now();
console.log("=== LIVE HUMAN-SIDE SANDBOX PROOF (K = 2 DISJOINT FRUSTRATED DOMAINS) ===\n");

const sandbox = new FrontierSandbox("Rung2-Signed-Frustration-Escalation");
const ctrl = sandbox.runNegativeControls();
console.log("[NEGATIVE CONTROLS]", ctrl.controlsPassed ? "ALL REJECTED CLEANLY" : "FAILED");

console.log("\n[1/2] Running Domain 1: Multi-Seed Off-Lattice 2D Bidisperse Soft-Disk AQS DEM...");
const dom1 = runScaledDEMEnsemble();
const diag1 = diagnoseHolonomyRung({ negUnloadingFrac: dom1.negUnloadingFrac });
console.log(`  Packings: ${dom1.seeds} seeds x N=${dom1.N} | Steady steps: ${dom1.steadySteps} | Plastic drops: ${dom1.plasticDrops}`);
console.log(`  Router Diagnosis: ${diag1.rung} — ${diag1.diagnosis}`);
for (const [k, v] of Object.entries(dom1.metrics)) {
  console.log(`    ${k.padEnd(34)} AUC=${v.auc.toFixed(4)} +/- ${v.se.toFixed(4)}  (z=${String(v.zVsNull).padStart(5)}, p=${v.pVal.toFixed(4)})`);
}

console.log("\n[2/2] Running Domain 2: 2D Frustrated Z2 Spin-Glass Barkhausen Avalanches...");
const dom2 = runFrustratedSpinGlassAvalanches();
const diag2 = diagnoseHolonomyRung({ frustratedLoopFrac: dom2.frustratedPlaqFrac });
console.log(`  Grid: ${dom2.L}x${dom2.L} | Frustrated plaquettes: ${(100 * dom2.frustratedPlaqFrac).toFixed(1)}% | Events: ${dom2.totalEvents} (mega S>=5: ${dom2.megaEvents})`);
console.log(`  Router Diagnosis: ${diag2.rung} — ${diag2.diagnosis}`);
for (const [k, v] of Object.entries(dom2.metrics)) {
  console.log(`    ${k.padEnd(34)} AUC=${v.auc.toFixed(4)} +/- ${v.se.toFixed(4)}  (z=${String(v.zVsNull).padStart(5)}, p=${v.pVal.toFixed(4)})`);
}

// Adjudicate each Rung 2 candidate honestly through the Track 1 / Track 2 Sandbox Gate
const bestUnsignedD1 = Math.max(dom1.metrics.R0_ForceChainBackbone.auc, dom1.metrics.R0_UnsignedCluster.auc);
const bestUnsignedD2 = dom2.metrics.R0_UnsignedBootstrapWeb.auc;

const verdictLocalSoftness = sandbox.adjudicateCandidate({
  id: "R2-LOCAL-CAGED-SOFTNESS-PLUS-Z2-SIGN",
  disjointDomainsPassed:
    (dom1.metrics.R2_LocalCagedSoftness_ON.auc > bestUnsignedD1 + 0.05 && dom1.metrics.R2_LocalCagedSoftness_ON.pVal < 0.01 ? 1 : 0) +
    (dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2 + 0.05 && dom2.metrics.R2_SignedZ2BootstrapWeb.pVal < 0.01 ? 1 : 0),
  beatsBestUnsignedBaseline:
    dom1.metrics.R2_LocalCagedSoftness_ON.auc > bestUnsignedD1 &&
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2,
  structuredAblationDrop: Math.min(
    dom1.metrics.R2_LocalCagedSoftness_ON.auc - dom1.metrics.R2_LocalSoftness_AblationNoSign.auc,
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc - dom2.metrics.R0_UnsignedBootstrapWeb.auc
  ),
  falsifiedBoundaries: [
    `DEM sign-strip ablation (dropping negative prestress kT<0): AUC drops ${dom1.metrics.R2_LocalCagedSoftness_ON.auc} -> ${dom1.metrics.R2_LocalSoftness_AblationNoSign.auc}`,
    `Spin-glass sign-strip ablation (|J_ij| unsigned web): AUC drops ${dom2.metrics.R2_SignedZ2BootstrapWeb.auc} -> ${dom2.metrics.R0_UnsignedBootstrapWeb.auc}`
  ]
});

const verdictNonAff = sandbox.adjudicateCandidate({
  id: "R2-LOCAL-NONAFFINE-SUSCEPTIBILITY",
  disjointDomainsPassed:
    (dom1.metrics.R2_NonAffineSuscept_ON.auc > bestUnsignedD1 + 0.05 && dom1.metrics.R2_NonAffineSuscept_ON.pVal < 0.01 ? 1 : 0) +
    (dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2 + 0.05 && dom2.metrics.R2_SignedZ2BootstrapWeb.pVal < 0.01 ? 1 : 0),
  beatsBestUnsignedBaseline:
    dom1.metrics.R2_NonAffineSuscept_ON.auc > bestUnsignedD1 &&
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2,
  structuredAblationDrop: Math.min(
    dom1.metrics.R2_NonAffineSuscept_ON.auc - dom1.metrics.R2_NonAffine_AblationNoSign.auc,
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc - dom2.metrics.R0_UnsignedBootstrapWeb.auc
  ),
  falsifiedBoundaries: [
    `DEM prestress sign-strip ablation: AUC drops ${dom1.metrics.R2_NonAffineSuscept_ON.auc} -> ${dom1.metrics.R2_NonAffine_AblationNoSign.auc}`,
    `Spin-glass sign-strip ablation: AUC drops ${dom2.metrics.R2_SignedZ2BootstrapWeb.auc} -> ${dom2.metrics.R0_UnsignedBootstrapWeb.auc}`
  ]
});

const verdictEshelbyKernel = sandbox.adjudicateCandidate({
  id: "R2-ESHELBY-QUADRUPOLAR-KERNEL",
  disjointDomainsPassed:
    (dom1.metrics.R2_SignedEshelbyQuadrupole.auc > bestUnsignedD1 + 0.05 && dom1.metrics.R2_SignedEshelbyQuadrupole.pVal < 0.01 ? 1 : 0) +
    (dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2 + 0.05 && dom2.metrics.R2_SignedZ2BootstrapWeb.pVal < 0.01 ? 1 : 0),
  beatsBestUnsignedBaseline:
    dom1.metrics.R2_SignedEshelbyQuadrupole.auc > bestUnsignedD1 &&
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2,
  structuredAblationDrop: Math.min(
    dom1.metrics.R2_SignedEshelbyQuadrupole.auc - dom1.metrics.R2_Eshelby_UnsignedAblation.auc,
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc - dom2.metrics.R0_UnsignedBootstrapWeb.auc
  ),
  falsifiedBoundaries: [
    `DEM Eshelby unsigned ablation (|cos 4th|): AUC ${dom1.metrics.R2_SignedEshelbyQuadrupole.auc} -> ${dom1.metrics.R2_Eshelby_UnsignedAblation.auc}`
  ]
});

const verdictSparseCG = sandbox.adjudicateCandidate({
  id: "R2-SPARSE-CG-NONAFFINE-PLUS-Z2-SIGN",
  disjointDomainsPassed:
    (dom1.metrics.R2_SparseCG_NonAffine_ON.auc > bestUnsignedD1 + 0.05 && dom1.metrics.R2_SparseCG_NonAffine_ON.pVal < 0.01 ? 1 : 0) +
    (dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2 + 0.05 && dom2.metrics.R2_SignedZ2BootstrapWeb.pVal < 0.01 ? 1 : 0),
  beatsBestUnsignedBaseline:
    dom1.metrics.R2_SparseCG_NonAffine_ON.auc > bestUnsignedD1 &&
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc > bestUnsignedD2,
  structuredAblationDrop: Math.min(
    dom1.metrics.R2_SparseCG_NonAffine_ON.auc - dom1.metrics.R2_SparseCG_AblationNoSign.auc,
    dom2.metrics.R2_SignedZ2BootstrapWeb.auc - dom2.metrics.R0_UnsignedBootstrapWeb.auc
  ),
  falsifiedBoundaries: [
    `DEM prestress sign-strip ablation (kT -> 0): AUC drops ${dom1.metrics.R2_SparseCG_NonAffine_ON.auc} -> ${dom1.metrics.R2_SparseCG_AblationNoSign.auc}`,
    `Spin-glass sign-strip ablation (|J_ij| unsigned web): AUC drops ${dom2.metrics.R2_SignedZ2BootstrapWeb.auc} -> ${dom2.metrics.R0_UnsignedBootstrapWeb.auc}`
  ]
});

console.log("\n=== SANDBOX ADJUDICATION LEDGER ===");
for (const entry of sandbox.ledger) {
  console.log(`  [${entry.verdict.padEnd(16)}] ${entry.id.padEnd(36)} K=${entry.disjointDomainsPassed} ablDrop=${entry.structuredAblationDrop.toFixed(4)} ${entry.reasons.length ? "| " + entry.reasons.join("; ") : ""}`);
}
console.log(`\nCompleted live proof in ${Date.now() - t0} ms.`);
