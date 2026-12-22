const { chromium, devices } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const srv = http.createServer((q, r) => { const f = path.join(process.env.DIR, decodeURIComponent(q.url.split("?")[0])); r.writeHead(200, { "content-type": "text/html" }); fs.createReadStream(f).pipe(r); });
const SIZES = [["phone", { ...devices["iPhone 13"] }], ["tablet", { viewport: { width: 820, height: 1180 }, hasTouch: true }], ["laptop", { viewport: { width: 1366, height: 690 } }], ["wide", { viewport: { width: 1920, height: 1000 } }]].filter(([n]) => !process.env.SIZE || process.env.SIZE.split(",").includes(n));
const RATE = +(process.env.RATE || 2.5), OUT = process.env.OUT || "shots";
fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL", n); } };
(async () => {
  const PORT = +(process.env.PORT || 8796);
  await new Promise((r) => srv.listen(PORT, r));
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  await Promise.all(SIZES.map(async ([name, opt]) => {
    const ctx = await b.newContext(opt); const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", (e) => { errs.push(e.message); console.log(name, "PAGEERR", e.stack); });
    await p.route(/fonts\.g/, (r) => r.abort());
    await p.addInitScript((R) => { const rn = Date.now.bind(Date), b0 = rn(), st = window.setTimeout.bind(window); Date.now = () => b0 + (rn() - b0) * R; window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) / R, ...a); }, RATE);
    await p.goto("http://localhost:" + PORT + "/bridge.html");
    await p.evaluate((r) => { const pl = window.__player; pl.defaultPlaybackRate = r; pl.addEventListener("play", () => { pl.playbackRate = r; }); }, RATE);
    const snap = (n) => p.screenshot({ path: `${OUT}/${name}-${n}.png` });
    const press = async (sel) => { if (name === "tablet" || name === "phone") await p.tap(sel); else await p.click(sel); };
    const center = async (sel) => { const bb = await p.locator(sel).first().boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
    const dragTo = async (from, to) => { const [x1, y1] = await center(from), [x2, y2] = await center(to); await p.mouse.move(x1, y1); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(x1 + (x2 - x1) * i / 8, y1 + (y2 - y1) * i / 8); await p.mouse.up(); };
    await snap("000-hero");
    await p.click("#startBtn");
    let lastKey = "", nShot = 0;
    const SHOTK = /^([a-j]\d?m?\d?|[a-f]z|k1|k2|z[1-9])$/;
    const watcher = setInterval(async () => { try { const k = await p.evaluate(() => window.__key); if (k && k !== lastKey) { lastKey = k; const my = ++nShot; if (!SHOTK || SHOTK.test(k)) setTimeout(() => { snap(String(my).padStart(3, "0") + "-" + k).catch(() => {}); }, 4600 / RATE + 300); } } catch (e) {} }, 250);
    const SC = await p.evaluate(() => document.querySelectorAll("#dots i").length);
    ok(SC === 9, name + " 9 scenes " + SC);
    const FROM = +(process.env.FROM || 0), TO = Math.min(SC - 1, +(process.env.TO || 99)); if (FROM) await press(`#dots i[data-s="${FROM}"]`);
    for (let sc = FROM; sc <= TO; sc++) {
      let quizN = 0;
      for (;;) {
        const st = await p.waitForFunction(() => {
          if (getComputedStyle(document.getElementById("next")).visibility === "visible") return "next";
          if (document.querySelector(".scard:not(.used)") && window.__sort && window.__sort.ready) return "sort";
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
        if (st === "quiz") {
          const info = await p.evaluate(() => ({ ans: window.__q.ans, tap: window.__q.tapMode, n: window.__q.opts.length, key: window.__key, free: !!window.__q.free }));
          const optSel = (k) => info.tap ? `#sent [data-opt="${k}"]` : `#choices button[data-k="${k}"]`;
          if (info.free) { const k = info.n > 1 && (name === "phone" || name === "laptop") ? 1 : 0; await press(optSel(k)); await p.waitForTimeout(2200 / RATE + 600); await snap("ok-" + info.key + k); await p.waitForFunction((x) => window.__key !== x && (window.__q.done || !window.__q.ready), info.key, { timeout: 60000 }); await p.waitForFunction((x) => !/^(c1s|c1p|es1s|es1r)$/.test(window.__key), 0, { timeout: 60000 }); continue; }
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
    clearInterval(watcher);
    ok(errs.length === 0, name + " no page errors " + errs.join(" | "));
    console.log(name, "done");
  }));
  await b.close(); srv.close();
  console.log("PASS", pass, "FAIL", fail);
})();
