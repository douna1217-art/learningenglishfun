#!/usr/bin/env node
// Browser check of the Grade 3 "Past, present & future" level played the way a child plays it (needs Playwright with Chromium):
//   node tools/verb_tenses_check.js       (SIZE=phone|tablet|laptop for one size, SHOTS=dir for screenshots)
// Home page → English Skills → Grammar → the level with the yellow "Next" ring (Levels 1–4 are done) → the lesson (Start, the voice
// loads from its file, then Skip) → the game page → all 20 questions: 1 Bunny River Hop (tap a stone, tap on the river, drag)
//   2 Every Day Bakery (piping bags) 3 Moon Base Rocket Lab (will + verb into the rocket) 4 Gift Party (ribbons) 5 Mo's Cheese Blimp,
//   with a wrong pick in each game on purpose (explained, then the child picks again) → the end screen → stars saved, the pet's
//   stars, Smart Review cards, the parent report. The game runs with ?test=fast (the voice is skipped) so the check stays short.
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
setTimeout(() => { console.log("TIMED OUT: verb_tenses_check took over 540 s"); process.exit(2); }, 540000).unref();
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
      localStorage.setItem("lef_skills_v1", JSON.stringify({ lv: { "g3-parts-of-speech": done, "g3-plurals": done, "g3-abstract-nouns": done, "g3-comparatives": done, "g3-irregular-verbs": done } }));
    });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === "g3-verb-tenses", name + ": the Next ring is on Past, present & future", await page.getAttribute("#viewSkills .lvt.next", "data-id"));
    await tap(page.locator('#viewSkills .lvt[data-id="g3-verb-tenses"]'));
    await page.waitForSelector("#readerOverlay", { state: "visible" });
    await page.waitForFunction(() => /g3-verb-tenses-lesson\.html/.test(document.getElementById("readerFrame").contentWindow.location.href));
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(2500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    ok(await fr.evaluate(() => /audio\/g3-verb-tenses\/L-\w+\.mp3$/.test(window.__player.src) && window.__player.readyState > 0), name + ": the lesson voice loads from its audio file");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction(() => /g3-verb-tenses\.html\?play=1/.test(document.getElementById("readerFrame").contentWindow.location.href));
    fr = page.frame({ url: /g3-verb-tenses\.html/ });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await fr.goto(base + "/english/g3-verb-tenses.html?play=1&test=fast");
    const p = fr, FAST = true;
    const R = { notes: [], times: {} };
    const sleep = (ms) => fr.waitForTimeout(ms);
    const quiet = async () => { await sleep(700); };
    const wide = async (where) => ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + where);
    const shot2 = async (n) => { await wide(n); await shot(n); };
    const tap2 = async (sel) => { const l = typeof sel === "string" ? fr.locator(sel).first() : sel; await l.scrollIntoViewIfNeeded(); if (touch) await l.tap(); else await l.click(); };
    const note = async () => (await fr.textContent("#note")).replace(/\s+/g, " ").trim();
    const drag = async (from, to) => {
      const a = typeof from === "string" ? fr.locator(from).first() : from, z = typeof to === "string" ? fr.locator(to).first() : to;
      await a.scrollIntoViewIfNeeded(); const ra = await a.boundingBox(); const rz = await z.boundingBox();
      const x0 = ra.x + ra.width / 2, y0 = ra.y + ra.height / 2, x1 = rz.x + rz.width / 2, y1 = rz.y + rz.height / 2;
      await page.mouse.move(x0, y0); await page.mouse.down();
      for (let i = 1; i <= 14; i++) await page.mouse.move(x0 + (x1 - x0) * i / 14, y0 + (y1 - y0) * i / 14);
      await page.mouse.up();
    };
    const next = async () => { await fr.waitForSelector("#nextq", { timeout: 30000 }); await quiet(); await tap2("#nextq"); await sleep(500); };
    const card = (wd) => fr.locator(`#tray .card[data-w="${wd}"]`);
    await fr.waitForSelector("#go"); await sleep(800); await shot2("hero");
    await tap2("#go"); await sleep(800);
    const run = await fr.evaluate(() => JSON.parse(JSON.stringify(window.__lefTest.run())));
    R.notes.push("items: " + [run.R1.length, run.R2.length, run.R3.length, 3, run.R5.length].join("+"));

    // ---- game 1: Bunny River Hop: tap a stone (tray card, stone on the river, or drag) ----
    let g = Date.now();
    for (let i = 0; i < run.R1.length; i++) {
      const it = run.R1[i];
      await p.waitForSelector("#tray .card"); await quiet();
      if (i === 0) {
        await sleep(FAST ? 2500 : 0); // Mo's upside-down sign comes first; taps wait for it
        // the Pause button stops the voice and the moves, then Play goes on
        await tap2("#pause"); await sleep(300); R.notes.push("pause: " + (await p.evaluate(() => window.__lefTest.paused())) + " / " + (await p.textContent("#pause")).trim());
        await tap2("#pause"); await sleep(300);
        await tap2(card(it.others[0])); await sleep(FAST ? 900 : 1500); await shot2("1-wrong");
        await quiet(); R.notes.push("g1 wrong: " + await note());
      }
      if (i === 1) await p.evaluate((w) => { const s = [...document.querySelectorAll(".stone")].find((x) => x.getAttribute("data-w") === w); s.dispatchEvent(new MouseEvent("click", { bubbles: true })); }, it.right);
      else if (i === 2) await drag(card(it.right), "#stage");
      else await tap2(card(it.right));
      await sleep(FAST ? 1600 : 2600);
      if (i === 0) await shot2("1-right");
      await next();
    }
    R.times.g1 = Date.now() - g;
    await shot2("1-bag"); await next();

    // ---- game 2: Every Day Bakery: pick the piping bag ----
    g = Date.now();
    for (let i = 0; i < run.R2.length; i++) {
      const it = run.R2[i];
      await p.waitForSelector(".bagb"); await quiet();
      if (i === 0) {
        await sleep(FAST ? 2500 : 0); // Mo's sprinkles moment comes first; taps wait for it
        const wrong = ["s", "es", "ies", "no"].find((x) => x !== it.right);
        await tap2(`.bagb[data-b="${wrong}"]`); await sleep(FAST ? 900 : 1500); await shot2("2-wrong");
        await quiet(); R.notes.push("g2 wrong: " + await note());
      }
      if (i === 1) await p.evaluate((b) => document.getElementById("pb_" + b).dispatchEvent(new MouseEvent("click", { bubbles: true })), it.right);
      else await tap2(`.bagb[data-b="${it.right}"]`);
      await sleep(FAST ? 1800 : 2400);
      if (i === 0) await shot2("2-right");
      await next();
    }
    R.times.g2 = Date.now() - g;
    await next();

    // ---- game 3: Moon Base Rocket Lab: will + the verb into the rocket ----
    g = Date.now();
    for (let i = 0; i < run.R3.length; i++) {
      const it = run.R3[i];
      await p.waitForSelector('#tray .card[data-w="will"]:not(.hide)'); await quiet();
      if (i === 0) {
        await tap2(card(it.right)); await sleep(FAST ? 600 : 1000); await quiet(); R.notes.push("g3 verb first: " + await note());
        await drag(card("will"), '.rslot[data-i="0"]'); await sleep(500);
        await drag(card(it.others[0]), '.rslot[data-i="1"]'); await sleep(FAST ? 900 : 1500); await shot2("3-wrong");
        await quiet(); R.notes.push("g3 wrong: " + await note());
        await drag(card(it.right), '.rslot[data-i="1"]');
      } else { await tap2(card("will")); await sleep(300); await tap2(card(it.right)); }
      await sleep(FAST ? 1500 : 2500);
      if (i === 0) await shot2("3-right");
      if (i === run.R3.length - 1) { await sleep(FAST ? 3000 : 1000); await p.waitForSelector("#nextq", { timeout: 120000 }); await shot2("3-launch"); }
      await next();
    }
    R.times.g3 = Date.now() - g;
    await next();

    // ---- game 4: Gift Party: ribbons onto the gifts (drag, and tap then tap) ----
    g = Date.now();
    await p.waitForSelector(".card.ribbon"); await quiet();
    const bx = run.R4.boxes;
    // one wrong drop: the past word onto the present gift
    await drag(card(bx[0].right), '.grow[data-m="t"]'); await sleep(FAST ? 900 : 1300); await shot2("4-wrong");
    await quiet(); R.notes.push("g4 wrong: " + await note());
    for (let k = 0; k < 3; k++) {
      const b0 = bx[k];
      if (k === 1) { await tap2(card(b0.right)); await sleep(200); await tap2(`.grow[data-m="${b0.m}"]`); }
      else await drag(card(b0.right), `.grow[data-m="${b0.m}"]`);
      await sleep(FAST ? 1200 : 1800); await quiet();
    }
    await shot2("4-right");
    await next(); R.times.g4 = Date.now() - g;
    await next();

    // ---- the boss: Mo's Cheese Blimp ----
    g = Date.now();
    for (let i = 0; i < run.R5.length; i++) {
      const q = run.R5[i], it = q.it;
      if (q.k === 1) {
        await p.waitForSelector(".scard"); await quiet();
        if (i === 0) {
          await tap2(p.locator(`.scard[data-k="${q.m}"]`)); await sleep(500); await quiet(); R.notes.push("boss cheese: " + await note());
          await p.evaluate(() => document.getElementById("cheese").dispatchEvent(new MouseEvent("click", { bubbles: true }))); await sleep(900); await quiet();
          const wk = "ytf".replace(q.m, "")[0];
          await tap2(p.locator(`.scard[data-k="${wk}"]`)); await sleep(FAST ? 900 : 1300); await shot2("5-wrong"); await quiet(); R.notes.push("boss1 wrong: " + await note());
        }
        await tap2(p.locator(`.scard[data-k="${q.m}"]`));
      } else if (q.k === 2) {
        await p.waitForSelector("#tray .card"); await quiet();
        if (i === 2) { await tap2(card(it.others[0])); await sleep(900); await quiet(); R.notes.push("boss2 wrong: " + await note()); }
        await drag(card(it.right), "#stage");
      } else {
        await p.waitForSelector("#tray .card"); await quiet();
        for (let j = 0; j < it.blocks.length; j++) {
          if (i === 4 && j === 0) { await tap2(card(it.blocks[1])); await sleep(700); await quiet(); R.notes.push("boss3 order: " + await note()); }
          if (i === 4 && j === 2) { await tap2(card(it.bad[0])); await sleep(900); await shot2("5-build-wrong"); await quiet(); R.notes.push("boss3 wrong: " + await note()); }
          if (j === 1 && i === 5) await drag(card(it.blocks[j]), "#bs"); else await tap2(card(it.blocks[j]));
          await sleep(250);
        }
      }
      await sleep(FAST ? 1200 : 1800);
      if (i === 1) await shot2("5-right");
      if (i === 5) await shot2("5-build");
      await next();
    }
    // the blimp comes down, Mo says sorry
    await p.waitForSelector("#nextq", { timeout: 120000 }); await sleep(300); await shot2("5-end"); await next();
    R.times.g5 = Date.now() - g;
    await shot2("5-bag"); await next();
    await p.waitForSelector("#again"); await sleep(1500); await shot2("6-end");
    ok(/✗/.test(R.notes.find((x) => x.startsWith("g1 wrong")) || "") && /✗/.test(R.notes.find((x) => x.startsWith("g2 wrong")) || "") && /✗/.test(R.notes.find((x) => x.startsWith("g4 wrong")) || ""), name + ": each wrong pick is explained", R.notes);
    const end = await fr.evaluate(() => ({ t: document.getElementById("stage").textContent, missed: window.__lefTest.missed().length, res: window.__lefTest.res() }));
    ok(/\d+ \/ 20/.test(end.t), name + ": the end screen shows the score (" + end.t.replace(/\s+/g, " ").slice(0, 80) + ")");
    ok(end.missed >= 5, name + ": the missed questions go to review", end.missed);
    // ---- stars, review cards and the report ----
    const S = await page.evaluate(() => JSON.parse(localStorage.getItem("lef_skills_v1")).lv["g3-verb-tenses"]);
    const right = (end.t.match(/(\d+) \/ 20/) || [])[1] * 1, stars = right >= 19 ? 3 : right >= 16 ? 2 : right >= 12 ? 1 : 0;
    ok(S && S.best >= 1 && S.lastStars === S.best && S.plays === 1, name + ": the stars are saved", S);
    ok(S && Object.keys(S.lastMiss || {}).length >= 1 && Object.keys(S.lastMiss).every((t) => /^t-[ytf]$/.test(t)), name + ": the tenses missed are saved", S && S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 5 + (S ? S.lastStars : 0), name + ": the pet got the stars");
    const items = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-g3-verb-tenses"));
    ok(items.length >= 4 && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": Smart Review cards with a right answer each", items.length);
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="g3-verb-tenses"] [aria-label="' + (S ? S.best : 0) + ' of 3 stars"]').count()) === 1, name + ": the level tile shows the stars");
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(/Past, present/i.test(rep) && /一般(过去|现在|将来)时/.test(rep), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("verb_tenses_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
