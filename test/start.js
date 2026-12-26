// Checks that a running game really works: loads, shows the menu, starts a flight and keeps drawing.
// node start.js <debugging port> <picture folder>
const fs = require('fs'), [, , port, dir] = process.argv, t0 = Date.now();
const sleep = ms => new Promise(r => setTimeout(r, ms)), log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(0) + ' s', ...a);
const fail = m => { log('FAILED: ' + m); process.exit(1) };
(async () => {
  fs.mkdirSync(dir, { recursive: true });
  let page;
  for (let i = 0; i < 120 && !page; i++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type == 'page' && x.url.startsWith('game:')) } catch { } if (!page) await sleep(250) }
  if (!page) fail('the game window did not open');
  log('window open');
  const ws = new WebSocket(page.webSocketDebuggerUrl), wait = {}, errors = []; let id = 0;
  await new Promise(r => ws.onopen = r); ws.onclose = () => fail('the game closed itself');
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) wait[m.id]?.(m); else if (m.method == 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text) };
  const send = (method, params = {}) => new Promise(r => { wait[++id] = r; ws.send(JSON.stringify({ id, method, params })) });
  const js = async expression => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true })).result?.result?.value;
  const until = async (what, expression, seconds) => { let old; for (const end = Date.now() + seconds * 1e3; Date.now() < end; await sleep(1000)) { if (await js(expression)) return log(what); const now = await js(`document.querySelector('#msg')?.textContent + ' ' + document.querySelector('#bar')?.firstChild.style.width`); if (now != old) log('  ' + (old = now)) } await shot('failed.png'); fail(what + ' did not happen. Page says: ' + await js('document.body.innerText.slice(0,300)')) };
  const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'png' }); if (r.result) fs.writeFileSync(dir + '/' + name, Buffer.from(r.result.data, 'base64')); return r.result?.data.length };
  await send('Runtime.enable'); await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  // no graphics card on the test computer: a small picture keeps the wait short
  await send('Emulation.setDeviceMetricsOverride', { width: 640, height: 360, deviceScaleFactor: 1, mobile: false });
  log('graphics:', await js(`(()=>{const g=document.createElement('canvas').getContext('webgl2');if(!g)return'none';const e=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)})()`));
  await js(`localStorage.fs_q='low';setTimeout(()=>location.reload(),50)`); await sleep(1500);
  await until('menu open', `!!document.querySelector('#menu.on')`, 600);
  await shot('menu.png');
  await js(`document.getElementById('fly').click()`);
  await until('flying', `!document.querySelector('.panel.on')`, 60);
  const frames = await js(`new Promise(r=>{let n=0;const t=performance.now(),f=()=>{n++;performance.now()-t>30000?r(n):requestAnimationFrame(f)};f()})`);
  const size = await shot('flying.png');
  log(frames + ' pictures drawn in 30 s, picture size ' + size);
  if (!(frames > 2)) fail('the game does not keep drawing');
  if (!(size > 60000)) fail('the picture is empty');
  if (errors.length) fail('errors in the game:\n' + errors.slice(0, 5).join('\n'));
  log('PASSED'); process.exit(0);
})().catch(e => fail(e.stack));
