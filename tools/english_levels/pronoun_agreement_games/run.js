  /* ===================== Level 7 games: pronoun agreement ===================== */
  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool ---------- */
  var R1, R2, R3, R4;
  function byK(pool, k) { return shuffle(pool.filter(function (z) { return z.k === k; })); }
  function newRun() {
    var g = byK(D.G1, "girl"), b = byK(D.G1, "boy"), x = shuffle([g[1], b[1]])[0];
    // game 1: she and he, one and many, we, then a mix
    R1 = shuffle([g[0], b[0]]).concat(shuffle([byK(D.G1, "thing")[0], byK(D.G1, "many")[0]])).concat([byK(D.G1, "we")[0]]).concat(shuffle([byK(D.G1, "animal")[0], byK(D.G1, "two")[0], x]));
    // game 2: her, his, its, their, twice
    var o = ["her", "his", "its", "their"].map(function (k) { return byK(D.G2, k); }), last;
    R2 = shuffle(o.map(function (l) { return l[0]; })); last = R2[3].k;
    var two = shuffle(o.map(function (l) { return l[1]; })); if (two[0].k === last) two.push(two.shift()); R2 = R2.concat(two);
    // game 3: she, he, it, and they three times
    var t = byK(D.G3, "they");
    R3 = shuffle([byK(D.G3, "she")[0], byK(D.G3, "he")[0], t[0]]).concat(shuffle([byK(D.G3, "it")[0], t[1], t[2]]));
    // game 4: all six acts; three with a pronoun, three with an owner word
    var w = shuffle([0, 0, 0, 1, 1, 1]);
    R4 = shuffle(["a", "b", "c", "d", "e", "f"].map(function (k, i) { return D.G4.filter(function (z) { return z.k === k; })[w[i]]; }));
  }
  // tests: pick the questions of a game
  window.__setR = function (g, ids) { var l = ids.map(function (id) { return D["G" + g].filter(function (z) { return z.id === id; })[0]; }); if (g === 1) R1 = l; else if (g === 2) R2 = l; else if (g === 3) R3 = l; else R4 = l; };
  var GAMES = [
    { t: "Magic Hats", zh: "魔法帽：she、he、it、they、we", n: 8, play: playG1 },
    { t: "Bubble Rescue", zh: "泡泡营救：her、his、its、their", n: 8, play: playG2 },
    { t: "Flashlight Search", zh: "手电筒找人：听句子，找出是谁", n: 6, play: playG3 },
    { t: "The Big Show", zh: "大表演：混合练习", n: 6, play: playG4 }
  ];
  var HERO = [{ t: "Magic Hats" }, { t: "Bubble Rescue" }, { t: "Flashlight Search" }, { t: "The Big Show" }];
  var BAG = [["wand", "a magic wand", "一根魔术棒"], ["tophat", "a top hat", "一顶高礼帽"], ["torch", "a flashlight", "一个手电筒"], ["gstar", "a gold star", "一颗金星"]];
