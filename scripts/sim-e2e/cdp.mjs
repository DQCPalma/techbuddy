// Tiny Chrome DevTools Protocol driver for simulation e2e tests: real mouse
// (left, right, double click), keyboard shortcuts and typing in headless Chrome.
// No dependencies. Usage: see explorer.test.mjs.
import { spawn } from 'child_process';
import { writeFileSync, mkdirSync } from 'fs';

// Override with CHROME_PATH on macOS/Linux.
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch(outDir, port = 9334, size = [1400, 1000]) {
  mkdirSync(outDir, { recursive: true });
  const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${outDir}/profile`, `--window-size=${size[0]},${size[1]}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  let ws;
  for (let i = 0; i < 60 && !ws; i++) {
    try {
      const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
      if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
    } catch {}
    await sleep(250);
  }
  if (!ws) throw new Error('Chrome did not start');
  if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
    if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map((a) => a.value ?? a.description).join(' '));
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable');
  await send('Runtime.enable');

  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? 'eval error');
    return r.result?.result?.value;
  };

  // Find an element by CSS selector + optional text, return its centre.
  const find = async (sel, text, { exact = false, nth = 0 } = {}) => {
    const r = await ev(`(() => {
      const els = [...document.querySelectorAll(${JSON.stringify(sel)})].filter(e => {
        const t = (e.innerText || e.getAttribute('aria-label') || e.value || '').trim();
        return ${text == null ? 'true' : exact ? `t === ${JSON.stringify(text)}` : `t.includes(${JSON.stringify(text)})`};
      }).filter(e => e.getBoundingClientRect().width > 0);
      const e = els[${nth}];
      if (!e) return null;
      e.scrollIntoView({ block: 'center' });
      const b = e.getBoundingClientRect();
      return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
    })()`);
    if (!r) throw new Error(`not found: ${sel} ${text ?? ''}`);
    return r;
  };

  const mouse = async (type, p, button = 'left', clickCount = 1) => send('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button, clickCount, buttons: type === 'mouseReleased' ? 0 : button === 'right' ? 2 : 1 });
  const click = async (p, button = 'left', count = 1) => {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y });
    for (let c = 1; c <= count; c++) {
      await mouse('mousePressed', p, button, c);
      await mouse('mouseReleased', p, button, c);
    }
    await sleep(250);
  };
  const hover = async (p) => { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y }); await sleep(250); };

  const KEYS = { Enter: [13, '\r'], F2: [113, ''], Delete: [46, ''], Escape: [27, ''] };
  const key = async (combo) => {
    const parts = combo.split('+');
    const k = parts.pop();
    const mods = (parts.includes('Alt') ? 1 : 0) | (parts.includes('Ctrl') ? 2 : 0) | (parts.includes('Shift') ? 8 : 0);
    const [code, text] = KEYS[k] ?? [k.toUpperCase().charCodeAt(0), mods ? '' : k.toLowerCase()];
    const keyName = KEYS[k] ? k : k.length === 1 ? (parts.includes('Shift') ? k.toUpperCase() : k.toLowerCase()) : k;
    await send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: keyName, windowsVirtualKeyCode: code, modifiers: mods, text: text || undefined });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: keyName, windowsVirtualKeyCode: code, modifiers: mods });
    await sleep(200);
  };
  const type = async (text) => { await send('Input.insertText', { text }); await sleep(250); };

  const go = async (url) => { await send('Page.navigate', { url }); await sleep(2500); };
  const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${outDir}/${name}.png`, Buffer.from(r.result.data, 'base64')); };
  const close = () => { try { ws.close(); } catch {} try { proc.kill(); } catch {} };
  // HTML5 drag and drop from the element matching (srcSel, srcText) onto (dstSel, dstText).
  const dragDrop = async (srcSel, srcText, dstSel, dstText) => {
    const ok = await ev(`(() => {
      const pick = (sel, text) => [...document.querySelectorAll(sel)].find((e) => (e.innerText || '').includes(text));
      const src = pick(${JSON.stringify(srcSel)}, ${JSON.stringify(srcText)});
      const dst = pick(${JSON.stringify(dstSel)}, ${JSON.stringify(dstText)});
      if (!src || !dst) return false;
      const dt = new DataTransfer();
      src.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
      dst.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
      dst.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
      src.dispatchEvent(new DragEvent('dragend', { bubbles: true, dataTransfer: dt }));
      return true;
    })()`);
    if (!ok) throw new Error(`dragDrop: not found ${srcText} -> ${dstText}`);
    await sleep(400);
  };

  return { send, ev, find, click, hover, key, type, go, shot, close, errors, sleep, dragDrop };
}

/**
 * Small test runner for the training page of one module.
 * t.scenario(title, fn): opens the scenario, runs fn, passes if it ends with
 * the "Muito bem" screen. t.check(label, bool). t.finish() prints a summary,
 * console errors, and exits 1 on any failure.
 */
export function runner(b, { base, module: initialModule, profile = { firstName: 'Maria', lastName: 'Fernandes' } }) {
  const results = [];
  let ready = false;
  let mod = initialModule;
  const log = (ok, label) => {
    results.push({ ok, label });
    console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
  };
  const open = async (title) => {
    if (!ready) {
      await b.go(base + '/');
      await b.ev(`localStorage.setItem('techbuddy-profile', ${JSON.stringify(JSON.stringify(profile))})`);
      ready = true;
    }
    await b.go(`${base}/modulo/${mod}/treino`);
    await b.click(await b.find('main button', title));
    await b.sleep(1500);
  };
  return {
    open,
    setModule: (next) => { mod = next; },
    check: (label, ok) => log(!!ok, label),
    async scenario(title, fn) {
      try {
        await open(title);
        await fn();
        await b.sleep(400);
        const ok = await b.ev(`document.body.innerText.includes('Muito bem')`);
        if (!ok) await b.shot('fail-' + title.replace(/[^\w]+/g, '_'));
        log(ok, title);
      } catch (e) {
        await b.shot('error-' + title.replace(/[^\w]+/g, '_')).catch(() => {});
        log(false, `${title} (${e.message})`);
      }
    },
    finish() {
      const failed = results.filter((r) => !r.ok).length;
      console.log(`
${results.length - failed}/${results.length} passed. Console errors: ${b.errors.length}`);
      for (const e of [...new Set(b.errors.map((x) => String(x).slice(0, 300)))]) console.log('  ERR', e);
      b.close();
      setTimeout(() => process.exit(failed || b.errors.length ? 1 : 0), 80);
    },
  };
}
