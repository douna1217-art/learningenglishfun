  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }; R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Harbor Rush", zh: "港口大调度：抛锚还是挂钩", n: 4, play: playG1 },
    { t: "Crazy Soup", zh: "疯狂汤锅：按顺序捞字母", n: 5, play: playG2 },
    { t: "Fog Submarine", zh: "雾中潜艇：找宝物，开宝箱", n: 4, play: playG3 },
    { t: "My Toy Parade", zh: "我的玩具大游行", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
