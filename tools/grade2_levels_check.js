#!/usr/bin/env node
// Browser check of the Grade 2 grammar levels played the way a child plays them (needs Playwright with Chromium):
//   node tools/grade2_levels_check.js 1|2|…|21      (1 collective nouns, 2 and 3 reflexive pronouns: one, more than one, 4 complete sentences, 5 expanding sentences, 6 rearranging sentences, 7 compound sentences, 8 and 9 irregular past tense: a new vowel, very different words, 10 irregular plural nouns, 11 adjectives and adverbs, 12 adjective or adverb, 13 capital letters in names of places, 14 capital letters in names of holidays and products, 15 commas in letters, 16 and 17 contractions: am/is/are, not, 18 one owner: ’s, 19 and 20 spelling with ge and dge, oi and oy, 21 using a dictionary; SIZE=phone|tablet|laptop, SHOTS=dir)
// Home page → English Skills → Grammar → Grade 2 → the level with the yellow "Next" ring → the lesson (Start, the voice loads from its file, then Skip)
//   → the game page → every question of the four games, each game with a wrong try first → the child's own photo, show or party
//   → the end screen → stars, the pet's stars, Smart Review cards, the parent report.
const LV = process.argv[2] || "1", GAMES = [1, 2, 3, 4],
  // the levels on the site in the order of the Grade 2 page: the Next ring is on a level when all those before it are done
  ORDER = ["collective-nouns", "irregular-plurals", "reflexive-pronouns-1", "reflexive-pronouns-2", "irregular-past-1", "irregular-past-2", "adjectives-adverbs", "choose-adjective-adverb", "complete-sentences", "expand-sentences", "rearrange-sentences", "compound-sentences", "capitals-places", "capitals-holidays-products", "letter-commas", "contractions-1", "contractions-2", "singular-possessives", "spelling-ge-dge", "spelling-oi-oy", "dictionary"].map((x) => "g2-" + x);
const [ID, WANT, TAGS, NAME, MISS] = {
  1: ["g2-collective-nouns", "4+5+5+4", /^t-g[mpat]$/, /集合名词/, /一整群|表示人|表示动物|表示东西/],
  2: ["g2-reflexive-pronouns-1", "5+5+5+4", /^t-r[mhvs]$/, /反身代词（单数）/, /myself|himself|反身代词/],
  3: ["g2-reflexive-pronouns-2", "5+5+5+4", /^t-r[ypsv]$/, /反身代词（复数）/, /yourselves|ourselves|反身代词/],
  4: ["g2-complete-sentences", "5+5+4+4", /^t-u[wdc]$/, /完整的句子/, /谁或什么|做什么|完整/],
  5: ["g2-expand-sentences", "5+5+4+4", /^t-q[kpwd]$/, /扩写句子/, /什么样|形容词|在哪里|细节/],
  6: ["g2-rearrange-sentences", "5+5+4+4", /^t-w[omgs]$/, /调整句子的词序/, /顺序|意思|整组/],
  7: ["g2-compound-sentences", "5+5+4+4", /^t-b[wabtf]$/, /并列句/, /完整|再加|不一样|句子/],
  8: ["g2-irregular-past-1", "4+4+5+5", /^t-z[npvw]$/, /不规则过去式（元音变化）/, /每天|过去式|元音/],
  9: ["g2-irregular-past-2", "4+5+5+4", /^t-m[abcd]$/, /不规则过去式（变化较大的词）/, /过去式/],
  10: ["g2-irregular-plurals", "4+4+4+5", /^t-pn[abcd]$/, /不规则复数名词/, /复数名词|单复数/],
  11: ["g2-adjectives-adverbs", "4+4+4+4", /^t-aa[abcd]$/, /形容词和副词各修饰什么/, /形容词|副词|描述/],
  12: ["g2-choose-adjective-adverb", "4+4+4+4", /^t-ip[abcd]$/, /选用形容词还是副词/, /-ly|形容词|well|动作/],
  13: ["g2-capitals-places", "4+4+4+3", /^t-cp[abcd]$/, /地名的大写/, /大写|专有名词/],
  14: ["g2-capitals-holidays-products", "5+4+4+4", /^t-ch[abcd]$/, /节日和产品名称的大写/, /大写/],
  15: ["g2-letter-commas", "4+5+4+4", /^t-le[abcd]$/, /书信中的逗号/, /逗号|书信/],
  16: ["g2-contractions-1", "4+4+5+4", /^t-co[abcd]$/, /缩写形式（am, is, are）/, /缩写|撇号/],
  17: ["g2-contractions-2", "4+5+4+4", /^t-nt[abcd]$/, /缩写形式（not）/, /缩写|撇号|n't|not/],
  18: ["g2-singular-possessives", "4+5+4+4", /^t-ow[abcd]$/, /名词所有格（单数）/, /主人|撇号|dog's|’s/],
  19: ["g2-spelling-ge-dge", "4+5+4+4", /^t-gd[abc]$/, /拼写规律：ge 和 dge/, /元音/],
  20: ["g2-spelling-oi-oy", "4+5+4+4", /^t-oy[abc]$/, /拼写规律：oi 和 oy/, /词尾|后面还有字母|听一听/],
  21: ["g2-dictionary", "4+4+5+4", /^t-dic[abc]$/, /查字典检查拼写/, /字母|查字典/],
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
setTimeout(() => { console.log("TIMED OUT: grade2_levels_check took over 540 s"); process.exit(2); }, 540000).unref();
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
    await tap(page.locator('#viewSkills [data-g="Grade 2"]'));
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
    const wrongFirst = async (f, act, wrong) => { const q = await can(f); if (wrong) { await act(q, wrong(q)); await sees("#note .bad"); await wrong.note(await bad()); } const z = await can(f); await act(z, z.want); };
    // level 1, game 1: tap where the dog should run until everybody is in the ring
    const drive = async () => { for (let k = 0; k < 90; k++) { const q = await G("__a"); if (q.st === "count") return true; const m = q.can && q.M.filter((m) => m[2] < 0)[0]; if (m) await at(m[0], m[1]); await sleep(120); } return false; };
    // level 14 on: one mission per game, nothing stops between the words, so there is no Next button; every right letter must appear in the word
    const mission = async () => {
      const pick = async (k, i) => { await fr.waitForFunction((k) => window.__k && window.__k().can && window.__k().k === k, k, { timeout: 40000 }); const q = await G("__k"); await at(q.X[i % q.X.length], q.Y); };
      const explained = async (g) => { ok(await sees("#note .bad"), name + ": a wrong try is explained (game " + g + ")"); R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); };
      for (const [gi, g] of GAMES.entries()) {
        const F = "__" + "abcd"[gi];
        if (g === 1) { await pick("seat", 1); await pick("sled", 1); } if (g === 2) await pick("drm", 0); if (g === 4) for (const k of ["a1", "a2", "a3"]) await pick(k, 1);
        for (let i = 0; i < n[gi]; i++) {
          const it = run["R" + g][i], W = i === 0; if (g === 4 && it.id === "hol") await pick("ah", 2);
          await fr.waitForFunction(([F, i]) => window[F] && window[F]().can && window[F]().r === i, [F, i], { timeout: 40000 });
          if (g === 4) { const q = await can(F), set = async (w) => { for (let z = 0; z < q.W.length; z++) for (let y = 0; y < 3 && (await G(F)).F[z] !== w[z]; y++) await at(q.X[z], q.Y); await at(...q.A); }; if (W) { await set(q.W.map((c, z) => (z ? c : c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))); await explained(g); await can(F); } await set(q.W); ok(await fr.waitForFunction((F) => window[F]().over, F, { timeout: 20000 }).then(() => true, () => false), name + ": the ad is on air " + it.id); }
          else {
            for (let z = 0; z < it.gaps.length; z++) {
              const tapL = async (k) => { const q = await can(F); await at(...(g === 2 ? q.S[k ? q.w : 1 - q.w] : [q.X[k ? q.w : 1 - q.w], q.Y])); };
              await fr.waitForFunction(([F, z]) => window[F]().can && window[F]().n === z, [F, z], { timeout: 40000 });
              if (W && !z) { await tapL(0); await explained(g); await can(F); ok((await G(F)).n === 0, name + ": the wrong letter does not stay"); } await sleep(120); await tapL(1);
              if (g !== 2) { const c = it.P[it.gaps[z]][0].charAt(0); ok(await fr.waitForFunction(([F, k, c]) => (window[F]().put || {})[k] === c, [F, it.gaps[z], c], { timeout: 20000 }).then(() => true, () => false), name + ": the letter " + c + " is in the word (" + it.id + ")"); }
              else if (z < it.gaps.length - 1) await fr.waitForFunction(([F, z]) => window[F]().n > z, [F, z], { timeout: 20000 });
            }
            if (g === 3) { const q = await fr.waitForFunction(() => { const q = window.__c(); return q.light && q.can && q; }, null, { timeout: 20000 }).then((h) => h.jsonValue()); await at(...q.T); ok(await fr.waitForFunction(([F]) => window[F]().over, [F], { timeout: 20000 }).then(() => true, () => false), name + ": found behind the thing " + it.id); }
          }
          if (W) await shot2(g + "-right"); ok(!(await nextq()) || i === n[gi] - 1, name + ": the mission goes on without a stop");
        }
        if (g < 4) { await fr.waitForFunction(() => window.__q && window.__q().can && document.querySelector(".pk10"), null, { timeout: 40000 }); for (let z = 0; z < 20 && !(await nextq()); z++) { const q = await G("__q"); if (q.can) await at(...q.P); await sleep(150); } await shot2(g + "-clue"); await next(); }
      }
      await next(); await at(...(await G("__q")).P); await pick("c4b", 1); await can("__p"); for (let z = 0; z < 4; z++) { await at(300, 290); await sleep(150); } await next(); ok((await can("__e")).can, name + ": the song starts"); await sleep(600);
    };
    // levels 15 to 21: also one mission per game; each game has a wrong try first
    const mission2 = async () => {
      const L15 = LV === "15", L17 = LV === "17", L18 = LV === "18", L19 = LV === "19", L20 = LV === "20", L21 = LV === "21", pick = async (k, i) => { await fr.waitForFunction((k) => window.__k && window.__k().can && window.__k().k === k, k, { timeout: 40000 }); const q = await G("__k"); await at(q.X[i % q.X.length], q.Y); };
      const explained = async (g) => { ok(await sees("#note .bad"), name + ": a wrong try is explained (game " + g + ")"); R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); };
      const wait = (f, a) => fr.waitForFunction(f, a, { polling: 15, timeout: 40000 });
      const clue = async () => { await wait((n) => window.__q && window.__q().can && (n || document.querySelector(".pk10, #th")), L20 || L21); for (let z = 0; z < 30 && !(await nextq()); z++) { const q = await G("__q"); if (q.can) await at(...q.P); await sleep(150); } };
      for (const [gi, g] of GAMES.entries()) {
        const F = "__" + "abcd"[gi]; if (g === 1) await pick(L15 ? "seat" : "guess", 1);
        for (let i = 0; i < n[gi]; i++) {
          const it = run["R" + g][i], W = i === 0, my = L15 && g === 4;
          if (L17) { if (g === 4 && it.id !== "we") await pick({ who: "pwho", cat: "pcat", you: "pyou" }[it.id], 1); }
          else if (L18 || L19) { if (g === 4 && W) for (const k of [L18 ? "ppup" : "pstar", "pname"]) await pick(k, 1); }
          else if (L20) { if (g === 4 && W) for (const k of ["ptoy", "pname"]) await pick(k, 1); }
          else if (L21) { if (g === 4) for (const k of ["pani", "pact"]) await pick(k, i); }
          else if (g === 4) await pick(L15 ? { g: "i4g", b: "i4b", c: "i4c", s: "i4s" }[it.id] : { drm: "pdr", bas: "pba", hrn: "phr", you: "pst" }[it.id], 1);
          if (my && it.id === "b") { await wait(() => window.__k && window.__k().k === "i4c"); continue; } // the body of the letter: chosen, nothing to answer
          await wait(([F, i]) => window[F] && window[F]().can && window[F]().r === i, [F, i]);
          if (L17) {
            const P = (q, i) => (g === 1 ? q.P[i] : [q.X[i], g === 3 ? q.Ys[i] : q.Y]), all = (q) => (g === 1 ? Object.keys(q.P).map(Number) : q.X.map((_, i) => i)), good = (q) => (g === 1 ? q.W : [g === 2 ? q.w : q.O.indexOf(q.w)]);
            let q = await can(F); const R0 = good(q); if (W) { await at(...P(q, all(q).find((k) => !R0.includes(k)))); await explained(g); }
            for (const k of R0) { q = await can(F); await at(...P(q, k)); await sleep(100); }
          } else if (L18 || L19) {
            // two or three places to tap; the castle tower (19, game 3) asks for the vowel, then for the ending
            const two = g < 3, good = (q) => (two ? q.w : q.O.indexOf(q.w)), go = async (q, k) => at(q.X[k], L19 && g === 2 ? 120 : q.Y), no = (q) => q.X.findIndex((_, k) => k !== good(q));
            let q = await can(F); if (W) { await go(q, no(q)); await explained(g); q = await can(F); } await go(q, good(q));
            if (L19 && g === 3) { await wait(() => window.__c().st === 1 && window.__c().can); q = await can(F); await go(q, good(q)); }
          } else if (L20 || L21) {
            // every place carries its word or letters (O); w is the right one
            const go = async (q, t) => { const k = q.O.indexOf(t); await at(q.X[k], Array.isArray(q.Y) ? q.Y[k] : q.Y); }, no = (q) => q.O.find((t) => t && t !== q.w), step = async (w) => { let q = await can(F); if (w) { await go(q, no(q)); await explained(g); q = await can(F); } await go(q, q.w); };
            if (L20 && g === 2) { const z = (await can(F)).n; await step(W); await wait((z) => window.__b().n === z + 1 && window.__b().can, z); await step(false); } // two words on each line
            else if (L20 && g === 3) { await step(false); await wait(() => window.__c().st === 1 && window.__c().can); await step(W); } // open the right chest, then choose its letters
            else if (L21 && g === 3) { for (const k of [0, 1]) { await wait((k) => window.__c().k === k && window.__c().can, k); await step(W && !k); } await wait(() => window.__c().st === 1 && window.__c().can); await step(false); } // back or forward twice, then the letters
            else await step(W);
          } else if (L15 && g === 1) {
            const drop = async (k) => { const s = (await can(F)).P.find((z) => z[0] === k); await at(s[1], s[2]); };
            if (W) { await drop("b"); await explained(g); ok(!Object.keys((await can(F)).put).length, name + ": the wrong comma does not stay"); }
            for (const k of ["g", "c"]) { await drop(k); await wait(([i, k]) => window.__a().put[k] || window.__a().r > i, [i, k]); }
          } else if (L15 && g === 2) {
            const fish = async (k) => { const f = (await can(F)).F.find((z) => z[0] === k && !z[3]); await at(f[1], f[2]); }, knot = async (k) => { const s = (await can(F)).K.find((z) => z[0] === k); await at(s[1], s[2]); };
            if (it.k === "ord") { if (W) { await fish("n"); await explained(g); } for (const [z, k] of ["g", "b", "c", "n"].entries()) { await fish(k); await wait((z) => window.__b().n > z || window.__b().over, z); } }
            else if (it.k === "miss") { if (W) { await fish("g"); await explained(g); } await fish("c"); }
            else { if (W) { await knot("b"); await explained(g); } for (const k of ["g", "c"]) { await knot(k); await wait((k) => window.__b().put[k], k); } }
          } else if (L15 && g === 3) {
            const seg = (s, o) => wait(([s, o, i]) => { const q = window.__c(); return q.r === i && q.can && q.seg === s && (o === null || q.open === o); }, [s, o, i]), blow = async () => at(...(await G("__c")).B);
            if (W) { await seg("g", null); await blow(); await explained(g); }
            for (const k of ["g", "c"]) { for (let z = 0; z < 5 && !((await G("__c")).put || {})[k] && (await G("__c")).r === i && !(await G("__c")).over; z++) { await seg(k, true); await blow(); await sleep(150); } }
          } else if (my) {
            let q = await can(F); if (W) { await at(q.X, q.Y[1 - q.w]); await explained(g); q = await can(F); } await at(q.X, q.Y[q.w]);
          } else if (g < 3) {
            const P = (q, k) => (g === 1 ? q.P[k] : [q.G[k][1], q.G[k][2]]); let q = await can(F);
            if (W) { await at(...P(q, (g === 1 ? Object.keys(q.P).map(Number) : q.G.map((z) => z[0])).find((k) => k !== q.w))); await explained(g); q = await can(F); } await at(...P(q, q.w));
          } else {
            let q = await can(F); if (W) { await at(q.X[q.O.findIndex((k) => k !== q.w)], q.Y); await explained(g); q = await can(F); } await at(q.X[q.O.indexOf(q.w)], q.Y);
          }
          // the note is short in the fast mode: a mission that has gone on to the next one was right, too
          ok(await wait(([F, i]) => document.querySelector("#note .ok") || (window[F] && window[F]().r > i), [F, i]).then(() => true, () => false), name + ": game " + g + " is right " + it.id); if (W) await shot2(g + "-right");
          ok(!(await nextq()) || i === n[gi] - 1, name + ": the mission goes on without a stop");
        }
        if (g < 4) { await clue(); await shot2(g + "-clue"); await next(); }
      }
      // the end of the story: the bottle and the whale (15), the band and the crickets (16)
      if (L15) for (const id of ["throw", "mail"]) { await wait((id) => window.__q && window.__q().id === id && window.__q().can, id); await at(...(await G("__q")).P); }
      else { await wait(() => window.__q && window.__q().id === "band" && window.__q().can); for (let z = 0; z < (L21 ? 3 : 12); z++) { const q = L21 ? await can("__q") : await G("__q"); if (!q.can) break; await at(...q.P); await sleep(150); } }
      for (let z = 0; z < (L15 ? 4 : 3); z++) { await wait((z) => window.__p && window.__p().n === z && window.__p().can, z); await at(...(await G("__p")).S); }
      if (L18 || L19) { await wait(() => document.querySelector("#lt")); await sleep(300); await at(L18 ? 380 : 470, 230); } // the light: who is there?
      if (L20 || L21) { await wait(() => document.querySelector("#lt")); await sleep(300); await at(...(L20 ? [400, 180] : [300, 296])); } // the last word goes home
      await next(); ok((await can("__e")).can, name + ": the song starts"); await sleep(600);
    };
    if (+LV > 14) await mission2(); else if (+LV > 13) await mission(); else for (const [gi, g] of GAMES.entries()) {
      for (let i = 0; i < n[gi]; i++) {
        const it = run["R" + g][i]; await fr.waitForSelector(+LV > 3 ? "#sv" : "#wds", { state: "attached", timeout: 60000 }); await sleep(200);
        if (it.opts) ok(it.opts.filter((x) => x === it.ans).length === 1 && it.opts.length >= 2 && new Set(it.opts).size === it.opts.length, name + ": one right answer (" + it.id + ")", it.opts);
        const wrongNote = async (c) => { ok(c, name + ": a wrong try is explained (game " + g + ")"); R.notes.push("g" + g + " wrong: " + await note()); await shot2(g + "-wrong"); };
        const other = (n) => Object.assign((q) => (q.want + 1) % n, { note: wrongNote }), W = i === 0;
        const xy = async (q, k) => at(q.X[k], q.Y), yx = async (q, k) => at(q.X, q.Y[k]);
        if (LV === "1") {
          if (g === 1) { ok(await drive(), name + ": everybody is in the ring " + it.id); let q = await can("__a"); if (W) { await at(...q.B[it.n]); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__a"); } await at(...q.B[q.want]); }
          if (g === 2) await wrongFirst("__b", xy, W && other(3));
          if (g === 3) await wrongFirst("__c", xy, W && other(3));
          if (g === 4) { let q = await can("__d"); if (W) { await at(q.X[3], q.CY); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__d"); } await at(q.X[1], q.CY); await sees("#tg0"); await can("__d"); await wrongFirst("__d", async (q, k) => at(q.TX[k], q.TY)); }
        } else if (LV === "2") {
          if (g === 2) await wrongFirst("__b", async (q, k) => at(...q.E[k]), W && other(3));
          else await wrongFirst({ 1: "__a", 3: "__c", 4: "__d" }[g], xy, W && other(g === 1 ? 4 : 3));
        } else if (LV === "4") {
          if (g === 1) await wrongFirst("__a", xy, W && other(3));
          if (g === 2) await wrongFirst("__b", xy, W && other(2));
          if (g === 3) await wrongFirst("__c", yx, W && other(3));
          if (g === 4) { let q = await can("__d"); if (W) { await at(q.X, q.Y[(q.bad + 1) % 3]); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__d"); } await at(q.X, q.Y[q.bad]); for (let z = 0; z < 100 && (await G("__d")).step < 1; z++) await sleep(80); q = await can("__d"); await sleep(200); await at(q.OX[q.want], q.OY); for (let z = 0; z < 100 && !(await G("__d")).over; z++) await sleep(80); }
        } else if (LV === "5") {
          if (g === 1) await wrongFirst("__a", xy, W && other(3));
          if (g === 2) await wrongFirst("__b", xy, W && Object.assign((q) => (q.want ? 0 : 1), { note: wrongNote }));
          if (g === 3) await wrongFirst("__c", yx, W && other(3));
          if (g === 4) { let q = await can("__d"); if (q.step === 0) { await at(q.X[1], q.Y); for (let z = 0; z < 100 && (await G("__d")).step < 1; z++) await sleep(80); }
            for (const s of [1, 2]) { q = await can("__d"); const w = q.S[q.tg][s - 1]; if (W && s === 1) { await at(q.CX[q.ch.findIndex((c) => c !== w)], q.CY); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__d"); } await at(q.CX[q.ch.indexOf(w)], q.CY); for (let z = 0; z < 200 && (s === 1 ? (await G("__d")).step < 2 : !(await G("__d")).over); z++) await sleep(80); } }
        } else if (LV === "6") {
          if (g === 1) { const put = async (o) => { for (const j of o) { const q = await can("__a"); await at(q.X[q.O.indexOf(j)], q.Y); await sleep(350); } }; if (W) { await put([1, 0]); await sees("#note .bad"); await wrongNote(await bad()); } await put([0, 1]); }
          if (g === 2) { let q = await can("__b"); if (W) { if (q.cur === 0) { await at(...q.W); await sleep(250); q = await can("__b"); } await at(...q.A); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__b"); } if (q.cur !== 0) { await at(...q.W); await sleep(250); q = await can("__b"); } await at(...q.A); }
          if (g === 3) { const tie = async (a, b) => { const q = await can("__c"); for (let w = a; w <= b; w++) { await at(q.X[w], q.Y); await sleep(100); } }; let q = await can("__c"); if (W) { await tie(0, 1); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__c"); } for (let z = 0; z < 4 && !(await right()); z++) { if (z) { await at(q.X[q.g], q.Y); await at(q.X[q.n - 1], q.Y); } else await tie(q.g, q.n - 1); for (let y = 0; y < 100 && !(await right()) && !(await bad()); y++) await sleep(80); } } // word by word: on a busy computer the rope closes after 2.6 s without a tap, then the first and the last word only
          if (g === 4) await wrongFirst("__d", yx, W && other(3));
        } else if (LV === "7") {
          if (g === 1) { const put = async (j) => { const q = await can("__a"); await at(q.X, q.Y[q.O.indexOf(j)]); }; if (W) { await put(1); await sees("#note .bad"); await wrongNote(await bad()); } await put(0); }
          if (g === 2) await wrongFirst("__b", async (q, k) => at(...q.S[k]), W && other(2));
          if (g === 3) await wrongFirst("__c", async (q, k) => at(...q.P[+k]), W && Object.assign((q) => (q.want ? 0 : 1), { note: wrongNote }));
          if (g === 4) { let q = await can("__d"); if (W) { await at(...q.B); await sees("#note .bad"); await wrongNote(await bad()); } for (const k of [0, 1]) for (let u = 0; u < 3; u++) { q = await can("__d"); if (q.I[k] === 0) break; await at(...q.D[k]); await sleep(300); } await at(...(await can("__d")).B); }
        } else if (LV === "8" || LV === "9") {
          // act: the right pick is number 0 in O (or "want" where the page says so)
          const go = async (f, j) => { const q = await can(f), i = q.O ? q.O.indexOf(j) : j ? 1 - q.want : q.want, k = (a) => (Array.isArray(a) ? a[i] : a); await at(k(q.X), k(q.Y)); };
          if (LV === "9" && g === 2) { const snap = async (j) => { await can("__b"); for (let z = 0; z < 600; z++) { const q = await G("__b"); if (q.can && q.act === j) { await at(...q.S); if (await fr.$("#note .bad, #note .ok")) return; } await sleep(25); } }; if (W) { await snap(1); await sees("#note .bad"); await wrongNote(await bad()); } for (let z = 0; z < 4 && !(await right()); z++) { await snap(0); await sleep(500); } }
          else if (LV === "9" && g === 4) { let q = await can("__d"); if (W) { await at(q.FX[0], 34); await sees("#note .bad"); await wrongNote(await bad()); q = await can("__d"); } await at(q.FX[2], 34); for (let z = 0; z < 100 && !(await G("__d")).st; z++) await sleep(80); await go("__d", 0); }
          else { const f = ["__a", "__b", "__c", "__d"][g - 1]; if (W) { await go(f, 1); await sees("#note .bad"); await wrongNote(await bad()); } await go(f, 0); }
        } else if (+LV > 9) {
          const F = ["__a", "__b", "__c", "__d"][g - 1], no = async () => { await sees("#note .bad"); await wrongNote(await bad()); };
          const pick = async (f, v) => { const q = await can(f), i = q.O.indexOf(v); await at(q.X[i], q.Y); };
          // letters: capital or small, one box after the other
          const letters = async (w) => { for (let z = 0; z < 6; z++) { let q = await can("__b"); if (w && !z) { await at(q.X[q.O.indexOf(q.ans) ? 0 : 1], q.Y); await no(); q = await can("__b"); } await at(q.X[q.O.indexOf(q.ans)], q.Y); await sleep(250); if ((await G("__b")).over) return; } };
          if (LV === "10") {
            if (g !== 3) { if (W) { await pick(F, 1); await no(); } await pick(F, 0); }
            else { const gate = async (k) => { await fr.waitForFunction((k) => { const q = window.__c(); return q.can && q.n === k; }, k, { polling: 15, timeout: 40000 }); await at(...(await G("__c")).S); }; if (W) { if (it.n > 1) await gate(it.n - 1); await no(); } for (let z = 0; z < 4 && !(await right()); z++) { await gate(it.n); await sleep(400); } }
          } else if (LV === "11") {
            if (g === 1) { const box = async (v) => { let q = await can(F); const i = q.O.indexOf(v); if (!q.seen[i]) { await at(q.X[i], q.Y); await sleep(250); q = await can(F); } await at(q.X[i], q.G); }; if (W) { await box(1); await no(); } await box(0); }
            else if (g === 2) { if (W) { await pick(F, 1); await no(); } await pick(F, 0); }
            else if (g === 3) { for (let k = 0; k < it.F.length; k++) { const y = it.F[k].t === "n" ? ["N", "V"] : ["V", "N"]; if (W && !k) { await at(...(await can(F))[y[1]]); await no(); } await at(...(await can(F))[y[0]]); await sleep(400); } }
            else if (it.id === "free") { for (const k of [1, 2]) { const q = await can("__f"); await at(q.X[k], 296); await sleep(250); } await at((await can("__f")).TX[4], 38); }
            else { if (W) { await pick(F, 1); await no(); } await pick(F, 0); for (let z = 0; z < 100 && (await G(F)).st !== 1; z++) await sleep(60); await pick(F, 0); }
          } else if (LV === "12") {
            if (g === 1) { if (W) { await pick(F, 1); await no(); } await pick(F, 0); }
            else if (g === 2) { const snap = async (k) => { const q = await can(F); await at(...(k ? q.C : q.N)); }; if (W) { await snap(1 - it.ly); await no(); } await snap(+it.ly); }
            else if (g === 3) { let q = await can(F); for (let z = 0; z < 8 && !q.got; z++) { q = await G(F); await at(...q.G); await sleep(150); q = await G(F); } const put = async (k) => { const q = await can(F); await at(q.X, q.Y[q.O.indexOf(k)]); }; if (W) { await put(1 - q.R); await no(); } await put(q.R); }
            else if (it.id === "free") { for (let s = 0; s < 4; s++) { const q = await can("__f"), i = s < 2 ? 0 : q.O.findIndex((x) => /ly$/.test(x) === (s === 3)); await at(q.X[i], q.Y); await sleep(250); } }
            else { const q = await can(F); if (W) { await pick(F, q.O.filter((x) => x !== q.ans)[0]); await no(); } await pick(F, q.ans); }
          } else {
            if (g === 1) { const q = await can(F); if (W) { await pick(F, q.O.filter((x) => x !== q.ans)[0]); await no(); } await pick(F, q.ans); }
            else if (g === 3) { const fly = async (k) => { let q = await can(F); for (let z = 0; z < k; z++) { await at(...q.F); await sleep(60); } await at(...q.G); }; if (W) { await fly((it.n + 1) % 3); await no(); } await fly(it.n); }
            else if (it.id === "free") { for (let s = 0; s < 3; s++) { const q = await can("__f"); await at(q.X[s], q.Y); await sleep(250); await letters(false); for (let z = 0; z < 60 && s < 2 && (await G("__f")).st !== s + 1; z++) await sleep(60); } }
            else await letters(W);
          }
        } else {
          if (g === 3) { let q = await can("__c"); const L = async (k) => { await at(...(await can("__c")).L[k]); await sleep(150); }, R = async (k) => { await at(...(await can("__c")).Z[k]); await sleep(150); }; if (W) { await L(q.wl); await R(1 - q.wr); await sees("#note .bad"); await wrongNote(await bad()); await can("__c"); await R(q.wr); } else { await L(q.wl); await R(q.wr); } }
          else await wrongFirst({ 1: "__a", 2: "__b", 4: "__d" }[g], xy, W && other(g === 1 ? 2 : 3));
        }
        ok(await sees("#note .ok"), name + ": game " + g + " is right " + it.id);
        ok(await fr.waitForSelector("#nextq", { timeout: 60000 }).then(() => true, () => false), name + ": game " + g + " question " + (i + 1) + " " + it.id);
        if (i === 0) await shot2(g + "-right");
        await next();
      }
      if (g < 4) { await until(".pk10", nextq); await shot2(g + "-label"); await next(); }
    }
    // the big photo (1), the mirror show (2), the campfire party (3) or the show and the song (4 to 13)
    if (+LV > 13) { /* played in the mission */ } else if (+LV > 3) { // my own show, then the song of the level
      if (LV !== "4") { if (LV === "10") { for (let k = 0; k < 4; k++) { await sees(".pk10"); await fr.locator(".pk10").nth(k).click({ force: true }); await sleep(300); } await next(); } else if (+LV < 10) { await until(".pk10", nextq); await next(); } const q = await can("__p"); if (LV === "5") await at(...q.P); else if (+LV > 7) { for (let z = 0; z < 4 && !(await nextq()); z++) { const q = await can("__p"); if (q.can) await at(...q.S); await sleep(700); } await next(); } else { for (let z = 0; z < 4 && !(await nextq()); z++) { const q = await G("__p"); if (q.can && q.S) { await at(...q.S); await sleep(300 + z * 300); await at(...q.M); } await fr.waitForSelector("#nextq", { timeout: 6000 }).catch(() => {}); } await next(); } } // tapped again when a busy computer missed the first tap
      ok((await can("__e")).can, name + ": the song starts"); await sleep(600);
    } else if (LV === "1") { const e = await can("__e"); await at(...e.P); await sees(".tg16"); } else { for (let k = 0; k < 5; k++) { const e = await can("__e"); await at(...e.P[k]); await sleep(200); } ok(await sees("#swt"), name + ": the show starts"); }
    await shot2("5-show"); await next();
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
  console.log("grade2_levels_check " + LV + ": " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
