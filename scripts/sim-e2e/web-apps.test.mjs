// E2E tests for Chrome, Google Keep, Spotify and AI training simulations.
// Usage: node scripts/sim-e2e/web-apps.test.mjs [baseUrl] [outDir]
import { launch, runner } from './cdp.mjs';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || './.sim-e2e/web-apps';
const b = await launch(OUT, 9336);
const t = runner(b, { base: BASE, module: 'google-chrome' });

// --- GOOGLE CHROME ---
await t.scenario('Abrir um site', async () => {
  await b.click(await b.find('input[aria-label="Barra de endereço"]'));
  await b.type('google.pt');
  await b.key('Enter');
});

await t.scenario('Procurar bilhetes de comboio', async () => {
  await b.click(await b.find('input[placeholder="Pesquisar no Google"]'));
  await b.type('bilhetes comboio lisboa porto');
  await b.key('Enter');
  await b.click(await b.find('button', 'CP — Comboios de Portugal'));
  await b.click(await b.find('button[aria-label="Marcar este separador"]'));
  await b.click(await b.find('[role="dialog"] button', 'Concluído'));
});

await t.scenario('Abrir um site num separador novo', async () => {
  await b.click(await b.find('button[aria-label="Novo separador"]'));
  await b.click(await b.find('input[aria-label="Barra de endereço"]'));
  await b.type('ipma.pt');
  await b.key('Enter');
  await b.click(await b.find('button[aria-label="Marcar este separador"]'));
  await b.click(await b.find('[role="dialog"] button', 'Concluído'));
});

// --- GOOGLE KEEP ---
t.setModule('google-keep');
await t.scenario('Definir um lembrete', async () => {
  await b.click(await b.find('button', 'Tirar uma nota'));
  await b.click(await b.find('textarea[placeholder*="Escreve a tua nota"]'));
  await b.type('Ligar à médica amanhã');
  await b.click(await b.find('button[aria-label="Lembrar-me"]'));
  await b.click(await b.find('button', 'Amanhã'));
  await b.click(await b.find('button', 'Concluído', { exact: true }));
});

await t.scenario('Apagar uma nota', async () => {
  await b.click(await b.find('input[placeholder="Pesquisar nas notas"]'));
  await b.type('aniversários');
  await b.click(await b.find('button[aria-label="Mais"]'));
  await b.click(await b.find('button', 'Eliminar nota'));
});

// --- SPOTIFY ---
t.setModule('spotify');
await t.scenario('Ouvir uma música', async () => {
  await b.click(await b.find('button[aria-label="Reproduzir Fá-la nana"]'));
  await b.click(await b.find('button[aria-label="Pausa"]'));
});

await t.scenario('Montar a tua coletânea', async () => {
  await b.click(await b.find('button[aria-label="Criar"]'));
  await b.click(await b.find('button', 'Playlist', { exact: true }));
  await b.click(await b.find('button[title="Editar detalhes"]'));
  await b.type('As minhas favoritas');
  await b.click(await b.find('[role="dialog"] button', 'Guardar'));
  await b.click(await b.find('input[aria-label="O que queres ouvir?"]'));
  await b.type('Lisboa Antiga');
  await b.click(await b.find('button[aria-label="Mais opções de Lisboa Antiga"]'));
  await b.click(await b.find('button', 'Adicionar à playlist'));
  await b.click(await b.find('button', 'As minhas favoritas', { exact: true, nth: 1 }));
});

// --- FERRAMENTAS DE IA ---
t.setModule('ferramentas-ia');
await t.scenario('Enviar um pedido com o teclado', async () => {
  await b.click(await b.find('textarea[aria-label="Pergunta o que quiseres"]'));
  await b.type('Dá-me uma ideia simples para o jantar.');
  await b.key('Enter');
});

await t.scenario('Fazer uma pergunta ao Copilot', async () => {
  await b.click(await b.find('textarea[aria-label="Envia uma mensagem ao Copilot"]'));
  await b.type('Como passo fotografias do telemóvel para o computador?');
  await b.click(await b.find('button[aria-label="Enviar"]'));
});

await t.scenario('Escrever, copiar e recomeçar', async () => {
  await b.click(await b.find('textarea[aria-label="Pergunta o que quiseres"]'));
  await b.type('Ajuda-me a escrever um email de agradecimento.');
  await b.click(await b.find('button[aria-label="Enviar"]'));
  await b.click(await b.find('button[aria-label="Copiar"]'));
  await b.click(await b.find('button', 'Novo chat'));
});

t.finish();
