// node tools/build_search_index.js          (make site/search-index.js)
// node tools/build_search_index.js --check  (only check that it is up to date)
// Builds site/search-index.js: for every book, the words it is really about (the words its vocabulary
// questions teach, plus the content words its pages use most). The book finder loads this file when it opens,
// so a search for "measure" also finds a book whose title never says "measure".
// 中文说明：为找书页生成搜索索引：每本书的生词和正文里最常用的实词。
const fs = require("fs");
const path = require("path");
const SITE = path.join(__dirname, "..", "site");
const IDS = ["fiction", "science", "social-studies", "sel", "math-stories", "cs"];
const TOP = 14;
const STOP = new Set(
  ("about above after again against also always another anyone around away back because been before being below between both " +
    "came come comes could does doing done down each even every first from gets give gives going good great have having here " +
    "into just keep know knows like little look looks made make makes many more most much must next never only other others " +
    "over said same says see seen shall should show shows some soon still such sure take takes tell than that their them then " +
    "there these they thing things think this those through time times today together told took under until upon very want " +
    "wantsward went were what when where which while will with without would your yours yourself page pages book books read " +
    "reads reading answer means mean word words choose right wrong left better best each whole real really again maybe also " +
    "said asks asked says tells told called call calls something someone everyone everything nothing ready okay yes else part " +
    "parts kind kinds help helps helped need needs needed found find finds feel feels felt lots stop stops start starts started " +
    "turn turns turned put puts last ways work works worked try tries tried used uses using use one two three four five six seven eight nine ten")
    .split(/\s+/)
);

function words(text) {
  return String(text || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/[’']s\b/g, "")
    .toLowerCase()
    .match(/[a-z][a-z-]{3,}/g) || [];
}

function bookWords(html, title) {
  const pm = html.match(/const pages=(\[[\s\S]*?\]);\n/);
  const qm = html.match(/const quizzes=(\{[\s\S]*?\});\n/);
  let pages = [], quizzes = {};
  try { pages = pm ? JSON.parse(pm[1]) : []; } catch (e) { pages = []; }
  try { quizzes = qm ? JSON.parse(qm[1]) : {}; } catch (e) { quizzes = {}; }
  const count = new Map();
  const add = (w, n) => { if (!STOP.has(w) && w.indexOf("-") !== 0) count.set(w, (count.get(w) || 0) + n); };
  const allText = pages.map((p) => String((p && p.text) || "")).join(" ");
  pages.forEach((p) => words(p && p.text).forEach((w) => add(w, 1)));
  // names (Mila, Beep) are left out: a word that is never written in small letters is a name
  const lower = new Set(allText.replace(/<[^>]*>/g, " ").match(/\b[a-z][a-z-]{3,}/g) || []);
  for (const w of [...count.keys()]) if (!lower.has(w)) count.delete(w);
  // the words the vocabulary questions teach count extra: 'Sink' means ___, An algorithm is ___
  (quizzes.vocabulary || []).forEach((q) => {
    const quoted = String(q.q || "").match(/[‘'“"]([A-Za-z][A-Za-z -]*)[’'”"]/g) || [];
    quoted.forEach((s) => words(s.replace(/[‘'“"’”]/g, " ")).forEach((w) => add(w, 6)));
    words(q.q).forEach((w) => add(w, 1));
  });
  const inTitle = new Set(words(title));
  return [...count.entries()]
    .filter(([w, n]) => n >= 2 && !inTitle.has(w))
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, TOP)
    .map(([w]) => w);
}

// Chinese search words (tools/search_zh.json): a Chinese word is turned into English words; the books stay English only
const zh = JSON.parse(fs.readFileSync(path.join(__dirname, "search_zh.json"), "utf8"));
delete zh._note;
const out = {};
let n = 0, empty = 0;
IDS.forEach((id) => {
  const win = {};
  new Function("window", fs.readFileSync(path.join(SITE, "books", id, "books.js"), "utf8"))(win);
  (win.RV_BOOKS[id] || []).forEach((b) => {
    let html = "";
    try { html = fs.readFileSync(path.join(SITE, b.file), "utf8"); } catch (e) {}
    const ws = html ? bookWords(html, b.title + " " + (b.subtitle || "")) : [];
    if (!ws.length) empty++;
    out[b.file] = ws.join(" ");
    n++;
  });
});
const body =
  "/* Made by tools/build_search_index.js: what each book is about, for the book finder's search. Do not edit by hand. */\n" +
  "window.LEF_SEARCH=" + JSON.stringify(out) + ";\n" +
  "window.LEF_SEARCH_ZH=" + JSON.stringify(zh) + ";\n";
const file = path.join(SITE, "search-index.js");
if (process.argv.indexOf("--check") > -1) {
  // used by run_all_tests.sh: new books or new Chinese words need the index made again
  let cur = "";
  try { cur = fs.readFileSync(file, "utf8"); } catch (e) {}
  if (cur !== body) {
    console.log("search-index.js is out of date: run node tools/build_search_index.js");
    process.exit(1);
  }
  console.log("search-index.js is up to date (" + n + " books)");
  process.exit(0);
}
fs.writeFileSync(file, body);
console.log("search-index.js: " + n + " books, " + empty + " without words, " + Math.round(body.length / 1024) + " KB");
if (require.main === module && empty > n * 0.05) process.exit(1);
