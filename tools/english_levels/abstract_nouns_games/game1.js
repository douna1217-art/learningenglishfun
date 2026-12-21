  /* ===================== Level 3 games: concrete and abstract nouns ===================== */
  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool ---------- */
  var R1, R2, R3, R4, SPOT = {};
  function spots(k, n) { var out = []; n = n || 3; while (out.length < k) { var s3 = shuffle([0, 1, 2, 3].slice(0, n)); if (out.length && s3[0] === out[out.length - 1]) s3.reverse(); out = out.concat(s3); } return out.slice(0, k); }
  function place(right, others, p) { var a = shuffle(others); a.splice(Math.min(p, a.length), 0, right); return a; }
  function pick1(pool, f) { var a = shuffle(pool.filter(f)); return a[0]; }
  function newRun() {
    // game 1: one person, place, animal and thing; two plain feelings, then two words made with ness / ship / hood.
    // Each pair is shuffled, so the same answer never comes three times in a row.
    var con = shuffle(["p", "l", "n", "t"]).map(function (g) { return pick1(D.G1, function (z) { return z.g === g; }); });
    var f = shuffle(D.G1.filter(function (z) { return z.g === "f"; })), x = shuffle(D.G1.filter(function (z) { return z.g === "x"; }));
    var ab = [f[0], f[1], x[0], x[1]];
    R1 = [];
    for (var i = 0; i < 4; i++) R1 = R1.concat(shuffle([con[i], ab[i]]));
    // game 2: three sentences with a plain feeling, then three with ness / ship / hood
    var f2 = shuffle(D.G2.filter(function (z) { return z.g === "f"; })), x2 = shuffle(D.G2.filter(function (z) { return z.g === "x"; }));
    function uniq(list) { var seen = {}, out = []; list.forEach(function (z) { if (!seen[z.ab] && out.length < 3) { seen[z.ab] = 1; out.push(z); } }); return out; }
    R2 = uniq(f2).concat(uniq(x2));
    // game 3: ness, a person word, ness, the other person word, then two words that end in y
    var n3 = shuffle(D.G3.filter(function (z) { return z.g === "n"; })), p3 = shuffle(D.G3.filter(function (z) { return z.g === "p"; })), y3 = shuffle(D.G3.filter(function (z) { return z.g === "y"; }));
    R3 = [n3[0], p3[0], n3[1], p3[1], y3[0], y3[1]];
    // game 4: a concrete noun, a feeling, ness / ship / hood, y to i; then the same four kinds again. No answer twice.
    var used4 = {}, pk4 = {};
    ["b", "a", "d", "c"].forEach(function (k) { pk4[k] = shuffle(D.G4.filter(function (z) { return z.k === k; })); });
    function next4(k) { var l = pk4[k]; for (var i = 0; i < l.length; i++) if (!used4[l[i].ans.toLowerCase()]) { used4[l[i].ans.toLowerCase()] = 1; return l.splice(i, 1)[0]; } }
    R4 = ["b", "a", "d", "c", "b", "a", "d", "c"].map(next4);
    CLOUDK = []; BOXK = []; JARK = []; MENUK = [];
  }
  // tests: pick the sentences of game 2
  window.__setR2 = function (ids) { R2 = ids.map(function (id) { return D.G2.filter(function (z) { return z.id === id; })[0]; }); };
  window.__setR3 = function (ids) { R3 = ids.map(function (id) { return D.G3.filter(function (z) { return z.id === id; })[0]; }); };
  window.__setR4 = function (ids) { R4 = ids.map(function (id) { return D.G4.filter(function (z) { return z.id === id; })[0]; }); };
  var GAMES = [
    { t: "Mo's Claw Machine", zh: "Mo 的抓娃娃机：具体名词还是抽象名词", n: 8, play: playG1 },
    { t: "Firefly Night", zh: "夜空抓萤火虫：在句子里找抽象名词", n: 6, play: playG2 },
    { t: "Word Smoothie Bar", zh: "单词奶昔吧：用 ness、ship、hood 变出抽象名词", n: 6, play: playG3 },
    { t: "Kim's Feelings Theater", zh: "Kim 的情绪小剧场：选出适合句子的词", n: 8, play: playG4 }
  ];
  // the start screen shows all four games of the level
  var HERO = [{ t: "Mo's Claw Machine" }, { t: "Firefly Night" }, { t: "Word Smoothie Bar" }, { t: "Kim's Feelings Theater" }];
  var BAG = [["balloon", "a balloon", "一个气球"], ["cake", "a cake", "一个蛋糕"], ["hat", "a party hat", "一顶派对帽"], ["gift", "a gift", "一个礼物"]];
