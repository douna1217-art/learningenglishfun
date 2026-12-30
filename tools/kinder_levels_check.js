#!/usr/bin/env node
// Browser check of the Kindergarten grammar levels played the way a child plays them, with taps only (needs Playwright with Chromium):
//   node tools/kinder_levels_check.js 1 … 18     (1 people and animals, 2 things and places, 3 action words, 4 who can do it, 5 add s, 6 add es, 7 who and what, 8 where and when, 9 why and how,
//   10 in and out, 11 on, off, by, 12 to and from, 13 for and with, 14 a whole sentence, 15 a longer sentence, 16 the first letter, 17 the word I, 18 end marks)
// Home page → English Skills → Grammar → Kindergarten → the level with the yellow "Next" ring → the lesson (Start, the voice loads, then Skip)
//   → the game page → every question of the four games, a wrong pick first → the free part, the ending and the song → stars, Smart Review cards, the parent report.
const LV = process.argv[2] || "1", GAMES = [1, 2, 3, 4], TOTAL = 12,
  ORDER = ["nouns-people-animals", "nouns-things-places", "verbs", "nouns-verbs", "plural-s", "plural-es", "who-what", "where-when", "why-how", "in-out", "on-off-by", "to-from", "for-with", "whole-sentence", "longer-sentence", "capital-first", "capital-i", "end-marks"].map((x) => "k-" + x);
const ID = ORDER[+LV - 1], TAGS = new RegExp("^t-k" + (LV > 9 ? "abcdefghi"[LV - 10] : LV) + "[abcd]$"), DONE = ORDER.slice(0, +LV - 1);
const [NAME, MISS] = { 1: [/人和动物的名称/, /名词：听名称/], 2: [/东西和地方的名称/, /名词：听名称/], 3: [/表示动作的词/, /动词：听动词/], 4: [/谁会做什么（can）/, /can \+ 动词：|找到动物朋友/], 5: [/一个和多个：加 s/, /单数和复数：/], 6: [/一个和多个：加 es/, /单数和复数：/], 7: [/问人、问东西/, /疑问词：/], 8: [/问地方、问时间/, /疑问词：/], 9: [/问原因、问方法/, /疑问词：/],
  10: [/里面和外面/, /介词：/], 11: [/上面、离开、旁边/, /介词：/], 12: [/到哪里去、从哪里来/, /介词：/], 13: [/给谁、和谁一起/, /介词：/], 14: [/谁 \+ 做什么/, /完整的句子：/], 15: [/把句子变长/, /完整的句子：/], 16: [/句首第一个字母大写/, /大写字母：/], 17: [/永远写大写 I/, /大写字母：/], 18: [/认识句号、问号、感叹号/, /句末标点：/] }[LV];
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
setTimeout(() => { console.log("TIMED OUT: kinder_levels_check took over 540 s"); process.exit(2); }, 540000).unref();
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
    await page.goto(base + "/index.html");
    await page.evaluate((ids) => {
      const t = Object.keys(window.PETS)[0];
      localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} }));
      const done = { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 };
      const lv = {}; ids.forEach((x) => (lv[x] = done)); localStorage.setItem("lef_skills_v1", JSON.stringify({ lv }));
    }, DONE);
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Kindergarten"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === ID, name + ": the Next ring is on this level", await page.getAttribute("#viewSkills .lvt.next", "data-id"));
    await tap(page.locator('#viewSkills .lvt[data-id="' + ID + '"]'));
    await page.waitForSelector("#readerOverlay", { state: "visible" });
    await page.waitForFunction((id) => document.getElementById("readerFrame").contentWindow.location.href.includes(id + "-lesson.html"), ID);
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(2500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    ok(await fr.evaluate((id) => window.__player.src.includes("audio/" + id + "/L-") && window.__player.readyState > 0, ID), name + ": the lesson voice loads from its audio file");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction((id) => document.getElementById("readerFrame").contentWindow.location.href.includes(id + ".html?play=1"), ID);
    fr = page.frame({ url: (u) => u.href.includes(ID + ".html") });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await fr.goto(base + "/english/" + ID + ".html?play=1&test=fast");
    const p = fr;
    const R = { notes: [] };
    const sleep = (ms) => fr.waitForTimeout(ms);
    const wide = async (where) => ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + where);
    const shot2 = async (n) => { await wide(n); await shot(n); };
    const note = async () => (await fr.textContent("#note")).replace(/\s+/g, " ").trim();
    // keep tapping until something shows up (taps wait while the voice talks)
    const until = async (sel, done, tries) => { for (let i = 0; i < (tries || 200); i++) { if (await done()) return true; const l = fr.locator(sel).first(); if (await l.count()) { if (touch) await l.tap({ timeout: 500, force: true }).catch(() => {}); else await l.click({ timeout: 500, force: true }).catch(() => {}); } await sleep(200); } return done(); };
    const bad = async () => !!(await fr.$("#note .bad:not(.seen)"));
    const nextq = async () => !!(await fr.$("#nextq"));
    const next = async () => { await fr.waitForSelector("#nextq", { timeout: 60000 }); await sleep(300); await tap(fr.locator("#nextq")); await sleep(500); };
    const card = (w) => `#tray .card[data-w="${w}"]`;
    await fr.waitForSelector("#go"); await sleep(800); await shot2("hero"); await tap(fr.locator("#go")); await sleep(400);
    const at = async (x, y) => { let [px, py] = await fr.evaluate(([x, y]) => { const s = document.getElementById("sv").getBoundingClientRect(), k = s.width / 600; return [s.x + x * k, s.y + y * k]; }, [x, y]);
      const o = await page.evaluate(() => { const b = document.getElementById("readerFrame").getBoundingClientRect(); return [b.x, b.y]; }); px += o[0]; py += o[1]; if (touch) await page.touchscreen.tap(px, py); else await page.mouse.click(px, py); };
    const G = (f) => fr.evaluate((f) => (window[f] ? window[f]() : {}), f), yy = (q, i) => (Array.isArray(q.Y) ? q.Y[i] : q.Y);
    const until1 = (f, a) => fr.waitForFunction(f, a, { polling: 30, timeout: 40000 }), sees = (s) => fr.waitForSelector(s, { timeout: 40000 }).then(() => true, () => false);
    // tap place i of the hook q; the answers sit at X, Y
    const press = (q, i, dx) => at((Array.isArray(q.X) ? q.X[i] : q.X) + (dx || 0), yy(q, i) === undefined ? 268 : yy(q, i));
    const score = () => fr.evaluate(() => window.__lefTest.res().length);
    // games that are not played by one tap on the answer: how to pick t, what is right now, and one wrong pick
    const MAP = { farm: [92, 96], store: [508, 96], house: [92, 250], sea: [512, 254] }, now = (H, t, not) => until1(([H, t, not]) => { const q = window[H] && window[H](); return q && q.can && q.now && (not ? q.now !== t : q.now === t); }, [H, t, not]);
    const spot = async (q, t) => { const i = q.O.indexOf(t); if (i >= 0) await press(q, i); }, wrongOf = (q) => q.O.find((t) => t !== "" && t !== undefined && t !== q.w);
    const HOW = {
      "11.2": { pick: async (H, t) => { let q = await G(H); const i = q.O.indexOf(t); for (let z = 0; z < 8 && (q.X[i] < 0 || q.X[i] > 600); z++) { await at(q.X[i] < 0 ? 30 : 570, 120); await sleep(150); await until1((H) => window[H]().can, H); q = await G(H); } await press(q, i); await sleep(300); await press(await G(H), i); } }, // move the light, then tap twice
      "11.3": { pick: async (H, t) => { if ((await G(H)).now) await now(H, t); await spot(await G(H), t); } }, // the train rolls: tap at the right moment
      // the sheep cross on their ways, and in the fast test they rest only a quarter of a second: the tap comes from inside the page, at the moment when the sheep eats
      "12.1": { pick: (H, t) => until1(([H, t]) => { const q = window[H](), i = q.O.indexOf(t), k = window.__still || {}; if (!q.can || k.x !== q.X[i] || k.t !== t) { window.__still = { x: q.X[i], t: t, at: performance.now() }; return false; }
        if (performance.now() - k.at < 50) return false; window.__still = null; const v = document.getElementById("sv"), b = v.getBoundingClientRect(), z = b.width / 600, o = { bubbles: true, cancelable: true, pointerId: 7, isPrimary: true, clientX: b.x + q.X[i] * z, clientY: b.y + q.Y[i] * z }, e = document.elementFromPoint(o.clientX, o.clientY); if (!e || !v.contains(e)) return false; ["pointerdown", "pointerup"].forEach((n) => e.dispatchEvent(new PointerEvent(n, o))); return true; }, [H, t]) },
      "12.2": { bad: (q) => (q.w === "house_sea" ? "store_sea" : "house_sea"), pick: async (H, t) => { const [a, b] = t.split("_"); await at(...MAP[a]); await sleep(100); await at(...MAP[b]); } }, // the way on the map: from, then to
      "14.3": { pick: async (H, t) => { await spot(await G(H), t); await until1(([H, t]) => { const q = window[H](); return q.lit === t && q.still; }, [H, t]); await spot(await G(H), t); } }, // the spyglass: look, then pick
      "14.4": { bad: (q) => wrongOf(q), pick: async (H, t) => { const q = await G(H); await spot(q, t); if (!q.st && t !== q.w) { await until1((H) => { const q = window[H](); return q.st === 1 && q.can; }, H); await press(await G(H), 0); } } }, // the friend, then the floor
      "15.2": { good: () => 1, bad: () => 0, pick: async (H, t) => { const w = (await G(H)).w; await now(H, w, !t); await at(523, 240); } }, // the pilot hears three places, one after the other
      "15.3": { good: (q) => q.who + "_" + q.pl, bad: (q) => (q.who === "big" ? "little_" : "big_") + q.pl, pick: async (H, t) => { const [a, b] = t.split("_"), q = await G(H); await spot(q, a); await sleep(100); await spot(await G(H), b); } }, // the rabbit, then the place
      "16.3": { bad: (q) => q.O[0] }, // the first word keeps its capital letter
      "17.4": { bad: (q) => q.O.find((t, i) => i > 0 && t !== "i") }, // the first word and i both need a capital letter
      "16.4": { bad: (q) => (q.w === 1 ? 2 : 1), pick: async (H, t) => { await until1(([H, t]) => { const q = window[H](), i = q.O.indexOf(t); return q.st === 1 || (q.can && i >= 0 && q.X[i] > 80 && q.X[i] < 520); }, [H, t]); await spot(await G(H), t); } }, // the train rolls past
      "18.4": { good: () => 1, bad: () => 0, pick: async (H, t) => { await now(H, (await G(H)).w, !t); await press(await G(H), 0); } }, // the switch, when the name is heard
    };
    if (+LV > 16) { await until1(() => window.__m); await sleep(300); await tap(fr.locator("#m2")); } // who are you?
    for (const g of GAMES) {
      const H = "__" + "abcd"[g - 1], how = HOW[LV + "." + g];
      if (how || +LV > 13) {
        const ready = (r) => until1(([H, r]) => window[H] && window[H]().r === r && window[H]().can, [H, r]), good = (how && how.good) || ((q) => q.w), bad = (how && how.bad) || wrongOf, pick = (how && how.pick) || (async (H, t) => spot(await G(H), t));
        for (let r = 0; r < 3; r++) {
          if (process.env.DEBUG) console.log(name, "game", g, "round", r + 1, Math.round(performance.now() / 1000) + " s");
          await ready(r); await sleep(120); const n = await score(); if (!r) await shot2(g + "-a"); let q = await G(H);
          for (let z = 0; z < 60 && bad(q) === undefined && (await score()) === n; z++) { if (q.can && q.r === r) await pick(H, good(q)); await sleep(200); q = await G(H); } // a first step with only one thing to tap
          if ((await score()) > n) { ok(LV + "." + g + "." + r === "15.4.0", name + ": only the first round of the owl game has nothing to choose"); continue; }
          const t = bad(q); await pick(H, t);
          for (let z = 0; z < 4; z++) { await sleep(700); if (await fr.$("#note .bad") || !(await G(H)).can) break; await pick(H, t); } // a tap beside a thing that moves (busy computer): once more
          ok(await sees("#note .bad"), name + ": a wrong pick is explained (game " + g + ", " + t + ")"); if (R.notes.length < g) { R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); }
          await ready(r); ok((await score()) === n, name + ": the same question goes on after a mistake (game " + g + ", round " + (r + 1) + ")");
          for (let z = 0; z < 60 && (await score()) === n; z++) { q = await G(H); if (q.can && q.r === r) await pick(H, good(q)); await sleep(150); }
          ok((await score()) === n + 1, name + ": the right pick is right (game " + g + ", round " + (r + 1) + ")");
          if (LV + "." + g === "16.4") { await until1(() => window.__d().st === 1 && window.__d().can); await pick(H, "pull"); } } // the rope: the second train drives off
        continue; }
      for (let r = 0; r < 3; r++) {
        await until1(([H, r]) => window[H] && window[H]().r === r && window[H]().can, [H, r]); await sleep(120);
        let q = await G(H); const good = (q) => (q.w && q.O.includes(q.w) ? q.w : q.id), n = await score();
        ok(q.O.includes(good(q)), name + ": the answer is on the stage (game " + g + ", round " + (r + 1) + ")", q.O); if (!r) await shot2(g + "-a");
        const t = q.O.find((t) => t && t !== good(q)); await press(q, q.O.indexOf(t));
        if (q.V && !q.V[q.O.indexOf(t)]) { ok(!(await fr.$("#note .bad")), name + ": the first tap only looks (game " + g + ")"); await sleep(200); await press(q, q.O.indexOf(t)); } // hide and seek: the lamp first, then the pick
        ok(await sees("#note .bad"), name + ": a wrong pick is explained (game " + g + ", " + t + ")"); if (!r) { R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); }
        await until1(([H, r]) => window[H] && window[H]().r === r && window[H]().can, [H, r]);
        ok((await score()) === n, name + ": the same question goes on after a mistake (game " + g + ", round " + (r + 1) + ")");
        // the right pick; some rounds have a second step (who, then what; rub the picture onto the sign)
        let z = 0; for (; z < 60 && (await score()) === n; z++) { q = await G(H); if (q.can && q.r === r) { const i = (q.O || []).indexOf(good(q)); await press(q, Math.max(0, i), i < 0 ? z % 5 * 8 : 0); } await sleep(150); }
        ok((await score()) === n + 1, name + ": the right pick is right (game " + g + ", round " + (r + 1) + ")");
        for (z = 0; z < 60; z++) { q = await G(H); if (!q.can || q.r !== r || q.fr >= 0) break; await press(q, 0, z % 5 * 8); await sleep(150); } // what is still to do after the pick
      } }
    ok((await score()) === TOTAL, name + ": all " + TOTAL + " questions", await score());
    // the free part (any pick is right), the party and the song, until the end screen comes
    let taps = 0; for (let z = 0; z < 900 && !(await fr.$("#again")); z++) {
      if (await nextq()) { await shot2("5-next" + taps); await sleep(200); if (await nextq()) await tap(fr.locator("#nextq").last()); await sleep(300); continue; }
      if (await fr.$("#wh button") && (await G("__f")).can) { // the beach: take each wheel and draw a track with it
        for (let i = 1; i < 4; i++) { await tap(fr.locator("#wh button:nth-child(" + i + ")")); await sleep(100); const go = async (x, y) => { const [px, py] = await fr.evaluate(([x, y]) => { const s = document.getElementById("sv").getBoundingClientRect(), k = s.width / 600; return [s.x + x * k, s.y + y * k]; }, [x, y]), o = await page.evaluate(() => { const b = document.getElementById("readerFrame").getBoundingClientRect(); return [b.x, b.y]; }); await page.mouse.move(px + o[0], py + o[1]); };
          await go(80, 20 + i * 80); await page.mouse.down(); for (let x = 120; x < 540; x += 40) { await go(x, 20 + i * 80); await sleep(20); } await page.mouse.up(); await sleep(150); taps++; }
        await shot2("5-draw"); await fr.waitForSelector("#nextq"); await tap(fr.locator("#nextq")); await sleep(600); continue; }
      const P = await G("__p"), D = await G("__d"), E = await G("__g"), q = P.can ? P : D.can ? D : E.can ? E : 0;
      if (q && q.X) { const c = q.O ? q.O.map((t, i) => (t ? i : -1)).filter((i) => i >= 0) : [...Array([].concat(q.X).length).keys()]; await press(q, c[taps % c.length]); taps++; await sleep(150); }
      await sleep(80); }
    ok(taps >= 2, name + ": the ending is played", taps);
    await fr.waitForSelector("#again", { timeout: 60000 }); await sleep(1500); await shot2("5-end");
    ok(R.notes.filter((x) => /wrong/.test(x) && /✗/.test(x)).length === GAMES.length, name + ": each wrong pick is explained", R.notes);
    const end = await fr.evaluate(() => ({ t: document.getElementById("stage").textContent, missed: window.__lefTest.missed().length }));
    ok(new RegExp("\\d+ / " + TOTAL).test(end.t), name + ": the end screen shows the score (" + end.t.replace(/\s+/g, " ").slice(0, 80) + ")");
    ok(end.missed >= GAMES.length, name + ": the missed questions go to review", end.missed);
    // ---- stars, review cards and the report ----
    const S = await page.evaluate((id) => JSON.parse(localStorage.getItem("lef_skills_v1")).lv[id], ID);
    ok(S && S.best >= 1 && S.lastStars === S.best && S.plays === 1, name + ": the stars are saved", S);
    ok(S && Object.keys(S.lastMiss || {}).length >= 1 && Object.keys(S.lastMiss).every((t) => TAGS.test(t)), name + ": what was missed is saved", S && S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 5 + (S ? S.lastStars : 0), name + ": the pet got the stars");
    const items = await page.evaluate((id) => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-" + id), ID);
    ok(items.length >= GAMES.length && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": Smart Review cards with a right answer each", items.length);
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="' + ID + '"] [aria-label="' + (S ? S.best : 0) + ' of 3 stars"]').count()) === 1, name + ": the level tile shows the stars");
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(NAME.test(rep) && /粉色标签/.test(rep) && MISS.test(rep), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("kinder_levels_check " + LV + ": " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", process.env.DEBUG ? e.stack : e.message); process.exit(1); });
