  /* ===================== Level 9 games: joining words ===================== */
  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool ---------- */
  var R1, R2, R3, R4;
  function byK(pool, k) { return shuffle(pool.filter(function (z) { return z.k === k; })); }
  function newRun() {
    var W4 = ["and", "but", "or", "so"], S3 = ["because", "when", "if"], one = function (p) { return function (k) { return byK(p, k)[0]; }; };
    // game 1: and, but, or, so first; then because, when, if; then one more so or because
    R1 = shuffle(W4.map(one(D.G1))).concat(shuffle(S3.map(one(D.G1))));
    var x = shuffle(["so", "because"])[0], have = R1.filter(function (z) { return z.k === x; })[0]; R1.push(byK(D.G1, x).filter(function (z) { return z !== have; })[0]);
    // game 2: all seven words, and a second one of so, but or because
    R2 = shuffle(["so", "and", "or", "but"].map(one(D.G2))).concat(shuffle(S3.map(one(D.G2))));
    x = shuffle(["so", "but", "because"])[0]; have = R2.filter(function (z) { return z.k === x; })[0]; R2.push(byK(D.G2, x).filter(function (z) { return z !== have; })[0]);
    // game 3: three that can stand alone and three that can not
    var w = byK(D.G3, "whole"), h = byK(D.G3, "half"), hard = w.filter(function (z) { return z.id === "w4" || z.id === "w5"; }), easy = w.filter(function (z) { return z.id !== "w4" && z.id !== "w5"; });
    R3 = [easy[0], h[0]].concat(shuffle([easy[1], h[1]])).concat(shuffle([hard[0], h[2]]));
    // game 4: six of the seven words, all mixed
    R4 = shuffle(D.G4).slice(0, 6);
  }
  // tests: pick the questions of a game
  window.__setR = function (g, ids) { var l = ids.map(function (id) { return D["G" + g].filter(function (z) { return z.id === id; })[0]; }); if (g === 1) R1 = l; else if (g === 2) R2 = l; else if (g === 3) R3 = l; else R4 = l; };
  var GAMES = [
    { t: "Wobbly Bridge", zh: "摇摇桥：选出正确的连词", n: 8, play: playG1 },
    { t: "Silly Story Machine", zh: "搞笑故事机：选出合理的结尾", n: 8, play: playG2 },
    { t: "Captain Frog", zh: "青蛙船长：能不能单独成句", n: 6, play: playG3 },
    { t: "Island Band", zh: "小岛乐队：混合练习", n: 6, play: playG4 }
  ];
  var HERO = [{ t: "Wobbly Bridge" }, { t: "Silly Story Machine" }, { t: "Captain Frog" }, { t: "Island Band" }];
  var BAG = [["horn", "a party horn", "一个派对喇叭"], ["balloon", "a balloon", "一个气球"], ["gift", "a gift", "一个礼物"], ["cake", "a cake", "一个蛋糕"]];
