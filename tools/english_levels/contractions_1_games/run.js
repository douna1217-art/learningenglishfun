  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }, mix = function (a) { return shuffle(a.slice()); };
    R1 = L("G1", ["im", "its", "were", "theyre"]); R2 = L("G2", ["hes", "shes", "youre", "theyre"]);
    R3 = L("G3", mix(["dad", "mom"]).concat(mix(["drum", "fri"]), ["mo"])); R4 = D.G4.slice(); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Chain Reaction", zh: "连锁机关：把对的字母弹出去", n: 4, play: playG1 },
    { t: "Piano Stairs", zh: "琴键楼梯：帮撇号跳到对的位置", n: 4, play: playG2 },
    { t: "Knock, Knock!", zh: "咚咚咚！门后是谁？", n: 5, play: playG3 },
    { t: "My Midnight Band", zh: "我的午夜乐队：自己组一支乐队", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });

