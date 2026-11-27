// E2E test of the Windows 11 File Explorer trainings, with real gestures.
// Usage (dev server running):
//   node scripts/sim-e2e/explorer.test.mjs [baseUrl] [outDir]
// Screenshots of failures go to outDir. Exit code 1 if anything fails.
import { launch, runner } from './cdp.mjs';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || './.sim-e2e/explorer';
const b = await launch(OUT);
const t = runner(b, { base: BASE, module: 'windows-11' });

const item = (name) => b.find('[draggable="true"]', name);
const ctx = (label) => b.find('[role=menu] button', label);
const ctxIcon = (label) => b.find(`[role=menu] button[aria-label="${label}"]`);
const blankArea = () =>
  b.ev(`(() => { const c = document.querySelector('[draggable="true"]').closest('.overflow-y-auto'); const r = c.getBoundingClientRect(); return { x: r.right - 40, y: r.bottom - 30 }; })()`);

await t.scenario('Abrir uma pasta e voltar atrás', async () => {
  await b.click(await item('Fotos dos netos'), 'left', 2);
  await b.click(await b.find('button[aria-label="Retroceder"]'));
});

await t.scenario('Ir para as pastas principais', async () => {
  for (const name of ['Documentos', 'Transferências', 'Imagens']) await b.click(await b.find('nav button', name));
});

await t.scenario('Selecionar um ficheiro', async () => {
  await b.click(await item('praia.jpg'));
  await b.click(await item('jardim.jpg'));
});

await t.scenario('Criar uma pasta nova', async () => {
  await b.click(await blankArea(), 'right');
  await b.hover(await ctx('Novo'));
  await b.click(await ctx('Pasta'));
  await b.type('Viagens');
  await b.key('Enter');
  t.check('folder "Viagens" exists', await b.ev(`[...document.querySelectorAll('[draggable="true"]')].some(e => e.innerText.trim() === 'Viagens')`));
});

await t.scenario('Mudar o nome a um ficheiro', async () => {
  await b.click(await item('praia.jpg'), 'right');
  await b.click(await ctxIcon('Mudar o nome'));
  await b.type('ferias na praia');
  await b.key('Enter');
  t.check('rename keeps the extension', await b.ev(`[...document.querySelectorAll('[draggable="true"]')].some(e => e.innerText.trim() === 'ferias na praia.jpg')`));
});

await t.scenario('Apagar um ficheiro', async () => {
  await b.click(await item('jardim.jpg'), 'right');
  await b.click(await ctxIcon('Eliminar'));
});

await t.scenario('Fazer uma cópia de um ficheiro', async () => {
  await b.click(await item('Receitas.docx'), 'right');
  await b.click(await ctxIcon('Copiar'));
  await b.click(await blankArea(), 'right');
  await b.click(await ctxIcon('Colar'));
  t.check('copy is named "Receitas - Cópia.docx"', await b.ev(`[...document.querySelectorAll('[draggable="true"]')].some(e => e.innerText.includes('Receitas - Cópia.docx'))`));
});

await t.scenario('Copiar uma foto para outra pasta', async () => {
  await b.click(await item('praia.jpg'));
  await b.key('Ctrl+C');
  await b.click(await b.find('nav button', 'Documentos'));
  await b.key('Ctrl+V');
});

await t.scenario('Arrumar um ficheiro dentro de uma pasta', async () => {
  await b.dragDrop('[draggable="true"]', 'Carta.docx', '[draggable="true"]', 'Família');
  await b.click(await item('Família'), 'left', 2);
});

await t.scenario('Mudar o nome a uma pasta com a tecla F2', async () => {
  await b.click(await item('Férias 2026'));
  await b.key('F2');
  await b.type('Ferias Algarve 2026');
  await b.key('Enter');
});

// Engine behaviour.
await t.open('Apagar um ficheiro');
await b.click(await item('jardim.jpg'));
t.check('wrong gesture nudge mentions "botão direito"', await b.ev(`document.body.innerText.includes('botão direito')`));
t.check('no highlight before asking for help', !(await b.ev(`!!document.querySelector('.animate-sim-pulse')`)));
await b.click(await b.find('button', 'Preciso de ajuda'));
t.check('highlight after asking for help', await b.ev(`!!document.querySelector('.animate-sim-pulse')`));

await t.open('Selecionar um ficheiro');
await b.click(await item('praia.jpg'), 'left', 2);
await b.sleep(600);
t.check('a double click on a single-click step is not punished', !(await b.ev(`document.body.innerText.includes('não é o sítio certo')`)));

t.finish();
