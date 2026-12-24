#!/usr/bin/env node
// Browser check of the Grade 3 "Regular & irregular verbs" (past tense) level played the way a child plays it (needs Playwright with Chromium):
//   node tools/plurals_check.js            (SIZE=phone|tablet|laptop for one size, SHOTS=dir for screenshots)
// Home page → English Skills → Grammar → the level with the yellow "Next" ring (Parts of Speech is already done) → the lesson
// (Start, then Skip) → all 20 questions: 1 Feed the T-Rex (drag, or tap then tap, plus looking back at earlier questions)
//   2 Pirate Islands (sail ships to verb-family islands)  3 Whack-a-Mo Castle  4 Space Comic & the Mess-Bot — one wrong answer
//   in each game on purpose (explained, nothing moves on) → the end screen → the Silly Story bonus → stars saved, the pet's stars,
//   Smart Review cards, the parent report. Phone (touch), tablet (touch) and laptop (mouse); no sideways scrolling, no page errors.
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
setTimeout(() => { console.log("TIMED OUT: irregular_verbs_check took over 540 s"); process.exit(2); }, 540000).unref();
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

    // a child with a pet and 5 stars, who has finished Parts of Speech and Plurals
    await page.goto(base + "/index.html");
    await page.evaluate(() => {
      const t = Object.keys(window.PETS)[0];
      localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} }));
      localStorage.setItem("lef_skills_v1", JSON.stringify({ lv: { "g3-parts-of-speech": { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 }, "g3-plurals": { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 }, "g3-abstract-nouns": { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 } } }));
    });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === "g3-irregular-verbs", name + ": the Next ring is on Regular & irregular verbs");
    await tap(page.locator("#viewSkills .lvt.next"));
    await page.waitForSelector("#readerOverlay", { state: "visible" });

    // the first time: the lesson, with the pet at the top left
    await page.waitForFunction(() => /g3-irregular-verbs-lesson\.html/.test(document.getElementById("readerFrame").contentWindow.location.href));
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(2500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    ok(await fr.evaluate(() => /audio\/g3-irregular-verbs\/L-\w+\.mp3$/.test(window.__player.src) && window.__player.readyState > 0), name + ": the lesson voice loads from its audio file");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction(() => /g3-irregular-verbs\.html\?play=1/.test(document.getElementById("readerFrame").contentWindow.location.href));
    fr = page.frame({ url: /g3-irregular-verbs\.html/ });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await tap(fr.locator("#go"));
    await fr.waitForTimeout(300);
    const RUN = await fr.evaluate(() => JSON.parse(JSON.stringify(window.__lefTest.run())));
    const over = () => { const o = []; document.querySelectorAll("body *").forEach((e) => { const r = e.getBoundingClientRect(); if (r.right > innerWidth + 1 && !e.closest("svg")) o.push(e.tagName + "." + e.className + "#" + e.id + " " + Math.round(r.right)); }); return [document.documentElement.scrollWidth, innerWidth].concat(o.slice(0, 5)); };
    const wide = async (where) => ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + where, [await fr.evaluate(over), await page.evaluate(over)]);

    const tapMode = name === "tablet";
    async function center(sel) { const r = await fr.locator(sel).first().boundingBox(); return r ? [r.x + r.width / 2, r.y + r.height / 2] : null; }
    async function onScreen(a, bsel, m) {
      const v = await fr.evaluate(([a, b]) => { const A = document.querySelector(a).getBoundingClientRect(), B = document.querySelector(b).getBoundingClientRect(); return A.top >= 0 && A.bottom <= innerHeight && B.top >= 0 && B.bottom <= innerHeight; }, [a, bsel]);
      ok(v, name + ": " + m + " (both on screen without scrolling)");
    }
    async function drag(from, to) {
      await onScreen(from, to, "drag " + from + " → " + to);
      if (tapMode) { await fr.locator(from).first().tap(); await fr.waitForTimeout(150); await fr.locator(to).first().tap({ force: true }); return; }
      const a = await center(from), c = await center(to);
      await page.mouse.move(a[0], a[1]); await page.mouse.down();
      for (let i = 1; i <= 8; i++) { await page.mouse.move(a[0] + (c[0] - a[0]) * i / 8, a[1] + (c[1] - a[1]) * i / 8); await fr.waitForTimeout(20); }
      await page.mouse.up();
    }
    const note = () => fr.evaluate(() => (document.getElementById("note") || {}).textContent || "");
    const nrg = () => fr.evaluate(() => window.__lefTest.energy());
    async function next() { await fr.waitForSelector("#nextq", { timeout: 20000 }); await fr.waitForTimeout(250); await fr.click("#nextq"); await fr.waitForTimeout(500); }
    const hscroll = async (m) => ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": " + m + " no sideways scroll");
    const fam = (it) => (it.f === "d" || it.f === "y") ? "ed" : it.f;

    // ---- game 1: feed the T-rex ----
    for (let r = 0; r < 6; r++) {
      const it = RUN.G1[r];
      await fr.waitForSelector('.card.word'); await fr.waitForTimeout(400);
      if (r === 0) ok(await fr.locator('#prevq').count() === 0, name + ': look back: no Back button on the first question');
      if (r === 2) {
        await fr.click('#prevq'); await fr.waitForTimeout(600);
        const lk = () => fr.evaluate(() => ({ live: getComputedStyle(document.getElementById('stage')).display, rev: !!document.querySelector('.rstage svg') && getComputedStyle(document.querySelector('.rstage')).display, txt: (document.querySelector('.rpanel') || {}).textContent || '' }));
        let L = await lk(); await shot('look1');
        ok(L.live === 'none' && L.rev === 'block', name + ': look back: the last question is shown instead of this one');
        ok(L.txt.indexOf(RUN.G1[1].p) >= 0 && /回看第 2 题/.test(L.txt), name + ': look back: question 2 with its answer ' + RUN.G1[1].p);
        await fr.click('#lkprev'); await fr.waitForTimeout(500); L = await lk();
        ok(L.txt.indexOf(RUN.G1[0].p) >= 0 && /回看第 1 题/.test(L.txt), name + ': look back: one more back shows question 1');
        ok(await fr.locator('#lkprev').count() === 0, name + ': look back: no Back before question 1');
        await hscroll('look back');
        await fr.click('#lkgo'); await fr.waitForTimeout(500); L = await lk();
        ok(L.live !== 'none' && await fr.locator('.card.word').count() === 3, name + ': look back: back to the live question, its cards still there');
      }
      if (r === 0 || r === 3) {
        const e0 = await nrg();
        await drag('.card.word[data-w="' + it.x[0] + '"]', '#rx');
        await fr.waitForTimeout(900); await shot('g1wrong' + r);
        ok(/✗/.test(await note()), name + ': g1 fake word is explained: ' + it.x[0]);
        ok(/Achoo/.test(await note()), name + ': g1 the T-rex sneezes');
        ok(await fr.locator('#nextq').count() === 0, name + ': g1 no Next after a fake word');
        ok(await nrg() === e0, name + ': g1 no energy for a fake word');
        await fr.waitForTimeout(800);
      }
      await drag('.card.word[data-w="' + it.p + '"]', '#rx');
      await fr.waitForSelector('#nextq', { timeout: 15000 }); await fr.waitForTimeout(900);
      const fs_ = await fr.evaluate(() => document.getElementById('fsent').textContent);
      ok(fs_ === it.s.replace('___', it.p), name + ': g1 sentence filled: ' + fs_);
      ok(await fr.evaluate(() => document.querySelector('#wactg').children.length > 0 && document.querySelector('#wbkg').children.length > 0), name + ': g1 yesterday window shows ' + it.v);
      ok(/✓/.test(await note()) && (await note()).indexOf(it.p) >= 0, name + ': g1 right word explained with ' + it.p);
      if (r === 1 || r === 5) await shot('g1right' + r);
      await hscroll('g1');
      await next();
    }
    // souvenir
    await fr.waitForTimeout(300); await shot('souv1');
    ok(await fr.evaluate(() => window.__lefTest.museum().join()) === 'egg', name + ': museum: egg');
    await next();

    // ---- game 2: pirate islands ----
    for (let r = 0; r < 4; r++) {
      const R = RUN.G2[r];
      await fr.waitForSelector('.card.ship'); await fr.waitForTimeout(600);
      if (r === 0) {
        const it = R.ships[0], wrongF = R.isl.find((f) => f !== fam(it));
        await drag('.card.ship[data-v="' + it.v + '"]', '#is_' + wrongF);
        await fr.waitForTimeout(900); await shot('g2wrong');
        ok(/✗/.test(await note()), name + ': g2 wrong island explained');
        ok(await fr.locator('.card.ship[data-v="' + it.v + '"]:not(.used)').count() === 1, name + ': g2 the ship comes back');
        await fr.waitForTimeout(500);
      }
      for (const it of R.ships) {
        await drag('.card.ship[data-v="' + it.v + '"]', '#is_' + fam(it));
        await fr.waitForTimeout(900);
        ok(await fr.locator('#sh_' + it.v).count() === 1, name + ': g2 docked ' + it.v + ' showing ' + it.p);
      }
      await fr.waitForTimeout(600); if (r === 0 || r === 3) await shot('g2done' + r);
      await next();
    }
    await shot('souv2'); await next();

    // ---- game 3: whack-a-Mo ----
    for (let r = 0; r < 4; r++) {
      const it = RUN.G3[r];
      await fr.waitForSelector('#ms2.up', { timeout: 8000 }); await fr.waitForTimeout(500);
      const words = await fr.evaluate(() => [0, 1, 2].map((i) => document.querySelector('#ms' + i + ' .signtx').textContent));
      if (r === 0) { await fr.click('#ms' + words.indexOf(it.p), { force: true }); await fr.waitForTimeout(700); await shot('g3wrong'); ok(/✗/.test(await note()), name + ': g3 whacking the real word is explained'); }
      for (let i = 0; i < 3; i++) if (words[i] !== it.p) { await fr.click('#ms' + i, { force: true }); await fr.waitForTimeout(600); }
      await fr.waitForSelector('#nextq', { timeout: 15000 }); await fr.waitForTimeout(1200);
      ok(await fr.locator('.bonk').count() === 2 && await fr.locator('#ms' + words.indexOf(it.p) + '.ok').count() === 1, name + ': g3 two fakes whacked, real one kept');
      ok(await fr.evaluate(() => document.getElementById('fsent').textContent) === it.s.replace('___', it.p), name + ': g3 sentence filled');
      if (r < 2) await shot('g3right' + r);
      await next();
    }
    await shot('souv3'); await next();

    // ---- game 4: comic + boss ----
    for (let r = 0; r < 3; r++) {
      const it = RUN.G4[r];
      await fr.waitForSelector('#opts button'); await fr.waitForTimeout(400);
      if (r === 0) { await fr.click('#opts button:text-is("' + it.x[1] + '")'); await fr.waitForTimeout(600); await shot('g4wrong'); ok(/✗/.test(await note()), name + ': g4 fake word explained'); }
      await fr.click('#opts button:text-is("' + it.p + '")');
      await fr.waitForSelector('#nextq', { timeout: 15000 }); await fr.waitForTimeout(1000);
      ok(await fr.evaluate((r) => document.getElementById('ct' + r).textContent.indexOf(window.__lefTest.run().G4[r].p) >= 0, r), name + ': g4 panel words filled');
      await shot('g4right' + r);
      await next();
    }
    for (let k = 0; k < 3; k++) {
      const B = RUN.BOSS[k], it = await fr.evaluate((v) => window.__lefTest.V.filter((o) => o.v === v)[0], B.v);
      await fr.waitForSelector('#opts button', { timeout: 20000 }); await fr.waitForTimeout(400);
      if (k === 1) { await fr.click('#opts button:text-is("🚀 ' + it.v + '")'); await fr.waitForTimeout(600); ok(/✗/.test(await note()), name + ': boss: base verb explained'); }
      await fr.click('#opts button:text-is("🚀 ' + it.p + '")');
      await fr.waitForTimeout(700); await shot('boss' + k);
      const bub = await fr.evaluate(() => { const g = document.getElementById('botsay'); return g ? g.textContent.replace(/\s+/g, ' ') : ''; });
      ok(bub.indexOf(it.p) >= 0 && bub.indexOf(B.bad) < 0, name + ': boss: the bubble now says ' + it.p + ' (not ' + B.bad + '): ' + bub);
      ok(await fr.evaluate((w) => { const t = document.querySelector('#botsay tspan'); return !!t && t.textContent === w; }, it.p), name + ': boss: the fixed word is green');
      if (k < 2) await next();
    }
    await fr.waitForTimeout(2500); await shot('beaten');
    await fr.waitForSelector('#nextq', { timeout: 30000 }); await shot('mo');
    ok(await fr.locator('#mo').count() === 1, name + ': Mo comes out of the robot');
    await next(); await shot('souv4'); await next();
    await fr.waitForTimeout(600); await shot('end'); await hscroll('end');
    const end = await fr.evaluate(() => ({ t: document.getElementById('stage').textContent, mus: document.querySelectorAll('.museum .souvenir').length, missed: window.__lefTest.missed().length }));
    ok(/14 \/ 20/.test(end.t), name + ': end: 14 / 20 (' + end.t.slice(0, 80) + ')');
    ok(end.mus === 4, name + ': end: 4 souvenirs in the museum');
    ok(end.missed === 6, name + ': end: 6 missed go to review');
    await fr.click('#bonus'); await fr.waitForTimeout(800); await shot('bonus');
    for (const k of ['who', 'did', 'where']) { await fr.click('.spin[data-k="' + k + '"]'); await fr.waitForTimeout(500); }
    await shot('bonus2'); await hscroll('bonus');
    // ---- stars, review cards and the report ----
    // six misses on purpose (one wrong try in each game, plus the base verb in the boss): 14 / 20 → 1 star
    const stars = 1;
    const S = await page.evaluate(() => JSON.parse(localStorage.getItem("lef_skills_v1")).lv["g3-irregular-verbs"]);
    ok(S && S.best === stars && S.lastStars === stars && S.plays === 1 && S.seen === 1, name + ": 1 star saved for 14 / 20", S);
    ok(S && Object.keys(S.lastMiss || {}).length >= 1 && Object.keys(S.lastMiss).every((t) => /^pt-(ed|d|y|new|a|ew|ought|same)$/.test(t)), name + ": the verb families missed are saved", S && S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 5 + stars, name + ": the pet got the stars");
    const items = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-g3-irregular-verbs"));
    ok(items.length >= 4 && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": Smart Review cards with a right answer each", items.length);
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="g3-irregular-verbs"] [aria-label="' + stars + ' of 3 stars"]').count()) === 1, name + ": the level tile shows the stars");
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(rep.includes("irregular verbs") && /过去式|不规则/.test(rep), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("irregular_verbs_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
