const { chromium, devices } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const srv = http.createServer((q, r) => { const f = path.join(process.env.DIR, decodeURIComponent(q.url.split("?")[0])); r.writeHead(200, { "content-type": "text/html" }); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.end(); fs.createReadStream(f).pipe(r); });
const SIZES = [["phone", { ...devices["iPhone 13"] }], ["tablet", { viewport: { width: 820, height: 1180 }, hasTouch: true }], ["laptop", { viewport: { width: 1366, height: 690 } }], ["wide", { viewport: { width: 1920, height: 1000 } }]].filter(([n]) => !process.env.SIZE || process.env.SIZE.split(",").includes(n));
const RATE = +(process.env.RATE || 2.5), OUT = process.env.OUT || "shots";
fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0, rr = 0; const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL", n); } };
(async () => {
  const PORT = +(process.env.PORT || 9396);
  await new Promise((r) => srv.listen(PORT, r));
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  await Promise.all(SIZES.map(async ([name, opt]) => {
    const ctx = await b.newContext(opt); const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", (e) => { errs.push(e.message); console.log(name, "PAGEERR", e.stack); });
    await p.addInitScript((R) => { const rn = Date.now.bind(Date), b0 = rn(), st = window.setTimeout.bind(window); Date.now = () => b0 + (rn() - b0) * R; window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) / R, ...a); }, RATE);
    await p.goto("http://localhost:" + PORT + "/lesson.html");
    await p.evaluate((r) => { const pl = window.__player; pl.defaultPlaybackRate = r; pl.addEventListener("play", () => { pl.playbackRate = r; }); }, RATE);
    const snap = (n) => p.screenshot({ path: `${OUT}/${name}-${n}.png` });
    const press = async (sel) => { if (name === "tablet" || name === "phone") await p.tap(sel); else await p.click(sel); };
    const center = async (sel) => { const bb = await p.locator(sel).first().boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
    const dragTo = async (from, to) => { const [x1, y1] = await center(from), [x2, y2] = await center(to); await p.mouse.move(x1, y1); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(x1 + (x2 - x1) * i / 8, y1 + (y2 - y1) * i / 8); await p.mouse.up(); };
    await p.waitForTimeout(1500); await snap("000-hero");
    await p.click("#startBtn");
    let lastKey = "", nShot = 0;
    // every mark that lights up: which line, which mark, where
    const LAMPS = new Set(); const lampW = setInterval(async () => { try { const k = await p.evaluate(() => { const o = [...document.querySelectorAll(".lamp13 text")].map((t) => t.textContent).join(""), T = [...document.querySelectorAll("#sv .hk14")].map((t) => t.dataset.lamp + (t.closest("#tgw") ? "(tag)" : "")).join(""), H = [...document.querySelectorAll(".prow .lmpH13")].map((t) => t.textContent).join(""); return o || T || H ? window.__key + " " + (o || T || H) : ""; }); if (k && !LAMPS.has(k)) { LAMPS.add(k); await snap("lamp-" + k.replace(/[^\w]/g, "-")); } } catch (e) {} }, 110);
    const SHOTK = null;
    let endKey = ''; const watcher2 = setInterval(async () => { try { const k = await p.evaluate(() => window.__player.ended ? window.__key : ''); if (k && k !== endKey) { endKey = k; snap(String(nShot).padStart(3, '0') + '-' + k + '-end').catch(() => {}); } } catch (e) {} }, 90); const watcher = setInterval(async () => { try { const k = await p.evaluate(() => window.__key); if (k && k !== lastKey) { lastKey = k; const my = ++nShot; if (!SHOTK || SHOTK.test(k)) setTimeout(() => { snap(String(my).padStart(3, "0") + "-" + k).catch(() => {}); }, 4600 / RATE + 300); } } catch (e) {} }, 250);
    const SC = await p.evaluate(() => document.querySelectorAll("#dots i").length);
    ok(SC === 7, name + " 7 scenes " + SC);
    const FROM = +(process.env.FROM || 0), TO = Math.min(SC - 1, +(process.env.TO || 99)); if (FROM) await press(`#dots i[data-s="${FROM}"]`);
    for (let sc = FROM; sc <= TO; sc++) {
      let quizN = 0;
      for (;;) {
        const st = await p.waitForFunction(() => {
          if (getComputedStyle(document.getElementById("next")).visibility === "visible") return "next";
          if (document.querySelector(".scard:not(.used)") && window.__sort && window.__sort.ready) return "sort";
          if (window.__t && window.__t.ready && document.querySelector(".taphint")) return "act9";
          if (window.__q && window.__q.ready && !window.__q.done) return "quiz";
          return false;
        }, null, { timeout: 180000, polling: 200 }).then((h) => h.jsonValue());
        if (st === "next") break;
        if (st === "sort") {
          const ms = await p.evaluate(() => window.__sort.cards);
          // a wrong bin first: refused
          const first = await p.evaluate(() => { const c = document.querySelector(".scard:not(.used)"); return [c.dataset.i, window.__sort.cards[+c.dataset.i]]; });
          const wrongBin = await p.evaluate((m) => [...document.querySelectorAll(".sdoor")].map((d) => d.dataset.m).find((x) => x !== m), first[1]);
          await dragTo(`.scard[data-i="${first[0]}"]`, `.sdoor[data-m="${wrongBin}"]`);
          await p.waitForTimeout(400);
          ok(await p.locator(".scard.used").count() === 0, name + " wrong bin refused");
          await snap("sortwrong-" + sc);
          await p.waitForFunction(() => window.__sort.ready, null, { timeout: 30000 });
          for (let i = 0; i < ms.length; i++) {
            if (i % 2) { await press(`.scard[data-i="${i}"]`); await press(`.sdoor[data-m="${ms[i]}"]`); }
            else await dragTo(`.scard[data-i="${i}"]`, `.sdoor[data-m="${ms[i]}"]`);
            await p.waitForFunction(() => window.__sort.ready || window.__sort.done, null, { timeout: 30000 });
          }
          ok(await p.locator(".scard.used").count() === ms.length, name + " all sorted");
          await snap("sorted-" + sc);
          await p.waitForFunction(() => !document.querySelector(".scard"), null, { timeout: 60000 });
        }
        if (st === "act9") {
          const t = await p.evaluate(() => Object.assign({ key: window.__key }, window.__t));
          const svgk = await p.evaluate(() => document.getElementById("sv").getBoundingClientRect().width / 600);
          const at = async (sel) => { const bb = await p.locator(sel).first().boundingBox(); const y = Math.max(bb.y, await p.evaluate(() => document.getElementById("sv").getBoundingClientRect().top)); return [bb.x + bb.width / 2, (y + bb.y + bb.height) / 2]; };
          const tapAt = async (sel) => { const [x, y] = await at(sel); if (name === "tablet" || name === "phone") await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
          await snap("task-" + t.key);
          if (t.kind === "pull") { await tapAt(t.sel || "#rope"); await p.waitForTimeout(3000 / RATE); await snap("ok-" + t.key); await p.waitForFunction((k) => window.__key !== k, t.key, { timeout: 60000 }); await p.waitForFunction(() => !window.__t.ready, null, { timeout: 5000 }); await p.waitForFunction((k) => !new RegExp("^" + k + "ok$").test(window.__key) || window.__player.ended || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 }); await p.waitForTimeout(300); }
          else if (t.kind === "swn") { for (let i = 0; i < t.need; i++) { if (i) { await p.waitForFunction((k) => window.__key === k + "m", t.key, { timeout: 9000 }); if (name !== "phone") await p.waitForFunction(() => window.__player.ended, null, { timeout: 20000 }); ok(await p.evaluate(() => window.__t.ready), name + " switch open again " + t.key); } await tapAt("#swb"); await p.waitForTimeout(900 / RATE); await snap("sw" + i + "-" + t.key); } await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000, polling: 40 }); ok(true, ""); await p.waitForTimeout(1800 / RATE); await snap("ok-" + t.key); await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 }); }
          else if (t.kind === "hook") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 });
            const dragC = async (i) => { const [x, y] = await at("#cmd"), [X, Y] = await at("#g" + i); await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + (X - x) * j / 8, y + (Y - y) * j / 8); await p.mouse.up(); };
            const put = (i, d) => d ? dragC(i) : tapAt("#g" + i);
            { const [x, y] = await at("#cmd"); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x - 4, y + 6); await p.mouse.up(); await p.waitForTimeout(350); ok(await p.evaluate(() => window.__t.ready), name + " tiny drag refused " + t.key); }
            let n = name === "tablet" ? 1 : 0; for (const i of t.ids.filter((i) => t.need.indexOf(i) < 0)) { await rdy(); await put(i, n++ % 2 === 0); await p.waitForTimeout(1900 / RATE); await snap("no-" + t.key + i); ok(await p.evaluate((k) => window.__key === k, t.key + "no" + i), name + " wrong place explained " + t.key + i); await rdy(); await p.waitForTimeout(700); ok(await p.evaluate((i) => document.getElementById("g" + i).classList.contains("offT"), i), name + " wrong place off " + t.key + i); }
            await put(t.need[0], name !== "tablet"); await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000, polling: 40 }); ok(true, ""); await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "sqz") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 }), touch = name === "tablet" || name === "phone";
            if (t.phase === "pick") {
              for (let i = 1; i < t.items.length; i++) { await rdy(); await tapAt("#p" + i); await p.waitForFunction((k) => window.__key === k, t.nos[i], { timeout: 8000 }).catch(() => {}); ok(await p.evaluate(() => window.__key) === t.nos[i], name + " explained " + t.key + i); await p.waitForTimeout(400); await snap("no-" + t.key + i); await rdy(); await p.waitForTimeout(200); ok(await p.evaluate((k) => window.__key === k && !window.__player.paused, t.key), name + " question read again " + t.key + i); rr++; ok(await p.evaluate((i) => document.getElementById("p" + i).classList.contains("offT"), i), name + " wrong letter off"); }
              await rdy(); await tapAt("#p0"); await p.waitForFunction(() => window.__t.phase === "push" && window.__t.ready, null, { timeout: 9000 }); ok(true, ""); await p.waitForTimeout(150); await snap("push-" + t.key);
            }
            const box = await p.locator("#sv").boundingBox(), D = t.dir[0] * svgk, drag = async (a, dx) => { await p.mouse.move(...a); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(a[0] + dx * i / 10, a[1]); await p.waitForTimeout(15); } await p.mouse.up(); };
            if (name === "tablet") await tapAt("#hnd");
            else { await drag(await at("#hnd"), D * 0.5); await p.waitForTimeout(900 / RATE + 300); ok(await p.evaluate(() => window.__t.ready && window.__t.t > 0.3 && window.__t.t < 0.7), name + " half way, still open " + t.key + await p.evaluate(() => window.__t.t)); await snap("half-" + t.key); await drag(await at("#hnd"), D * 0.7); }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000, polling: 40 }); ok(true, ""); await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "home") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 });
            const give = async (i, o, d) => { if (!d) { await tapAt("#" + t.th[i]); await p.waitForTimeout(120); return tapAt("#" + t.ow[o]); } const [x, y] = await at("#" + t.th[i]), [X, Y] = await at("#" + t.ow[o]); await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + (X - x) * j / 8, y + (Y - y) * j / 8); await p.mouse.up(); };
            for (let i = 0; i < t.th.length; i++) { const w = [0, 1, 2, 3].filter((o) => o !== t.own[i])[(i * 2 + 1) % 3]; await rdy(); await give(i, w, true); await p.waitForTimeout(1500 / RATE); await snap("no-" + t.key + i); ok(await p.evaluate(() => /^w[A-Za-z]+$/.test(window.__key)), name + " wrong owner explained " + i); await rdy(); await p.waitForTimeout(700); await give(i, t.own[i], !(name === "tablet" || i === 1)); await p.waitForTimeout(500); }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000 }); await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok", t.key, { timeout: 60000 });
          }
          else if (t.kind === "dial") { const i = { phone: 0, tablet: 1, laptop: 2, wide: 0 }[name]; await tapAt("#dk" + i); await p.waitForTimeout(1800 / RATE); await snap("dial-" + t.key); await p.waitForFunction((k) => window.__key !== k || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 }); ok(true, ""); }
          else if (t.kind === "band") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 }), n = t.n;
            const pull = async (s, i) => { const [x, y] = await at("#t" + s), bb = await p.locator("#w" + i).boundingBox(); const X = s === "l" ? bb.x - 2 : bb.x + bb.width + 2; await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + (X - x) * j / 8, y); await p.mouse.up(); await p.waitForTimeout(120); };
            const set = async (a, b, drag) => { if (drag) { let c = await p.evaluate(() => [window.__t.a, window.__t.b]); if (b >= c[0]) { await pull("r", b); await pull("l", a); } else { await pull("l", a); await pull("r", b); } } else { const f = async (i) => { await tapAt("#w" + i); await p.waitForTimeout(260 / RATE + 60); }; let c = await p.evaluate(() => [window.__t.a, window.__t.b]); if (c[0] !== a || c[1] !== b) { if (c[0] > 0) await f(0); if (c[1] < n - 1) await f(n - 1); if (a > 0) await f(a); if (b < n - 1) { await f(b); } } } const g = await p.evaluate(() => [window.__t.a, window.__t.b]); return g[0] === a && g[1] === b; };
            const [A, B] = t.want, bad = []; if (A > 0) bad.push([0, B]); if (B < n - 1) bad.push([A, n - 1]); bad.push([A, B - 1]); bad.push(A > 0 ? [A - 1, B - 1] : [A + 1, B + 1]); bad.push([0, n - 1]); let k = 0;
            for (const [a, b] of bad) { await rdy(); ok(await set(a, b, true), name + " band set " + t.key + a + b); if (k === 0) await snap("band-" + t.key); await tapAt("#hear"); await p.waitForFunction(() => /^n[MLB]$/.test(window.__key), null, { timeout: 20000 }); await p.waitForTimeout(400); await snap("no-" + t.key + k++); ok(true, ""); await rdy(); await p.waitForTimeout(100); }
            ok(await set(A, B, name !== "tablet" && name !== "phone"), name + " band right " + t.key); await tapAt("#hear"); await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000 }); await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (["ord", "swap", "front", "rope"].includes(t.kind)) {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 }), touch = name === "tablet" || name === "phone";
            const pt = async (x, y) => { const r = await p.evaluate(() => { const b = document.getElementById("sv").getBoundingClientRect(); return [b.x, b.y, b.width / 600]; }); return [r[0] + x * r[2], r[1] + y * r[2]]; };
            const mid = async (i) => { const bb = await p.locator("#b" + i + "b > rect").first().boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
            const tapB = async (i) => { const [x, y] = await mid(i); if (touch) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
            const dragB = async (i, X, Y) => { const [x, y] = await mid(i); await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + (X - x) * j / 8, y + (Y - y) * j / 8); await p.mouse.up(); };
            const key = () => p.evaluate(() => window.__key), quiet = async (n) => { ok(await p.evaluate(() => window.__t.ready), name + " " + n + " " + t.key); };
            const again = async (n, no) => { await p.waitForTimeout(700 / RATE); await snap("no-" + t.key + n + "a"); await p.waitForFunction((k) => window.__key === k, no, { timeout: 8000 }).catch(() => {}); ok(await key() === no, name + " explained " + no + " got " + await key()); await p.waitForTimeout(1500 / RATE); await snap("no-" + t.key + n); await rdy(); await p.waitForTimeout(300); ok(await p.evaluate((k) => window.__key === k && !window.__player.paused, t.key), name + " question read again " + t.key + n); rr++; await snap("again-" + t.key + n); };
            const drag0 = name === "tablet" ? 1 : 0;
            if (t.kind === "ord") {
              const slot = (s) => pt(t.X[s], t.y0), put = async (i, s, d) => { if (d) { const [X, Y] = await slot(s); await dragB(i, X, Y); } else await tapB(i); await p.waitForTimeout(380 / RATE + 60); };
              { const [X, Y] = await pt(300, 250); await dragB(0, X, Y); await p.waitForTimeout(450 / RATE); await quiet("far drop refused"); }
              { await tapB(1); await p.waitForTimeout(500 / RATE); await tapB(1); await p.waitForTimeout(500 / RATE); await quiet("taken back"); }
              const [A, B, C] = t.right; let n = drag0; for (const [o, no] of [[[B, A, C], 0], [[A, C, B], 1], [[C, B, A], 2]]) { await rdy(); await put(o[0], 0, n % 2 === 0); await put(o[1], 1, n % 2 === 0); n++; await again(no, t.key + "no" + no); }
              await put(t.right[0], 0, name !== "tablet"); await snap("half-" + t.key); await put(t.right[1], 1, name !== "tablet");
            } else if (t.kind === "swap") {
              await tapB(1); await p.waitForTimeout(500 / RATE); await quiet("middle block stays"); { const [X, Y] = await pt(300, 250); await dragB(0, X, Y); await p.waitForTimeout(450 / RATE); await quiet("far drop refused"); }
              if (name === "tablet" || name === "wide") { await tapB(0); await p.waitForTimeout(250 / RATE); await snap("half-" + t.key); await tapB(2); } else { const [X, Y] = await mid(2); await dragB(0, X, Y); }
            } else if (t.kind === "front") {
              { const [X, Y] = await pt(420, 250); await dragB(2, X, Y); await p.waitForTimeout(450 / RATE); await quiet("far drop refused"); }
              const F = await pt(t.x + 10, 38); await rdy(); await tapB(0); await again(0, t.key + "no0"); if (name === "laptop" || name === "phone") await dragB(1, F[0], F[1]); else await tapB(1); await again(1, t.key + "no1");
              if (name === "tablet") await tapB(2); else await dragB(2, F[0], F[1]);
            } else {
              const [A, B] = t.want, rng = async (a, b, d) => { if (d) { const [X, Y] = await mid(b); await dragB(a, X, Y); } else { await tapB(a); await p.waitForTimeout(250 / RATE); await tapB(b); } };
              await rng(A + 1, B, drag0); await again(0, t.key + "no0"); await rng(A - 1, B, !drag0); await again(1, t.key + "no1"); await rng(B, B, false); await again(2, t.key + "no0"); await tapB(A); await p.waitForTimeout(250 / RATE); await snap("half-" + t.key); if (name === "phone" || name === "wide") await tapB(B); else { await tapB(B); }
            }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000, polling: 40 }); ok(true, ""); await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction(() => window.__player.ended, null, { timeout: 60000, polling: 40 }).catch(() => {}); await snap("go-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "spot") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 });
            const dragC = async (i) => { const [x, y] = await at("#cmd"), [X, Y] = await at("#g" + i); await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + (X - x) * j / 8, y + (Y - y) * j / 8); await p.mouse.up(); };
            const put = (i, d) => d ? dragC(i) : tapAt("#g" + i);
            { const [x, y] = await at("#cmd"); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 8, y + 30); await p.mouse.up(); await p.waitForTimeout(350); ok(await p.evaluate(() => window.__t.ready), name + " far drop refused " + t.key); }
            let n = name === "tablet" || name === "wide" ? 1 : 0; for (const i of t.ids.filter((i) => t.need.indexOf(i) < 0)) { await rdy(); await put(i, n++ % 2 === 0); await p.waitForTimeout(900 / RATE + 250); await snap("no-" + t.key + i); await p.waitForFunction((k) => window.__key === k, t.nk[i], { timeout: 8000 }).catch(() => {}); ok(await p.evaluate((k) => window.__key === k, t.nk[i]), name + " wrong place explained " + t.key + i); await rdy(); await p.waitForTimeout(150); ok(await p.evaluate((k) => window.__key === k && !window.__player.paused, t.key), name + " question read again " + t.key + i); rr++; await snap("again-" + t.key + i); ok(await p.evaluate((i) => document.getElementById("g" + i).classList.contains("offT"), i), name + " wrong place off"); }
            for (const g of t.need) { await rdy(); await put(g, name !== "tablet"); await p.waitForTimeout(700 / RATE); await snap("in-" + t.key + g); } await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000, polling: 40 }); ok(true, ""); await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "order") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 });
            const drag = async (i) => { const [x, y] = await at("#b" + i), B = await p.locator("#sv").boundingBox(), k = B.width / 600; await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + (B.x + t.to[0] * k - x) * j / 8, y + (B.y + t.to[1] * k - y) * j / 8); await p.mouse.up(); };
            let n = name === "phone" ? 1 : 0; for (let a = 0; a < t.ord.length; a++) { if (a < t.ord.length - 1) { const w = t.ord[t.ord.length - 1 - (a % 2 && a < t.ord.length - 2 ? 1 : 0)]; await rdy(); await (n++ % 2 ? drag(w) : tapAt("#b" + w)); await p.waitForTimeout(700 / RATE); await snap("no-" + t.key + a); await p.waitForFunction((k) => window.__key === k, t.nk, { timeout: 8000 }).catch(() => {}); ok(await p.evaluate((k) => window.__key === k, t.nk), name + " wrong piece explained " + t.key + a); await rdy(); await p.waitForTimeout(200); ok(await p.evaluate((k) => window.__key === k && !window.__player.paused, t.key), name + " question read again " + t.key + a); rr++; }
              await rdy(); await (n++ % 2 ? drag(t.ord[a]) : tapAt("#b" + t.ord[a])); await p.waitForTimeout(500 / RATE); await snap("in-" + t.key + a); ok(await p.evaluate((a) => window.__t.n === a + 1 || !window.__t.ready, a), name + " piece in " + t.key + a); }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000, polling: 40 }); ok(true, ""); await p.waitForTimeout(1900 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "gap") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 });
            const dragC = async (i) => { const [x, y] = await at("#cmd"), [X, Y] = await at("#g" + i); await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + (X - x) * j / 8, y + (Y - y) * j / 8); await p.mouse.up(); };
            const put = (i, d) => d ? dragC(i) : tapAt("#g" + i);
            { const [x, y] = await at("#cmd"); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 6, y - 12); await p.mouse.up(); await p.waitForTimeout(350); if (!(await p.evaluate(() => window.__t.ready))) ok(false, name + " far drop refused " + t.key); }
            let n = 0; for (const i of t.ids.filter((i) => t.need.indexOf(i) < 0)) { await rdy(); await put(i, n++ % 2 === 0); await p.waitForTimeout(700 / RATE); await snap("in-" + t.key + i); await p.waitForTimeout(1700 / RATE); await snap("no-" + t.key + i); ok(await p.evaluate(() => /^n[A-Z]$/.test(window.__key)), name + " wrong gap explained " + t.key + i); await rdy(); await p.waitForTimeout(150); }
            for (const i of t.need.slice().reverse()) { await rdy(); await put(i, n++ % 2 === 0); await p.waitForTimeout(700 / RATE); }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000 }); ok(true, ""); await p.waitForTimeout(2600 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction(() => window.__player.ended, null, { timeout: 60000 }); await p.waitForTimeout(1500 / RATE); await snap("go-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "cross") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 }), left = t.need.slice();
            const bad = t.items.map((x, i) => i).filter((i) => t.need.indexOf(i) < 0 && t.off.indexOf(i) < 0);
            if (left.length > 1) { await tapAt("#" + t.items[left[1]]); await p.waitForTimeout(500); await snap("half-" + t.key); ok(await p.evaluate(() => window.__t.ready), name + " one off, one to go " + t.key); left.splice(1, 1); }
            for (const i of bad) { await rdy(); await tapAt("#" + t.items[i]); await p.waitForFunction((k) => window.__key === k, t.key + "no" + i, { timeout: 8000 }).catch(() => {}); ok(await p.evaluate(() => window.__key) === t.key + "no" + i, name + " explained " + t.key + i); await p.waitForTimeout(500); await snap("no-" + t.key + i); await rdy(); await p.waitForTimeout(250); ok(await p.evaluate((k) => window.__key === k && !window.__player.paused, t.key), name + " question read again " + t.key + i); rr++; }
            for (const i of left) { await rdy(); await tapAt("#" + t.items[i]); await p.waitForTimeout(150); }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000, polling: 40 }); ok(true, ""); await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "look" || t.kind === "track") {
            const box = await p.locator("#sv").boundingBox(), S = ([x, y]) => [box.x + x * svgk, box.y + y * svgk], drag = async (a, b, up = true) => { await p.mouse.move(...a); await p.mouse.down(); for (let i = 1; i <= 14; i++) { await p.mouse.move(a[0] + (b[0] - a[0]) * i / 14, a[1] + (b[1] - a[1]) * i / 14); await p.waitForTimeout(12); } if (up) await p.mouse.up(); };
            if (t.kind === "look") {
              for (let i = 0; i < t.spots.length; i++) if (i !== t.hit) { const c = S(t.spots[i]); name === "phone" || name === "tablet" ? await p.touchscreen.tap(...c) : await p.mouse.click(...c); await p.waitForTimeout(1100 / RATE + 100); await snap("no-" + t.key + i); ok(await p.evaluate((k) => window.__key === k && window.__t.ready, t.key), name + " empty place, goes on " + t.key + i); }
              const h = S(t.spots[t.hit]);
              if (name === "tablet") await p.touchscreen.tap(...h); else { const c = await p.evaluate(() => { const m = new DOMMatrix(getComputedStyle(document.getElementById("lk")).transform); return [m.e, m.f]; }); await drag(S(c), h); }
            } else {
              const a = await at(t.sel), D = [t.dir[0] * svgk, t.dir[1] * svgk];
              if (name === "tablet") await p.touchscreen.tap(...a);
              else { await drag(a, [a[0] + D[0] * 0.4, a[1] + D[1] * 0.4]); await p.waitForTimeout(200); ok(await p.evaluate(() => window.__t.ready && window.__t.t > 0.2 && window.__t.t < 0.7), name + " half way, still open " + t.key); await snap("half-" + t.key); const b2 = await at(t.sel); await drag(b2, [b2[0] + D[0] * 0.65, b2[1] + D[1] * 0.65]); }
            }
            await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key); await p.waitForFunction((k) => window.__key !== k, t.key, { timeout: 20000 }); ok(true, "");
            if (await p.evaluate((k) => window.__key === k + "ok", t.key)) { await p.waitForFunction(() => window.__player.ended, null, { timeout: 60000 }); await p.waitForTimeout(500 / RATE); await snap("go-" + t.key); }
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else if (t.kind === "film") {
            const rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 });
            for (let i = 0; i < 5; i++) { await rdy(); if (i < 2 || name === "phone") for (const w of [2, 0]) { await tapAt("#s" + w); await p.waitForFunction(() => /^xwh/.test(window.__key), null, { timeout: 8000 }).catch(() => {}); ok(await p.evaluate(() => /^xwh/.test(window.__key)), name + " film explained " + i + w); await snap("no-film" + i + w); await rdy(); await p.waitForTimeout(150); ok(await p.evaluate((k) => window.__key === k, t.key), name + " film question again"); rr++; }
              await tapAt("#s1"); await p.waitForFunction((k) => window.__key === k, "f" + (i + 1), { timeout: 15000, polling: 40 }); await p.waitForTimeout(1200 / RATE); await snap("ok-film" + i); ok(true, ""); }
            await p.waitForFunction(() => window.__key !== "f5", null, { timeout: 60000 });
          }
          else if (t.kind === "turn") {
            const X = name === "tablet" ? [1, 0] : [0, 1]; let r0 = null;
            for (const i of X) { await p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 }); await p.waitForTimeout(300); await tapAt("#h" + i); await p.waitForTimeout(900); ok(await p.evaluate((i) => window.__key === (i ? "dqq" : "dqs") && document.getElementById("dl" + i).textContent === (i ? "quickly" : "slowly"), i), name + " dial says " + i); const x = async () => p.evaluate(() => document.getElementById("tur").getBoundingClientRect().left); const x0 = await x(); await p.waitForTimeout(500); const v = Math.abs((await x()) - x0) / svgk; if (r0 === null) r0 = v; else { const q = X[0] ? r0 / v : v / r0; ok(q > 3 || q < 0, name + " quick is really quicker " + q.toFixed(1)); console.log(name, "speed ratio", q.toFixed(1)); } await snap("turn-" + i); }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 30000 }); await snap("ok-" + t.key); await p.waitForFunction((k) => window.__key !== k + "ok", t.key, { timeout: 60000 });
          }
          else if (t.kind === "all") {
            const bad = t.items.map((x, i) => i).filter((i) => t.need.indexOf(i) < 0), rdy = () => p.waitForFunction(() => window.__t.ready, null, { timeout: 40000 });
            for (const i of bad) { await tapAt("#" + t.items[i]); await p.waitForTimeout(2000 / RATE); await snap("no-" + t.key + i); ok(await p.evaluate((k) => window.__key === k + "no", t.key), name + " wrong word explained " + t.key + i); await rdy(); await p.waitForTimeout(150); }
            for (const i of t.need.slice().reverse()) { await rdy(); await tapAt("#" + t.items[i]); await p.waitForTimeout(700 / RATE); }
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000 }); await p.waitForTimeout(2600 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          else {
            const choose = async (i, drag) => { if (t.tap || !drag) return tapAt("#" + t.items[i]); const [x, y] = await at("#" + t.items[i]), dx = t.to[i][0] * svgk, dy = t.to[i][1] * svgk; await p.mouse.move(x, y); await p.mouse.down(); for (let j = 1; j <= 8; j++) await p.mouse.move(x + dx * j / 8, y + dy * j / 8); await p.mouse.up(); };
            if (t.free) { const g = { phone: 0, tablet: 1, laptop: 2, wide: 1 }[name] % t.items.length; await tapAt('#' + t.items[g]); await p.waitForTimeout(2600 / RATE); await snap('ok-' + t.key); await p.waitForFunction((k) => window.__key !== k || getComputedStyle(document.getElementById('next')).visibility === 'visible', t.key, { timeout: 20000 }); ok(true, ''); await p.waitForFunction((k) => window.__key !== k + 'ok' || getComputedStyle(document.getElementById('next')).visibility === 'visible', t.key, { timeout: 60000 }); continue; }
            for (let i = 0; i < t.items.length; i++) if (i !== t.ans) { await choose(i, i % 2); await p.waitForTimeout(2600 / RATE); await snap("no-" + t.key + i); ok(await p.evaluate((k) => window.__key.indexOf(k + "no") === 0 || /^(x[a-z0-9]+|ish|heh|imh|thh)$/.test(window.__key), t.key), name + " wrong pick explained " + t.key + i); await p.waitForFunction(() => window.__t.ready, null, { timeout: 40000, polling: 50 }); await p.waitForTimeout(200); const R = await p.evaluate(() => ({ k: window.__key, play: !window.__player.paused, cap: document.getElementById("en").textContent, up: document.querySelectorAll(".offT").length })); ok(R.k === t.key && R.play, name + " question read again " + t.key + JSON.stringify(R)); rr++; await snap("again-" + t.key + i); if (name === "laptop" || name === "tablet") { await p.waitForFunction(() => window.__player.ended, null, { timeout: 40000 }); await p.waitForTimeout(300); } }
            // dropped far away: it goes back
            if (!t.tap) { const [x, y] = await at("#" + t.items[t.ans]); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 10, y + 10); const B = await p.locator('#sv').boundingBox(); await p.mouse.move(B.x + 14 * svgk, B.y + 160 * svgk); await p.mouse.up(); await p.waitForTimeout(350); if (!(await p.evaluate(() => window.__t.ready))) ok(false, name + " far drop refused " + t.key); }
            await choose(t.ans, name !== "tablet"); await p.waitForTimeout(3000 / RATE); await snap("ok-" + t.key);
            await p.waitForFunction((k) => window.__key === k + "ok", t.key, { timeout: 20000 }); ok(true, "");
            await p.waitForFunction(() => window.__player.ended, null, { timeout: 60000 }); await p.waitForTimeout(2600 / RATE); await snap("go-" + t.key);
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
          continue;
        }
        if (st === "quiz") {
          const info = await p.evaluate(() => ({ ans: window.__q.ans, tap: window.__q.tapMode, n: window.__q.opts.length, key: window.__key, free: !!window.__q.free }));
          const optSel = (k) => info.tap ? `#sent [data-opt="${k}"]` : `#choices button[data-k="${k}"]`;
          if (info.free) { const k = info.n > 1 && (name === "phone" || name === "laptop") ? 1 : 0; await press(optSel(k)); await p.waitForTimeout(2200 / RATE + 600); await snap("ok-" + info.key + k); await p.waitForFunction((x) => window.__key !== x && (window.__q.done || !window.__q.ready), info.key, { timeout: 60000 }); await p.waitForFunction((x) => !/^$/.test(window.__key), 0, { timeout: 60000 }); continue; }
          const wrong = info.ans === 0 ? 1 : 0;
          await p.waitForTimeout(300);
          await press(optSel(wrong));
          await p.waitForTimeout(1900 / RATE + 400); await snap("no-" + info.key);
          await p.waitForFunction(() => window.__q.ready, null, { timeout: 40000 });
          await press(optSel(info.ans));
          await p.waitForTimeout(1800 / RATE + 600); await snap("ok-" + info.key);
          await p.waitForFunction(() => window.__q.done || !window.__q.ready, null, { timeout: 40000 });
          await p.waitForFunction((k) => window.__key !== k, info.key, { timeout: 60000 });
          quizN++;
        }
      }
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), name + " no sideways scroll scene " + sc);
      await snap("end-" + sc);
      if (sc < TO) await press("#next");
    }
    clearInterval(watcher); clearInterval(watcher2); clearInterval(lampW); console.log("LAMPS " + [...LAMPS].join(" | "));
    ok(errs.length === 0, name + " no page errors " + errs.join(" | "));
    console.log(name, "done");
  }));
  await b.close(); srv.close();
  console.log("READ AGAIN", rr); console.log("PASS", pass, "FAIL", fail);
})();
