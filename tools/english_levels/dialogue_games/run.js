  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my13 = { w: "", pl: "", l: "", v: "" };
  function newRun() {
    function of(g, t) { return shuffle(D[g].filter(t)); }
    // speaker last, then speaker first
    R1 = of("G1", function (z) { return !z.f; }).slice(0, 3).concat(of("G1", function (z) { return z.f; }).slice(0, 3));
    // calm sentences first, then the ones with ? or !
    var a = of("G2", function (z) { return z.p === "." && z.f; }).slice(0, 2), b = of("G2", function (z) { return z.p === "." && !z.f; }).slice(0, 2); R2 = [a[0], b[0], a[1], b[1]].concat(of("G2", function (z) { return z.p !== "." && z.f; }).slice(0, 1), of("G2", function (z) { return z.p !== "." && !z.f; }).slice(0, 1));
    function mk(m, at, n) { return of("G3", function (z) { return z.mk === m && (!at || z.at === at); }).slice(0, n); }
    var q = mk(",", "in", 2).concat(mk(",", "tag", 1)), r = mk("?", "", 2).concat(mk("!", "", 2), mk(".", "", 1)); R3 = q.slice(0, 1).concat(shuffle(q.slice(1).concat(r)));
    var one = {}; R4 = shuffle(D.G4).filter(function (z) { var k = z.err; if (one[k]) return false; one[k] = 1; return true; });
    my13 = { w: "", pl: "", l: "", v: "" };
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Catch the Voice", zh: "拉住声音：抱住说出来的话", n: 6, play: playG1 },
    { t: "Flip It!", zh: "句子翻跟头：改好标点和大小写", n: 6, play: playG2 },
    { t: "Mark Slingshot", zh: "表情弹弓：射出对的标点", n: 8, play: playG3 },
    { t: "Joke Theatre", zh: "笑话剧场：找出写错的地方", n: 6, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
