#!/usr/bin/env node
// Browser check of the Grade 3 "Parts of Speech" level played the way a child plays it (needs Playwright with Chromium):
//   node tools/parts_of_speech_check.js            (SIZE=phone|tablet|laptop for one size, SHOTS=dir for screenshots)
// Home page → English Skills → Grammar → the level with the yellow "Next" ring → the lesson (Start, then Skip) → all 20 questions:
//   1 Hungry Word Monsters (drag, and tap then tap)  2 Highlighter Detective (swipe and tap)  3 Pronoun Stamp (tap and drag)
//   4 Magic Picture Sentence (drag, and tap then tap) — one wrong answer in each game on purpose: it is explained, nothing moves on,
//   and the child tries again → the end screen → the Silly Sentence Maker bonus → stars saved, the pet's stars, Smart Review cards,
//   the parent report. Phone (touch), tablet (touch) and laptop (mouse); no sideways scrolling and no page errors at any step.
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
setTimeout(() => { console.log("TIMED OUT: parts_of_speech_check took over 540 s"); process.exit(2); }, 540000).unref();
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
    const drag = async (from, to, dx, dy) => {
      const a = await from.boundingBox(), b = await to.boundingBox();
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
      await page.mouse.down();
      await page.mouse.move(a.x + a.width / 2 + 15, a.y + a.height / 2 - 15, { steps: 3 });
      await page.mouse.move(b.x + b.width / 2 + (dx || 0), b.y + b.height / 2 + (dy || 0), { steps: 10 });
      await page.mouse.up();
    };

    // a child with a pet and 5 stars
    await page.goto(base + "/index.html");
    await page.evaluate(() => { const t = Object.keys(window.PETS)[0]; localStorage.setItem("lef_pet_v1", JSON.stringify({ type: t, name: "Mochi", hunger: 50, stars: 5, owned: [], eq: {}, toys: [], home: {} })); });
    await page.reload();
    await page.waitForFunction(() => window.EnglishSkills && window.ALL && window.ALL.length > 1000);
    await tap(page.locator("#skBtn"));
    await page.waitForSelector("#viewSkills .skp");
    await tap(page.locator('#viewSkills [data-p="grammar"]'));
    await tap(page.locator('#viewSkills [data-g="Grade 3"]'));
    await page.waitForSelector("#viewSkills .lvt");
    ok((await page.getAttribute("#viewSkills .lvt.next", "data-id")) === "g3-parts-of-speech", name + ": the Next ring is on Parts of Speech");
    await tap(page.locator("#viewSkills .lvt.next"));
    await page.waitForSelector("#readerOverlay", { state: "visible" });

    // the first time: the lesson, with the pet at the top left
    await page.waitForFunction(() => /parts-of-speech-lesson\.html/.test(document.getElementById("readerFrame").contentWindow.location.href));
    let fr = page.frame({ url: /lesson\.html/ });
    await fr.waitForSelector("#startBtn");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the lesson");
    await tap(fr.locator("#startBtn"));
    await fr.waitForTimeout(2500);
    ok((await fr.textContent("#en")).trim().length > 5, name + ": the lesson starts talking (caption shown)");
    ok(await fr.evaluate(() => /audio\/g3-parts-of-speech\/L-\w+\.mp3$/.test(window.__player.src) && window.__player.readyState > 0), name + ": the lesson voice loads from its audio file");
    await shot("1lesson");
    await tap(fr.locator("#skip"));
    await page.waitForFunction(() => /g3-parts-of-speech\.html\?play=1/.test(document.getElementById("readerFrame").contentWindow.location.href));
    fr = page.frame({ url: /g3-parts-of-speech\.html/ });
    await fr.waitForSelector("#go");
    await fr.waitForSelector("#pet svg", { state: "attached", timeout: 15000 }).catch(() => {}); // on a busy computer the pet comes a moment after the button
    ok((await fr.locator("#pet svg").count()) === 1, name + ": the pet is at the top left of the game");
    await tap(fr.locator("#go"));
    const run = await fr.evaluate(() => JSON.parse(JSON.stringify(window.__lefTest.run(), (k, v) => (typeof v === "function" ? undefined : v))));
    const wide = async (where) => ok(!(await fr.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), name + ": no sideways scrolling " + where);
    const note = () => fr.textContent("#note");
    const next = async () => { await fr.waitForSelector("#panel > .btn", { timeout: 20000 }); await tap(fr.locator("#panel > .btn")); await fr.waitForTimeout(300); };
    const noNext = async (what) => ok(!(await fr.isVisible("#panel > .btn")), name + ": nothing moves on after a wrong " + what);

    // ---- game 1: four rounds of monsters ----
    for (let r = 0; r < 4; r++) {
      await fr.waitForSelector("#tray .card");
      await fr.waitForTimeout(1400); // the words ride in on the belt
      const mons = await fr.locator(".mon").count();
      ok(mons === (r < 2 ? 3 : 5), name + ": round " + (r + 1) + " has " + (r < 2 ? 3 : 5) + " monsters", mons);
      const n = await fr.locator("#tray .card").count();
      for (let i = 0; i < n; i++) {
        const card = fr.locator("#tray .card").nth(i), k = await card.getAttribute("data-k"), word = await card.textContent();
        ok(!/^(him|her|them|us|me|one|two|three|four|five)$/i.test(word), name + ": no object pronouns or numbers in the monster words", word);
        if (r === 0 && i === 0) {
          await drag(card, fr.locator('.mon:not([data-k="' + k + '"]) .mwig').first());
          await fr.waitForTimeout(700);
          ok(/Try again/.test(await note()) && /only eats/.test(await note()), name + ": a wrong monster spits the word out and says why", await note());
          ok((await fr.locator('.mon.glow[data-k="' + k + '"]').count()) === 1, name + ": the right monster glows after a wrong feed");
          ok(await card.isVisible(), name + ": the word goes back on the belt to try again");
          await noNext("monster");
          await fr.waitForTimeout(500);
        }
        if (r === 0) await drag(card, fr.locator('.mon[data-k="' + k + '"] .mwig'));
        else { await tap(card); await tap(fr.locator('.mon[data-k="' + k + '"] .mwig')); }
        await fr.waitForTimeout(650);
      }
      if (r === 3) { const ws = await fr.locator("#tray .card").allTextContents(); ok(ws.some((x) => /ly$/.test(x) && ws.includes(x.slice(0, -2))), name + ": round 4 has a look-alike pair (quiet / quietly)", ws); }
      if (r === 0) await shot("2monsters");
      await next();
    }
    await wide("in game 1");

    // ---- game 2: the highlighter ----
    for (let i = 0; i < 6; i++) {
      const it = run[1][i];
      await fr.waitForSelector("#hlbox .hw");
      const all = fr.locator("#hlbox .hw"), targets = fr.locator('#hlbox .hw[data-k="' + it.find + '"]');
      if (it.two) ok((await all.count()) === 2, name + ": a two-jobs question only lets the two “" + it.two + "” words be picked", await all.count());
      if (i === 0) {
        const wrong = fr.locator('#hlbox .hw:not([data-k="' + it.find + '"])').first();
        await tap(wrong);
        await fr.waitForTimeout(250);
        ok((await fr.locator("#hlbox .hw.bad").count()) === 1 && /Try again/.test(await note()), name + ": a wrong word turns red and is explained", await note());
        await noNext("highlight");
        await fr.waitForTimeout(1400);
      }
      const nt = await targets.count();
      for (let t = 0; t < nt; t++) {
        const b = await targets.nth(t).boundingBox();
        if (t === 0) { // a real swipe across the word
          await page.mouse.move(b.x + 3, b.y + b.height / 2); await page.mouse.down();
          await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 });
          await page.mouse.move(b.x + b.width - 3, b.y + b.height / 2, { steps: 4 }); await page.mouse.up();
        } else await tap(targets.nth(t));
        await fr.waitForTimeout(300);
      }
      ok((await fr.locator("#hlbox .hw.got").count()) === nt && nt === (it.n || 1), name + ": the " + (it.n || 1) + " word(s) asked for are highlighted (" + it.lines[0] + ")");
      if (i === 2) await shot("3detective");
      await next();
    }
    await wide("in game 2");

    // ---- game 3: pronoun stamps ----
    for (let i = 0; i < 4; i++) {
      const it = run[2][i];
      await fr.waitForSelector("#stamps .card");
      const words = await fr.locator("#stamps .card").allTextContents();
      ok(words.every((x) => /^(I|You|He|She|It|We|They)$/.test(x)), name + ": only subject pronouns on the stamps", words);
      if (i === 0) {
        await tap(fr.locator("#stamps .card", { hasText: new RegExp("^" + words.filter((x) => x !== it.ans)[0] + "$") }));
        await fr.waitForTimeout(300);
        ok(/Try again/.test(await note()) && !(await fr.locator("#nm.done").count()), name + ": a wrong stamp falls off and is explained", await note());
        await noNext("stamp");
        await fr.waitForTimeout(1000);
        await drag(fr.locator("#stamps .card", { hasText: new RegExp("^" + it.ans + "$") }), fr.locator("#nm"));
      } else await tap(fr.locator("#stamps .card", { hasText: new RegExp("^" + it.ans + "$") }));
      await fr.waitForTimeout(400);
      ok((await fr.textContent("#nm")) === it.ans && (await fr.locator("#nm.done").count()) === 1, name + ": the stamp " + it.ans + " covers " + it.s2[1]);
      if (i === 3) await shot("4stamp");
      await next();
    }
    await wide("in game 3");

    // ---- game 4: magic picture sentence ----
    for (let i = 0; i < 6; i++) {
      const it = run[3][i];
      await fr.waitForSelector("#tray .card");
      const keys = it.frame.filter((t) => it.ans[t]);
      for (let s = 0; s < keys.length; s++) {
        const k = keys[s], right = it.ans[k], slot = fr.locator('#sent .slot[data-k="' + k + '"]');
        if (i === 0 && s === 0) {
          const bad = it.tray.find((x) => it.pos[x] !== k);
          await tap(fr.locator("#tray .card", { hasText: new RegExp("^" + bad + "$") })); await tap(slot);
          await fr.waitForTimeout(300);
          ok(/Try again/.test(await note()) && (await fr.locator("#stage text", { hasText: "?" }).count()) > 0, name + ": the wrong kind of word puzzles the character and is explained", await note());
          await noNext("word in the box");
          await shot("5puzzled");
          await fr.waitForTimeout(1700);
          const look = it.tray.find((x) => x !== right && it.pos[x] === k);
          if (look) {
            await tap(fr.locator("#tray .card", { hasText: new RegExp("^" + look + "$") })); await tap(slot);
            await fr.waitForTimeout(300);
            ok(/Try again/.test(await note()), name + ": the right kind of word that does not match the picture is explained", await note());
            await fr.waitForTimeout(1700);
          }
          await drag(fr.locator("#tray .card", { hasText: new RegExp("^" + right + "$") }), slot);
        } else { await tap(fr.locator("#tray .card", { hasText: new RegExp("^" + right + "$") })); await tap(slot); }
        await fr.waitForTimeout(400);
        ok((await slot.locator(".w").textContent()) === right, name + ": " + right + " lands in the " + k + " box");
      }
      if (i === 5) await shot("6picture");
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
    ok(/4 questions you missed/.test(endText), name + ": the 4 missed questions go to Smart Review", endText);
    ok(/Practise more/.test(endText), name + ": the end screen names the part of speech to practise", endText);
    await wide("on the end screen");
    const S = await page.evaluate(() => JSON.parse(localStorage.getItem("lef_skills_v1")).lv["g3-parts-of-speech"]);
    ok(S.best === 2 && S.plays === 1 && S.seen === 1, name + ": stars saved", S);
    ok(Object.keys(S.lastMiss).length >= 2, name + ": the parts of speech missed are saved", S.lastMiss);
    ok((await page.evaluate(() => JSON.parse(localStorage.getItem("lef_pet_v1")).stars)) === 7, name + ": the pet's stars went from 5 to 7");
    const items = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("les_review_v1")).items).filter((x) => x.book === "skills-g3-parts-of-speech"));
    ok(items.length === 4 && items.every((x) => x.q && x.choices.length >= 2 && typeof x.answer === "number" && x.choices[x.answer] !== undefined && x.tab === "grammar"), name + ": 4 Smart Review cards with a right answer each", items);

    // ---- the bonus: Silly Sentence Maker ----
    await tap(fr.locator("#bonus"));
    await fr.waitForSelector("#silly .spin");
    const before = await fr.textContent('#silly .spin[data-k="v"] .w');
    await tap(fr.locator('#silly .spin[data-k="v"]'));
    ok((await fr.textContent('#silly .spin[data-k="v"] .w')) !== before && (await fr.locator("#stage .act").count()) === 1, name + ": tapping a box changes the word and the picture");
    await tap(fr.locator("#mix"));
    await shot("8bonus");
    await wide("in the bonus");
    await tap(fr.locator("#back"));
    await fr.waitForSelector("#again");
    ok((await fr.textContent("#stage")).includes("16 / 20"), name + ": Back returns to the end screen");

    // back to the levels: the stars are on the tile; Smart Review; the parent report
    await tap(page.locator("#readerBack"));
    await page.waitForSelector("#readerOverlay", { state: "hidden" });
    ok((await page.locator('#viewSkills .lvt[data-id="g3-parts-of-speech"] [aria-label="2 of 3 stars"]').count()) === 1, name + ": the level tile shows 2 stars");
    await page.evaluate(() => { const db = JSON.parse(localStorage.getItem("les_review_v1")); Object.values(db.items).forEach((x) => (x.due = "2000-01-01")); localStorage.setItem("les_review_v1", JSON.stringify(db)); });
    await page.evaluate(() => document.getElementById("startReview").click());
    await page.waitForSelector("#revContent .rev-opt");
    ok((await page.textContent("#revContent .rev-src")).includes("Parts of Speech"), name + ": Smart Review shows a Parts of Speech card");
    await shot("9review");
    await page.evaluate(() => document.getElementById("reviewBack").click());
    const rep = await page.evaluate(() => window.EnglishSkills.report(JSON.parse(localStorage.getItem("lef_skills_v1"))));
    ok(rep.includes("Nouns, verbs") && rep.includes("Played 1 time") && /名词|动词|形容词|代词|副词|一词两用/.test(rep.split("Played 1 time")[1] || ""), name + ": the parent report lists the level and what was missed");
    ok(!errs.length, name + ": no page errors", errs);
    await ctx.close();
  }));
  await browser.close();
  server.close();
  console.log("parts_of_speech_check: " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log("ERROR", e.message); process.exit(1); });
