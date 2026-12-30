#!/usr/bin/env node
// Browser check of English Skills played the way a child plays it (needs Playwright with Chromium):
//   node tools/english_skills_check.js
// Home page → English Skills button → the four parts → Sight Words opens and closes → Grammar → the grade cards → Grade 3 → the level with the
// yellow "Next" ring → the lesson (Start, then Skip) → all 20 questions of the games with taps and drags (3 of them wrong on purpose)
// → the end screen → stars saved, the pet's stars, the missed questions in Smart Review, the parent report, the home button badge.
// Phone (touch), tablet (touch) and laptop (mouse) sizes; no sideways scrolling and no page errors at any step.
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
const exact = (t) => new RegExp("^" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$");
setTimeout(() => { console.log("TIMED OUT: english_skills_check took over 420 s"); process.exit(2); }, 420000).unref();
(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = "http://localhost:" + server.address().port;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ["--autoplay-policy=no-user-gesture-required"] });
  for (const [w, h, name] of [[390, 844, "phone"], [820, 1180, "tablet"], [1366, 690, "laptop"]].filter((z) => !process.env.SIZE || process.env.SIZE === z[2])) {
    const touch = name !== "laptop";
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch });
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    await page.route(/supabase|googletagmanager|google-analytics/, (r) => r.abort());
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    const wide = async (where) => ok(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + where);
    const tap = async (loc) => (touch ? loc.tap() : loc.click());
    const shot = async (n) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + "-" + n + ".png") }); };

    // a child with a pet and 5 stars
    await page.goto(base + "/index.html");
    await page.evaluate(() => { const t = Object.keys(window.PETS)[0]; localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} })); });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    ok((await page.textContent("#skBtn .hb-t")) === "English Skills", name + ": the home button says English Skills");
    ok(await page.isVisible("#swBadge"), name + ": the home button shows the sight-words count for Grade 3");

    await shot("1home");
    // English Skills: Grade 3, four parts
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    ok(await page.isHidden("#viewHome"), name + ": the home page is hidden");
    ok((await page.locator("#viewSkills .skg").count()) === 0, name + ": the first page asks for a part, not a grade");
    ok((await page.locator("#viewSkills .skp").count()) === 4, name + ": four parts");
    ok(!(await page.textContent('#viewSkills [data-p="grammar"]')).includes("Grade"), name + ": the Grammar card says only Grammar");
    ok((await page.locator("#viewSkills .skpet svg").count()) === 1, name + ": the pet is at the top left");
    await wide("on English Skills");
    await shot("2skills");
    // sight words open over it and close back to it
    await tap(page.locator('#viewSkills [data-p="sight"]'));
    await page.waitForSelector("#swOverlay", { state: "visible", timeout: 30000 });
    await tap(page.locator("#swClose"));
    await page.waitForSelector("#swOverlay", { state: "hidden" });
    ok(await page.isVisible("#viewSkills"), name + ": closing Sight Words goes back to English Skills");

    // Grammar → the level with the Next ring
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await page.waitForSelector("#viewSkills .skp.gr");
    ok((await page.locator("#viewSkills .skp.gr").count()) === 7, name + ": seven grade cards in Grammar");
    const made = await page.evaluate(() => window.EnglishSkills.levels("Grade 2", "grammar").filter((l) => l.file).length);
    ok(made >= 6 && new RegExp("Grade 2.*\\b" + made + " levels").test(await page.textContent('#viewSkills [data-g="Grade 2"]')), name + ": the Grade 2 card says how many levels are made (" + made + ")");
    ok(/Grade 3.*16 levels/.test(await page.textContent('#viewSkills [data-g="Grade 3"]')), name + ": the Grade 3 card says 16 levels");
    ok((await page.locator("#viewSkills .skp.gr.off").count()) === 2, name + ": grades 5 and 6 say Coming soon");
    const all4 = await page.evaluate(() => window.EnglishSkills.levels("Grade 4", "grammar")), t4 = await page.textContent('#viewSkills [data-g="Grade 4"]'), made4 = all4.filter((l) => l.file).length;
    ok(all4.length === 23 && (made4 ? new RegExp("\\b" + made4 + " levels?").test(t4) : /23 levels.*Coming soon/.test(t4)), name + ": the Grade 4 card shows its 23 levels (" + made4 + " made)", t4);
    ok(/Kindergarten.*Coming soon|Kindergarten.*\d+ levels?/.test(await page.textContent('#viewSkills [data-g="Kindergarten"]')), name + ": the Kindergarten card shows its levels");
    const made1 = await page.evaluate(() => window.EnglishSkills.levels("Grade 1", "grammar").filter((l) => l.file).length), t1 = await page.textContent('#viewSkills [data-g="Grade 1"]');
    ok(made1 >= 4 && new RegExp("Grade 1.*\\b" + made1 + " levels").test(t1) && !/Coming soon/.test(t1), name + ": the Grade 1 card says how many levels are made (" + made1 + ")", t1);
    await wide("on the grades");
    await shot("2grades");
    await tap(page.locator('#viewSkills [data-g="Grade 5"]'));
    ok((await page.locator("#viewSkills .lvt").count()) === 0, name + ": a grade without levels does not open");
    // each part keeps its own grade (a Grade 2 vocabulary and Grade 1 grammar put in for this test only)
    const own = await page.evaluate(() => { const S = window.EnglishSkills, C = S.catalog, G1 = C["Grade 1"], G2 = C["Grade 2"], u = [["Test", "测试", [["x", "x", "x", "x.html"]]]]; C["Grade 1"] = { grammar: u }; C["Grade 2"] = { vocab: u };
      const q = (s) => document.querySelector("#viewSkills " + s), back = () => q("[data-sk=back]").click(), my = () => { const m = q(".skp.my"); return m ? m.getAttribute("data-g") : ""; }, out = [];
      S.refresh(); out.push(my()); q('[data-g="Grade 1"]').click(); out.push(!!q(".lvt")); back(); out.push(my()); back(); q('[data-p="vocab"]').click(); out.push(my()); q('[data-g="Grade 2"]').click(); back(); out.push(my()); back(); q('[data-p="grammar"]').click(); out.push(my());
      C["Grade 1"] = G1; C["Grade 2"] = G2; localStorage.removeItem("lef_skills_grades"); S.refresh(); return out; });
    ok(JSON.stringify(own) === JSON.stringify(["", true, "Grade 1", "", "Grade 2", "Grade 1"]), name + ": each part keeps its own grade", own);
    // Kindergarten: 7 units, 18 levels, all made
    await tap(page.locator('#viewSkills [data-g="Kindergarten"]'));
    await page.waitForSelector("#viewSkills .lvt");
    const kg = await page.evaluate(() => { const L = window.EnglishSkills.levels("Kindergarten", "grammar"), q = (s) => document.querySelectorAll("#viewSkills " + s).length; return { units: q(".sku"), casts: q(".sku .cast"), lv: q(".lvt"), off: q(".lvt.off"), ready: L.filter((l) => l.file).length, ids: new Set(L.map((l) => l.id)).size }; });
    ok(kg.units === 7 && kg.casts === 7 && kg.lv === 18 && kg.ids === 18 && kg.off === 0 && kg.ready === 18, name + ": Kindergarten shows 7 units and 18 levels, all open", kg);
    await wide("on the Kindergarten levels");
    await shot("3kinder");
    await tap(page.locator('#viewSkills .lvt[data-id="k-end-marks"]'));
    await page.waitForSelector("#readerOverlay", { state: "visible" });
    ok(await page.waitForFunction(() => document.getElementById("readerFrame").contentWindow.location.href.includes("k-end-marks-lesson.html")).then(() => true, () => false), name + ": the last Kindergarten level opens with its lesson");
    await page.evaluate(() => document.getElementById("readerBack").click());
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    await tap(page.locator("#viewSkills [data-sk=back]"));
    await page.evaluate(() => { localStorage.removeItem("lef_skills_grades"); });
    // Grade 1: 9 units, 23 levels, all made (the phonics levels are on hold)
    await tap(page.locator('#viewSkills [data-g="Grade 1"]'));
    await page.waitForSelector("#viewSkills .lvt");
    const g1 = await page.evaluate(() => { const L = window.EnglishSkills.levels("Grade 1", "grammar"), q = (s) => document.querySelectorAll("#viewSkills " + s).length; return { units: q(".sku"), casts: q(".sku .cast"), lv: q(".lvt"), off: q(".lvt.off"), ready: L.filter((l) => l.file).length, ids: new Set(L.map((l) => l.id)).size }; });
    ok(g1.units === 9 && g1.casts === 9 && g1.lv === 23 && g1.ids === 23 && g1.off === 0 && g1.ready === 23, name + ": Grade 1 shows 9 units and 23 levels, all open", g1);
    await wide("on the Grade 1 levels");
    await shot("3grade1");
    await tap(page.locator("#viewSkills [data-sk=back]"));
    await page.evaluate(() => { localStorage.removeItem("lef_skills_grades"); });
    // Grade 2 shows its whole plan: 9 units, 21 levels, all made
    await tap(page.locator('#viewSkills [data-g="Grade 2"]'));
    await page.waitForSelector("#viewSkills .lvt");
    const g2 = await page.evaluate(() => { const L = window.EnglishSkills.levels("Grade 2", "grammar"), q = (s) => document.querySelectorAll("#viewSkills " + s).length; return { units: q(".sku"), casts: q(".sku .cast"), lv: q(".lvt"), off: q(".lvt.off"), ready: L.filter((l) => l.file).length, ids: new Set(L.map((l) => l.id)).size }; });
    ok(g2.units === 9 && g2.casts === 9 && g2.lv === 21 && g2.ids === 21 && g2.off === 21 - g2.ready, name + ": Grade 2 shows 9 units and 21 levels", g2);
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === "g2-collective-nouns", name + ": the Grade 2 Next ring is on the first level");
    await wide("on the Grade 2 levels");
    await shot("3grade2");
    await tap(page.locator("#viewSkills [data-sk=back]"));
    await page.evaluate(() => { localStorage.removeItem("lef_skills_grades"); });
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.locator("#viewSkills .lvt").count()) === 16, name + ": 16 grammar levels");
    ok((await page.locator("#viewSkills .lvt.off").count()) === 0, name + ": nothing says Coming soon");
    const nextId = await page.getAttribute("#viewSkills .lvt.next", "data-id");
    ok(nextId === "g3-parts-of-speech", name + ": the Next ring is on Parts of Speech (the first level)", nextId);
    await wide("on the grammar levels");
    await shot("3grammar");
    ok(await page.evaluate(async () => { const F = window.EnglishSkills.levels("Grade 3", "grammar").map((l) => l.file); return (await Promise.all(F.concat(window.EnglishSkills.levels("Grade 2", "grammar").filter((l) => l.file).map((l) => l.file)).map((f) => fetch(f, { method: "HEAD" }).then((r) => r.ok)))).every(Boolean) && F.every(Boolean); }), name + ": every level has its page");
    await tap(page.locator('#viewSkills .lvt[data-id="g3-comparatives"]'));
    await page.waitForSelector("#readerOverlay", { state: "visible" });

    // the first time: the lesson
    await page.waitForFunction(() => /lesson\.html/.test(document.getElementById("readerFrame").contentWindow.location.href));
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(1500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    await shot("4lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction(() => /g3-comparatives\.html\?play=1/.test(document.getElementById("readerFrame").contentWindow.location.href));
    fr = page.frame({ url: /g3-comparatives\.html/ });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await tap(fr.locator("#go"));
    const run = await fr.evaluate(() => JSON.parse(JSON.stringify(window.__lefTest.run(), (k, v) => (typeof v === "function" ? undefined : v))));
    const next = async () => { await fr.waitForSelector("#panel .btn", { timeout: 20000 }); await tap(fr.locator("#panel .btn")); await fr.waitForTimeout(250); };
    const wrongShown = async (what) => {
      ok(!(await fr.isVisible("#panel .btn")), name + ": no Next button after a wrong " + what);
      ok((await fr.locator(".pulse .tapme, .pulse.tapme, .pulse").count()) > 0, name + ": the right answer pulses after a wrong " + what);
    };
    const drag = async (from, to) => {
      const a = await from.boundingBox(), b = await to.boundingBox();
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
      await page.mouse.down();
      await page.mouse.move(a.x + a.width / 2 + 15, a.y + a.height / 2 - 15, { steps: 3 });
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 10 });
      await page.mouse.up();
    };

    // game 1: tap a word, tap its picture (one wrong picture first); the first round by dragging
    for (let r = 0; r < 4; r++) {
      await fr.waitForSelector("#tray .card");
      for (let wi = 0; wi < 3; wi++) {
        const card = fr.locator('#tray .card[data-w="' + wi + '"]'), slot = fr.locator('[data-slot][data-rank="' + wi + '"]');
        if (r === 0 && wi === 0) {
          await drag(card, fr.locator('[data-slot]:not([data-rank="0"])').first());
          await fr.waitForTimeout(300);
          ok((await fr.textContent("#note")).includes("of the three"), name + ": a wrong picture says what that picture is");
        }
        if (r === 0) await drag(card, slot);
        else { await tap(card); await tap(slot); }
        await fr.waitForTimeout(200);
      }
      await next();
    }
    await shot("5game1");
    // game 2: two races, two questions each (the first one wrong)
    for (let r = 0; r < 2; r++) {
      for (let k = 0; k < 2; k++) {
        await fr.waitForSelector("#opts button", { timeout: 20000 });
        const q = run[1][r].qs[k], right = q.opts[q.ans];
        if (r === 0 && k === 0) {
          await tap(fr.locator("#opts button", { hasText: exact(q.opts[(q.ans + 1) % 3]) }));
          await fr.waitForTimeout(250);
          await wrongShown("race answer");
          await fr.locator("#opts button.pulse").click({ force: true });
        } else await tap(fr.locator("#opts button", { hasText: exact(right) }));
        await fr.waitForTimeout(800);
        ok((await fr.textContent("#blank")).trim() === right, name + ": the right word lands in the race sentence", await fr.textContent("#blank"));
        await next();
      }
    }
    // game 3: six picture sentences (the first one wrong)
    for (let i = 0; i < 6; i++) {
      await fr.waitForSelector("#opts button");
      const q = run[2][i];
      ok((await fr.locator("#focus").count()) === 1 && (await fr.locator("#ref").count()) === 1, name + ": picture " + q.id + " shows what the sentence is about");
      if (i === 0) {
        await tap(fr.locator("#opts button", { hasText: exact(q.opts[(q.ans + 1) % 3]) }));
        await fr.waitForTimeout(250);
        await wrongShown("picture answer");
        await fr.locator("#opts button.pulse").click({ force: true });
      } else await tap(fr.locator("#opts button", { hasText: exact(q.opts[q.ans]) }));
      await fr.waitForTimeout(800);
      await next();
    }
    // game 4: fix the robot (the first fix by dragging the gear; one sentence is already right)
    for (let i = 0; i < 6; i++) {
      await fr.waitForSelector("#chips button");
      const q = run[3][i];
      if (q.bad < 0) {
        await tap(fr.locator("#nomis"));
      } else {
        await tap(fr.locator("#chips button").nth(q.bad));
        await fr.waitForSelector("#gears .card");
        const gear = fr.locator("#gears .card", { hasText: exact(q.opts[q.ans]) });
        if (i === 0) await drag(gear, fr.locator("#chips button").nth(q.bad));
        else await tap(gear);
        await fr.waitForTimeout(800);
        if (i === 0) await shot("6robot");
        ok((await fr.textContent("#chips button:nth-child(" + (q.bad + 1) + ")")).trim() === q.opts[q.ans], name + ": the robot sentence is fixed (" + q.id + ")");
      }
      ok((await fr.locator("#bot").count()) === 1, name + ": the robot is on the stage");
      await next();
    }
    // the end
    await fr.waitForSelector("#again");
    await fr.waitForTimeout(600);
    await shot("7end");
    const endText = await fr.textContent("#stage");
    ok(endText.includes("17 / 20"), name + ": 17 of 20 right", endText);
    ok(((await fr.textContent("#stage .st")).match(/⭐/g) || []).length === 2, name + ": 2 stars");
    ok(/\+2 ⭐ for your pet/.test(endText), name + ": the pet gets 2 stars", endText);
    ok(/3 questions you missed/.test(endText), name + ": the 3 missed questions go to Smart Review", endText);
    const S = await page.evaluate(() => JSON.parse(localStorage.getItem("lef_skills_v1")).lv["g3-comparatives"]);
    ok(S.best === 2 && S.plays === 1 && S.seen === 1, name + ": stars saved", S);
    ok(Object.keys(S.lastMiss).length >= 1, name + ": the kinds of mistakes are saved", S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 7, name + ": the pet's stars went from 5 to 7");
    const items = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-g3-comparatives"));
    ok(items.length === 3 && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.tab === "grammar"), name + ": 3 Smart Review cards", items.length);
    await wide("on the end screen");

    // back to the levels: the stars are on the tile
    await tap(page.locator("#readerBack"));
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="g3-comparatives"] [aria-label="2 of 3 stars"]').count()) === 1, name + ": the level tile shows 2 stars");

    // Smart Review: the missed questions come back (made due today here)
    await page.evaluate(() => { const db = JSON.parse(localStorage.getItem("les_review_v1")); Object.values(db.items).forEach((x) => (x.due = "2000-01-01")); localStorage.setItem("les_review_v1", JSON.stringify(db)); });
    await page.evaluate(() => document.getElementById("startReview").click());
    await page.waitForSelector("#revContent .rev-opt");
    await shot("8review");
    ok((await page.textContent("#revContent .rev-src")).includes("Comparing Words"), name + ": Smart Review shows an English Skills card");
    await page.evaluate(() => document.getElementById("reviewBack").click());

    // the parent report and the home button for a Grade 5 child
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(rep.includes("Comparing words") && rep.includes("Played 1 time"), name + ": the parent report lists the level");
    await page.evaluate(() => { localStorage.setItem("lef_skills_grade", JSON.stringify("Grade 5")); window.EnglishSkills.refresh(); });
    ok((await page.textContent("#skBadge")).trim() === "★ 2" && (await page.isHidden("#swBadge")), name + ": a Grade 5 child's home button shows the English Skills stars");
    await tap(page.locator("#viewSkills [data-sk=back]"));
    await tap(page.locator("#viewSkills [data-sk=back]"));
    await tap(page.locator("#viewSkills [data-sk=back]"));
    ok(await page.isVisible("#viewHome"), name + ": Back, Back, Back goes home");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }
  await browser.close();
  server.close();
  console.log("english_skills_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
