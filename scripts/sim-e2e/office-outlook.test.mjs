// E2E tests for Word, Excel, Impressora and Outlook training simulations.
// Usage: node scripts/sim-e2e/office-outlook.test.mjs [baseUrl] [outDir]
import { launch, runner } from './cdp.mjs';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || './.sim-e2e/office-outlook';
const b = await launch(OUT, 9335);

const saveAs = async () => {
  await b.click(await b.find('button', 'Ficheiro', { exact: true }));
  await b.click(await b.find('nav[aria-label="Ficheiro"] button', 'Guardar Como'));
  await b.click(await b.find('button', 'Procurar'));
  await b.type('Exercício');
  await b.click(await b.find('form button[type="submit"]', 'Guardar'));
};

// --- WORD ---
const t = runner(b, { base: BASE, module: 'word' });
await t.scenario('Escrever e guardar', async () => {
  await b.click(await b.find('textarea[aria-label="Documento"]'));
  await b.type('Olá, este é o meu primeiro texto.');
  await saveAs();
});

await t.scenario('Fazer um título bonito', async () => {
  await b.click(await b.find('textarea[aria-label="Documento"]'));
  await b.type('A Nossa Família');
  await b.key('Ctrl+A');
  await b.click(await b.find('button[aria-label="Negrito"]'));
  await b.click(await b.find('button[aria-label="Aumentar tamanho do tipo de letra"]'));
  await b.click(await b.find('button[aria-label="Centrar"]'));
  await saveAs();
});

await t.scenario('Escrever e imprimir uma carta', async () => {
  await b.click(await b.find('textarea[aria-label="Documento"]'));
  await b.type('Exma. Senhora, solicito a atualização dos meus dados.');
  await saveAs();
  await b.click(await b.find('button', 'Ficheiro', { exact: true }));
  await b.click(await b.find('nav[aria-label="Ficheiro"] button', 'Imprimir'));
  await b.click(await b.find('button', 'Imprimir', { exact: true }));
});

// --- EXCEL ---
t.setModule('excel');
await t.scenario('Escrever numa célula', async () => {
  await b.click(await b.find('table button[aria-label="A1"]'));
  await b.type('Despesas');
  await b.key('Enter');
});

await t.scenario('Somar e mostrar em euros', async () => {
  await b.click(await b.find('table button[aria-label="A3"]'));
  await b.click(await b.find('button', 'Soma Automática'));
  await b.key('Enter');
  await b.click(await b.find('table button[aria-label^="A3"]'));
  await b.click(await b.find('button', 'Geral'));
  await b.click(await b.find('button', 'Moeda', { exact: true }));
  await saveAs();
});

// --- IMPRESSORA ---
t.setModule('impressora');
await t.scenario('Imprimir a preto e branco', async () => {
  await b.click(await b.find('button', 'Ficheiro', { exact: true }));
  await b.click(await b.find('nav[aria-label="Ficheiro"] button', 'Imprimir'));
  await b.click(await b.find('button', 'Propriedades da Impressora'));
  await b.click(await b.find('[role="dialog"] label', 'Preto e branco'));
  await b.click(await b.find('[role="dialog"] button', 'OK', { exact: true }));
  await b.click(await b.find('button', 'Imprimir', { exact: true }));
});

await t.scenario('Imprimir páginas certas a preto', async () => {
  await b.click(await b.find('button', 'Ficheiro', { exact: true }));
  await b.click(await b.find('nav[aria-label="Ficheiro"] button', 'Imprimir'));
  await b.click(await b.find('button', 'Propriedades da Impressora'));
  await b.click(await b.find('[role="dialog"] label', 'Preto e branco'));
  await b.click(await b.find('[role="dialog"] button', 'OK', { exact: true }));
  await b.click(await b.find('input[placeholder="1-2"]'));
  await b.type('2');
  await b.click(await b.find('input[type="number"]'));
  await b.type('2');
  await b.click(await b.find('button', 'Imprimir', { exact: true }));
});

await t.scenario('Cancelar a impressão', async () => {
  await b.click(await b.find('button', 'Ficheiro', { exact: true }));
  await b.click(await b.find('nav[aria-label="Ficheiro"] button', 'Imprimir'));
  await b.click(await b.find('button[aria-label="Voltar ao documento"]'));
});

// --- OUTLOOK ---
t.setModule('outlook');
await t.scenario('Escrever um email novo', async () => {
  await b.click(await b.find('button', 'Novo e-mail'));
  await b.click(await b.find('label', 'Para'));
  await b.type('fernanda.sousa@gmail.com');
  await b.key('Enter');
  await b.click(await b.find('label', 'Assunto'));
  await b.type('Bom dia');
  await b.click(await b.find('textarea[aria-label="Corpo da mensagem"]'));
  await b.type('Bom dia, Fernanda! Como estás?');
  await b.click(await b.find('button', 'Enviar', { exact: true }));
});

await t.scenario('Criar uma pasta', async () => {
  await b.click(await b.find('button[title*="@"]'), 'right');
  await b.click(await b.find('button', 'Criar nova pasta'));
  await b.type('Família');
  await b.key('Enter');
});

await t.scenario('Marcar uma consulta no calendário', async () => {
  await b.click(await b.find('button[aria-label="Calendário"]'));
  await b.click(await b.find('button', 'Novo evento'));
  await b.click(await b.find('input[placeholder*="Consulta"]'));
  await b.type('Consulta médica');
  await b.click(await b.find('input[placeholder="DD/MM/AAAA"]'));
  await b.type('07/11/2026');
  await b.click(await b.find('button', 'Guardar', { exact: true }));
});

t.finish();
