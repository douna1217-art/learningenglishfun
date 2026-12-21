  /* ===================== Level 6 games: subject-verb agreement ===================== */
  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool ---------- */
  var R1, R2, R3, R4;
  function byK(pool, k) { return shuffle(pool.filter(function (z) { return z.k === k; })); }
  function newRun() {
    // game 1: pronouns (s, no s, s or the other way round), nouns, then a name and "A and B". Four with s, four without.
    var a = byK(D.G1, "ps"), b = byK(D.G1, "pn"), c = byK(D.G1, "ns"), d = byK(D.G1, "nn");
    R1 = shuffle([a[0], b[0], b[1]]).concat(shuffle([c[0], d[0], c[1]])).concat(shuffle([byK(D.G1, "one")[0], byK(D.G1, "ab")[0]]));
    // game 2: am, is, are, are; then was, were, was, were with yesterday
    R2 = shuffle([byK(D.G2, "am")[0], byK(D.G2, "is")[0], byK(D.G2, "are")[0]]).concat([byK(D.G2, "are2")[0]]).concat(shuffle([byK(D.G2, "was")[0], byK(D.G2, "were")[0]])).concat(shuffle([byK(D.G2, "was2")[0], byK(D.G2, "were2")[0]]));
    // game 3: one / more than one noun, has / have, then she or he, and "A and B"
    R3 = shuffle([byK(D.G3, "s1")[0], byK(D.G3, "sn")[0]]).concat(shuffle([byK(D.G3, "has")[0], byK(D.G3, "have")[0]])).concat(shuffle([byK(D.G3, "pro1")[0], byK(D.G3, "ab")[0]]));
    // game 4: s or no s, be, has / have, was / were; then the same four again
    var p = { s: shuffle([byK(D.G4, "s")[0], byK(D.G4, "n")[0]]), b: byK(D.G4, "be"), w: byK(D.G4, "w") };
    var h1 = shuffle(D.G4.filter(function (z) { return z.ans === "has"; })), h2 = shuffle(D.G4.filter(function (z) { return z.ans === "have"; })), hh = shuffle([h1[0], h2[0]]);
    R4 = [p.s[0], p.b[0], hh[0], p.w[0], p.s[1], p.b[1], hh[1], p.w[1]];
  }
  // tests: pick the questions of a game
  window.__setR = function (g, ids) { var l = ids.map(function (id) { return D["G" + g].filter(function (z) { return z.id === id; })[0]; }); if (g === 1) R1 = l; else if (g === 2) R2 = l; else if (g === 3) R3 = l; else R4 = l; };
  var GAMES = [
    { t: "Match Train", zh: "配对小火车：动词要不要加 s", n: 8, play: playG1 },
    { t: "Mo's Balloon Shop", zh: "Mo 的气球店：am、is、are 和 was、were", n: 8, play: playG2 },
    { t: "Count Garden", zh: "数一数花园：选出和动词相配的人或动物", n: 6, play: playG3 },
    { t: "Bolt's Matching Machine", zh: "Bolt 的配对机：混合练习", n: 8, play: playG4 }
  ];
  var HERO = [{ t: "Match Train" }, { t: "Mo's Balloon Shop" }, { t: "Count Garden" }, { t: "Bolt's Matching Machine" }];
  var BAG = [["horn", "a party horn", "一个派对喇叭"], ["balloon", "a balloon", "一个气球"], ["cake", "a cake", "一个蛋糕"], ["gift", "a gift", "一个礼物"]];
