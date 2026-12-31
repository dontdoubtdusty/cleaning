// Supplies "Requested" and map overdue shading check for Big Shiny 0.58.0+: drives the app in headless Edge. A v17 save
// migrates to v18 (requested cleared on junk); a low supply can be marked requested from Today's Running low card and
// from Supplies, sorts after the ones not requested, shows its date, and Undo works; counting it up clears the request
// (with Undo), counting down does not; the Rounds map stripes rooms 1-6 days overdue lightly and 7+ days densely, with
// "+Nd" badges and the days in the room's label; nothing changes in the map editor; fits 320px; screenshots.
// Run: node cleaning/claude/check-requested.js <cleaning folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9360, WEB = 8806;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { if (q.url.startsWith("/blank")) { r.writeHead(200, { "Content-Type": "text/html" }); r.end("<p>blank</p>"); return; } const f = path.join(APP, decodeURIComponent(q.url.split("?")[0]) === "/" ? "index.html" : decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "text/plain" }); r.end(b); }); }).listen(WEB);

(async () => {
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1800, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  // Screenshot of just the Life Savers card
  const shot = async name => { const b = await ev(`(()=>{const c=CARD();c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: b.x - 8, y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  const go = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1500);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app')`).catch(() => false)); i++) await sleep(250); };
  const put = async save => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/blank` }); await sleep(600); await ev(`localStorage.clear();localStorage.setItem('cleaning-v1',${JSON.stringify(JSON.stringify(save))})`); await go(); };
  const toastText = () => ev(`document.querySelector('#toast span')?.textContent||''`);
  const shotOf = async (name, js) => { const b = await ev(`(()=>{const c=${js};c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 10), y: b.y - 10, width: b.w + 20, height: b.h + 20, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const LOWCARD = `[...document.querySelectorAll('#app .card.warn')].find(c=>/Running low/.test(c.textContent))`;

  // 1. A v17 save migrates to v18: junk requested marks cleared, real ones kept
  await go(); await ev(`S.set.welcome=0;save();flush&&flush()`).catch(() => {});
  const base = await ev(`JSON.parse(JSON.stringify(S))`);
  base.v = 17; base.props[0].sup[0].rq = "x"; base.props[0].sup[1].rq = 1766300000000; delete base.props[0].sup[2].rq;
  await put(base);
  const m = await ev(`({v:S.v,rq:P().sup.slice(0,3).map(s=>s.rq),unread:localStorage.getItem('cleaning-v1-unreadable')})`);
  console.log("  migrated:", JSON.stringify(m));
  ok(m.v >= 18 && m.rq[0] === null && m.rq[1] === 1766300000000 && m.rq[2] === null && m.unread === null, "v17 save migrates to v18: junk cleared, a real date kept, missing becomes null");

  // 2. Two low supplies on Today: mark one requested; it moves after the other, shows its date, Undo clears it
  await ev(`(()=>{P().sup.forEach(s=>s.rq=null);const a=P().sup[0],b=P().sup[1];Object.assign(a,{q:1,low:2,u:'boxes',w:'Floor 1 closet'});Object.assign(b,{q:0,low:1,u:'bottles'});save();goTab('today');R()})()`); await sleep(300);
  const names = () => ev(`[...${LOWCARD}.querySelectorAll('.lowr b')].map(b=>b.textContent)`);
  const n0 = await names(); console.log("  low:", JSON.stringify(n0));
  await ev(`${LOWCARD}.querySelector('.lowr .rqb').click()`); await sleep(200);
  const first = n0[0], n1 = await names();
  ok((await ev(`P().sup.find(s=>s.n==${JSON.stringify(first)}).rq>0`)) && n1[1] === first, "marked from Today: saved, and it moves below the one not requested");
  ok(/marked requested/.test(await toastText()) && (await ev(`[...${LOWCARD}.querySelectorAll('.lowr')].some(r=>/requested /.test(r.textContent)&&r.querySelector('.rqb.on[aria-pressed=true]'))`)), "toast, 'requested <date>' line and a pressed Requested button");
  await shotOf("1-today-low", LOWCARD);
  await ev(`document.querySelector('#toast [data-a=undo]').click()`); await sleep(200);
  ok((await ev(`P().sup.find(s=>s.n==${JSON.stringify(first)}).rq`)) === null, "Undo clears it again");
  await ev(`${LOWCARD}.querySelector('.lowr .rqb').click()`); await sleep(200);

  // 3. Supplies tab: the tag on the row, the toggle inside, + clears it (Undo restores), - does not
  await ev(`goTab('sup')`); await sleep(300);
  const i0 = await ev(`P().sup.findIndex(s=>s.n==${JSON.stringify(first)})`);
  ok(/Requested /.test(await ev(`document.querySelectorAll('details.sup')[${i0}].querySelector('summary').textContent`)), "Supplies row shows a Requested <date> tag");
  await ev(`document.querySelectorAll('details.sup')[${i0}].open=true`); await sleep(100);
  await shotOf("2-supplies", `document.querySelectorAll('details.sup')[${i0}]`);
  await ev(`document.querySelector('button[data-a=qty][data-i="${i0}"][data-d="-1"]').click()`); await sleep(200);
  ok((await ev(`P().sup[${i0}].rq`)) > 0, "counting down keeps the request");
  await ev(`document.querySelector('button[data-a=qty][data-i="${i0}"][data-d="1"]').click()`); await sleep(200);
  ok((await ev(`P().sup[${i0}].rq`)) === null && /Restocked/.test(await toastText()), "counting up clears it: 'Restocked'");
  await ev(`document.querySelector('#toast [data-a=undo]').click()`); await sleep(200);
  ok((await ev(`P().sup[${i0}].rq`)) > 0, "Undo puts the request back");
  await ev(`document.querySelectorAll('details.sup')[${i0}].querySelector('.rqb').click()`); await sleep(200);
  ok((await ev(`P().sup[${i0}].rq`)) === null && /request cleared/.test(await toastText()), "the toggle inside the row clears it");
  await ev(`flush()`); ok((await ev(`JSON.parse(localStorage.getItem('cleaning-v1')).props[0].sup[${i0}].rq`)) === null, "saved to storage");
  await ev(`P().sup[${i0}].rq=Date.now();save();R()`);
  await size(320); await sleep(250);
  const f = await ev(`(()=>{const c=${LOWCARD},r=c.getBoundingClientRect(),b=[...c.querySelectorAll('.rqb')].map(x=>x.getBoundingClientRect());return {right:r.right,sw:document.documentElement.scrollWidth,minH:Math.min(...b.map(x=>x.height)),maxR:Math.max(...b.map(x=>x.right))}})()`);
  console.log("  320:", JSON.stringify(f));
  ok(f.right <= 320 && f.sw <= 320 && f.minH >= 48 && f.maxR <= 320, "Running low fits 320px, Requested buttons 48px tall");
  await shotOf("3-low-320", LOWCARD); await size(412);

  // 4. Map: a room 3 days overdue gets light stripes and "+3d", a room 13 days overdue dense stripes and "+13d"
  const setup = await ev(`(()=>{const p=P(),dust=p.std.find(t=>t.n=='Dust'),as=p.areas.filter(a=>a.fl==p.floors[0].id&&a.lay),A=as[0],B=as[1];
    [A,B].forEach(a=>a.sf[dust.id]='weekly');const day=864e5;
    [[A,10],[B,20]].forEach(([a,n])=>{const e=entry(a,{id:dust.id,n:'Dust'});e.at=Date.now()-n*day;S.log.push(e)});buildIndex();save();VIEW='map';FV=null;goTab('rounds');return [A.n,B.n]})()`); await sleep(400);
  console.log("  rooms:", JSON.stringify(setup));
  const mp = await ev(`(()=>{const b=document.querySelector('.board');return {od1:b.querySelectorAll('path.odp.od1').length,od2:b.querySelectorAll('path.odp.od2').length,badges:[...b.querySelectorAll('.odb')].map(x=>x.textContent),labels:[...b.querySelectorAll('button.rl')].map(x=>x.getAttribute('aria-label')).filter(l=>/overdue/.test(l))}})()`);
  console.log("  map:", JSON.stringify(mp));
  ok(mp.od1 === 1 && mp.od2 === 1 && mp.badges.includes("+3d") && mp.badges.includes("+13d"), "light stripes and +3d on one room, dense stripes and +13d on the other");
  ok(mp.labels.some(l => /3 days overdue/.test(l)) && mp.labels.some(l => /13 days overdue/.test(l)), "room labels say how many days overdue");
  await shotOf("4-map", `document.querySelector('.board')`);
  await ev(`S.set.theme='dark';R()`); await sleep(250); await shotOf("5-map-dark", `document.querySelector('.board')`); await ev(`S.set.theme='light';R()`);
  await ev(`EL=P().floors[0].id;goTab('setup')`); await sleep(300);
  ok((await ev(`document.querySelectorAll('.board.edit .odp,.board.edit .odb').length`)) === 0, "the map editor shows no overdue stripes");

  console.log(fails ? `RESULT: ${fails} FAILED` : "RESULT: ALL PASS");
  ws.close(); ed.kill(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
