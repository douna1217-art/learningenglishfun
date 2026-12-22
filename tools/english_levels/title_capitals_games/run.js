  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4;
  function newRun() {
    var e = shuffle(D.G1.filter(function (z) { return !z.trap; })), sh = e.filter(function (z) { return z.ws.length < 5; }), lg = e.filter(function (z) { return z.ws.length > 4; });
    // short titles, then long ones, then is / my, then the little word at the very end
    R1 = sh.slice(0, 3).concat(lg.slice(0, 2), shuffle(D.G1.filter(function (z) { return z.trap === 1; })), D.G1.filter(function (z) { return z.trap === 2; }));
    var k = {}; R2 = []; shuffle(D.G2).forEach(function (z) { (k[z.k] = k[z.k] || []).push(z); });
    // one mistake of each kind, and two more
    R2 = [k.first[0], k.star[0], k.little[0], k.last[0], k.little[1], k.star[1]];
    var b = shuffle(D.G3.filter(function (z) { return z.big; })), s = shuffle(D.G3.filter(function (z) { return !z.big; })); R3 = shuffle(b.slice(0, 3).concat(s.slice(0, 3)));
    var q = shuffle(D.G4); R4 = q.filter(function (z) { return z.ws.length < 5; }).slice(0, 3).concat(q.filter(function (z) { return z.ws.length > 4; }).slice(0, 3)); while (R4.length < 6) R4.push(q.filter(function (z) { return R4.indexOf(z) < 0; })[0]);
    my11 = { h: "", p: "", t: "", m: "" };
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var my11 = { h: "", p: "", t: "", m: "" };
  var GAMES = [
    { t: "Light Up the Sign", zh: "点亮灯牌：该大写的点亮", n: 8, play: playG1 },
    { t: "Poster Detective", zh: "海报侦探：找出写错的词", n: 6, play: playG2 },
    { t: "Red Carpet", zh: "红毯还是帮手门：大写还是小写", n: 6, play: playG3 },
    { t: "Little Director", zh: "小导演：看电影，拼片名", n: 6, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
