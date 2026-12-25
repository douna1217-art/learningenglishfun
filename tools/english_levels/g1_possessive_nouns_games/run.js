  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Trampoline Catch", zh: "蹦床接东西：谁是主人？", n: 4, play: playG1 },
    { t: "Runaway Tails", zh: "尾巴大逃跑", n: 4, play: playG2 },
    { t: "Bubble Submarine", zh: "泡泡潜水艇", n: 4, play: playG3 },
    { t: "My Upside-Down Film", zh: "我的颠倒小电影", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
