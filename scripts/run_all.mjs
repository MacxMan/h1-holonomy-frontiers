#!/usr/bin/env node
/**
 * Master zero-dependency verification runner for all 16 H1-to-Beyond-Homology Frontier campaigns.
 *
 * Usage:
 *   node scripts/run_all.mjs                  # Runs Rung 2 (standard) + Frontiers 1-6 + Headlines 1-9 (referee) in parallel
 *   node scripts/run_all.mjs --sequential     # Run campaigns one-by-one
 *   node scripts/run_all.mjs --mode=standard  # Faster preset for Frontiers 1-6 & Headlines 1-9
 *   node scripts/run_all.mjs --no-write       # Skip updating receipts/latest_verification.json
 */

import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const modeArg = args.find((a) => a.startsWith("--mode="));
const frontierMode = modeArg ? modeArg.split("=")[1] : "referee";
const writeReceipt = !args.includes("--no-write");
const sequential = args.includes("--sequential");

const CAMPAIGNS = [
  {
    id: "rung2",
    label: "Campaign 0: Rung 2 Escalation (Z2 Signed Frustration)",
    script: "src/prove_rung2_eshelby.mjs",
    extraArgs: [],
    expectedMode: "standard",
  },
  {
    id: "frontier1",
    label: "Frontier 1: Rung 1 x Rung 2 (Non-Reciprocal Frustration)",
    script: "src/frontier1_nonreciprocal_frustration.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "frontier2",
    label: "Frontier 2: Rung 1 x Rung 3 (Non-Hermitian U(1) Holonomy)",
    script: "src/frontier2_nonhermitian_u1_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "frontier3",
    label: "Frontier 3: Rung 1 x Rung 4 (Non-Hermitian SU(2) Holonomy)",
    script: "src/frontier3_nonhermitian_su2_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "frontier4",
    label: "Frontier 4: Rung 2 x Rung 3 (Frustrated U(1) Holonomy)",
    script: "src/frontier4_frustrated_u1_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "frontier5",
    label: "Frontier 5: Rung 2 x Rung 4 (Frustrated SU(2) Holonomy)",
    script: "src/frontier5_frustrated_su2_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "frontier6",
    label: "Frontier 6: The Outer Wall (Spacetime & Minimax Holonomy)",
    script: "src/frontier6_outer_wall_spacetime_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline1",
    label: "Headline 1: P vs NP Hardness Cliff (3-SAT & (2+p)-SAT)",
    script: "src/headline1_p_vs_np_sat_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline2",
    label: "Headline 2: QEC Under Coherent SU(2) Drift (Surface & Steane)",
    script: "src/headline2_qec_coherent_su2_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline3",
    label: "Headline 3: Systemic Cascades (Power Grids & Interbank Clearing)",
    script: "src/headline3_systemic_cascade_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline4",
    label: "Headline 4: Breaking Wall B (Bipartite Hypergraph H1 Lift)",
    script: "src/headline4_bipartite_hypergraph_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline5",
    label: "Headline 5: Breaking H1->H2 Barrier (2-Simplex Hypergraph Holonomy)",
    script: "src/headline5_higher_order_h2_simplicial_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline6",
    label: "Headline 6: Breaking Abelian Homology (Non-Abelian Causal Monodromy)",
    script: "src/headline6_hysteretic_path_order_monodromy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline7",
    label: "Headline 7: Breaking QEC Wall B (2-Form XX/YY Crosstalk & Hardware CSV Bridge)",
    script: "src/headline7_qec_2form_crosstalk_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline8",
    label: "Headline 8: Neural Internals (SO(4) Grokking & 3-Layer Attention Holonomy)",
    script: "src/headline8_neural_transport_holonomy.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
  {
    id: "headline9",
    label: "Headline 9: Real Published Networks (IEEE 14/30/39 Grids & Yeast/E.coli TRNs)",
    script: "src/headline9_real_network_benchmarks.mjs",
    extraArgs: [`--mode=${frontierMode}`],
    expectedMode: frontierMode,
  },
];

function extractReceipt(stdout) {
  const hashMatch =
    stdout.match(/configHash["'=\s:]+([0-9a-f]{16})/i) ||
    stdout.match(/hash=([0-9a-f]{16})/i);
  const verdictMatch = stdout.match(/\b(PROMOTED_TRACK_1|INCUBATING_TRACK_2|REJECTED)\b/g);
  const dropMatch =
    stdout.match(/PROMOTED_TRACK_1[^\n]*ablDrop=([0-9.]+)/i) ||
    stdout.match(/Min\s+[A-Za-z-]+\s+Drop\s*\(K=2\)\s*:\s*([0-9.]+)/i) ||
    stdout.match(/structuredAblationDrop["'=\s:]+([0-9.]+)/i);

  const finalVerdict = verdictMatch ? verdictMatch[verdictMatch.length - 1] : "UNKNOWN";
  const controlsChecked =
    /Negative controls/i.test(stdout) ||
    /controlsPassed["':\s]+true/i.test(stdout) ||
    /ALL 3 REJECTED/i.test(stdout);

  return {
    verdict: finalVerdict,
    configHash: hashMatch ? hashMatch[1] : null,
    minAblationDrop: dropMatch ? Number(dropMatch[1]) : null,
    controlsChecked,
  };
}

function runCampaign(c) {
  const fullPath = path.join(ROOT, c.script);
  const t0 = performance.now();
  return new Promise((resolve) => {
    execFile(
      process.execPath,
      [fullPath, ...c.extraArgs],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
      (err, stdout, stderr) => {
        const elapsedSec = Number(((performance.now() - t0) / 1000).toFixed(2));
        if (err) {
          resolve({
            id: c.id,
            label: c.label,
            script: c.script,
            mode: c.expectedMode,
            passed: false,
            verdict: "ERROR",
            error: String(stderr || err.message),
            elapsedSec,
          });
          return;
        }
        const parsed = extractReceipt(stdout);
        const passed = parsed.verdict === "PROMOTED_TRACK_1" && parsed.controlsChecked === true;
        resolve({
          id: c.id,
          label: c.label,
          script: c.script,
          mode: c.expectedMode,
          passed,
          ...parsed,
          elapsedSec,
        });
      }
    );
  });
}

console.log("========================================================================");
console.log(
  `H1-HOLONOMY FRONTIER SUITE — MASTER VERIFICATION (mode=${frontierMode}, ${
    sequential ? "sequential" : "parallel"
  })`
);
console.log("========================================================================\n");

const suiteStart = performance.now();
let results;
if (sequential) {
  results = [];
  for (const c of CAMPAIGNS) {
    results.push(await runCampaign(c));
  }
} else {
  results = await Promise.all(CAMPAIGNS.map(runCampaign));
}

let allPassed = true;
for (const r of results) {
  if (!r.passed) allPassed = false;
  console.log(
    `${r.passed ? "PASS" : "FAIL"} | ${r.label}\n` +
      `       verdict=${r.verdict} | hash=${r.configHash ?? "n/a"} | drop=${r.minAblationDrop ?? "n/a"} | ${r.elapsedSec.toFixed(2)}s`
  );
  if (r.error) console.error(`       error: ${r.error}`);
}

const totalSec = Number(((performance.now() - suiteStart) / 1000).toFixed(2));
const frontierHashes = [...new Set(results.slice(1).map((r) => r.configHash).filter(Boolean))];
const hashConsistent = frontierHashes.length === 1;
if (!hashConsistent) allPassed = false;

const summary = {
  author: "macxman",
  nodeVersion: process.version,
  frontierMode,
  verifiedAtUtc: new Date().toISOString(),
  totalCampaigns: results.length,
  passedCampaigns: results.filter((r) => r.passed).length,
  frontierConfigHash: frontierHashes.length === 1 ? frontierHashes[0] : frontierHashes,
  frontierHashConsistent: hashConsistent,
  totalElapsedSec: totalSec,
  allPassed,
  campaigns: results,
};

console.log("\n------------------------------------------------------------------------");
console.log(
  `SUMMARY: ${summary.passedCampaigns}/${summary.totalCampaigns} PROMOTED_TRACK_1 | ` +
    `Frontiers configHash=${JSON.stringify(summary.frontierConfigHash)} | ` +
    `Total wall time=${totalSec.toFixed(2)}s`
);
console.log("------------------------------------------------------------------------");

if (writeReceipt) {
  const outDir = path.join(ROOT, "receipts");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "latest_verification.json");
  fs.writeFileSync(outPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
  console.log(`Saved verification receipt -> receipts/latest_verification.json`);
}

process.exit(allPassed ? 0 : 1);
