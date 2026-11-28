// Runs all TechBuddy E2E suites sequentially against a running server.
// Usage: node scripts/sim-e2e/run-all.mjs [baseUrl]
import { spawnSync } from 'node:child_process';

const BASE = process.argv[2] || 'http://localhost:3000';
const SUITES = [
  'scripts/sim-e2e/explorer.test.mjs',
  'scripts/sim-e2e/office-outlook.test.mjs',
  'scripts/sim-e2e/web-apps.test.mjs',
  'scripts/sim-e2e/social-store-security.test.mjs',
  'scripts/sim-e2e/perguntas.test.mjs',
  'scripts/sim-e2e/quality-and-progress.test.mjs',
  'scripts/sim-e2e/new-modules.test.mjs',
];

let failed = 0;
for (const suite of SUITES) {
  console.log(`\n=== ${suite} ===`);
  const r = spawnSync(process.execPath, [suite, BASE], { stdio: 'inherit' });
  if (r.status !== 0) failed++;
}

console.log(`\n${SUITES.length - failed}/${SUITES.length} suites passed.`);
process.exit(failed ? 1 : 0);
