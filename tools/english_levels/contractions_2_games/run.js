  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }; R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = L("G3", ["fish"].concat(shuffle(["turtle", "ducks"]), ["bunny"])); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Frog Crossing", zh: "青蛙过河：点一点要去掉的字母", n: 4, play: playG1 },
    { t: "Save Dad!", zh: "救救爸爸：牌子说得对吗？", n: 5, play: playG2 },
    { t: "Magic Beanstalk", zh: "魔法豆藤：打开对的水管", n: 4, play: playG3 },
    { t: "My Funny Garden", zh: "我的搞笑花园：自己定规则", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });

