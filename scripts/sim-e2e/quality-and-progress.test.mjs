// E2E tests for onboarding, progress persistence, error recovery, asset loading,
// and mobile responsiveness.
// Usage: node scripts/sim-e2e/quality-and-progress.test.mjs [baseUrl] [outDir]
import { launch } from './cdp.mjs';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || './.sim-e2e/quality';
const b = await launch(OUT, 9339);

const results = [];
const check = (label, ok) => {
  results.push({ ok: !!ok, label });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
};

// 1. Fresh onboarding & home page assets
await b.go(`${BASE}/`);
await b.ev(`localStorage.clear()`);
await b.go(`${BASE}/`);
const hasOnboarding = await b.ev(`!!document.querySelector('input')`);
if (hasOnboarding) {
  await b.click(await b.find('input', null, { nth: 0 }));
  await b.type('Maria');
  const inputs = await b.ev(`document.querySelectorAll('input').length`);
  if (inputs >= 2) {
    await b.click(await b.find('input', null, { nth: 1 }));
    await b.type('Fernandes');
  }
  await b.click(await b.find('button[type="submit"], button', 'Começar'));
  await b.sleep(600);
}
check('onboarding greets learner by name', await b.ev(`document.body.innerText.includes('Maria')`));

const homeAssets = await b.ev(`(() => {
  const imgs = [...document.querySelectorAll('img')];
  return { total: imgs.length, broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src) };
})()`);
check(`all home module logos loaded (${homeAssets.total} imgs, 0 broken)`, homeAssets.total >= 10 && homeAssets.broken.length === 0);

// 2. Microsoft Store official SVG logos (WhatsApp, Zoom, Spotify, Netflix)
await b.go(`${BASE}/modulo/microsoft-store/treino`);
await b.click(await b.find('main button', 'Procurar uma aplicação'));
await b.sleep(800);
const storeAssets = await b.ev(`(() => {
  const imgs = [...document.querySelectorAll('img')];
  return { total: imgs.length, broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src) };
})()`);
check(`all Store app logos loaded (${storeAssets.total} imgs, 0 broken)`, storeAssets.total >= 5 && storeAssets.broken.length === 0);

// 3. Error recovery (2 mistakes trigger auto-help highlight) + progress persistence
await b.go(`${BASE}/modulo/outlook/treino`);
await b.click(await b.find('main button', 'Ler um email'));
await b.sleep(800);
// Click wrong email twice to trigger auto-help highlight
await b.click(await b.find('button', 'Banco Millennium'));
await b.sleep(200);
check('wrong click shows gentle nudge', await b.ev(`document.body.innerText.includes('não é o sítio certo')`));
await b.click(await b.find('button', 'Banco Millennium'));
await b.sleep(200);
check('2 mistakes activate help highlight ring', await b.ev(`!!document.querySelector('.animate-sim-pulse')`));
// Now complete the scenario
await b.click(await b.find('button', 'Almoço de domingo'));
await b.click(await b.find('button', 'Caixa de entrada'));
await b.sleep(400);
check('scenario completes after recovery', await b.ev(`document.body.innerText.includes('Muito bem')`));

// Reload and verify training progress persisted in localStorage
await b.go(`${BASE}/modulo/outlook/treino`);
check('completed training persists after reload', await b.ev(`document.body.innerText.includes('Repetir')`));

// 4. Glossário opens from header
await b.click(await b.find('header button', 'Glossário'));
await b.sleep(400);
check('glossário modal opens with terms', await b.ev(`document.body.innerText.includes('Glossário') && document.body.innerText.length > 300`));

// 5. Mobile responsive check (390px wide, no horizontal overflow)
await b.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await b.go(`${BASE}/`);
await b.sleep(500);
check('home page has no horizontal overflow on mobile (390px)', await b.ev(`document.documentElement.scrollWidth <= window.innerWidth + 1`));
await b.go(`${BASE}/perguntas`);
await b.sleep(500);
check('/perguntas has no horizontal overflow on mobile (390px)', await b.ev(`document.documentElement.scrollWidth <= window.innerWidth + 1`));

check('zero console errors', b.errors.length === 0);
for (const e of b.errors) console.log('  ERR', e);

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed. Console errors: ${b.errors.length}`);
b.close();
setTimeout(() => process.exit(failed || b.errors.length ? 1 : 0), 80);
