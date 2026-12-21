/* English Skills 英语专项练习 (sight words, grammar, vocabulary, reading skills): one place for the English practice beyond the books.
   Pick a grade (K–6), then one of four parts:
     🔤 Sight Words 高频词 (K–3 only: the sight-word lessons the site already has, opened as before)
     🌱 Vocabulary 词汇   🏭 Grammar 语法   🔍 Reading Skills 阅读理解
   A part is split into units (workshops) and levels, by the California Common Core standards. A level that is ready opens in the
   reader frame like the math games; the others show "Coming soon". The recommended next level gets a yellow ring.
   Stars per level come from the level's page, kept in localStorage "lef_skills_v1" = {lv: {id: {best, plays, last, seen, ...}}}.
   The home page button shows the sight-words count (K–3) or the English Skills stars (4–6).
   EnglishSkills.open(), .home(), .refresh(), .stars(), .levels(), .catalog
   Written for old Android WebViews: no optional chaining, no spread, no Object.assign. */
(function (root) {
  "use strict";
  var doc = root.document;
  var GRADES = ["Kindergarten", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6"];
  var SHORT = { Kindergarten: "K", "Grade 1": "1", "Grade 2": "2", "Grade 3": "3", "Grade 4": "4", "Grade 5": "5", "Grade 6": "6" };
  var PARTS = [
    { id: "sight", e: "🔤", en: "Sight Words", zh: "高频词", c: ["#BBAAFF", "#6C4BD8"], upTo: 3 },
    { id: "vocab", e: "🌱", en: "Vocabulary", zh: "词汇", c: ["#B6EBC8", "#1F8F55"] },
    { id: "grammar", e: "🏭", en: "Grammar", zh: "语法", c: ["#FFD3B0", "#D9621A"] },
    { id: "reading", e: "🔍", en: "Reading Skills", zh: "阅读理解", c: ["#BFE0FF", "#2F6FD6"] },
  ];
  // [unit name, 中文, [[level id, name, 中文, file or null], ...]]
  var CATALOG = {
    "Grade 3": {
      grammar: [
        ["Parts of Speech", "词性", [["g3-parts-of-speech", "Nouns, verbs, adjectives & more", "名词、代词、动词、形容词、副词", "english/g3-parts-of-speech.html"]]],
        ["Nouns", "名词", [["g3-plurals", "Plurals", "名词的规则复数和不规则复数", "english/g3-plurals.html"], ["g3-abstract-nouns", "Abstract nouns", "抽象名词", null]]],
        ["Verbs", "动词", [["g3-irregular-verbs", "Regular & irregular verbs", "规则和不规则动词", "english/g3-irregular-verbs.html"], ["g3-verb-tenses", "Past, present & future", "一般过去时、一般现在时、一般将来时", "english/g3-verb-tenses.html"]]],
        ["Agreement", "一致关系", [["g3-agreement", "Subject–verb & pronoun agreement", "主谓一致和代词一致", null]]],
        ["Comparatives & superlatives", "比较级和最高级", [["g3-comparatives", "Comparing words", "比较级和最高级", "english/g3-comparatives.html"]]],
        ["Sentences", "句子结构", [["g3-conjunctions", "Joining words", "并列连词和从属连词", null], ["g3-sentence-types", "Simple, compound & complex sentences", "简单句、并列句、复合句", null]]],
        ["Capitals, punctuation & spelling", "大写、标点和拼写", [["g3-title-capitals", "Capital letters in titles", "标题的大写规则", null], ["g3-address-commas", "Commas in addresses", "地址中的逗号", null],
          ["g3-dialogue", "Commas & quotation marks in dialogue", "对话中的逗号和引号", null], ["g3-possessives", "Possessives", "名词所有格", null], ["g3-suffix-spelling", "Spelling with suffixes", "加后缀的拼写规则", null]]],
      ],
    },
  };
  var st = { grade: null, part: null };
  // one colour pair per unit card (light header, strong edge) and an icon per workshop
  var UCOL = [["#E9E1FF", "#6C4BD8"], ["#DFF5E7", "#1F8F55"], ["#FFE9D6", "#D9621A"], ["#DDEBFF", "#2F6FD6"], ["#FFF1C7", "#B07A00"], ["#FFE0EA", "#C23A6B"], ["#DDF4F6", "#12808A"]];
  var UICON = { "Parts of Speech": "🧩", Nouns: "📦", Verbs: "🏃", Agreement: "🤝", "Comparatives & superlatives": "⚖️", Sentences: "🔗", "Capitals, punctuation & spelling": "✏️" };

  function $(id) { return doc.getElementById(id); }
  function readJ(k, d) { try { var v = JSON.parse(root.localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function writeJ(k, v) { try { root.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function gradeNum(g) { return g === "Kindergarten" ? 0 : parseInt(String(g).replace(/\D/g, ""), 10) || 0; }
  // the grade to show: the last one picked here, else the reading-level test's grade, else Grade 3 (where the first levels are)
  function myGrade() {
    var g = readJ("lef_skills_grade", null);
    if (GRADES.indexOf(g) >= 0) return g;
    var P = readJ("les_placement_v1", null);
    if (P && GRADES.indexOf(P.primaryGrade) >= 0) return P.primaryGrade;
    return "Grade 3";
  }
  function levelData(id) { var S = readJ("lef_skills_v1", {}); return (S && S.lv && S.lv[id]) || null; }
  // every level of a grade's part, in order, with its unit
  function levels(grade, part) {
    var out = [], units = (CATALOG[grade] && CATALOG[grade][part]) || [];
    units.forEach(function (u, ui) {
      u[2].forEach(function (l) { out.push({ id: l[0], en: l[1], zh: l[2], file: l[3], unit: ui, n: out.length + 1 }); });
    });
    return out;
  }
  function bestOf(id) { var d = levelData(id); return d && d.best ? d.best : 0; }
  function stars() {
    var S = readJ("lef_skills_v1", {}), n = 0;
    if (S && S.lv) Object.keys(S.lv).forEach(function (k) { n += +(S.lv[k] && S.lv[k].best) || 0; });
    return n;
  }
  // the level to suggest: the first ready one never finished, else the first ready one without 3 stars
  function nextLevel(list) {
    var ready = list.filter(function (l) { return l.file; }), i;
    for (i = 0; i < ready.length; i++) if (!bestOf(ready[i].id)) return ready[i].id;
    for (i = 0; i < ready.length; i++) if (bestOf(ready[i].id) < 3) return ready[i].id;
    return null;
  }
  function starRow(n, size) {
    var h = "";
    for (var i = 0; i < 3; i++) h += '<span style="color:' + (i < n ? "#FFB300" : "#D5DEEA") + ";font-size:" + (size || 18) + 'px">★</span>';
    return '<span aria-label="' + n + ' of 3 stars" style="letter-spacing:1px">' + h + "</span>";
  }

  /* ---- the page ---- */
  function css() {
    if ($("skStyle")) return;
    var s = doc.createElement("style");
    s.id = "skStyle";
    s.textContent =
      "#viewSkills{background:#F4FAFF;min-height:100vh;color:#1E2A4A}" +
      "#viewSkills .skw{max-width:1100px;margin:0 auto;padding:16px max(16px,env(safe-area-inset-left,0px)) 60px}" +
      "#viewSkills .skt{display:flex;align-items:center;gap:12px;padding:4px 0 14px;flex-wrap:wrap}" +
      "#viewSkills .skt h2{margin:0;flex:1;min-width:0;font-family:Fredoka,ui-rounded,'Trebuchet MS',Arial,sans-serif;font-size:30px;line-height:1.1}" +
      "#viewSkills .skt h2 small{display:block;font-family:Nunito,sans-serif;font-size:15px;color:#4A5878;font-weight:800;margin-top:2px}" +
      "#viewSkills .skpet{width:56px;height:56px;flex:none;display:flex;align-items:center;justify-content:center}#viewSkills .skpet:empty{display:none}" +
      "#viewSkills .skg{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px}" +
      "#viewSkills .skg button{border:3px solid #C9D7E8;background:#fff;border-radius:999px;min-width:52px;padding:7px 14px;font:inherit;font-weight:900;font-size:16px;color:#1E2A4A;cursor:pointer}" +
      "#viewSkills .skg button.on{background:#1E2A4A;border-color:#1E2A4A;color:#fff}" +
      "#viewSkills .skparts{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px}" +
      "#viewSkills .skp{position:relative;text-align:left;border:0;border-radius:26px;padding:20px 20px 18px;font:inherit;color:#1E2A4A;cursor:pointer;min-height:170px;display:flex;flex-direction:column;gap:6px}" +
      "#viewSkills .skp .e{font-size:44px;line-height:1}#viewSkills .skp b{font-family:Fredoka,ui-rounded,sans-serif;font-size:26px;line-height:1.1}" +
      "#viewSkills .skp .z{font-weight:800;font-size:16px}#viewSkills .skp .s{font-weight:800;font-size:14px;color:#33415F;margin-top:auto}" +
      "#viewSkills .skp .soon,#viewSkills .lvt .soon{display:inline-block;background:#fff;color:#4A5878;border-radius:999px;padding:3px 10px;font-weight:900;font-size:13px}" +
      "#viewSkills .skp.off{cursor:default}" +
      "#viewSkills .skhead{border-radius:30px;padding:22px 26px;color:#fff;margin-bottom:22px}" +
      "#viewSkills .skhead b{display:block;font-family:Fredoka,ui-rounded,sans-serif;font-size:30px;line-height:1.1}#viewSkills .skhead span{font-weight:800;font-size:16px}" +
      "#viewSkills .skus{display:grid;grid-template-columns:repeat(auto-fill,minmax(440px,1fr));gap:22px;align-items:stretch}" +
      "#viewSkills .sku{margin:0;background:#fff;border:3px solid;border-radius:24px;overflow:hidden}" +
      "#viewSkills .sku h3{margin:0;display:flex;align-items:center;gap:12px;padding:12px 16px;font-family:Fredoka,ui-rounded,sans-serif;font-size:21px;line-height:1.15}" +
      "#viewSkills .sku .ui{width:44px;height:44px;flex:none;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px}" +
      "#viewSkills .sku .ut{display:flex;flex-direction:column;min-width:0}#viewSkills .sku .un{font-family:Nunito,sans-serif;font-size:13px;font-weight:900;letter-spacing:.5px;text-transform:uppercase}" +
      "#viewSkills .sku h3 small{font-family:Nunito,sans-serif;font-size:14px;color:#4A5878;font-weight:800}" +
      "#viewSkills .lvs{display:flex;flex-direction:column;gap:10px;padding:14px}" +
      "#viewSkills .sku.wide{grid-column:1/-1}#viewSkills .sku.wide .lvs{display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr))}" +
      "#viewSkills .lvt{position:relative;text-align:left;border:3px solid #C9D7E8;background:#fff;border-radius:18px;padding:12px 14px;font:inherit;color:#1E2A4A;cursor:pointer;display:flex;align-items:center;gap:12px;box-shadow:0 4px 0 #C9D7E8;min-height:72px}" +
      "#viewSkills .lvt .n{width:38px;height:38px;flex:none;border-radius:50%;background:#DCE4EF;color:#6B7A96;display:flex;align-items:center;justify-content:center;font-family:Fredoka,ui-rounded,sans-serif;font-weight:700;font-size:18px}" +
      "#viewSkills .lvt .lt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#viewSkills .lvt b{font-size:17px;line-height:1.2}#viewSkills .lvt .z{font-weight:800;font-size:13px;color:#4A5878}" +
      "#viewSkills .lvt .lr{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px}" +
      "#viewSkills .lvt.off{background:#F3F6FA;border-color:#E3E9F2;box-shadow:none;cursor:default}#viewSkills .lvt.off b{color:#6B7A96}#viewSkills .lvt .soon{background:#E3E9F2}" +
      "#viewSkills .lvt.next{border-color:#FFC928;background:#FFFBEA;box-shadow:0 4px 0 #E0B400,0 0 0 4px #FFE58A}" +
      "#viewSkills .lvt .tip{background:#FFC928;color:#1E2A4A;border-radius:999px;padding:2px 10px;font-weight:900;font-size:12px;white-space:nowrap}" +
      "#viewSkills .skmsg{background:#fff;border-radius:20px;padding:18px 20px;font-weight:800;color:#4A5878;box-shadow:0 4px 0 #C9D7E8}" +
      "@media(max-width:640px){#viewSkills .skt h2{font-size:24px}#viewSkills .skparts{grid-template-columns:1fr 1fr;gap:12px}#viewSkills .skp{min-height:150px;padding:16px 14px;border-radius:22px}" +
      "#viewSkills .skp .e{font-size:34px}#viewSkills .skp b{font-size:20px}#viewSkills .skp .z{font-size:14px}#viewSkills .skp .s{font-size:12px}#viewSkills .skhead b{font-size:21px}#viewSkills .skhead{padding:16px 18px;border-radius:24px}#viewSkills .skus{grid-template-columns:1fr;gap:16px}#viewSkills .sku.wide .lvs{display:flex}#viewSkills .lvt{flex-wrap:wrap}#viewSkills .lvt .lt{flex:1 1 calc(100% - 44px)}#viewSkills .lvt .lr{width:100%;flex-direction:row;align-items:center;padding-left:42px}#viewSkills .lvs{padding:10px;gap:8px}#viewSkills .lvt{padding:10px;gap:10px;border-radius:16px;min-height:64px}#viewSkills .lvt .n{width:32px;height:32px;font-size:16px}#viewSkills .lvt b{font-size:15px}#viewSkills .lvt .z{font-size:12px}#viewSkills .lvt .soon{font-size:11px;padding:2px 8px}#viewSkills .sku h3{font-size:18px;padding:10px 12px}#viewSkills .sku .ui{width:38px;height:38px;font-size:20px}}";
    doc.head.appendChild(s);
  }
  function view() {
    var v = $("viewSkills");
    if (!v) {
      v = doc.createElement("div");
      v.id = "viewSkills";
      v.style.display = "none";
      var after = $("viewPets") || $("viewShelf");
      if (after && after.parentNode) after.parentNode.insertBefore(v, after.nextSibling);
      else doc.body.appendChild(v);
      v.addEventListener("click", onClick);
    }
    return v;
  }
  function petHtml() {
    try {
      var b = root.__petBridge && root.__petBridge.pet(), p = b;
      if (p && typeof root.petSvg === "function") return root.petSvg(p.type, "happy", p.eq || {}, "icon", "width:56px;height:56px;display:block");
    } catch (e) {}
    return "";
  }
  function sightLine() {
    var c = readJ("lef_sw_badge", null);
    return c && c.t ? "Words learned 已学会 " + esc(c.t) : "Learn the words you see most 学最常见的词";
  }
  function partLine(part) {
    var list = levels(st.grade, part.id), ready = list.filter(function (l) { return l.file; }), got = 0;
    if (!ready.length) return null;
    list.forEach(function (l) { got += bestOf(l.id); });
    return ready.length + " / " + list.length + " levels ready 已开放 · " + got + " ★";
  }
  function render() {
    css();
    var v = view(), h;
    h = '<div class="skw"><div class="skt"><span class="skpet">' + petHtml() + '</span>' +
      '<button class="rules-btn" data-sk="back">&larr; Back <span style="font-weight:700">返回</span></button></div><div class="skt">';
    if (!st.part) {
      h += "<h2>English Skills 英语专项练习<small>Sight Words · Grammar · Vocabulary · Reading</small></h2></div>";
      h += '<div class="skg" role="tablist" aria-label="Grade 年级">' + GRADES.map(function (g) {
        return '<button role="tab" data-sk="grade" data-g="' + g + '" class="' + (g === st.grade ? "on" : "") + '" aria-selected="' + (g === st.grade) + '">' + (g === "Kindergarten" ? "K" : "Grade " + SHORT[g]) + "</button>";
      }).join("") + "</div>";
      h += '<div class="skparts">';
      PARTS.forEach(function (p) {
        if (p.upTo !== undefined && gradeNum(st.grade) > p.upTo) return;
        var line = p.id === "sight" ? sightLine() : partLine(p), off = p.id !== "sight" && !line;
        h += '<button class="skp' + (off ? " off" : "") + '" data-sk="part" data-p="' + p.id + '" style="background:' + p.c[0] + ";box-shadow:0 7px 0 " + p.c[1] + '">' +
          '<span class="e">' + p.e + "</span><b>" + p.en + '</b><span class="z" style="color:' + p.c[1] + '">' + p.zh + (p.sub ? " · " + p.sub.split(" ").pop() : "") + "</span>" +
          '<span class="s">' + (off ? '<span class="soon">Coming soon 即将开放</span>' : line) + "</span></button>";
      });
      h += "</div>";
    } else {
      var P = PARTS.filter(function (p) { return p.id === st.part; })[0], units = CATALOG[st.grade][st.part], list = levels(st.grade, st.part), nx = nextLevel(list), n = 0;
      h += "<h2>" + P.en + " " + P.zh + "<small>" + st.grade + "</small></h2></div>";
      h += '<div class="skhead" style="background:' + P.c[1] + '"><b>' + P.e + " " + st.grade + " " + P.en + " · " + P.zh + "</b><span>Pick a level. Each one starts with a short lesson, then four games. 选一关：先看小动画，再玩四个小游戏。</span></div>";
      h += '<div class="skus">';
      units.forEach(function (u, ui) {
        var c = UCOL[ui % UCOL.length], icon = UICON[u[0]] || "⭐";
        h += '<section class="sku' + (units.length % 2 && ui === units.length - 1 ? " wide" : "") + '" style="border-color:' + c[1] + ";box-shadow:0 6px 0 " + c[1] + '"><h3 style="background:' + c[0] + '">' +
          '<span class="ui" style="background:' + c[1] + '">' + icon + '</span><span class="ut"><span class="un" style="color:' + c[1] + '">Unit ' + (ui + 1) + "</span>" + u[0] + "<small>" + u[1] + '</small></span></h3><div class="lvs">';
        u[2].forEach(function (l) {
          n++;
          var ready = !!l[3], best = bestOf(l[0]), isNext = l[0] === nx;
          h += '<button class="lvt' + (ready ? "" : " off") + (isNext ? " next" : "") + '" data-sk="level" data-id="' + l[0] + '">' +
            '<span class="n" style="' + (ready ? "background:" + c[1] + ";color:#fff" : "") + '">' + n + '</span><span class="lt"><b>' + esc(l[1]) + '</b><span class="z">' + esc(l[2]) + "</span></span>" +
            '<span class="lr">' + (isNext ? '<span class="tip">Next 下一关</span>' : "") + (ready ? starRow(best, 20) : '<span class="soon">Coming soon 即将开放</span>') + "</span></button>";
        });
        h += "</div></section>";
      });
      h += "</div>";
    }
    h += "</div>";
    v.innerHTML = h;
  }
  function onClick(e) {
    var b = e.target.closest ? e.target.closest("[data-sk]") : null;
    if (!b) return;
    var k = b.getAttribute("data-sk");
    if (k === "back") { if (st.part) { st.part = null; render(); root.scrollTo(0, 0); } else home(); return; }
    if (k === "grade") { st.grade = b.getAttribute("data-g"); writeJ("lef_skills_grade", st.grade); render(); return; }
    if (k === "part") {
      var p = b.getAttribute("data-p");
      if (p === "sight") { if (root.SightWords) root.SightWords.open(); return; }
      if (b.classList.contains("off")) { say("Coming soon! 即将开放！"); return; }
      st.part = p; render(); root.scrollTo(0, 0); return;
    }
    if (k === "level") {
      var id = b.getAttribute("data-id"), l = levels(st.grade, st.part).filter(function (x) { return x.id === id; })[0];
      if (!l || !l.file) { say("Coming soon! 即将开放！"); return; }
      if (typeof root.openGame === "function") root.openGame({ id: "en-" + l.id, name: l.en + " · " + l.zh, file: l.file });
      else root.location.href = l.file;
    }
  }
  function say(t) {
    var el = $("toast");
    if (!el) return;
    el.innerHTML = '<div class="tt">' + esc(t) + "</div>";
    el.classList.add("on");
    clearTimeout(el._h);
    el._h = setTimeout(function () { el.classList.remove("on"); }, 1800);
  }
  var VIEWS = ["viewHome", "viewShelf", "viewPets"];
  function open(part) {
    try { if (root.PetLife) root.PetLife.stop(); } catch (e) {}
    VIEWS.forEach(function (id) { var x = $(id); if (x) x.style.display = "none"; });
    st.grade = st.grade || myGrade();
    st.part = part && CATALOG[st.grade] && CATALOG[st.grade][part] ? part : null;
    render();
    view().style.display = "block";
    root.scrollTo(0, 0);
    if (root.__trackEvent) root.__trackEvent("skills_open", { grade: st.grade });
  }
  function home() {
    if (typeof root.openHome === "function") root.openHome();
    else { view().style.display = "none"; var hm = $("viewHome"); if (hm) hm.style.display = "block"; }
    refreshButton();
  }
  // the home page button: the sight-words count for K–3 (sightwords.js keeps #swBadge up to date), the English Skills stars for 4–6
  function refreshButton() {
    var sw = $("swBadge"), sk = $("skBadge"), big = gradeNum(myGrade()) >= 4;
    if (sw) sw.style.display = big ? "none" : "";
    if (sk) { var n = stars(); sk.style.display = big ? "" : "none"; sk.textContent = "★ " + n; }
  }
  function refresh() {
    refreshButton();
    var v = $("viewSkills");
    if (v && v.style.display === "block") render();
  }
  // the parent report: each level played, its best stars, and what went wrong in the last run
  var TAGS = {
    er: "Two things: -er + than 两者比较：-er + than",
    est: "Three or more: the + -est 三者以上：the + -est",
    spell: "Spelling changes (bigger, happier) 拼写变化（双写、y 变 i）",
    more: "Long words: more / most 长单词用 more / most",
    irr: "good–better–best, bad–worse–worst 特殊变化",
    check: "Seeing that a sentence is already right 判断句子没有错",
    noun: "Nouns: people, places, things 名词：人、地方、东西",
    verb: "Verbs: action words 动词：表示动作",
    adj: "Adjectives: describe a noun 形容词：描述名词",
    pron: "Pronouns: I, you, he, she, it, we, they 代词",
    adv: "Adverbs: how, when, where 副词：怎样、何时、何地",
    two: "One word, two jobs (I jump / a jump) 一词两用",
    s: "Plurals: just add s (cat → cats) 复数：直接加 s",
    es: "Plurals: add es after s, x, ch, sh (box → boxes) 复数：加 es",
    y: "Plurals: words ending in y (baby → babies, toy → toys) 复数：以 y 结尾的词",
    f: "Plurals: f / fe → ves (leaf → leaves) 复数：f / fe 变 ves",
    sp: "Special plurals (mouse → mice, sheep → sheep) 特殊复数",
    "pt-ed": "Past tense: just add ed (walk → walked) 过去式：直接加 ed",
    "pt-d": "Past tense: ends in e, add d (bake → baked) 过去式：以 e 结尾加 d",
    "pt-y": "Past tense: words ending in y (cry → cried, play → played) 过去式：以 y 结尾的词",
    "pt-new": "Irregular: a new word (go → went) 不规则：变成新词",
    "pt-a": "Irregular: vowel → a (sit → sat) 不规则：元音变 a",
    "pt-ew": "Irregular: -ew (fly → flew) 不规则：变成 -ew",
    "pt-ought": "Irregular: -ought / -aught (think → thought) 不规则：-ought / -aught",
    "pt-same": "Irregular: no change (cut → cut) 不规则：不变",
    "t-y": "Past: yesterday, Kim walked 一般过去时",
    "t-t": "Present: every day, Kim walks (he / she / it + s) 一般现在时",
    "t-f": "Future: tomorrow, Kim will walk 一般将来时",
  };
  function nameOf(id) {
    var out = null;
    Object.keys(CATALOG).forEach(function (g) { Object.keys(CATALOG[g]).forEach(function (p) { levels(g, p).forEach(function (l) { if (l.id === id) out = l; }); }); });
    return out;
  }
  function report(data) {
    var lv = data && data.lv ? data.lv : null, ids = lv ? Object.keys(lv).filter(function (k) { return lv[k] && lv[k].plays; }) : [];
    if (!ids.length) return "";
    var h = '<span class="ac-lab">English Skills 英语专项练习</span>';
    ids.forEach(function (id) {
      var L = lv[id], n = nameOf(id), weak = Object.keys(L.lastMiss || {}).filter(function (t) { return L.lastMiss[t] > 0 && TAGS[t]; });
      h += '<div style="padding:6px 0;border-bottom:1px solid #EEF2F7"><div style="display:flex;justify-content:space-between;gap:10px;font-size:13px"><b>' + esc(n ? n.en + " " + n.zh : id) + "</b><span>" + starRow(L.best || 0, 15) + "</span></div>" +
        '<small style="font-size:12px;color:#4A5878;font-weight:700">Played ' + L.plays + " time" + (L.plays > 1 ? "s" : "") + " · 玩了 " + L.plays + " 次" + (L.lastStars ? " · last time 上次 " + L.lastStars + " ★" : "") + "</small>" +
        (weak.length ? '<div style="margin-top:4px">' + weak.map(function (t) { return '<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 9px;border-radius:99px;background:#FFE3DE;font-weight:800;font-size:12px">' + esc(TAGS[t]) + "</span>"; }).join("") + "</div>" : "") + "</div>";
    });
    return h + '<small style="display:block;margin-top:4px;font-size:12px;color:#4A5878;font-weight:700">Pink tags: what was missed last time. 粉色标签：上次答错的知识点。</small>';
  }
  root.EnglishSkills = { report: report, open: open, home: home, refresh: refresh, stars: stars, levels: levels, catalog: CATALOG, myGrade: myGrade };
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", refreshButton); else refreshButton();
})(window);
