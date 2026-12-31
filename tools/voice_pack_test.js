#!/usr/bin/env node
// node tools/voice_pack_test.js : tools/english_level_kit/voice-pack.js plays single lines out of one big file (the pack of k-end-marks) on a good, slow, broken and simple server
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const SITE = path.join(__dirname, "..", "site"), T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".mp3": "audio/mpeg" };
const src = fs.readFileSync(SITE + "/english/k-end-marks.html", "utf8"), P = JSON.parse(/window\.VOICE_PACK = (\{.*?\});<\/script>/.exec(src)[1]);
const N = P.f.filter((x, i) => i % 2 === 0), dir = "/english/audio/k-end-marks/";
const KIT = fs.readFileSync(__dirname + "/english_level_kit/voice-pack.js", "utf8");
let good = 0; const bad = []; const ok = (c, m, x) => { if (c) good++; else { bad.push(m); console.log("  FAIL:", m, x === undefined ? "" : JSON.stringify(x)); } };
const at = (k) => P.f.slice(0, P.f.indexOf(k)).filter((x, i) => i % 2).reduce((a, c) => a + c, 0), FAR = at(N[30]), g0 = (q) => +(/bytes=(\d+)/.exec(q.headers.range || "") || [0, -1])[1];
function server(mode) {
  let n = 0, hung = 0; const log = [];
  const s = http.createServer((q, r) => {
    const u = q.url.split("?")[0]; if (u === "/english/t.html") { r.writeHead(200, { "content-type": "text/html" }); return r.end("<button id=b>go</button><script>window.VOICE_PACK=" + JSON.stringify(P) + '</script><script>' + KIT + '</script><script>window.pl = new Audio();</script>'); }
    const f = SITE + u; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    let b = fs.readFileSync(f); const h = { "content-type": T[path.extname(f)] || "application/octet-stream" };
    if (!f.endsWith(".mp3")) { r.writeHead(200, h); return r.end(b); }
    const g = /bytes=(\d+)-(\d+)/.exec(q.headers.range || ""); log.push(q.headers.range || "all"); n++;
    if (mode === "dead" || (mode === "once" && n % 2)) return q.socket.destroy(); if (mode === "404") { r.writeHead(404); return r.end(); } if (mode === "hang" || (mode === "hangfar" && u && g0(q) === FAR && !hung++)) return;
    if (g && mode !== "whole") { b = b.slice(+g[1], +g[2] + 1); h["content-range"] = "bytes " + g[1] + "-" + g[2] + "/" + P.n; }
    r.writeHead(g && mode !== "whole" ? 206 : 200, h); setTimeout(() => r.end(b), mode === "slow" ? 1500 : 0);
  });
  return new Promise((y) => s.listen(0, () => y({ base: "http://localhost:" + s.address().port, log, close: () => { s.closeAllConnections(); s.close(); } })));
}
const PLAY = `window.go = function (k, o) { o = o || {}; return new Promise(function (y) { var t = Date.now(), L = [], d = 0; pl.onplaying = function () { L.push("playing"); d = pl.duration; }; pl.onended = function () { L.push("ended"); fin(); }; pl.onerror = function () { L.push("error"); fin(); };
  pl.onloadedmetadata = function () { L.push("meta"); if (o.seek) pl.currentTime = o.seek; }; function fin() { setTimeout(function () { y({ L: L, d: d, ms: Date.now() - t, src: pl.src, rs: pl.readyState }); }, 80); } pl.pause(); pl.src = "${dir.slice(9)}" + k + ".mp3"; pl.playbackRate = o.rate || 4; pl.play().then(function () { L.push("ok"); }, function (e) { L.push(e.name); }); if (o.then) o.then(); if (o.stop) setTimeout(fin, o.stop); }); };`;
(async () => {
  const b = await chromium.launch(); // with the browser's own rule: no sound before a tap
  const run = async (mode, f) => { const s = await server(mode), p = await b.newPage(), E = []; p.on("pageerror", (e) => E.push(e.message)); await p.goto(s.base + "/english/t.html"); await p.evaluate(PLAY); await f(p, s); ok(!E.length, mode + ": no script errors", E); await p.close(); s.close(); };
  const tap = (p, js) => p.evaluate((j) => new Promise((y) => { document.getElementById("b").onclick = () => { eval(j).then(y); }; }), js), go = async (p, js) => { const r = tap(p, js); await p.waitForTimeout(40); await p.click("#b"); return r; };
  const len = (k) => P.f[P.f.indexOf(k) + 1] / 6000, line = (r, k, m) => { ok(r.L.join().replace("ok,playing", "playing,ok") === "meta,playing,ok,ended", m + ": plays once to the end", r.L); ok(Math.abs(r.d - len(k)) < len(k) * 0.55, m + ": the right line", [r.d, len(k)]); ok(r.src.endsWith(dir + k + ".mp3"), m + ": src says the name of the line", r.src); };
  const far = N[30], far2 = N[40];
  await Promise.all([
    run("good", async (p, s) => {
      await p.waitForTimeout(300); ok(s.log.length === 3, "good: the first three lines are fetched before the tap", s.log);
      line(await go(p, `go("${N[0]}")`), N[0], "good, first line"); line(await go(p, `go("${far}")`), far, "good, far line"); await p.waitForTimeout(200);
      const n = s.log.length; line(await go(p, `go("${N[31]}")`), N[31], "good, next line"); ok(!s.log.slice(n).some((r) => r.startsWith("bytes=" + P.f.slice(0, 62).filter((x, i) => i % 2).reduce((a, c) => a + c, 0) + "-")), "good: the next line was there already");
      const d = await p.evaluate((k) => fetch("audio/k-end-marks/" + k + ".mp3").then((r) => r.arrayBuffer()).then((x) => x.byteLength), far2); ok(d === P.f[81], "good: fetch gives the bytes of one line", d);
      const sk = await go(p, `go("${far}", { seek: 1, rate: 1 })`); ok(sk.ms < len(far) * 1000 + 900, "good: jumping inside a line works", sk);
    }),
    run("whole", async (p) => { line(await go(p, `go("${far}")`), far, "server without ranges"); line(await go(p, `go("${far2}")`), far2, "server without ranges, 2"); }),
    run("once", async (p) => { line(await go(p, `go("${far}")`), far, "every other request breaks"); }),
    run("slow", async (p) => {
      const r = await go(p, `go("${far}")`); line(r, far, "slow, right after the first tap"); ok(r.ms > 1400, "slow: the line really came later", r.ms);
      const x = await go(p, `go("${far2}", { then: function () { setTimeout(function () { pl.src = "audio/k-end-marks/${N[50]}.mp3"; pl.playbackRate = 4; pl.play(); }, 300); } })`); ok(Math.abs(x.d - len(N[50])) < 1.6 && x.L.filter((q) => q === "ended").length === 1 && x.L[0] === "AbortError", "slow: a new line replaces the one on its way", x);
      const y = await go(p, `go("${N[44]}", { stop: 2500, then: function () { setTimeout(function () { pl.pause(); }, 200); } })`); ok(!y.L.includes("playing") && y.L[0] === "AbortError" && y.rs > 0, "slow: Pause while loading: it stays quiet", y);
      const z = await p.evaluate(() => new Promise((q) => { pl.playbackRate = 4; pl.onended = () => q("ended"); pl.play(); })); ok(z === "ended", "slow: Play after that plays the line", z);
      const h = await p.evaluate((k) => { pl.src = "audio/k-end-marks/" + k + ".mp3"; pl.play().catch(() => {}); return [pl.currentTime, pl.readyState, pl.ended]; }, N[54]); ok(h.join() === "0,0,false", "slow: on its way it looks like loading", h);
    }),
    run("dead", async (p) => { const r = await go(p, `go("${far}")`); ok(r.L.includes("error") && r.L.includes("NotSupportedError") && !r.L.includes("playing") && !r.L.includes("ended"), "dead: the page hears of the error", r); }),
    run("404", async (p) => { const r = await go(p, `go("${far}")`); ok(r.L.includes("error") && !r.L.includes("playing"), "404: the page hears of the error", r); }),
    run("hang", async (p) => { const r = await go(p, `go("${far}", { stop: 3000 })`); ok(r.L.length === 0 && r.rs === 0, "hang: no false event", r); }),
    run("hangfar", async (p) => {
      const x = await go(p, `go("${far}", { then: function () { setTimeout(function () { window.t9 = Date.now(); pl.src = "audio/k-end-marks/${far2}.mp3"; pl.playbackRate = 4; pl.play(); pl.addEventListener("playing", function () { window.t8 = window.t8 || Date.now(); }); }, 400); } })`);
      const w = await p.evaluate(() => t8 - t9); ok(x.L.includes("ended") && w < 1500, "a line that hangs does not hold up the next one", [w, x.L]);
    }),
    run("hangfar", async (p) => { const r = await go(p, `go("${far}")`); line(r, far, "a line that hangs is asked for again"); ok(r.ms < 14000, "a line that hangs comes within 14 s", r.ms); }),
    run("good", async (p) => {
      await go(p, `go("${far}")`); const v = await p.evaluate(([a, c]) => new Promise((y) => { pl.playbackRate = 0.7; pl.src = "audio/k-end-marks/" + a + ".mp3"; const r = pl.playbackRate; pl.src = "audio/k-end-marks/" + c + ".mp3"; pl.currentTime = 0.6; pl.playbackRate = 1.5; const d = pl.duration; setTimeout(() => y([r, d, pl.currentTime, pl.playbackRate]), 700); }), [far, N[50]]);
      ok(v[0] === 1 && v[1] !== v[1] && Math.abs(v[2] - 0.6) < 0.05 && v[3] === 1.5, "speed, length and a jump behave like a normal player", v);
    }),
    run("noblob", async (p) => { await p.evaluate(() => { const o = URL.createObjectURL; URL.createObjectURL = () => "blob:http://localhost/none"; }); line(await go(p, `go("${far}")`), far, "a browser that cannot play a blob"); }),
  ]);
  await b.close(); console.log("voice_pack_test: " + good + " passed, " + bad.length + " failed"); process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.log("  FAIL:", e.message); process.exit(1); });
