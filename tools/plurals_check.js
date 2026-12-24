#!/usr/bin/env node
// Browser check of the Grade 3 "Plurals" level played the way a child plays it (needs Playwright with Chromium):
//   node tools/plurals_check.js            (SIZE=phone|tablet|laptop for one size, SHOTS=dir for screenshots)
// Home page → English Skills → Grammar → the level with the yellow "Next" ring (Parts of Speech is already done) → the lesson
// (Start, then Skip) → all 20 questions:
//   1 Copy Machine Orders (drag an ending, or tap then tap)  2 Clap and Sort Trucks (drag, or tap then tap)
//   3 Catch the Rule-Breakers (tap a Mo; then a matching round by drag)  4 Fix the Zoo Signs (tap the wrong word, pick the spelling)
//   — one wrong answer in each game on purpose: it is explained, nothing moves on, and the child tries again → the end screen →
//   the My Zoo bonus → stars saved, the pet's stars, Smart Review cards, the parent report.
//   Phone (touch), tablet (touch) and laptop (mouse); no sideways scrolling and no page errors at any step.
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
const END = { s: "s", es: "es", ies: "ies", ys: "s", ves: "ves" };
setTimeout(() => { console.log("TIMED OUT: plurals_check took over 540 s"); process.exit(2); }, 540000).unref();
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
    const drag = async (from, to) => {
      const a = await from.boundingBox(), b = await to.boundingBox();
      ok(a.y >= 0 && a.y + a.height <= h && b.y >= 0 && b.y + b.height <= h, name + ": the card and where it goes are both on screen", [a.y, b.y]);
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
      await page.mouse.down();
      await page.mouse.move(a.x + a.width / 2 + 15, a.y + a.height / 2 - 15, { steps: 3 });
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 10 });
      await page.mouse.up();
    };

    // a child with a pet and 5 stars, who has finished Parts of Speech
    await page.goto(base + "/index.html");
    await page.evaluate(() => {
      const t = Object.keys(window.PETS)[0];
      localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} }));
      localStorage.setItem("lef_skills_v1", JSON.stringify({ lv: { "g3-parts-of-speech": { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 } } }));
    });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === "g3-plurals", name + ": the Next ring is on Plurals");
    await tap(page.locator("#viewSkills .lvt.next"));
    await page.waitForSelector("#readerOverlay", { state: "visible" });

    // the first time: the lesson, with the pet at the top left
    await page.waitForFunction(() => /g3-plurals-lesson\.html/.test(document.getElementById("readerFrame").contentWindow.location.href));
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(2500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    ok(await fr.evaluate(() => /audio\/g3-plurals\/L-\w+\.mp3$/.test(window.__player.src) && window.__player.readyState > 0), name + ": the lesson voice loads from its audio file");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction(() => /g3-plurals\.html\?play=1/.test(document.getElementById("readerFrame").contentWindow.location.href));
    fr = page.frame({ url: /g3-plurals\.html/ });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await tap(fr.locator("#go"));
    await fr.waitForTimeout(300);
    const run = await fr.evaluate(() => JSON.parse(JSON.stringify(window.__lefTest.run())));
    const over = () => { const o = []; document.querySelectorAll("body *").forEach((e) => { const r = e.getBoundingClientRect(); if (r.right > innerWidth + 1 && !e.closest("svg")) o.push(e.tagName + "." + e.className + "#" + e.id + " " + Math.round(r.right)); }); return [document.documentElement.scrollWidth, innerWidth].concat(o.slice(0, 5)); };
    const wide = async (where) => ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + where, [await fr.evaluate(over), await page.evaluate(over)]);
    const note = () => fr.textContent("#note");
    const next = async () => { await fr.waitForSelector("#nextq", { timeout: 20000 }); await tap(fr.locator("#nextq")); await fr.waitForTimeout(300); };
    const noNext = async (what) => ok(!(await fr.isVisible("#nextq")), name + ": nothing moves on after a wrong " + what);
    const zoo = () => fr.evaluate(() => window.__lefTest.zoo().length);

    // ---- game 1: Copy Machine orders ----
    ok(run[0].length === 6 && new Set(run[0].map((x) => x.w)).size === 6, name + ": six different orders", run[0].map((x) => x.w));
    for (let r = 0; r < 6; r++) {
      const it = run[0][r], right = END[it.r];
      await fr.waitForSelector(".card.end");
      if (r === 0) {
        const wrong = ["s", "es", "ies", "ves"].find((e) => e !== right);
        await drag(fr.locator('.card.end[data-e="' + wrong + '"]'), fr.locator("#stage"));
        await fr.waitForTimeout(1200);
        ok(/✗/.test(await note()) && /Try again/.test(await note()), name + ": a wrong ending makes a non-word and is explained", await note());
        await noNext("ending");
        await shot("2glitch");
        await fr.waitForTimeout(2200);
        await drag(fr.locator('.card.end[data-e="' + right + '"]'), fr.locator("#stage"));
      } else { await tap(fr.locator('.card.end[data-e="' + right + '"]')); await tapSvg(fr.locator("#stage")); }
      await fr.waitForSelector("#nextq", { timeout: 15000 });
      await fr.waitForTimeout(900);
      ok((await fr.textContent("#mscr")) === it.pl && (await fr.locator("#out > g").count()) === 3, name + ": the machine makes three " + it.pl);
      if (r === 2) await shot("3machine");
      await next();
    }
    ok((await zoo()) === 5, name + ": five animals came to the zoo in game 1 (not for the missed order)", await zoo());
    await wide("in game 1");

    // ---- game 2: trucks ----
    for (let r = 0; r < 4; r++) {
      const R = run[1][r];
      await fr.waitForSelector("#tray .card");
      await fr.waitForTimeout(1000);
      ok((await fr.locator(".trk").count()) === R.trucks.length, name + ": round " + (r + 1) + " has " + R.trucks.length + " trucks");
      for (let i = 0; i < R.words.length; i++) {
        const o = R.words[i], k = o.r === "ys" ? "s" : o.r, card = fr.locator("#tray .card", { hasText: new RegExp("^" + o.w + "$") });
        if (r === 0 && i === 0) {
          await drag(card, fr.locator("#t_" + R.trucks.find((t) => t !== k) + " rect").first());
          await fr.waitForTimeout(700);
          ok(/✗/.test(await note()) && (await card.isVisible()), name + ": a wrong truck honks, explains, and the word comes back", await note());
          await noNext("truck");
          await fr.waitForTimeout(400);
          await drag(card, fr.locator("#t_" + k + " rect").first());
        } else { await tap(card); await tapSvg(fr.locator("#t_" + k + " rect").first()); }
        await fr.waitForTimeout(650);
        ok(!(await card.isVisible()), name + ": " + o.w + " is loaded on the " + k + " truck");
      }
      if (r === 3) ok(R.words.some((o) => o.r === "ys"), name + ": the last round has a toy / key trap");
      if (r === 1) await shot("4trucks");
      await next();
    }
    await wide("in game 2");

    // ---- game 3: catch the rule-breakers, then match ----
    for (let r = 0; r < 3; r++) {
      const it = run[2].catch[r];
      ok(!/^(person|fish)$/.test(it.w), name + ": no word with two right plurals", it.w);
      await fr.waitForSelector(".mohole.up");
      await fr.waitForTimeout(800);
      const ws = await fr.evaluate(() => [...document.querySelectorAll(".mohole")].map((m) => m.getAttribute("data-w")));
      ok(ws.filter((x) => x === it.pl).length === 1, name + ": one right sign among three", ws);
      if (r === 0) {
        await tapSvg(fr.locator("#mh" + ws.findIndex((x) => x !== it.pl) + " rect").first());
        await fr.waitForTimeout(500);
        ok(/✗/.test(await note()) && /not a word/.test(await note()), name + ": a wrong Mo is explained", await note());
        await noNext("Mo");
        await fr.waitForTimeout(500);
      }
      await tapSvg(fr.locator("#mh" + ws.indexOf(it.pl) + " rect").first());
      await fr.waitForTimeout(700);
      ok((await fr.locator(".mohole.caught").count()) === 1, name + ": caught the Mo with " + it.pl);
      if (r === 1) await shot("5catch");
      await next();
    }
    await fr.waitForSelector("#tray .card");
    await fr.waitForTimeout(800);
    for (const it of run[2].match) {
      const card = fr.locator("#tray .card", { hasText: new RegExp("^" + it.w + "$") });
      if (touch) { await tap(card); await tapSvg(fr.locator('.zsign[data-w="' + it.w + '"] rect').first()); }
      else await drag(card, fr.locator('.zsign[data-w="' + it.w + '"] rect').first());
      await fr.waitForTimeout(800);
      ok((await fr.locator('.zsign.done[data-w="' + it.w + '"]').count()) === 1, name + ": " + it.w + " matched to " + it.pl);
    }
    await next();
    await wide("in game 3");

    // ---- game 4: zoo signs ----
    ok(run[3].filter((s) => s.ok).length === 1, name + ": exactly one sign is already right");
    for (let r = 0; r < 6; r++) {
      const it = run[3][r];
      await fr.waitForSelector("#allok");
      if (it.ok) {
        if (r === 0) { await tapSvg(fr.locator(".sw rect").first()); await fr.waitForTimeout(300); ok(/✗/.test(await note()), name + ": tapping a right word is explained", await note()); await noNext("word"); }
        await tap(fr.locator("#allok"));
      } else {
        if (r === 0) { await tap(fr.locator("#allok")); await fr.waitForTimeout(300); ok(/✗/.test(await note()), name + ": saying a wrong sign is right is explained", await note()); await noNext("“right”"); }
        const i = it.t.split(" ").map((x) => x.replace(/[^A-Za-z']/g, "")).indexOf(it.bad);
        await tapSvg(fr.locator('.sw[data-i="' + i + '"] rect'));
        await fr.waitForSelector(".fx");
        ok((await fr.locator(".fx").count()) === 3, name + ": three spellings to pick from");
        await tap(fr.locator('.fx[data-o="' + it.fix + '"]'));
        await fr.waitForTimeout(300);
        ok((await fr.textContent("#signw")).includes(it.fix), name + ": the sign now says " + it.fix);
      }
      if (r === 3) await shot("6sign");
      await next();
    }

    // ---- the end ----
    await fr.waitForSelector("#again");
    await fr.waitForTimeout(600);
    await shot("7end");
    const endText = await fr.textContent("#stage");
    ok(endText.includes("16 / 20"), name + ": 16 of 20 right", endText);
    ok(((await fr.textContent("#stage .st")).match(/⭐/g) || []).length === 2, name + ": 2 stars");
    ok(/\+2 ⭐ for your pet/.test(endText), name + ": the pet gets 2 stars", endText);
    ok(/16 animals came to your zoo/.test(endText), name + ": 16 animals in the zoo", endText);
    ok(/4 questions you missed/.test(endText) && /Practise more/.test(endText), name + ": missed questions and the rule to practise", endText);
    await wide("on the end screen");
    const S = await page.evaluate(() => JSON.parse(localStorage.getItem("lef_skills_v1")).lv["g3-plurals"]);
    ok(S.best === 2 && S.plays === 1 && S.seen === 1, name + ": stars saved", S);
    ok(Object.keys(S.lastMiss).every((t) => /^(s|es|y|f|sp)$/.test(t)) && Object.keys(S.lastMiss).length >= 1, name + ": the rules missed are saved", S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 7, name + ": the pet's stars went from 5 to 7");
    const items = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-g3-plurals"));
    ok(items.length === 4 && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": 4 Smart Review cards with a right answer each", items);

    // ---- the bonus: My Zoo ----
    await tap(fr.locator("#bonus"));
    await fr.waitForSelector(".zb");
    const n0 = await fr.locator(".za").count();
    ok(n0 === 16, name + ": My Zoo shows the 16 animals", n0);
    await tap(fr.locator(".zb").first());
    await fr.waitForTimeout(400);
    ok((await fr.locator(".za").count()) === 19, name + ": the Copy Machine button adds three animals");
    await shot("8bonus");
    await wide("in the bonus");
    await tap(fr.locator("#back"));
    await fr.waitForSelector("#again");

    // back to the levels: the stars are on the tile; Smart Review; the parent report
    await tap(page.locator("#readerBack"));
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="g3-plurals"] [aria-label="2 of 3 stars"]').count()) === 1, name + ": the level tile shows 2 stars");
    await page.evaluate(() => { const db = JSON.parse(localStorage.getItem("les_review_v1")); Object.values(db.items).forEach((x) => (x.due = "2000-01-01")); localStorage.setItem("les_review_v1", JSON.stringify(db)); });
    await page.evaluate(() => document.getElementById("startReview").click());
    await page.waitForSelector("#revContent .rev-opt");
    ok((await page.textContent("#revContent .rev-src")).includes("Plurals"), name + ": Smart Review shows a Plurals card");
    await page.evaluate(() => document.getElementById("reviewBack").click());
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(rep.includes("Plurals") && /复数/.test(rep.split("Plurals").slice(1).join("")), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("plurals_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
