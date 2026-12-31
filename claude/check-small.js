// Catch Up in Big Shiny 0.59.0+: S21 search tasks in every area (and check them off there), S3 history as a CSV file,
// S4 Welcome back after 7+ days with an overdue pile (Start from today), S2 snapshot.
// Run: node cleaning/claude/check-small.js <cleaning folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9368, WEB = 8814;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });

(async () => {
  await new Promise(r => srv.listen(WEB, r));
  fs.mkdirSync(OUT, { recursive: true });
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
  const card = t => t[0]=='#'?`document.querySelector(${JSON.stringify(t)})`:`[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('h3')?.textContent.replace(/^!/,'').startsWith(${JSON.stringify(t)}))`;
  // Screenshot of one card, found by its heading
  const shot = async (t, name) => { const b = await ev(`(()=>{const c=${card(t)};if(!c)return null;scrollTo(0,0);const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    if (!b) { ok(false, "card for screenshot: " + t); return; }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const open = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1200);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app .card')`).catch(() => false)); i++) await sleep(250); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await open();
  await ev(`S.set.theme='light';delete S.set.welcome;S.set.lastBk=Date.now();save();R()`);

  // S21: search on Rounds
  await ev(`T='rounds';R()`);
  ok(await ev(`!!document.getElementById('tsrch')&&document.getElementById('tsrR').textContent==''`), "Rounds has a search box, no results until something is typed");
  const pick = await ev(`(()=>{const a=P().areas.find(a=>tasksOf(a).length>1);const t=tasksOf(a)[0];return {a:a.id,t:t.id,n:t.n,an:areaName(a)}})()`);
  const word = pick.n.split(/\s+/).sort((x, y) => y.length - x.length)[0].toLowerCase();
  await ev(`(()=>{const i=document.getElementById('tsrch');i.focus();i.value=${JSON.stringify(word.toUpperCase())};i.dispatchEvent(new Event('input',{bubbles:true}))})()`);
  const res = await ev(`[...document.querySelectorAll('#tsrR .srt')].map(r=>r.textContent)`);
  ok(/\d+ matches/.test(await ev(`document.getElementById('tsrR').textContent`)), "says how many matches");
  ok(res.length > 0 && res.some(x => x.includes(pick.n)), `typing "${word.toUpperCase()}" (any case) finds "${pick.n}" (${res.length} matches)`);
  ok(await ev(`document.activeElement.id=='tsrch'`), "the box keeps focus while typing");
  const byArea = await ev(`searchHits(${JSON.stringify(pick.an.split(' › ').pop())}).length`);
  ok(byArea >= 2, "an area's name finds its tasks: " + byArea);
  ok((await ev(`searchHits('zzqq').length`)) === 0 && /No task or area matches/.test(await ev(`(SQ='zzqq',searchList())`)), "no match says so");
  await ev(`SQ=${JSON.stringify(word)};R()`);
  await size(320); await shot("#tsrR", "search-320"); await size(412);
  // Check one off from the results
  await ev(`document.querySelector('#tsrR input[data-ar="${pick.a}"][data-tk="${pick.t}"]').click()`);
  await sleep(300);
  ok(await ev(`!!lastOf(areaById('${pick.a}'),{id:'${pick.t}'})&&dOf(lastOf(areaById('${pick.a}'),{id:'${pick.t}'}).at)==tdy()`), "checking a result off logs it");
  ok(await ev(`document.querySelector('#tsrR input[data-ar="${pick.a}"][data-tk="${pick.t}"]').checked&&document.getElementById('tsrch').value.toLowerCase()==${JSON.stringify(word)}`), "the result shows checked and the search stays");

  // S3: history CSV
  await ev(`T='log';LR='today';R()`);
  ok(await ev(`!!document.querySelector('[data-a="histCsv"]')&&!document.querySelector('[data-a="histCsv"]').disabled`), "Log has Download as a spreadsheet");
  const rows = await ev(`JSON.stringify(histRows([tdy(),tdy()]))`);
  ok(JSON.parse(rows).length === 1 && rows.includes(pick.n.replace(/"/g, '\\"')) && JSON.parse(rows)[0][0] === (await ev(`tdy()`)), "one row for today's check-off, with the task: " + rows.slice(0, 200));
  const csv = await ev(`CSV.text(['Date','Task'],[['2026-01-01','=SUM(A1)']])`);
  ok(csv.includes("'=SUM(A1)"), "a cell starting with = can't run as a formula");

  // S4: welcome back after a week away with an overdue pile
  const wk = await ev(`(()=>{P().areas.filter(a=>a.id!='${pick.a}'&&a.useStd&&!kids(a).length&&tasksOf(a).length).slice(0,3).forEach(a=>{a.sf=a.sf||{};a.sf[tasksOf(a)[0].id]='weekly'});const x=P().areas.flatMap(a=>tasksOf(a).map(t=>[a,t])).filter(([a,t])=>t.f=='weekly').slice(0,3);x.forEach(([a,t])=>S.log.push({...entry(a,t),at:Date.now()-20*864e5}));buildIndex();save();return x.length})()`);
  await ev(`localStorage.setItem(LS+'-seen',String(Date.now()-10*864e5));T='today';R();awayCheck()`);
  const od0 = await ev(`overdue().length`);
  ok(wk === 3 && od0 >= 3 && await ev(`AWAY>=9&&!!document.querySelector('.away')`), `Welcome back shows after 10 days with ${od0} overdue`);
  ok(/It’s been \d+ days\. \d+ weekly or monthly tasks? piled up/.test(await ev(`document.querySelector('.away').textContent`)), "it says how long and how many");
  await size(320); await shot("Welcome back", "welcome-back-320"); await size(412);
  await ev(`document.querySelector('[data-a="awayStart"]').click()`);
  ok((await ev(`overdue().length`)) === 0 && (await ev(`P().calm`)) === (await ev(`tdy()`)) && !(await ev(`!!document.querySelector('.away')`)), "Start from today: nothing overdue, card gone");
  ok((await ev(`prog(P().areas).due`)) > 0, "the tasks are still due");
  ok(await ev(`(()=>{const a=P().areas.flatMap(a=>tasksOf(a).map(t=>[a,t])).find(([a,t])=>t.f=='weekly');return calmNd(addDays(tdy(),3))==addDays(tdy(),3)})()`), "a task due later is not moved");
  await ev(`localStorage.setItem(LS+'-seen',String(Date.now()-2*864e5));AWAY=0;awayCheck()`);
  ok((await ev(`AWAY`)) === 0, "two days away: no card");

  // S2 snapshot of Today
  await ev(`T='today';R()`); await sleep(900);
  ok(await ev(`(()=>{const q=JSON.parse(localStorage.getItem('cleaning-v1-snap')||'null');return !!q&&q.v==document.querySelector('.ver').textContent&&!!q.h.app&&!!q.h.nav})()`), "Today snapshot saved with this version");

  await size(320);
  for (const t of ["today", "rounds", "log"]) { await ev(`T='${t}';R()`); await sleep(150);
    const w = await ev(`document.documentElement.scrollWidth`); ok(w <= 320, `${t}: no sideways scroll at 320 px (${w})`); }
  await ev(`T='rounds';SQ='';R()`);

  ws.close(); ed.kill(); srv.close();
  console.log(fails ? `Verdict: FAIL (${fails})` : "Verdict: ALL PASS");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log("Verdict: FAIL " + e.message); process.exit(1); });
