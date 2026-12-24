#!/usr/bin/env node
// Browser check of the Grade 3 "Pronoun agreement" level played the way a child plays it (needs Playwright with Chromium):
//   node tools/pronoun_agreement_check.js       (SIZE=phone|tablet|laptop for one size, SHOTS=dir for screenshots)
// Home page → English Skills → Grammar → the level with the yellow "Next" ring (every other open level is done) → the lesson (Start, the
//   voice loads from its file, then Skip) → the game page → all 28 questions: 1 Magic Hats (8) 2 Bubble Rescue (8) 3 Flashlight Search (6)
//   4 The Big Show (6), each with a wrong pick first in question 1, and picks made on the picture as well as on the cards
//   → the show → the end screen → stars saved, the pet's stars, Smart Review cards, the parent report. The game runs with ?test=fast.
const http = require("http"), fs = require("fs"), path = require("path");
const SITE = path.join(__dirname, "..", "site");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".mp3": "audio/mpeg" };
const server = http.createServer((req, res) => {
  const f = path.join(SITE, decodeURIComponent(req.url.split("?")[0]).replace(/^\/+$/, "/index.html"));
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
let passed = 0, failed = 0;
const ok = (c, n, x) => (c ? passed++ : (failed++, console.log("  FAIL:", n, x === undefined ? "" : JSON.stringify(x))));
const SHOTS = process.env.SHOTS || "";
const SIZES = [[390, 844, "phone"], [820, 1180, "tablet"], [1366, 690, "laptop"]].filter((s) => !process.env.SIZE || s[2] === process.env.SIZE);
setTimeout(() => { console.log("TIMED OUT: pronoun_agreement_check took over 540 s"); process.exit(2); }, 540000).unref();
(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = "http://localhost:" + server.address().port;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ["--autoplay-policy=no-user-gesture-required"] });
  await Promise.all(SIZES.map(async ([w, h, name]) => {
    const touch = name !== "laptop";
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch });
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    await page.route(/supabase|googletagmanager|google-analytics/, (r) => r.abort());
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    const shot = async (n) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + "-" + n + ".png") }); };
    const tap = async (loc) => (touch ? loc.tap() : loc.click());
    const tapSvg = async (loc) => { const b = await loc.boundingBox(); if (touch) await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); };
    const drag0 = async (from, to) => {
      const a = await from.boundingBox(), b = await to.boundingBox();
      ok(a.y >= 0 && a.y + a.height <= h && b.y >= 0 && b.y + b.height <= h, name + ": the card and where it goes are both on screen", [a.y, b.y]);
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
      await page.mouse.down();
      await page.mouse.move(a.x + a.width / 2 + 15, a.y + a.height / 2 - 15, { steps: 3 });
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 10 });
      await page.mouse.up();
    };

    await page.goto(base + "/index.html");
    await page.evaluate(() => {
      const t = Object.keys(window.PETS)[0];
      localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} }));
      const done = { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 };
      localStorage.setItem("lef_skills_v1", JSON.stringify({ lv: { "g3-parts-of-speech": done, "g3-plurals": done, "g3-abstract-nouns": done, "g3-irregular-verbs": done, "g3-verb-tenses": done, "g3-subject-verb": done } }));
    });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === "g3-pronoun-agreement", name + ": the Next ring is on Pronoun agreement", await page.getAttribute("#viewSkills .lvt.next", "data-id"));
    await tap(page.locator('#viewSkills .lvt[data-id="g3-pronoun-agreement"]'));
    await page.waitForSelector("#readerOverlay", { state: "visible" });
    await page.waitForFunction(() => /g3-pronoun-agreement-lesson\.html/.test(document.getElementById("readerFrame").contentWindow.location.href));
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(2500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    ok(await fr.evaluate(() => /audio\/g3-pronoun-agreement\/L-\w+\.mp3$/.test(window.__player.src) && window.__player.readyState > 0), name + ": the lesson voice loads from its audio file");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction(() => /g3-pronoun-agreement\.html\?play=1/.test(document.getElementById("readerFrame").contentWindow.location.href));
    fr = page.frame({ url: /g3-pronoun-agreement\.html/ });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await fr.goto(base + "/english/g3-pronoun-agreement.html?play=1&test=fast");
    const p = fr;
    const R = { notes: [] };
    const sleep = (ms) => fr.waitForTimeout(ms);
    const wide = async (where) => ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + where);
    const shot2 = async (n) => { await wide(n); await shot(n); };
    const note = async () => (await fr.textContent("#note")).replace(/\s+/g, " ").trim();
    // keep tapping until something shows up (taps wait while the voice talks)
    const until = async (sel, done, tries) => { for (let i = 0; i < (tries || 200); i++) { if (await done()) return true; const l = fr.locator(sel).first(); if (await l.count()) { if (touch) await l.tap({ timeout: 500, force: true }).catch(() => {}); else await l.click({ timeout: 500, force: true }).catch(() => {}); } await sleep(200); } return done(); };
    const bad = async () => !!(await fr.$("#note .bad"));
    const nextq = async () => !!(await fr.$("#nextq"));
    const next = async () => { await fr.waitForSelector("#nextq", { timeout: 60000 }); await sleep(300); await tap(fr.locator("#nextq")); await sleep(500); };
    const card = (w) => `#tray .card[data-w="${w}"]`;
    // game 3: put the light on a group, then tap it
    const find3 = async (w, done) => {
      for (let i = 0; i < 150; i++) {
        if (await done()) return true;
        const q = await fr.evaluate((w) => { const g = [...document.querySelectorAll(".gp7")].findIndex((e) => e.getAttribute("data-w") === w), b = document.getElementById("sv").getBoundingClientRect(), k = b.width / 600; return [b.left + [136, 304, 474][g] * k, b.top + 215 * k]; }, w);
        const o = await (await fr.frameElement()).boundingBox();
        if (touch) await page.touchscreen.tap(o.x + q[0], o.y + q[1]); else { await page.mouse.move(o.x + q[0], o.y + q[1]); await page.mouse.down(); await page.mouse.up(); }
        await sleep(200);
      }
      return done();
    };
    await fr.waitForSelector("#go"); await sleep(800); await shot2("hero");
    await tap(fr.locator("#go")); await sleep(800);
    const run = await fr.evaluate(() => { const r = window.__lefTest.run(), o = {}; Object.keys(r).forEach((k) => { o[k] = r[k].map((x) => [x.ans, x.opts, x.s, x.tag, x.id]); }); return o; });
    const n = [1, 2, 3, 4].map((g) => run["R" + g].length);
    ok(n.join("+") === "8+8+6+6", name + ": 28 questions", n);
    for (const g of [1, 2, 3, 4]) {
      for (let i = 0; i < n[g - 1]; i++) {
        const [ans, opts, sen] = run["R" + g][i];
        await fr.waitForSelector(g === 3 ? "#ring3" : "#tray .card", { timeout: 60000 });
        ok(opts.filter((x) => x === ans).length === 1 && opts.length >= 2 && (g === 3 || sen.split("___").length === 2), name + ": one right word, one gap (" + sen + ")", opts);
        if (i === 0) { ok(await (g === 3 ? find3(opts.find((x) => x !== ans), bad) : until(card(opts.find((x) => x !== ans)), bad)), name + ": a wrong pick is explained (game " + g + ")"); R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); }
        ok(await (g === 3 ? find3(ans, nextq) : until(i % 2 ? `#stage .tapc[data-w="${ans}"]` : card(ans), nextq)), name + ": game " + g + " question " + (i + 1));
        if (i === 0) await shot2(g + "-right");
        if (g === 4 && i === 5) {
          ok((await fr.locator(".act7").count()) === 6, name + ": all six acts are on the stage");
          ok(await fr.waitForFunction(() => window.__beats >= 3, null, { timeout: 25000 }).then(() => true, () => false), name + ": the show music plays"); await shot2("4-show");
        }
        await next();
      }
      await shot2(g + "-bag"); await next();
    }
    await fr.waitForSelector("#again", { timeout: 60000 }); await sleep(1500); await shot2("5-end");
    ok(R.notes.filter((x) => /wrong/.test(x) && /✗/.test(x)).length === 4, name + ": each wrong pick is explained", R.notes);
    const end = await fr.evaluate(() => ({ t: document.getElementById("stage").textContent, missed: window.__lefTest.missed().length }));
    ok(/\d+ \/ 28/.test(end.t), name + ": the end screen shows the score (" + end.t.replace(/\s+/g, " ").slice(0, 80) + ")");
    ok(end.missed >= 4, name + ": the missed questions go to review", end.missed);
    // ---- stars, review cards and the report ----
    const S = await page.evaluate(() => JSON.parse(localStorage.getItem("lef_skills_v1")).lv["g3-pronoun-agreement"]);
    ok(S && S.best >= 1 && S.lastStars === S.best && S.plays === 1, name + ": the stars are saved", S);
    ok(S && Object.keys(S.lastMiss || {}).length >= 1 && Object.keys(S.lastMiss).every((t) => /^t-p[1mo]$/.test(t)), name + ": what was missed is saved", S && S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 5 + (S ? S.lastStars : 0), name + ": the pet got the stars");
    const items = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-g3-pronoun-agreement"));
    ok(items.length >= 4 && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": Smart Review cards with a right answer each", items.length);
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="g3-pronoun-agreement"] [aria-label="' + (S ? S.best : 0) + ' of 3 stars"]').count()) === 1, name + ": the level tile shows the stars");
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(/Pronoun agreement/.test(rep) && /代词一致/.test(rep) && /粉色标签/.test(rep) && /只有一个|不止一个|东西是谁的/.test(rep), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("pronoun_agreement_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
