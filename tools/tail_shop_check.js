#!/usr/bin/env node
// Browser check of the Grade 3 "Tail Shop" level (spelling with suffixes) played the way a child plays it (needs Playwright with Chromium):
//   node tools/tail_shop_check.js       (SIZE=phone|tablet|laptop for one size, SHOTS=dir)
// Home page → English Skills → Grammar → the level with the yellow "Next" ring → the lesson (Start, the voice loads from its file, then Skip)
//   → the game page → every question of the four games, each game with a wrong try first → the child's own word animal, the secret guest and the tail show
//   → the end screen → stars, the pet's stars, Smart Review cards, the parent report.
const ID = "g3-suffix-spelling", GAMES = [1, 2, 3, 4], WANT = "4+4+5+4", TOTAL = 17;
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
setTimeout(() => { console.log("TIMED OUT: tail_shop_check took over 540 s"); process.exit(2); }, 540000).unref();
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
    await page.evaluate(() => {
      const t = Object.keys(window.PETS)[0];
      localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} }));
      const done = { best: 3, plays: 1, seen: 1, last: 1, lastStars: 3 };
      localStorage.setItem("lef_skills_v1", JSON.stringify({ lv: { "g3-parts-of-speech": done, "g3-plurals": done, "g3-abstract-nouns": done, "g3-irregular-verbs": done, "g3-verb-tenses": done, "g3-subject-verb": done, "g3-pronoun-agreement": done, "g3-comparatives": done, "g3-conjunctions": done, "g3-conjunctions-2": done, "g3-sentence-types": done, "g3-title-capitals": done, "g3-address-commas": done, "g3-dialogue": done, "g3-possessives": done } }));
    });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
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
    const bad = async () => !!(await fr.$("#note .bad"));
    const nextq = async () => !!(await fr.$("#nextq"));
    const next = async () => { await fr.waitForSelector("#nextq", { timeout: 60000 }); await sleep(300); await tap(fr.locator("#nextq")); await sleep(500); };
    const card = (w) => `#tray .card[data-w="${w}"]`;
    await fr.waitForSelector("#go"); await sleep(800); await shot2("hero");
    await tap(fr.locator("#go")); await sleep(800);
    const run = await fr.evaluate(() => JSON.parse(JSON.stringify(window.__lefTest.run())));
    const n = GAMES.map((g) => run["R" + g].length);
    ok(n.join("+") === WANT, name + ": " + TOTAL + " questions", n);
    const right = async () => !!(await fr.$("#note .ok")), hit = async (sel) => { const l = fr.locator(sel).first(); if (!(await l.count())) return; if (touch) await l.tap({ timeout: 500, force: true }).catch(() => {}); else await l.click({ timeout: 500, force: true }).catch(() => {}); };
    // a place on the 600-wide stage, tapped with a finger or a mouse
    const at = async (x, y) => { const l = fr.locator("#sv"); await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(), k = r.width / 600; if (touch) await page.touchscreen.tap(r.x + x * k, r.y + y * k); else await page.mouse.click(r.x + x * k, r.y + y * k); await sleep(90); };
    const G = (f) => fr.evaluate((f) => (window[f] ? JSON.parse(JSON.stringify(window[f]())) : {}), f), can = async (f) => { for (let i = 0; i < 250; i++) { const z = await G(f); if (z.can) return z; await sleep(80); } return G(f); }, sees = (sel) => fr.waitForSelector(sel, { timeout: 25000 }).then(() => true, () => false);
    await fr.evaluate(() => { const o = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { this.defaultPlaybackRate = this.playbackRate = 4; return o.call(this); }; });
    // game 1: the e goes out, the hat goes on the y, or just the suffix; game 3: the wagons; game 4: spell on the letter keys
    const act1 = async (a) => { const q = await can("__a"); await at(...{ e: q.L, y: q.H, add: q.T }[a]); };
    const spell = async (d, w) => { for (const c of [...w, "OK"]) { const k = d.K.find((x) => x[0] === c); await at(k[1], k[2]); } };
    const spellIt = async (wrong) => { await sees("#kys"); let d = await can("__d"), i = 0; if (wrong) { const b = [...d.bad].every((c) => d.K.some((k) => k[0] === c)) ? d.bad : d.w + d.s; await spell(d, b); await sees("#note .bad"); await wrong(await bad()); d = await can("__d"); while (b[i] === d.t[i]) i++; } await spell(d, d.t.slice(i)); };
    for (const [gi, g] of GAMES.entries()) {
      const TR = name === "tablet" ? "ing" : "ed"; if (g === 3) { await sees("#tred"); await sleep(400); await shot2("3-trains"); await until("#tr" + TR, async () => !!(await fr.$("#wg0")), 20); run.R3 = await fr.evaluate(() => JSON.parse(JSON.stringify(window.__lefTest.run().R3))); }
      for (let i = 0; i < n[gi]; i++) {
        const it = run["R" + g][i]; await fr.waitForSelector("#wds", { state: "attached", timeout: 60000 }); await sleep(200);
        ok(it.opts.filter((x) => x === it.ans).length === 1 && it.opts.length >= 2 && new Set(it.opts).size === it.opts.length, name + ": one right answer (" + it.id + ")", it.opts);
        const wrongNote = async (c) => { ok(c, name + ": a wrong try is explained (game " + g + ")"); R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); };
        const W = i === 0;
        if (g === 1) { if (W) { await act1(["add", "e", "y"].find((x) => x !== it.k)); await sees("#note .bad"); await wrongNote(await bad()); } await act1(it.k); }
        if (g === 2) { let q = await can("__b"); if (W) { await at(q.P[1 - q.want], q.Y); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__b"); } await at(q.P[q.want], q.Y); }
        if (g === 3) { let q = await can("__c"); ok(it.s === TR && q.X.length === (TR === "ing" ? 3 : 4), name + ": one suffix on the " + TR + " train " + it.id); if (W) { await at(q.X[(q.want + 1) % q.X.length], q.Y); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__c"); } await at(q.X[q.want], q.Y); }
        if (g === 4) { let q = await can("__d"); await at(q.X[q.bi], 42); await spellIt(W ? wrongNote : null); }
        ok(await sees("#note .ok"), name + ": game " + g + " is right " + it.id);
        ok(await fr.waitForSelector("#nextq", { timeout: 60000 }).then(() => true, () => false), name + ": game " + g + " question " + (i + 1) + " " + it.id);
        if (i === 0) await shot2(g + "-right");
        await next();
      }
      await until(".pk10", nextq); await shot2(g + "-animal"); await next();
    }
    // the child's own word animal, the guest's card, a tail for the snail, the tail show
    await spellIt(null); ok(await sees("#note .ok"), name + ": the child's own word is right"); await shot2("5-own"); await next();
    { let e = await can("__e"); await at(e.P[1], 74); await sees("#gt0"); await sleep(300); e = await can("__e"); await at(e.P[2], 298); await next(); await sees("#nextq"); await shot2("5-show"); await next(); }
    await fr.waitForSelector("#again", { timeout: 60000 }); await sleep(1500); await shot2("5-end");
    ok(R.notes.filter((x) => /wrong/.test(x) && /✗/.test(x)).length === GAMES.length, name + ": each wrong pick is explained", R.notes);
    const end = await fr.evaluate(() => ({ t: document.getElementById("stage").textContent, missed: window.__lefTest.missed().length }));
    ok(new RegExp("\\d+ / " + TOTAL).test(end.t), name + ": the end screen shows the score (" + end.t.replace(/\s+/g, " ").slice(0, 80) + ")");
    ok(end.missed >= GAMES.length, name + ": the missed questions go to review", end.missed);
    // ---- stars, review cards and the report ----
    const S = await page.evaluate((id) => JSON.parse(localStorage.getItem("lef_skills_v1")).lv[id], ID);
    ok(S && S.best >= 1 && S.lastStars === S.best && S.plays === 1, name + ": the stars are saved", S);
    ok(S && Object.keys(S.lastMiss || {}).length >= 1 && Object.keys(S.lastMiss).every((t) => /^t-x[aedyh]$/.test(t)), name + ": what was missed is saved", S && S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 5 + (S ? S.lastStars : 0), name + ": the pet got the stars");
    const items = await page.evaluate((id) => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-" + id), ID);
    ok(items.length >= GAMES.length && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": Smart Review cards with a right answer each", items.length);
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="' + ID + '"] [aria-label="' + (S ? S.best : 0) + ' of 3 stars"]').count()) === 1, name + ": the level tile shows the stars");
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(/加后缀的拼写规则/.test(rep) && /粉色标签/.test(rep) && /后缀|辅音字母|双写/.test(rep), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("tail_shop_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
