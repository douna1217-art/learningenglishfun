#!/usr/bin/env node
// Browser check of the Grade 4 grammar levels played the way a child plays them (needs Playwright with Chromium):
//   node tools/grade4_levels_check.js 1 … 2     (1 who, which, that, 2 whose, whom)
// Home page → English Skills → Grammar → Grade 4 → the level with the yellow "Next" ring → the lesson (Start, the voice loads, then Skip)
//   → the game page → every question of the four games, wrong picks first → the song → stars, Smart Review cards, the parent report.
const LV = +(process.argv[2] || 1), TOTAL = 20, GAMES = [1, 2, 3, 4];
const ORDER = ["g4-relative-pronouns-1", "g4-relative-pronouns-2"], ID = ORDER[LV - 1], TAGS = new RegExp("^t-g4" + "ab"[LV - 1] + "[abcd]$");
const NAME = [/关系代词 who, which, that/, /关系代词 whose, whom/][LV - 1];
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
setTimeout(() => { console.log("TIMED OUT: grade4_levels_check took over 540 s"); process.exit(2); }, 540000).unref();
(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = "http://localhost:" + server.address().port;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ["--autoplay-policy=no-user-gesture-required"] });
  await Promise.all(SIZES.map(async ([w, h, name]) => {
    const touch = name !== "laptop", ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch }), page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    await page.route(/supabase|googletagmanager|google-analytics/, (r) => r.abort());
    const errs = []; page.on("pageerror", (e) => errs.push(e.message));
    const shot = async (n) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + "-" + n + ".png") }); };
    const tap = async (loc) => (touch ? loc.tap() : loc.click());
    await page.goto(base + "/index.html");
    await page.evaluate((ids) => {
      const t = Object.keys(window.PETS)[0], done = { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 }, lv = {};
      localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} }));
      ids.forEach((x) => (lv[x] = done)); localStorage.setItem("lef_skills_v1", JSON.stringify({ lv }));
    }, ORDER.slice(0, LV - 1));
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 4"]'));
    await page.waitForSelector("#viewSkills .lvt");
    await shot("0grade4");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === ID, name + ": the Next ring is on this level", await page.getAttribute("#viewSkills .lvt.next", "data-id"));
    await tap(page.locator('#viewSkills .lvt[data-id="' + ID + '"]'));
    await page.waitForSelector("#readerOverlay", { state: "visible" });
    await page.waitForFunction((id) => document.getElementById("readerFrame").contentWindow.location.href.includes(id + "-lesson.html"), ID);
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    ok(await fr.waitForFunction((id) => window.__player && window.__player.src.includes("audio/" + id + "/L-") && window.__player.readyState > 0, ID).then(() => true, () => false), name + ": the lesson voice loads from its audio file");
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction((id) => document.getElementById("readerFrame").contentWindow.location.href.includes(id + ".html?play=1"), ID);
    fr = page.frame({ url: (u) => u.href.includes(ID + ".html") });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {});
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await fr.goto(base + "/english/" + ID + ".html?play=1&test=fast");
    const sleep = (ms) => fr.waitForTimeout(ms), score = () => fr.evaluate(() => window.__lefTest.res().length);
    const wide = async (n) => { ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + n); await shot(n); };
    // a tap on the point the game itself names, inside the frame of the reader
    const press = async (q) => { const o = await page.evaluate(() => { const b = document.getElementById("readerFrame").getBoundingClientRect(); return [b.x, b.y]; }); if (touch) await page.touchscreen.tap(q.p[0] + o[0], q.p[1] + o[1]); else await page.mouse.click(q.p[0] + o[0], q.p[1] + o[1]); };
    await fr.waitForSelector("#go"); await sleep(600); await wide("hero"); await tap(fr.locator("#go"));
    const ready = (n) => fr.waitForFunction((n) => { if (window.__lefTest.res().length > n) return { next: 1 }; const q = window.__h && window.__h(); return q && q.can && q.O.length ? q : null; }, n, { polling: 30, timeout: 60000 }).then((x) => x.jsonValue());
    let wrongs = 0; const notes = {};
    for (let n = 0; n < TOTAL; n++) {
      const g = Math.floor(n / 5) + 1, r = n % 5, tried = new Set();
      await fr.waitForFunction(([g, r]) => { const q = window.__h && window.__h(); return q && q.g === g && q.r === r && q.can && q.O.length; }, [g, r], { polling: 30, timeout: 60000 });
      if (!r) await wide("g" + g);
      for (let z = 0; z < 40 && (await score()) === n; z++) {
        const q = await ready(n); if (q.next) break;
        const bad = r < 2 && q.O.find((o) => !o.ok && !tried.has(q.st + o.k)), t = bad || q.O.find((o) => o.ok && !tried.has(q.st + o.k)) || q.O.find((o) => o.ok); // two rounds of each game with every wrong pick
        tried.add(q.st + t.k); await press(t);
        if (bad) { const s = await fr.waitForSelector("#note .bad").then(() => true, () => false); ok(s, name + ": a wrong pick is explained (game " + g + ", " + t.k + ")"); wrongs++; if (s && !notes[g]) { notes[g] = 1; await wide("g" + g + "-wrong"); }
          const a = await ready(n); ok(!a.next && a.g === g && a.r === r, name + ": the same question goes on after a mistake (game " + g + ", round " + (r + 1) + ")"); }
        await sleep(60);
      }
      ok((await score()) === n + 1, name + ": the question is answered (game " + g + ", round " + (r + 1) + ")");
    }
    ok(GAMES.every((g) => notes[g]), name + ": every game had a wrong pick", wrongs);
    await fr.waitForSelector("#nextq:enabled", { timeout: 90000 }); await wide("song"); await tap(fr.locator("#nextq").last());
    await fr.waitForSelector("#again", { timeout: 60000 }); await sleep(800); await wide("end");
    const end = await fr.evaluate(() => ({ t: document.getElementById("stage").textContent, missed: window.__lefTest.missed().length }));
    ok(new RegExp("\\d+ / " + TOTAL).test(end.t), name + ": the end screen shows the score", end.t.replace(/\s+/g, " ").slice(0, 80));
    ok(end.missed >= 4, name + ": the missed questions go to review", end.missed);
    const S = await page.evaluate((id) => (JSON.parse(localStorage.getItem("lef_skills_v1")).lv || {})[id], ID);
    ok(S && S.best >= 1 && S.lastStars === S.best && S.plays === 1, name + ": the stars are saved", S);
    ok(S && Object.keys(S.lastMiss || {}).length >= 1 && Object.keys(S.lastMiss).every((t) => TAGS.test(t)), name + ": what was missed is saved", S && S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 5 + (S ? S.lastStars : 0), name + ": the pet got the stars");
    const items = await page.evaluate((id) => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-" + id), ID);
    ok(items.length >= 4 && items.every((x) => x.q && !/undefined|_{5}/.test(x.q + x.choices) && x.choices.length >= 2 && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": Smart Review cards with a right answer each", items);
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="' + ID + '"] [aria-label="' + (S ? S.best : 0) + ' of 3 stars"]').count()) === 1, name + ": the level tile shows the stars");
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(NAME.test(rep) && /粉色标签/.test(rep) && /关系代词：/.test(rep), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close(); server.close();
  console.log("grade4_levels_check " + LV + ": " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", process.env.DEBUG ? e.stack : e.message); process.exit(1); });
