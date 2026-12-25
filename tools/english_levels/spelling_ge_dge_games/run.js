  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }; R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Noodle Attack!", zh: "面条大作战：魔法飞来了", n: 4, play: playG1 },
    { t: "Moat Ride", zh: "护城河漂流：划进正确的桥洞", n: 5, play: playG2 },
    { t: "Castle Cannon", zh: "城堡大炮：拼写单词，搭高塔", n: 4, play: playG3 },
    { t: "My Silent Movie", zh: "我的无声电影：你来当导演", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });

