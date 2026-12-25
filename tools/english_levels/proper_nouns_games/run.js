  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Loudspeaker", zh: "大喇叭：叫对的人出来", n: 4, play: playG1 },
    { t: "T-shirt Cannon", zh: "T 恤大炮：装上对的字母", n: 4, play: playG2 },
    { t: "Catch the Blur", zh: "追黑影：选对跑道", n: 4, play: playG3 },
    { t: "My Funny Sports Day", zh: "我的搞笑运动会", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
