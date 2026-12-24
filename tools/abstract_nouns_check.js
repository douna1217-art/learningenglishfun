#!/usr/bin/env node
// Browser check of the Grade 3 "Concrete & abstract nouns" level played the way a child plays it (needs Playwright with Chromium):
//   node tools/abstract_nouns_check.js       (SIZE=phone|tablet|laptop for one size, SHOTS=dir for screenshots)
// Home page → English Skills → Grammar → the level with the yellow "Next" ring (Parts of Speech and Plurals are done) → the lesson
// (Start, the voice loads from its file, then Skip) → the game page → all 28 questions: 1 Mo's Claw Machine (GRAB, then the Noun Box
//   or the Feelings Cloud) 2 Firefly Night (tap a firefly or a card) 3 Word Smoothie Bar (ness / ship / hood on the blender, y or i)
//   4 Kim's Feelings Theater (the word that fits), with a wrong pick in each game on purpose (explained, then the child picks again)
//   → the end screen → stars saved, the pet's stars, Smart Review cards, the parent report. The game runs with ?test=fast.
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
setTimeout(() => { console.log("TIMED OUT: abstract_nouns_check took over 540 s"); process.exit(2); }, 540000).unref();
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
      localStorage.setItem("lef_skills_v1", JSON.stringify({ lv: { "g3-parts-of-speech": done, "g3-plurals": done } }));
    });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === "g3-abstract-nouns", name + ": the Next ring is on Concrete & abstract nouns", await page.getAttribute("#viewSkills .lvt.next", "data-id"));
    await tap(page.locator('#viewSkills .lvt[data-id="g3-abstract-nouns"]'));
    await page.waitForSelector("#readerOverlay", { state: "visible" });
    await page.waitForFunction(() => /g3-abstract-nouns-lesson\.html/.test(document.getElementById("readerFrame").contentWindow.location.href));
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(2500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    ok(await fr.evaluate(() => /audio\/g3-abstract-nouns\/L-\w+\.mp3$/.test(window.__player.src) && window.__player.readyState > 0), name + ": the lesson voice loads from its audio file");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction(() => /g3-abstract-nouns\.html\?play=1/.test(document.getElementById("readerFrame").contentWindow.location.href));
    fr = page.frame({ url: /g3-abstract-nouns\.html/ });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await fr.goto(base + "/english/g3-abstract-nouns.html?play=1&test=fast");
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
    await fr.waitForSelector("#go"); await sleep(800); await shot2("hero");
    await tap(fr.locator("#go")); await sleep(800);
    const run = await fr.evaluate(() => { const r = window.__lefTest.run(); return { R1: r.R1.map((x) => x.k), R2: r.R2.map((x) => [x.ab, x.vb]), R3: r.R3.map((x) => [x.suf, x.g]), R4: r.R4.map((x) => [x.ans, x.opts]) }; });
    R.notes.push("items: " + [run.R1.length, run.R2.length, run.R3.length, run.R4.length].join("+"));

    // ---- game 1: Mo's Claw Machine: GRAB, then the Noun Box or the Feelings Cloud ----
    for (let i = 0; i < run.R1.length; i++) {
      const k = run.R1[i];
      await fr.waitForSelector("#grabp", { timeout: 60000 });
      ok(await until("#grabp", async () => !!(await fr.$("#tray .card"))), name + ": GRAB catches a prize " + i);
      if (i === 0) {
        ok(await until(card(k === "c" ? "a" : "c"), bad), name + ": a wrong pick is explained (game 1)");
        R.notes.push("g1 wrong: " + await note()); await shot2("1-wrong");
      }
      ok(await until(card(k), nextq), name + ": game 1 question " + (i + 1));
      if (i === 0) await shot2("1-right");
      await next();
    }
    await shot2("1-bag"); await next();

    // ---- game 2: Firefly Night: the firefly with the abstract noun (a firefly on the stage, then cards) ----
    for (let i = 0; i < run.R2.length; i++) {
      const [ab, vb] = run.R2[i];
      await fr.waitForSelector("#tray .card", { timeout: 60000 });
      if (i === 0) { ok(await until(card(vb), bad), name + ": a wrong pick is explained (game 2)"); R.notes.push("g2 wrong: " + await note()); await shot2("2-wrong"); }
      const ff = i === 1 ? `g.tapc[data-w="${ab}"]` : card(ab);
      ok(await until(ff, nextq), name + ": game 2 question " + (i + 1));
      if (i === 0) await shot2("2-right");
      await next();
    }
    await next();

    // ---- game 3: Word Smoothie Bar: the button on the blender (or the card), then y or i ----
    for (let i = 0; i < run.R3.length; i++) {
      const [suf, g] = run.R3[i];
      await fr.waitForSelector("#tray .card", { timeout: 60000 });
      if (i === 0) { const w = ["ness", "ship", "hood"].find((x) => x !== suf); ok(await until("#b3_" + w, bad), name + ": a wrong button is explained (game 3)"); R.notes.push("g3 wrong: " + await note()); await shot2("3-wrong"); }
      if (g === "y") {
        ok(await until(i % 2 ? "#b3_" + suf : card(suf), async () => !!(await fr.$(card("i")))), name + ": the y word asks for the letter " + (i + 1));
        if (i === 4) { ok(await until(card("y"), async () => /ends in y/.test(await note())), name + ": keeping the y is explained"); await shot2("3-y"); }
        ok(await until(card("i"), nextq), name + ": game 3 question " + (i + 1));
      } else ok(await until(i % 2 ? "#b3_" + suf : card(suf), nextq), name + ": game 3 question " + (i + 1));
      if (i === 0) await shot2("3-right");
      await next();
    }
    await next();

    // ---- game 4: Kim's Feelings Theater: the word that fits (a word on the stage, then cards); the Grumpy Cloud leaves at the end ----
    for (let i = 0; i < run.R4.length; i++) {
      const [ans, opts] = run.R4[i];
      await fr.waitForSelector("#tray .card", { timeout: 60000 });
      if (i === 0) { ok(await until(card(opts.find((x) => x !== ans)), bad), name + ": a wrong pick is explained (game 4)"); R.notes.push("g4 wrong: " + await note()); await shot2("4-wrong"); }
      ok(await until(i % 2 ? `.tg4[data-w="${ans}"]` : card(ans), nextq), name + ": game 4 question " + (i + 1));
      if (i === 0) await shot2("4-right");
      if (i === run.R4.length - 1) { await sleep(800); await shot2("4-sunny"); }
      await next();
    }
    await shot2("4-bag"); await next();
    await fr.waitForSelector("#again", { timeout: 60000 }); await sleep(1500); await shot2("5-end");
    ok(R.notes.filter((x) => /wrong/.test(x) && /✗/.test(x)).length === 4, name + ": each wrong pick is explained", R.notes);
    const end = await fr.evaluate(() => ({ t: document.getElementById("stage").textContent, missed: window.__lefTest.missed().length }));
    ok(/\d+ \/ 28/.test(end.t), name + ": the end screen shows the score (" + end.t.replace(/\s+/g, " ").slice(0, 80) + ")");
    ok(end.missed >= 4, name + ": the missed questions go to review", end.missed);
    // ---- stars, review cards and the report ----
    const S = await page.evaluate(() => JSON.parse(localStorage.getItem("lef_skills_v1")).lv["g3-abstract-nouns"]);
    ok(S && S.best >= 1 && S.lastStars === S.best && S.plays === 1, name + ": the stars are saved", S);
    ok(S && Object.keys(S.lastMiss || {}).length >= 1 && Object.keys(S.lastMiss).every((t) => /^t-n[casy]$/.test(t)), name + ": what was missed is saved", S && S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 5 + (S ? S.lastStars : 0), name + ": the pet got the stars");
    const items = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-g3-abstract-nouns"));
    ok(items.length >= 4 && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": Smart Review cards with a right answer each", items.length);
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="g3-abstract-nouns"] [aria-label="' + (S ? S.best : 0) + ' of 3 stars"]').count()) === 1, name + ": the level tile shows the stars");
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(/Concrete &amp; abstract/i.test(rep) && /具体名词|抽象名词/.test(rep) && /粉色标签/.test(rep) && !/一般过去时/.test(rep), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("abstract_nouns_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
