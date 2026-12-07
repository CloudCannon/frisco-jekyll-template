// A small CDP check of the homepage's way into the room: About me -> tips dialog -> Let's go! -> orange circle -> room/#door,
// and the way back (the circle shrinking into About me). Only the navigation to room/#door is checked here, not the room itself.
//
// Serve the repo first:   python3 -m http.server 5179 --bind 127.0.0.1 --directory <repo>
// Run from the repo:      node tools/check-room-entry.mjs
// Environment: BASE (default http://127.0.0.1:5179), PROFILE_BASE (a folder for the throwaway Chrome profiles; default the OS temp
// folder), SHOTS (a folder for the screenshots; default none), CHROME (the Chrome binary).
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE || 'http://127.0.0.1:5179';
const PROFILES = process.env.PROFILE_BASE || path.join(os.tmpdir(), 'room-entry-check');
const SHOTS = process.env.SHOTS || '';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const GL = ['--use-angle=metal', '--ignore-gpu-blocklist', '--enable-webgl'];
const sleep = ms => new Promise(r => setTimeout(r, ms));

let failures = 0;
const check = (name, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  ' + detail}`); if (!ok) failures++; };

const WORDS = {
  title: 'For the best experience',
  items: ['Turn off power saving (Low Power Mode / Energy Saver). It slows the 3D down.', 'Turn your sound on. Headphones are nice.', 'A laptop or desktop works best.'],
  go: "Let's go!",
};

let seq = 0;
// one fresh Chrome per scenario. opts: phone, dark, reduce, flag (set sessionStorage['vi-room-back'] before load), hash, trace
async function session({ phone = false, dark = false, reduce = false, flag = false, hash = '', trace = false } = {}) {
  const prof = path.join(PROFILES, `p${process.pid}-${++seq}`);
  rmSync(prof, { recursive: true, force: true }); mkdirSync(prof, { recursive: true });
  const chrome = spawn(CHROME, ['--headless=new', ...GL, '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--window-size=1280,800', 'about:blank'], { stdio: 'ignore' });
  let ws, port = 0;
  for (let i = 0; i < 80 && !ws; i++) {
    await sleep(250);
    try {
      if (!port) { const f = readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8'); if (f.includes('\n')) port = +f.split('\n')[0] || 0; if (!port) continue; }
      const p = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page');
      if (p) ws = new WebSocket(p.webSocketDebuggerUrl);
    } catch {}
  }
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = {}, errors = [], navs = [], blocked = [];
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; return; }
    if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + d.params.args.map(a => a.value ?? a.description).join(' '));
    if (d.method === 'Page.frameNavigated' && !d.params.frame.parentId) navs.push({ t: Date.now(), url: d.params.frame.url + (d.params.frame.urlFragment || '') });
    if (d.method === 'Fetch.requestPaused') { blocked.push(d.params.request.url); send('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }); }
  };
  const send = (method, params = {}) => new Promise(r => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Fetch.enable', { patterns: [{ urlPattern: '*formspree.io*' }] });   // no request may reach formspree.io
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  if (phone) { await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true }); await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); }
  else await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  const features = [];
  features.push({ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' });   // headless Chrome defaults to dark
  if (reduce) features.push({ name: 'prefers-reduced-motion', value: 'reduce' });
  if (features.length) await send('Emulation.setEmulatedMedia', { features });
  if (flag) await send('Page.addScriptToEvaluateOnNewDocument', { source: "try { sessionStorage.setItem('vi-room-back', '1'); } catch (e) {}" });
  if (trace) {
    // one entry per animation frame from the start of the document: what the orange layer is doing
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { const log = window.__log = []; const f = () => {
      const w = document.getElementById('wipe'), d = document.documentElement;
      log.push([Math.round(performance.now()), d.dataset.back ? 'attr' : !w ? 'nowipe' : w.hidden ? 'hidden' : getComputedStyle(w).clipPath]);
      if (log.length < 600) requestAnimationFrame(f); }; requestAnimationFrame(f); })();` });
  }
  const evaluate = async expr => {
    const d = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (d.result.exceptionDetails) throw new Error(d.result.exceptionDetails.exception?.description || d.result.exceptionDetails.text);
    return d.result.result.value;
  };
  const waitFor = async (expr, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await evaluate(expr)) return true; } catch {} await sleep(100); } return false; };
  const shot = async name => {
    if (!SHOTS) return '';
    mkdirSync(SHOTS, { recursive: true });
    const d = await send('Page.captureScreenshot', { format: 'png' });
    const f = path.join(SHOTS, name + '.png'); writeFileSync(f, Buffer.from(d.result.data, 'base64')); return f;
  };
  // a trusted gesture at the centre of a selector: a touch tap on the phone, a mouse click otherwise
  const press = async sel => {
    const c = JSON.parse(await evaluate(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); })()`));
    await tapAt(c.x, c.y); return c;
  };
  const tapAt = async (x, y) => {
    if (phone) { await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
    else { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y }); await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 }); }
  };
  const key = async k => { const code = { Escape: 27 }[k]; await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k, windowsVirtualKeyCode: code }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: code }); };
  const close = async () => { try { ws.close(); } catch {} chrome.kill(); await sleep(400); try { rmSync(prof, { recursive: true, force: true }); } catch {} };
  await send('Page.navigate', { url: `${BASE}/${hash}` });
  const ready = await waitFor(`document.readyState === 'complete' && !!document.querySelector('.p-door')`);
  if (!ready) throw new Error('homepage did not load');
  return { evaluate, waitFor, shot, press, tapAt, key, close, send, errors, navs, blocked };
}

const radiusOf = s => { const m = /circle\(([\d.]+(?:e[+-]?\d+)?)px/.exec(s || ''); return m ? +m[1] : null; };
const fullRadius = (x, y, w, h) => Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
const ACTIVE = `document.activeElement && (document.activeElement.id || document.activeElement.className || document.activeElement.tagName)`;

// ---- 1-4 at one viewport: the dialog, closing, the prefetch, the way in
async function dialogAndGo(label, phone) {
  const p = await session({ phone });
  const W = phone ? 390 : 1280, H = phone ? 844 : 800;
  await p.press('.p-door');
  check(`${label} 1. About me opens #tips`, await p.waitFor(`!document.getElementById('tips').hidden`, 3000));
  const words = JSON.parse(await p.evaluate(`JSON.stringify({ title: document.getElementById('tips-title').textContent, items: [...document.querySelectorAll('#tips li')].map(l => l.textContent), go: document.getElementById('tips-go').textContent, focus: ${ACTIVE}, overflow: document.documentElement.style.overflow, card: (() => { const r = document.getElementById('tips-card').getBoundingClientRect(); return [r.left, r.right, r.width]; })() })`));
  check(`${label} 1. wording exact`, words.title === WORDS.title && JSON.stringify(words.items) === JSON.stringify(WORDS.items) && words.go === WORDS.go, JSON.stringify(words));
  check(`${label} 1. focus is on Let's go! and the page is locked`, words.focus === 'tips-go' && words.overflow === 'hidden', `focus=${words.focus} overflow=${words.overflow}`);
  check(`${label} 1. light theme: the card is the light translucent one`, /rgba?\(255, 255, 255/.test(await p.evaluate(`getComputedStyle(document.getElementById('tips-card')).backgroundColor`)), '');
  check(`${label} 1. the card fits the viewport with margins >= 16px`, words.card[0] >= 16 && W - words.card[1] >= 16, `left ${words.card[0].toFixed(1)}, right gap ${(W - words.card[1]).toFixed(1)}, width ${words.card[2].toFixed(1)}`);
  await sleep(500);   // the card's 400 ms fade-in
  await p.shot(`dialog-${label}-light`);
  await p.key('Escape'); await sleep(100);
  const esc = JSON.parse(await p.evaluate(`JSON.stringify({ hidden: document.getElementById('tips').hidden, focus: document.activeElement.className, overflow: document.documentElement.style.overflow })`));
  check(`${label} 2. Esc closes it and focus returns to About me`, esc.hidden && /p-door/.test(esc.focus) && esc.overflow === '', JSON.stringify(esc));
  await p.press('.p-door'); await p.waitFor(`!document.getElementById('tips').hidden`, 3000);
  await p.tapAt(4, 4); await sleep(150);
  const bd = JSON.parse(await p.evaluate(`JSON.stringify({ hidden: document.getElementById('tips').hidden, focus: document.activeElement.className })`));
  check(`${label} 2. clicking the backdrop closes it`, bd.hidden && /p-door/.test(bd.focus), JSON.stringify(bd));
  await p.press('.p-door'); await p.waitFor(`!document.getElementById('tips').hidden`, 3000);
  const pre = await p.evaluate(`document.querySelectorAll('link[rel="prefetch"][href$="room/index.html"]').length`);
  check(`${label} 3. the prefetch link for room/index.html was added once (after 3 openings)`, pre === 1, `count ${pre}`);
  // 4. Let's go!
  await sleep(450);
  const c = await p.press('#tips-go'); const t0 = Date.now();
  await sleep(300);
  const mid = JSON.parse(await p.evaluate(`JSON.stringify({ hidden: document.getElementById('wipe').hidden, clip: getComputedStyle(document.getElementById('wipe')).clipPath, bg: getComputedStyle(document.getElementById('wipe')).backgroundColor })`));
  const full = fullRadius(c.x, c.y, W, H), r = radiusOf(mid.clip);
  check(`${label} 4. at ~300 ms #wipe is visible and growing (0 < radius < full)`, !mid.hidden && r !== null && r > 0 && r < full, `radius ${r}px of ${full.toFixed(0)}px, clip ${mid.clip}, bg ${mid.bg}`);
  const at = /at ([\d.]+)px ([\d.]+)px/.exec(mid.clip);
  check(`${label} 4. the wipe grows from Let's go!'s centre (${c.x.toFixed(1)}, ${c.y.toFixed(1)})`, !!at && Math.abs(+at[1] - c.x) < 1 && Math.abs(+at[2] - c.y) < 1, mid.clip);
  const nav = await (async () => { for (let i = 0; i < 60; i++) { const n = p.navs.find(n => n.t >= t0 && /\/room\//.test(n.url)); if (n) return n; await sleep(50); } return null; })();
  check(`${label} 4. within 1.2 s the page navigates to /room/ with #door`, !!nav && nav.t - t0 <= 1200 && /\/room\/#door$/.test(nav.url), nav ? `${nav.t - t0} ms, ${nav.url}` : 'no navigation');
  check(`${label} no page errors (homepage)`, p.errors.length === 0, JSON.stringify(p.errors));
  check(`${label} no request to formspree.io`, p.blocked.length === 0, JSON.stringify(p.blocked));
  await p.close();
}

async function darkDialog() {
  const p = await session({ dark: true });
  await p.press('.p-door'); await p.waitFor(`!document.getElementById('tips').hidden`, 3000); await sleep(500);
  const card = await p.evaluate(`getComputedStyle(document.getElementById('tips-card')).backgroundColor`);
  await p.shot('dialog-dark');
  check('dark: the dialog opens with the dark card', /rgba?\(38, 38, 42/.test(card), card);
  check('dark: no page errors', p.errors.length === 0, JSON.stringify(p.errors));
  await p.close();
}

async function midGrowShot() {
  const p = await session();
  await p.press('.p-door'); await p.waitFor(`!document.getElementById('tips').hidden`, 3000); await sleep(500);
  await p.press('#tips-go'); await sleep(320);
  await p.evaluate(`document.getAnimations().forEach(a => a.pause())`);   // hold the circle mid-grow for the screenshot
  const clip = await p.evaluate(`getComputedStyle(document.getElementById('wipe')).clipPath`);
  await p.shot('wipe-mid-grow');
  check('mid-grow shot taken with the circle partway', radiusOf(clip) > 0, clip);
  await p.close();
}

// ---- 5. the way back
async function back() {
  const p = await session({ flag: true, hash: '#p-about', trace: true });
  await sleep(1800);
  const log = await p.evaluate(`window.__log`);
  const kind = e => e[1] === 'attr' || e[1] === 'none' ? 'cover' : e[1] === 'hidden' ? 'hidden' : e[1] === 'nowipe' ? 'nowipe' : 'clip';
  const first = log.find(e => kind(e) !== 'nowipe'), iClip = log.findIndex(e => kind(e) === 'clip'), iHide = log.findIndex((e, i) => i > iClip && kind(e) === 'hidden');
  check('back: on the first frame the page is covered (data-back or the wipe)', !!first && kind(first) === 'cover' || (!!first && kind(first) === 'clip'), JSON.stringify(first));
  check('back: no frame between the load and the cover shows the bare page', log.slice(0, iClip).every(e => kind(e) !== 'hidden'), `frames before the shrink: ${log.slice(0, iClip).map(e => e[1]).filter((v, i, a) => a.indexOf(v) === i).join(' | ')}`);
  const radii = log.filter(e => kind(e) === 'clip').map(e => radiusOf(e[1]));
  check('back: the circle shrinks (radius falls from near full to 0)', radii.length > 3 && radii[0] > radii[radii.length - 1] && radii.every((r, i) => i === 0 || r <= radii[i - 1] + 0.5), `${radii.length} frames, ${radii[0]?.toFixed(0)}px -> ${radii[radii.length - 1]?.toFixed(0)}px`);
  const tHide = iHide >= 0 ? log[iHide][0] - log[iClip][0] : null;
  check('back: hidden within 1 s of the shrink starting', tHide !== null && tHide <= 1000, `${tHide} ms (the shrink is ~600 ms)`);
  const end = JSON.parse(await p.evaluate(`JSON.stringify({ flag: sessionStorage.getItem('vi-room-back'), hiddenWipe: document.getElementById('wipe').hidden, attr: document.documentElement.dataset.back || null, focus: document.activeElement.className, hash: location.hash, anims: document.getElementById('wipe').getAnimations().length })`));
  check('back: the flag is cleared and the wipe is gone', end.flag === null && end.hiddenWipe && end.attr === null && end.anims === 0, JSON.stringify(end));
  check('back: focus lands on About me', /p-door/.test(end.focus) && end.hash === '#p-about', JSON.stringify(end));
  check('back: no page errors', p.errors.length === 0, JSON.stringify(p.errors));
  await p.close();
}

// ---- 6. reduced motion
async function reduced() {
  const p = await session({ reduce: true });
  await p.press('.p-door'); await p.waitFor(`!document.getElementById('tips').hidden`, 3000);
  await sleep(100);
  const anim = await p.evaluate(`document.getElementById('tips-card').getAnimations().length`);
  check("reduced: the dialog's card has no fade animation", anim === 0, `animations ${anim}`);
  const c = await p.press('#tips-go'); const t0 = Date.now();
  let seen = null; try { seen = await p.evaluate(`!document.getElementById('wipe').hidden`); } catch { seen = 'navigated'; }
  const nav = await (async () => { for (let i = 0; i < 40; i++) { const n = p.navs.find(n => n.t >= t0 && /\/room\//.test(n.url)); if (n) return n; await sleep(50); } return null; })();
  check("reduced: Let's go! navigates at once with no wipe", seen !== true && !!nav && nav.t - t0 < 400 && /\/room\/#door$/.test(nav.url), `wipe visible: ${seen}, ${nav ? nav.t - t0 + ' ms ' + nav.url : 'no navigation'}`);
  check('reduced: no page errors (homepage)', p.errors.length === 0, JSON.stringify(p.errors));
  await p.close();
  const q = await session({ reduce: true, flag: true, hash: '#p-about', trace: true });
  await sleep(1200);
  const log = await q.evaluate(`window.__log`);
  const shown = log.filter(e => e[1] !== 'hidden' && e[1] !== 'nowipe');
  const end = JSON.parse(await q.evaluate(`JSON.stringify({ flag: sessionStorage.getItem('vi-room-back'), wipeHidden: document.getElementById('wipe').hidden, attr: document.documentElement.dataset.back || null })`));
  check('reduced back: no wipe on any frame, no cover, and the flag is cleared', shown.length === 0 && end.wipeHidden && end.attr === null && end.flag === null, `${log.length} frames, covered frames ${shown.length}, ${JSON.stringify(end)}`);
  check('reduced back: no page errors', q.errors.length === 0, JSON.stringify(q.errors));
  await q.close();
}

// ---- 7. ROOM_READY = false still reaches soon(): a const can't be patched in the page, so read the source
function soonStillThere() {
  const js = readFileSync(path.join(REPO, 'assets/site.js'), 'utf8'), css = readFileSync(path.join(REPO, 'assets/site.css'), 'utf8');
  check('ROOM_READY = true is set, and false still routes About me to soon()', /const ROOM_READY = true;/.test(js) && /if \(ROOM_READY\) openTips\(b\); else soon\(b\);/.test(js) && /function soon\(el\)/.test(js) && /\.soon \{/.test(css), 'site.js: ROOM_READY / openTips-or-soon / function soon; site.css: .soon');
}

soonStillThere();
await dialogAndGo('desktop', false);
await dialogAndGo('phone', true);
await darkDialog();
await midGrowShot();
await back();
await reduced();
console.log(failures ? `${failures} FAILED` : 'all passed');
process.exit(failures ? 1 : 0);
