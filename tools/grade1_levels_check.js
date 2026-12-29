#!/usr/bin/env node
// Browser check of the Grade 1 grammar levels played the way a child plays them (needs Playwright with Chromium):
//   node tools/grade1_levels_check.js 1 … 23      (1 common nouns, 2 names of people, 3 possessive nouns, 4 singular and plural nouns, 5 nouns with verbs,
//   6 I he she, 7 me him her, 8 my his her, 9 everyone nothing, 10 past ed, 11 will, 12 adjectives,
//   13 a an the, 14 this that these those, 15 where, 16 when, 17 and or but, 18 because so, 19 telling and asking, 20 commands and exclamations, 21 growing sentences, 22 dates, 23 commas in a list)
// Home page → English Skills → Grammar → Grade 1 → the level with the yellow "Next" ring → the lesson (Start, the voice loads, then Skip)
//   → the game page → every question of the four games, wrong picks first → the ending and the song → stars, Smart Review cards, the parent report.
const LV = process.argv[2] || "1", GAMES = [1, 2, 3, 4],
  ORDER = ["common-nouns", "proper-nouns", "possessive-nouns", "plural-nouns", "noun-verb-match", "subject-pronouns", "object-pronouns", "possessive-pronouns", "indefinite-pronouns", "past-ed", "future-will", "adjectives",
    "articles", "this-that", "prepositions-place", "prepositions-time", "and-or-but", "because-so", "telling-asking", "commands-exclamations", "grow-sentences", "dates", "list-commas"].map((x) => "g1-" + x);
const [ID, WANT, TAGS, NAME, MISS] = {
  1: ["g1-common-nouns", "4+4+4+4", /^t-1c[abc]$/, /普通名词/, /名称|哪一类/],
  2: ["g1-proper-nouns", "4+4+4+4", /^t-1p[abc]$/, /人名的大写/, /名字|任何一个/],
  3: ["g1-possessive-nouns", "4+4+4+4", /^t-1o[abc]$/, /名词所有格/, /主人/],
  4: ["g1-plural-nouns", "4+4+4+4", /^t-1s[abcd]$/, /单数名词和复数名词/, /一个以上|es|复数/],
  5: ["g1-noun-verb-match", "4+4+4+4", /^t-1v[abcd]$/, /名词和动词搭配/, /动词|slide/],
  6: ["g1-subject-pronouns", "4+4+4+4", /^t-1u[abcd]$/, /人称代词（主格）/, /代词|谁在说话/],
  7: ["g1-object-pronouns", "4+4+4+4", /^t-1b[abcd]$/, /人称代词（宾格）/, /代词|谁在说话|接受动作/],
  8: ["g1-possessive-pronouns", "4+4+4+4", /^t-1h[abcd]$/, /物主代词/, /主人|谁在说话/],
  9: ["g1-indefinite-pronouns", "4+4+4+4", /^t-1i[abcd]$/, /不定代词/, /多少|人还是东西/],
  10: ["g1-past-ed", "4+4+4+4", /^t-1j[abcd]$/, /过去式：加 ed/, /动作|昨天|加 ed 的动词/],
  11: ["g1-future-will", "4+4+4+4", /^t-1k[abcd]$/, /将来时：will/, /现在|正在/],
  12: ["g1-adjectives", "4+4+4+4", /^t-1l[abcd]$/, /形容词/, /颜色|什么样|形容词|反义词/],
  13: ["g1-articles", "4+4+4+4", /^t-1m[abcd]$/, /冠词/, /a 还是 an|开头的音|用 a/],
  14: ["g1-this-that", "4+4+4+4", /^t-1n[ab]$/, /指示词/, /近的用/],
  15: ["g1-prepositions-place", "4+4+4+4", /^t-1f[abcde]$/, /表示地点和方向的介词/, /在|朝着/],
  16: ["g1-prepositions-time", "4+4+4+4", /^t-1g[abc]$/, /表示时间的介词/, /在……/],
  17: ["g1-and-or-but", "4+4+4+4", /^t-1q[abc]$/, /用 and, or, but 连接单词/, /和|或者|但是/],
  18: ["g1-because-so", "4+4+4+4", /^t-1d[ab]$/, /原因和结果/, /原因|结果/],
  19: ["g1-telling-asking", "4+4+4+4", /^t-1e[ab]$/, /陈述句和疑问句/, /陈述句|疑问句/],
  20: ["g1-commands-exclamations", "4+4+4+4", /^t-1y[abcd]$/, /祈使句和感叹句/, /祈使句|感叹句|疑问句|陈述句/],
  21: ["g1-grow-sentences", "4+4+4+4", /^t-1z[abcd]$/, /扩写和连接句子/, /形容词|短语|两个句子/],
  22: ["g1-dates", "4+4+4+4", /^t-1w[abc]$/, /日期的大写和逗号/, /首字母|逗号|日期/],
  23: ["g1-list-commas", "4+4+4+4", /^t-1x[abcd]$/, /列举中的逗号/, /逗号/],
}[LV], TOTAL = WANT.split("+").reduce((a, x) => a + +x, 0), DONE = ORDER.slice(0, ORDER.indexOf(ID));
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
setTimeout(() => { console.log("TIMED OUT: grade1_levels_check took over 540 s"); process.exit(2); }, 540000).unref();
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
    await tap(page.locator('#viewSkills [data-g="Grade 1"]'));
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
    // a story card before some rounds (who is in the film?): any card is right
    const ready = async (H, r) => { for (;;) { await until1(([H, r]) => (window[H] && window[H]().r === r && window[H]().can) || (window.__k && window.__k().can), [H, r]); const k = await G("__k"); if (!k.can) return G(H); await at(k.X[r % k.X.length], k.Y); await sleep(150); } };
    // things that roll by must be in the picture and not behind another one, a film must be at this moment; a tap that missed the moving thing is made again
    const hit = async (H, t) => { const [ox, oy] = await page.evaluate(() => { const b = document.getElementById("readerFrame").getBoundingClientRect(); return [b.x, b.y]; });
      for (let k = 0; k < 6; k++) {
      const q = await until1(([H, t, roll]) => { const q = window[H](), i = q.O.indexOf(t), x = q.X[i]; const Y = (j) => (Array.isArray(q.Y) ? q.Y[j] : q.Y); return q.can && (!roll || (x > 50 && x < 570)) && (!roll || q.m !== undefined || q.X.every((z, j) => j === i || Math.abs(z - x) > 66 || Math.abs(Y(j) - Y(i)) > 50)) && (q.m === undefined || (q.m === +t && q.ms > 500 && q.ms < 2000)) && { x, y: Array.isArray(q.Y) ? q.Y[i] : q.Y }; }, [H, t, +LV > 4]).catch(() => null);
      if (!q) return;
      // the place is read at the last moment, so a moving thing cannot get away; an old explanation is marked as seen
      const [x, y] = await fr.evaluate(([H, t]) => { const q = window[H](), i = q.O.indexOf(t), s = document.getElementById("sv").getBoundingClientRect(), k = s.width / 600; document.querySelectorAll("#note .bad").forEach((e) => e.classList.add("seen")); return [s.x + q.X[i] * k, s.y + (Array.isArray(q.Y) ? q.Y[i] : q.Y) * k]; }, [H, t]);
      if (touch) await page.touchscreen.tap(ox + x, oy + y); else await page.mouse.click(ox + x, oy + y); await sleep(120); if (!(await G(H)).can || (await bad())) return; } };
    // levels 13 to 22: one pick t in game g, round r, made with taps only
    const seen = () => fr.evaluate(() => document.querySelectorAll("#note .bad").forEach((e) => e.classList.add("seen")));
    const pick = async (H, g, r, t) => {
      const free = (z) => until1(([H, z, t]) => window[H] && window[H]().can && (!z || window[H]().z === t), [H, z, t]), lg = LV + "." + g;
      await free(lg === "15.3" || lg === "16.3"); await seen(); let q = await G(H), i = q.O.indexOf(t); // a moment that comes and goes: the tap waits for it
      if (lg === "17.1") { await at(q.X[0], yy(q, 0)); if (t === "and") { await sleep(120); await at(q.X[1], yy(q, 1)); } return; } // and: both, or: only one
      if (lg === "18.3") { await at(q.X[i], yy(q, i)); await until1(() => window.__c && window.__c().st === 1 && window.__c().can); await at(...(await G(H)).L); return; } // a thing on the machine, then the lever
      if (lg === "19.4") { for (let k = 0; k < q.C.length; k++) { await free(); q = await G(H); await at(q.X[i], yy(q, i)); await sleep(150); } return; } // the whole sentence, card by card
      await at(q.X[i], yy(q, i));
    };
    // level 23: two commas in a row; My Picnic: tap the food, then the commas (three things) or Go! (two things)
    const round23 = async (H, g, r) => {
      const free = () => until1(([H, r]) => window[H] && window[H]().r === r && window[H]().can, [H, r]), wrong = async (f, n) => { await free(); await seen(); await f(await G(H)); ok(await sees("#note .bad:not(.seen)"), name + ": a wrong pick is explained (game " + g + ", " + n + ")"); if (!R["w" + g]) { R["w" + g] = 1; R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); } };
      const box = (t) => (q) => at(q.X[q.O.indexOf(t)], yy(q, q.O.indexOf(t)));
      await free(); if (!r) await shot2(g + "-a"); let q = await G(H);
      if (g === 4) { ok(q.F.length >= q.N + 2, name + ": enough food on the stand", q.F.length); for (let k = 0; k < q.N; k++) { await free(); q = await G(H); await at(q.X[k], yy(q, k)); await sleep(150); } await until1((H) => window[H]().st === 1 && window[H]().can, H); q = await G(H); }
      const W = q.W, two = g === 4 && q.N === 2;
      if (g === 4 && !two) await wrong((q) => at(...q.G), "Go");
      for (const t of q.O.filter((t) => !W.includes(t))) { await wrong(box(t), t); if (r) break; }
      await free(); if (two) await at(...(await G(H)).G); else for (const t of W) { await free(); await box(t)(await G(H)); await sleep(150); }
      ok(await sees("#note .ok"), name + ": the right pick is right (game " + g + ", round " + (r + 1) + ")");
    };
    // every round: a wrong pick first (in the first round all of them), then the right one; some rounds have two or three steps
    const round = async (H, g, r) => {
      // the child's own picks on the way (a pot, a sticker, a free firework): any one is right
      for (;;) { await until1(([H, r]) => (window[H] && window[H]().r === r && window[H]().can) || (window.__k && window.__k().can) || (window.__c && window.__c().free && window.__c().can), [H, r]);
        const k = await G("__k"), c = await G("__c"), o = k.can ? k : c.free && c.can ? c : 0; if (!o) break; await at(o.X[r % o.X.length], yy(o, 0)); await sleep(300); }
      if (!r) await shot2(g + "-a");
      const steps = LV === "20" && g === 3 ? 3 : (await G(H)).steps || 1;
      for (let z = 0; z < steps; z++) {
        if (z) await until1(([H, z]) => window[H]().can && window[H]().st === z, [H, z]);
        let q = await G(H); const good = q.G ? q.O.filter((x) => q.G[x]) : [q.w];
        for (const t of z ? [] : q.O.filter((t) => !good.includes(t))) { await pick(H, g, r, t); ok(await sees("#note .bad:not(.seen)"), name + ": a wrong pick is explained (game " + g + ", " + t + ")"); if (!R["w" + g]) { R["w" + g] = 1; R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); } if (r) break; }
        await pick(H, g, r, good[0]);
      }
      ok(await sees("#note .ok"), name + ": the right pick is right (game " + g + ", round " + (r + 1) + ")");
    };
    let count = 0;
    for (const g of GAMES) {
      const H = "__" + "abcd"[g - 1], n = +WANT.split("+")[g - 1];
      for (let r = 0; r < n; r++) {
        if (+LV > 12) { await (LV === "23" && g !== 2 ? round23 : round)(H, g, r); count++; ok(r === n - 1 || !(await fr.$("#nextq")), name + ": no Next stop inside game " + g); continue; }
        let q = await ready(H, r); if (!r) await shot2(g + "-a");
        for (const t of q.O.filter((t) => t !== q.w)) { await hit(H, t); ok(await sees("#note .bad:not(.seen)"), name + ": a wrong pick is explained (game " + g + ", " + t + ")"); if (!R["w" + g]) { R["w" + g] = 1; R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); } await until1((H) => window[H]().can, H); if (g > 1 || r) break; }
        q = await G(H); await hit(H, q.w); ok(await sees("#note .ok"), name + ": the right pick is right (game " + g + ", " + q.w + ")"); count++;
        ok(r === n - 1 || !(await fr.$("#nextq")), name + ": no Next stop inside game " + g); }
      if (g < 4 && +LV < 12) { await until1(() => window.__q && window.__q().can); await at(...(await G("__q")).P); ok(await sees("#nextq"), name + ": the found thing after game " + g); await shot2(g + "-clue"); await next(); } }
    ok(count === TOTAL, name + ": all " + TOTAL + " questions", count);
    // the ending: every tap it waits for, until the song and the end screen come
    let taps = 0; for (let z = 0; z < 900 && !(await fr.$("#again")); z++) {
      const q = await G("__p"); if (await nextq()) { await shot2("5-next" + taps); await sleep(200); if (await nextq()) await tap(fr.locator("#nextq").last()); await sleep(300); continue; }
      if (LV === "1" && q.st === 1) { await at(496, 150); taps++; await sleep(400); }
      else if (+LV > 4 && !q.can && (await G("__q")).can) { await at(...(await G("__q")).P); taps++; await sleep(400); } // the found thing after game 4
      else if (LV === "1" && q.can) { await at(...q.S); taps++; await sleep(150); }
      else if (q.can && q.O) { const i = Math.max(0, q.O.indexOf(q.w), q.O.indexOf("key"), LV === "22" && !q.st ? taps % 2 : LV === "23" && q.st === 1 ? Math.min(q.P, q.X.length - 1) : 0); await at(q.X[i], yy(q, i)); taps++; await sleep(150); }
      await sleep(80); }
    ok(taps >= (LV === "14" ? 1 : 2), name + ": the ending is played", taps);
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
  console.log("grade1_levels_check " + LV + ": " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
