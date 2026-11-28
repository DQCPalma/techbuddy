// E2E tests for /perguntas search, navigation and /api/help validation.
// Usage: node scripts/sim-e2e/perguntas.test.mjs [baseUrl] [outDir]
import { launch } from './cdp.mjs';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || './.sim-e2e/perguntas';
const b = await launch(OUT, 9338);

const results = [];
const check = (label, ok) => {
  results.push({ ok: !!ok, label });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
};

// 1. /perguntas search & navigation
await b.go(`${BASE}/perguntas`);
await b.click(await b.find('input[type="search"]'));
await b.type('mudar o nome');
await b.sleep(300);
check('search finds Windows rename training', await b.ev(`document.body.innerText.includes('Mudar o nome a um ficheiro')`));
await b.click(await b.find('a', 'Mudar o nome a um ficheiro'));
await b.sleep(1500);
check('clicking training result navigates to /modulo/windows-11/treino', await b.ev(`location.pathname === '/modulo/windows-11/treino'`));

// 2. /perguntas query param ?q=
await b.go(`${BASE}/perguntas?q=phishing`);
await b.sleep(400);
check('?q=phishing pre-populates search results', await b.ev(`document.body.innerText.includes('Phishing') || document.body.innerText.includes('burla') || document.body.innerText.includes('falso')`));

// 3. /api/help validation (without making paid OpenAI calls)
const badRes = await fetch(`${BASE}/api/help`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
check('/api/help rejects empty body (400 or 503 if unconfigured)', badRes.status === 400 || badRes.status === 503);

const invalidJsonRes = await fetch(`${BASE}/api/help`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: 'not-json' });
check('/api/help rejects invalid JSON (400 or 503 if unconfigured)', invalidJsonRes.status === 400 || invalidJsonRes.status === 503);

check('zero console errors', b.errors.length === 0);
for (const e of b.errors) console.log('  ERR', e);

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed. Console errors: ${b.errors.length}`);
b.close();
setTimeout(() => process.exit(failed || b.errors.length ? 1 : 0), 80);
