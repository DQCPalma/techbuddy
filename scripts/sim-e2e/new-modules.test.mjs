// E2E tests for YouTube, OneDrive, Big Tech and Windows 11 Settings/Desktop.
// Usage: node scripts/sim-e2e/new-modules.test.mjs [baseUrl] [outDir]
import { launch, runner } from './cdp.mjs';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || './.sim-e2e/new-modules';
const b = await launch(OUT, 9341);
const t = runner(b, { base: BASE, module: 'youtube' });

// --- YOUTUBE ---
await t.scenario('Procurar e abrir um vídeo de receita', async () => {
  await b.click(await b.find('input[aria-label="Pesquisar"]'));
  await b.type('bolo de laranja');
  await b.key('Enter');
  await b.click(await b.find('button', 'Bolo de Laranja Fofinho'));
});

await t.scenario('Subscrever um canal e dar Gosto', async () => {
  await b.click(await b.find('button', 'Subscrever', { exact: true }));
  await b.click(await b.find('button', 'Gosto', { exact: true }));
});

// --- ONEDRIVE ---
t.setModule('onedrive');
await t.scenario('Criar uma pasta na nuvem', async () => {
  await b.click(await b.find('aside button', 'Adicionar novo'));
  await b.click(await b.find('aside button', 'Pasta', { exact: true }));
  await b.type('Saúde');
  await b.click(await b.find('[role="dialog"] button', 'Criar'));
});

await t.scenario('Recuperar um ficheiro apagado da Reciclagem', async () => {
  await b.click(await b.find('aside button', 'Reciclagem'));
  await b.click(await b.find('button[aria-label="Mais ações para Rascunho_Antigo.docx"]'));
  await b.click(await b.find('button', 'Restaurar', { exact: true }));
  await b.click(await b.find('aside button', 'Os meus ficheiros'));
});

// --- BIG TECH ---
t.setModule('big-tech');
await t.scenario('Comparar serviços de Email (Gmail vs Outlook)', async () => {
  await b.click(await b.find('button', 'Email', { exact: true }));
  await b.click(await b.find('button', 'Serviço de email da Google'));
  await b.click(await b.find('button', 'Serviço de email e calendário da Microsoft'));
});

await t.scenario('O que faz a NVIDIA?', async () => {
  await b.click(await b.find('button', 'NVIDIA', { exact: true }));
  await b.click(await b.find('button', 'Processadores gráficos'));
});

// --- WINDOWS 11 DEFINIÇÕES / DESKTOP ---
t.setModule('windows-11');
await t.scenario('Mudar o Wallpaper (Fundo) pelo botão direito', async () => {
  const pt = await b.ev(`(() => { const el = document.querySelector('.from-sky-500'); const r = el.getBoundingClientRect(); return { x: r.left + 80, y: r.top + 80 }; })()`);
  await b.click(pt, 'right');
  await b.click(await b.find('button', 'Personalizar', { exact: true }));
  await b.click(await b.find('button', 'Pôr do Sol no Algarve', { exact: true }));
});

await t.scenario('Ligar o computador ao Hotspot do telemóvel', async () => {
  await b.click(await b.find('button[role="switch"]'));
  await b.click(await b.find('button', 'Telemóvel (Hotspot)'));
  await b.type('Telemovel123');
  await b.click(await b.find('button', 'Seguinte', { exact: true }));
});

await t.scenario('Ativar Bluetooth e emparelhar auscultadores sem fios', async () => {
  await b.click(await b.find('nav button', 'Bluetooth e dispositivos'));
  await b.click(await b.find('button[role="switch"]'));
  await b.click(await b.find('button', 'Adicionar dispositivo'));
  await b.click(await b.find('button', 'Auscultadores Sony', { nth: 1 }));
});

t.finish();
