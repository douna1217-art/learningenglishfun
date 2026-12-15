// Lists every sentence a voiced game can say (English and Chinese) into site/math-game/voice/<game>.phrases.json, for voice_games.py.
// Run after changing what a game says:  node tools/game_phrases.js   (needs Playwright; serves site/ itself)
// node tools/game_phrases.js --check only checks that the lists are up to date (run_all_tests.sh does this).
// The keys come from the game's own kit (K.vkey), so they match what the game looks for when it plays a clip.
const path = require("path"), fs = require("fs"), http = require("http");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const SITE = path.join(__dirname, "..", "site"), VOICE = path.join(SITE, "math-game", "voice");
// the games that are read aloud: [file in math-game/, game id]
const CHECK = process.argv.includes("--check");
const GAMES = [["catcher.html", "critter-catch"], ["monsters.html", "hungry-monsters"], ["shapeninja.html", "shape-ninja"], ["bunnyrun.html", "bunny-run"], ["arcade.html", "number-arcade"], ["blocktown.html", "block-town"], ["toylab.html", "toy-lab"], ["course.html", "obstacle-course"], ["tentrain.html", "ten-frame"], ["story.html", "story"], ["duckpond.html", "duck-pond"], ["eggs.html", "eggs"], ["beads.html", "beads"], ["rescue.html", "rescue"], ["shapes1.html", "shapes1"], ["island.html", "island"], ["rocket-base.html", "rocket-base"]];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".png": "image/png", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(SITE, decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(0);
  const port = srv.address().port, b = await chromium.launch(); let bad = 0;
  for (const [file, id] of GAMES) {
    const p = await b.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(`http://localhost:${port}/math-game/${file}`); await p.waitForTimeout(400);
    const list = await p.evaluate(() => (window.__gamePhrases ? window.__gamePhrases() : []).map((x) => ({ en: x[0], zh: x[1], mood: x[2] || "say" })));
    const keyed = await p.evaluate((l) => { const v = window.__vkey; return l.map((x) => ({ ken: v("en", x.en), en: x.en, kzh: v("zh", x.zh), zh: x.zh, mood: x.mood })); }, list);
    if (!keyed.length || errs.length) { bad++; console.log(`${id}: no sentences or errors: ${errs.join("|")}`); }
    // a sentence with a hole in it (a number the game has no word for, a name it forgot) would be recorded and said aloud
    const holes = keyed.filter((x) => /undefined|NaN|null|\[object/.test(x.en + x.zh));
    if (holes.length) { bad++; console.log(`${id}: ${holes.length} sentences with a hole, e.g. "${holes[0].en}" / "${holes[0].zh}"`); }
    const text = JSON.stringify({ game: id, phrases: keyed }, null, 1) + "\n", file2 = path.join(VOICE, id + ".phrases.json");
    if (CHECK) { const old = fs.existsSync(file2) ? fs.readFileSync(file2, "utf8") : ""; if (old !== text) { bad++; console.log(`${id}: the sentence list is out of date: run node tools/game_phrases.js`); } }
    else { fs.mkdirSync(VOICE, { recursive: true }); fs.writeFileSync(file2, text); }
    console.log(`${id}: ${keyed.length} sentences (${keyed.reduce((a, x) => a + x.en.length, 0)} English and ${keyed.reduce((a, x) => a + x.zh.length, 0)} Chinese characters)`);
    await p.close();
  }
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
