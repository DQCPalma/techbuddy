// E2E tests for Facebook, Instagram, Microsoft Store and Segurança Online.
// Usage: node scripts/sim-e2e/social-store-security.test.mjs [baseUrl] [outDir]
import { launch, runner } from './cdp.mjs';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || './.sim-e2e/social-store-security';
const b = await launch(OUT, 9337);
const t = runner(b, { base: BASE, module: 'facebook' });

// --- FACEBOOK ---
await t.scenario('Publicar uma mensagem', async () => {
  await b.click(await b.find('button', 'Em que estás a pensar'));
  await b.type('Bom dia a todos!');
  await b.click(await b.find('[role="dialog"] button', 'Publicar'));
});

await t.scenario('Aceitar um pedido de amizade', async () => {
  await b.click(await b.find('button[aria-label="Amigos"]'));
  await b.click(await b.find('button', 'Confirmar'));
});

await t.scenario('Partilhar uma publicação', async () => {
  await b.click(await b.find('button', 'Partilhar', { exact: true, nth: 1 }));
  await b.click(await b.find('button', 'Partilhar agora'));
});

await t.scenario('Procurar um amigo', async () => {
  await b.click(await b.find('input[aria-label="Pesquisar no Facebook"]'));
  await b.type('Maria');
  await b.key('Enter');
  await b.click(await b.find('button[aria-label="Início"]'));
});

// --- INSTAGRAM ---
t.setModule('instagram');
await t.scenario('Ver uma história', async () => {
  await b.click(await b.find('button', 'neta_sofia'));
  await b.click(await b.find('button[aria-label="Fechar história"]'));
});

await t.scenario('Procurar um tema', async () => {
  await b.click(await b.find('aside button', 'Pesquisar'));
  await b.type('viagens');
  await b.click(await b.find('aside button', 'Início'));
});

await t.scenario('Publicar uma fotografia', async () => {
  await b.click(await b.find('aside button', 'Criar'));
  await b.click(await b.find('[role="dialog"] button', 'Selecionar do computador'));
  await b.click(await b.find('[role="dialog"] input[aria-label="Legenda"]'));
  await b.type('Dia feliz');
  await b.click(await b.find('[role="dialog"] button', 'Partilhar'));
});

// --- MICROSOFT STORE ---
t.setModule('microsoft-store');
await t.scenario('Procurar e instalar rapidamente', async () => {
  await b.click(await b.find('input[type="search"]'));
  await b.type('WhatsApp');
  await b.key('Enter');
  await b.click(await b.find('button[aria-label="WhatsApp"]'));
  await b.click(await b.find('button', 'Obter', { exact: true }));
});

// --- SEGURANÇA ONLINE ---
t.setModule('seguranca-online');
await t.scenario('Reconhecer um email falso', async () => {
  await b.click(await b.find('button', 'Denunciar'));
  await b.click(await b.find('button', 'Phishing', { exact: true }));
});

await t.scenario('Mensagem falsa no telemóvel', async () => {
  const pt = await b.find('button', 'CTT: a sua encomenda');
  await b.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pt.x, y: pt.y });
  await b.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1, buttons: 1 });
  await b.sleep(700);
  await b.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1, buttons: 0 });
  await b.sleep(300);
  await b.click(await b.find('button[aria-label="Bloquear"]'));
  await b.click(await b.find('[role="dialog"] button', 'OK', { exact: true }));
});

await t.scenario('Janela de vírus falsa', async () => {
  await b.click(await b.find('button[aria-label="Fechar separador"]'));
});

await t.scenario('Criar uma palavra-passe forte', async () => {
  await b.click(await b.find('input[aria-label="Palavra-passe de treino"]'));
  await b.type('Trilho-Rocha-Lua-Café');
  await b.click(await b.find('button', 'Criar conta', { exact: true }));
});

t.finish();
