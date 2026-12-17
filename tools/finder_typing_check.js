#!/usr/bin/env node
// Browser check of typing in the book finder, the way a child or parent really types (needs Playwright with Chromium):
//   node tools/finder_typing_check.js
// Key by key in English, and a Chinese input method (pinyin "dongwu", then 动物) that must not be cut off mid-word.
// Also: filters, Clear, closing and opening again, and opening a book from the results. Phone, tablet and laptop sizes.
const http = require("http"), fs = require("fs"), path = require("path");
const SITE = path.join(__dirname, "..", "site");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const f = path.join(SITE, decodeURIComponent(req.url.split("?")[0]).replace(/^\/+$/, "/index.html"));
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
let passed = 0, failed = 0;
const ok = (c, n, x) => (c ? passed++ : (failed++, console.log("  FAIL:", n, x === undefined ? "" : JSON.stringify(x))));
setTimeout(() => { console.log("TIMED OUT: finder_typing_check took over 200 s"); process.exit(2); }, 200000).unref();
(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = "http://localhost:" + server.address().port;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  for (const [w, h, name] of [[390, 844, "phone"], [820, 1180, "tablet"], [1366, 690, "laptop"]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    page.setDefaultTimeout(15000);
    await page.route(/supabase|googletagmanager|google-analytics/, (r) => r.abort());
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.goto(base + "/index.html");
    await page.waitForFunction(() => window.BookFinder && window.ALL && window.ALL.length > 1000);
    await page.evaluate(() => window.BookFinder.open());
    const count = async () => parseInt((await page.textContent("#bfLayer .bfn span")).replace(/,/g, ""), 10);
    const settle = () => page.waitForTimeout(450);
    // English, one key at a time
    await page.click("#bfQ");
    await page.keyboard.type("dog", { delay: 50 });
    await settle();
    ok((await page.inputValue("#bfQ")) === "dog", name + ": typed English stays in the box", await page.inputValue("#bfQ"));
    const nDog = await count();
    ok(nDog > 0 && nDog < 100, name + ": English search finds books", nDog);
    // Chinese input method: pinyin is built up letter by letter, then the word is chosen
    await page.fill("#bfQ", "");
    await settle();
    const cdp = await page.context().newCDPSession(page);
    for (const part of ["d", "do", "don", "dong", "dongw", "dongwu"]) {
      await cdp.send("Input.imeSetComposition", { text: part, selectionStart: part.length, selectionEnd: part.length });
      await page.waitForTimeout(60);
    }
    ok((await page.inputValue("#bfQ")) === "dongwu", name + ": pinyin is not cut off while typing", await page.inputValue("#bfQ"));
    await cdp.send("Input.insertText", { text: "动物" });
    await settle();
    ok((await page.inputValue("#bfQ")) === "动物", name + ": the chosen Chinese word stays in the box", await page.inputValue("#bfQ"));
    ok((await count()) > 10, name + ": 动物 finds animal books", await count());
    ok(await page.evaluate(() => document.activeElement && document.activeElement.id === "bfQ"), name + ": the box keeps the focus");
    await page.keyboard.type(" farm", { delay: 40 });
    await settle();
    ok((await page.inputValue("#bfQ")) === "动物 farm" && (await count()) >= 1, name + ": Chinese and English together", [await page.inputValue("#bfQ"), await count()]);
    // filters keep the words, Clear empties everything
    await page.fill("#bfQ", "");
    await page.keyboard.type("moon", { delay: 30 });
    await settle();
    const nMoon = await count();
    if (!(await page.evaluate(() => document.getElementById("bfD").open))) await page.click("#bfD summary");
    await page.click('[data-f="grade"][data-v="Grade 2"]');
    await settle();
    ok((await page.inputValue("#bfQ")) === "moon" && (await count()) < nMoon, name + ": a filter keeps the typed word and narrows the list", [nMoon, await count()]);
    await page.click("#bfClear");
    await settle();
    ok((await page.inputValue("#bfQ")) === "" && (await count()) > 1000, name + ": Clear empties the box and the filters", await count());
    // close, open again, type, open a book
    await page.click("#bfBack");
    await page.evaluate(() => window.BookFinder.open());
    await page.click("#bfQ");
    await page.keyboard.type("robot", { delay: 30 });
    await settle();
    ok((await count()) > 0, name + ": typing works after closing and opening again", await count());
    ok(await page.evaluate(() => document.getElementById("bfLayer").scrollWidth <= innerWidth), name + ": no sideways scrolling");
    await page.click(".bfcard");
    await page.waitForTimeout(600);
    ok(await page.evaluate(() => !!document.querySelector("iframe")), name + ": a result opens the book");
    ok(!errs.length, name + ": no page errors", errs);
    await page.close();
  }
  await browser.close();
  server.close();
  console.log(passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
