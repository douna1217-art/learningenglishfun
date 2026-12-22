  /* ===================== Level 9 games: joining words ===================== */
  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool ---------- */
  var LV9 = /*LV*/1, R1, R2, R3, R4;
  function byK(pool, k) { return shuffle(pool.filter(function (z) { return z.k === k; })); }
  function newRun() {
    var two = function (p) { return function (k) { return byK(p, k).slice(0, 2); }; }, flat = function (l) { return l.reduce(function (a, b) { return a.concat(b); }, []); };
    // easy first: one of each word, then a second one of each word
    function rounds(p, ks) { var t = ks.map(two(p)); return shuffle(t.map(function (x) { return x[0]; })).concat(shuffle(t.filter(function (x) { return x[1]; }).map(function (x) { return x[1]; }))); }
    if (LV9 === 1) {
      R1 = rounds(D.G1, ["and", "but", "or", "so"]); R2 = rounds(D.G2, ["and", "but", "or", "so"]); R3 = [];
      R4 = shuffle(D.G4).slice(0, 6); return;
    }
    // level 2: because, when, if; two old words come back at the end of each game
    R1 = rounds(D.G1, ["because", "when", "if"]).concat(shuffle(byK(D.G1, "so").concat(byK(D.G1, "but"))));
    R2 = rounds(D.G2, ["because", "when", "if"]).concat(byK(D.G2, "so").slice(0, 1));
    var w = byK(D.G3, "whole"), h = byK(D.G3, "half"), hard = w.filter(function (z) { return z.id === "w4" || z.id === "w5"; }), easy = w.filter(function (z) { return z.id !== "w4" && z.id !== "w5"; });
    R3 = [easy[0], h[0]].concat(shuffle([easy[1], h[1]])).concat(shuffle([hard[0], h[2]]));
    // the band: both new and old words
    R4 = shuffle(["because", "when", "if"].map(function (k) { return byK(D.G4, k)[0]; }).concat(shuffle(D.G4.filter(function (z) { return z.tag === "c"; })).slice(0, 3)));
  }
  // tests: pick the questions of a game
  window.__setR = function (g, ids) { var l = ids.map(function (id) { return D["G" + g].filter(function (z) { return z.id === id; })[0]; }); if (g === 1) R1 = l; else if (g === 2) R2 = l; else if (g === 3) R3 = l; else R4 = l; };
  var GAMES = [
    { t: "Wobbly Bridge", zh: "摇摇桥：选出正确的连词", n: 8, play: playG1 },
    { t: "Silly Story Machine", zh: "搞笑故事机：选出合理的结尾", n: LV9 === 1 ? 8 : 7, play: playG2 },
    { t: "Captain Frog", zh: "青蛙船长：能不能单独成句", n: 6, play: playG3 },
    { t: "Island Band", zh: "小岛乐队：混合练习", n: 6, play: playG4 }
  ].filter(function (g) { return LV9 === 2 || g.play !== playG3; });
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
  var BAG = [["horn", "a party horn", "一个派对喇叭"], ["balloon", "a balloon", "一个气球"], ["gift", "a gift", "一个礼物"], ["cake", "a cake", "一个蛋糕"]].slice(LV9 === 1 ? 1 : 0);
