  /* ---------- extra drawings of the games: raft, arches, fish, cannon, tower, film, footprints. Names end in 36g ---------- */
  var KL36g = ["#5B6B86", "#1E2A4A", "#FFFFFF"], NAMEY36g = { queen: "the queen", knight: "the Big Knight", cook: "the cook" };
  // a word on a white card. Until the vowel is solved it has no colour of its own (the colour would tell the answer). o.v: the vowel is there, o.e: the ending is there
  function word36g(w, o) {
    o = o || {}; if (o.v && o.e) return wrd36(w, { fs: o.fs || 48, sign: o.sign }).h;
    var q = W36[w], fs = o.fs || 48, wb = wd20(q[0], fs) - fs * 0.03, wv = o.v ? wd20(q[1], fs) - fs * 0.03 : fs * 0.72, we = fs * 1.35, tw = wb + wv + we, x = -tw / 2, bx = function (a, b) { return R30(a + 3, -fs * 0.42, b - 5, fs * 0.84, 7, "#F1F4FA", "#8A93B0", 3); };
    return R30(-tw / 2 - 18, -fs * 0.8, tw + 36, fs * 1.6, 13, "#fff", "#5B6B86", 4) + tt9(q[0], x + wb / 2, fs * 0.34, fs, KL36g[1], 800) + (o.v ? tt9(q[1], x + wb + wv / 2, fs * 0.34, fs, KL36g[1], 800) : bx(x + wb, wv)) + bx(x + wb + wv, we);
  }
  // the vowel in plain ink: before the child has picked, no colour tells short or long
  function plain36g(h) { return ["s", "l"].reduce(function (a, k) { return a.split(K36[k][0]).join("#5B6B86").split(K36[k][1]).join("#1E2A4A").split(K36[k][2]).join("#FFFFFF"); }, h); }
  // a sentence with the word in it: s = "Pip dances on the #."; done: the word is whole, else sta☐
  function sen36g(s, w, done, x, y, fs, max) {
    var P = s.split(" "), q = W36[w], i, W, tw, h = "", ps = P.map(function (t) { var k = t.indexOf("#"); return k < 0 ? [t] : [q[0] + q[1], t.slice(k + 1), 1]; });
    function wid(p, f) { return p[2] ? (done ? wrd36(w, { fs: f, bg: false }).w : wd20(p[0], f) + f * 1.02) + (p[1] ? wd20(p[1], f) : 0) : wd20(p[0], f); }
    do { W = ps.map(function (p) { return wid(p, fs); }); tw = W.reduce(function (a, b) { return a + b; }, 0) + (P.length - 1) * fs * 0.3; fs -= 0.5; } while (tw > max - 40); fs += 0.5;
    i = -tw / 2; ps.forEach(function (p, n) {
      if (!p[2]) h += tt9(p[0], i + W[n] / 2, fs * 0.34, fs, "#1E2A4A", 800);
      else { var ww = W[n] - (p[1] ? wd20(p[1], fs) : 0); if (done) h += R30(i - 5, -fs * 0.68, ww + 9, fs * 1.36, 8, "#FFF6D6", "#C99A1E", 3) + gAt(i + ww / 2, 0, 1, wrd36(w, { fs: fs, bg: false }).h); else { var a = wd20(p[0], fs); h += tt9(p[0], i + a / 2, fs * 0.34, fs, "#1E2A4A", 800) + R30(i + a + 2, -fs * 0.44, fs * 0.94, fs * 0.88, 6, "#F1F4FA", "#8A93B0", 3); } if (p[1]) h += tt9(p[1], i + ww + wd20(p[1], fs) / 2 + (done ? 5 : 0), fs * 0.34, fs, "#1E2A4A", 800); }
      i += W[n] + fs * 0.3; });
    return gAt(x, y, 1, R30(-tw / 2 - 20, -fs * 0.95, tw + 40, fs * 1.9, 13, "#fff", "#5B6B86", 4) + h);
  }
  function let36g(c) { return '<path d="M-10 -8 V-3 H-18 M10 -8 V-3 H18"' + s19("#1E2A4A", 7) + ' fill="none"/>' + R30(-24, -66, 48, 58, 12, "#fff", "#5B6B86", 5) + tt9(c, 0, -26, 40, "#1E2A4A", 800); }
  function btn36g(id, h) { return '<g id="' + id + '" class="tapc"><g id="' + id + 'b">' + h + "</g></g>"; }
  function ribs36g(c, k, L) { function p(q, w, col) { return '<path d="' + q + '" fill="none"' + s19(col, w) + "/>"; } return L.map(function (q) { return p(q, 21, k) + p(q, 13, c); }).join(""); }
  // soft noodle loops round a figure at (0, 0), n loops from y down, half width w; the ends hang out
  function loop36g(c, k, y, n, w) { var L = [], i; for (i = 0; i < n; i++) L.push("M" + -w + " " + (y + i * 25 - 5) + " Q0 " + (y + i * 25 + 25) + " " + w + " " + (y + i * 25 - 3)); L.push("M" + -w + " " + (y + n * 25 - 30) + " q-26 10 -12 32 t-8 34"); L.push("M" + w + " " + y + " q30 -14 18 -38 t16 -30"); return ribs36g(c, k, L); }
  function mos36g(o) { o = o || {}; return mo28({ still: 1, face: o.face }) + (o.soot ? '<path d="M-20 -68 Q-22 -90 4 -90 Q20 -88 37 -70 Q35 -59 14 -56 Q-16 -52 -20 -68Z" fill="#3A3F52"' + s19("#1E2233", 3) + '/><circle cx="13" cy="-76" r="8" fill="#fff"/><circle cx="14" cy="-76" r="4" fill="#1E2A4A"/><ellipse cx="22" cy="-60" rx="5" ry="4.500" fill="#fff"/>' : ""); }
  var TH36g = { // the thing beside the word in game 1. z: 0 before, 1 happy, 2 a noodle
    badge: function (z) { return gAt(90, 318, 1.5, z === 2 ? mos36g({ face: "o" }) + loop36g("#FFD84D", "#9C5E00", -48, 2, 25) + gAt(50, -84, 0.42, badge36()) : '<g class="' + (z ? "hop35" : "") + '">' + mos36g() + gAt(0, -34, 0.44, badge36()) + "</g>"); },
    fridge: function (z) { return z === 2 ? gAt(112, 318, 1.15, cook36({}) + ribs36g("#DFF3FA", "#2E6A86", ["M-46 0 Q-66 -34 -40 -56 Q0 -38 44 -58 Q70 -74 46 -92", "M-40 -30 Q0 -8 44 -32 Q74 -50 60 -76 Q48 -106 72 -130"]) + gAt(70, -146, 1, R30(-22, -24, 44, 38, 8, "#DFF3FA", "#2E6A86", 5) + '<path d="M10 -14 V4"' + s19("#2E6A86", 6) + "/>")) : gAt(40, 318, 0.86, cook36({})) + gAt(119, 316, 0.84, fridge36(z, gAt(0, -53, 0.42, melon36()) + gAt(-14, -14, 0.9, milk36g()) + gAt(14, -14, 0.9, milk36g()))); },
    cage: function (z) { return gAt(95, 314, 1.3, '<g class="' + (z ? "bob28" : "") + '">' + cage36() + "</g>") + (z ? note19(40, 180, "#E5533D", 1.3) + note19(150, 176, "#8C5BD9", 1.3) + note19(96, 136, "#2F6FD6", 1.2) : ""); },
    page: function (z) { return gAt(98, 312, 0.94, page36() + (z ? '<g class="pg36g"><path d="M0 -14 Q40 -34 92 -18 V-116 Q40 -132 0 -110Z" fill="#fff"' + s19("#5A3410", 5) + '/><path d="M18 -92 H74 M18 -74 H74 M18 -56 H60"' + s19("#8FA4C4", 4) + "/></g>" : "")); }
  };
  function milk36g() { return '<path d="M-9 0 V-24 L-5 -32 H5 L9 -24 V0Z" fill="#fff"' + s19("#2F6FD6", 3) + '/><path d="M-9 -14 H9"' + s19("#6CC3E8", 6) + "/>"; }
  function bucket36g() { return '<path d="M-44 -62 H44 L34 0 H-34Z" fill="#E5533D"' + s19("#8E2415", 5) + "/>" + '<path d="M-41 -44 H41"' + s19("#FFB3A3", 5) + "/>"; }
  function balc36g() { return '<path d="M476 150 H600 V178 H498Z" fill="#B9925A"' + s19("#5A3410", 5) + "/>" + R30(462, 116, 150, 22, 5, "#D9B37A", "#5A3410", 5); }
  function hallg36g(o) { return hall36(o).replace(/<path d="M210 330[^>]*>/, ""); }
  // the three suspects on a board; x: how many are crossed out (in the order knight, queen, cook)
  function sus36g(x, y, n, s) {
    return gAt(x, y, s || 1, R30(-158, -48, 316, 96, 10, "#C98A45", "#5A3410", 5) + ["queen", "knight", "cook"].map(function (k, i) { var c = ["knight", "queen", "cook"].indexOf(k) < n, last = ["knight", "queen", "cook"][n - 1] === k; return gAt(-102 + i * 102, 0, 1, por36g(k, 88, 80) + (c ? '<g class="' + (last ? "pop28" : "") + '"><path d="M-34 -30 L34 30 M34 -30 L-34 30"' + s19("#8E1208", 14) + '/><path d="M-34 -30 L34 30 M34 -30 L-34 30"' + s19("#F0301C", 8) + "/></g>" : "")); }).join(""));
  }
  function por36g(k, w, h) { return R30(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 6, "#FFF7E3", "#5A3410", 4) + '<svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="-55 -50 110 100">' + (k === "queen" ? gAt(0, 100, 0.95, queen36({})) : k === "knight" ? gAt(0, 124, 0.76, knight36()) : gAt(0, 98, 0.95, cook36({}))) + "</svg>"; }

  /* ---------- game 2: the moat ---------- */
  var AX36g = [120, 480];
  function moat36g() {
    var h = R30(0, 0, 600, 196, 0, "#D9DEE8"), i, j; for (i = 0; i < 5; i++) for (j = 0; j < 9; j++) if ((i * 3 + j * 5) % 4 < 2) h += '<path d="M' + (j * 72 + i % 2 * 36 - 10) + " " + (20 + i * 38) + ' h40"' + s19("#B4BCCD", 5) + "/>";
    h += '<rect y="196" width="600" height="134" fill="#5BB8EE"/><path d="M0 196 H600"' + s19("#1D5F8A", 6) + '/><g class="bobp34"><path d="M30 226 q14 -9 28 0 t28 0 M500 230 q14 -9 28 0 t28 0 M20 306 q14 -9 28 0 t28 0 M512 312 q14 -9 28 0 t28 0 M250 222 q14 -9 28 0 t28 0" fill="none"' + s19("#C6ECFF", 5) + "/></g>";
    h += AX36g.map(function (x) { return '<path d="M' + (x - 66) + " 199 V134 Q" + (x - 62) + " 78 " + x + " 76 Q" + (x + 62) + " 78 " + (x + 66) + ' 134 V199Z" fill="#241A3A"' + s19("#5B6B86", 12) + '/><path d="M' + (x - 60) + " 199 H" + (x + 60) + '"' + s19("#3A4FA0", 14) + "/>"; }).join("");
    return h + R30(204, 178, 192, 26, 5, "#B9C0CE", "#4A5468", 5);
  }
  function pal36g(w, s) { return w === "judge" ? gAt(0, 0, 0.98 * s, judge36({})) : w === "stage" ? gAt(0, 0, 0.78 * s, stage36()) : w === "hedge" ? gAt(0, 0, 1.15 * s, hedge36()) : w === "huge" ? melon36(1.45 * s) : gAt(0, 0, 1.45 * s, fudge36()); }
  function raft36g(n, w, done, o) { // things of the first n words are on board; the word is on the sail. Water at y = 0
    o = o || {}; var T = ["judge", "stage", "hedge", "huge", "fudge"], P = [[-84, -16, 0.44], [96, -16, 0.46], [96, -66, 0.5], [96, -92, 0.54], [96, -160, 0.5]], h = '<path d="M0 -10 V-128"' + s19("#5A3410", 13) + '/><path d="M0 -10 V-128"' + s19("#C98A45", 6) + "/>";
    h += T.slice(0, n).map(function (t, i) { return gAt(P[i][0], P[i][1], 1, pal36g(t, P[i][2])); }).join("") + gAt(-131, -14, 0.62, mos36g({ face: o.face })) + (o.wet ? gAt(-131, -14, 0.62, wet17(100)) : "");
    h += '<path d="M-150 -16 H150 Q158 0 146 8 H-146 Q-158 0 -150 -16Z" fill="#C98A45"' + s19("#5A3410", 5) + '/><path d="M-100 -14 V6 M-34 -14 V6 M34 -14 V6 M100 -14 V6"' + s19("#5A3410", 5) + "/>";
    return h + (w ? gAt(0, -92, 1, word36g(w, { v: 1, e: done, fs: 37 })) : "");
  }
  function fish36g(o) { // a big fish head, middle at (0, 0), 120 wide
    return '<path d="M-40 -46 L-58 -74 L-18 -60 M40 -46 L58 -74 L18 -60" fill="#FFB347"' + s19("#8A4300", 4) + '/><path d="M-58 48 Q-66 -56 0 -60 Q66 -56 58 48Z" fill="#FF8A5B"' + s19("#8E2F0C", 5) + '/><path d="M-30 -56 Q-40 0 -34 46 M30 -56 Q40 0 34 46" fill="none"' + s19("#fff", 8) + "/>" + (o === "z" ? '<path d="M-28 -22 L-12 -16 L-28 -10 M28 -22 L12 -16 L28 -10" fill="none"' + s19(K19, 5) + "/>" : eye36(-19, -18, 13, 2, 3) + eye36(19, -18, 13, -2, 3)) + (o === "z" ? '<ellipse cy="22" rx="24" ry="21" fill="#8E2415"' + s19("#5A1208", 4) + "/>" : '<path d="M-14 20 Q0 10 14 20 Q0 32 -14 20Z" fill="#8E2415"' + s19("#5A1208", 4) + "/>"); }
  function slide36g() { // the water slide behind the wall
    return R30(0, 0, 600, 330, 0, "#AEE0FF") + cloud31(420, 50, 1.3, "#fff", "#8FB9DD") + cloud31(540, 96, 0.9, "#fff", "#8FB9DD") + '<rect y="196" width="600" height="60" fill="#7CC85A"/><path d="M0 196 H600"' + s19("#2F6B1E", 5) + "/>" + '<path d="M-20 92 L330 268 V330 H-20Z" fill="#B9C0CE"' + s19("#4A5468", 6) + '/><path d="M-20 70 L340 252 Q380 268 420 268 L420 300 Q360 300 320 282 L-20 112Z" fill="#5BB8EE"' + s19("#1D5F8A", 6) + '/><path class="flw36g" d="M20 104 L70 129 M120 154 L170 179 M220 204 L270 229"' + s19("#fff", 6) + '/><rect x="300" y="272" width="300" height="58" fill="#5BB8EE"/><path d="M340 272 H600"' + s19("#1D5F8A", 5) + "/>" + '<path d="M380 300 q14 -9 28 0 t28 0 M500 312 q14 -9 28 0 t28 0" fill="none"' + s19("#C6ECFF", 5) + "/>"; }

  /* ---------- game 3: the cannon and the tower ---------- */
  function field36g(o) { // evening by the high castle wall; the window of the thief at the right
    o = o || {}; var h = R30(0, 0, 600, 330, 0, "#3B4A9A") + '<circle cx="330" cy="48" r="20" fill="#FFF3B0"/>' + [[250, 100], [300, 140], [20, 190], [480, 200], [470, 22]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#FFF3B0"/>'; }).join("");
    h += '<rect y="262" width="600" height="68" fill="#3F7A4C"/><path d="M0 262 H600"' + s19("#1E4528", 5) + "/>" + R30(516, -10, 100, 274, 0, "#8A93C4", "#2A3160", 6) + [[530, 130], [566, 160], [536, 196], [564, 230]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' h24"' + s19("#6A739F", 5) + "/>"; }).join("");
    return h + '<path d="M534 66 V34 Q562 2 590 34 V66Z" fill="#FFE07A"' + s19("#2A3160", 6) + '/><path d="M562 16 V66"' + s19("#2A3160", 4) + "/>" + R30(524, 64, 80, 10, 3, "#C4CBEA", "#2A3160", 4);
  }
  function cann36g(o) { o = o || {}; return '<g transform="translate(0 -40) rotate(-42)"><g class="' + (o.c || "") + '"><path d="M-34 -22 H54 Q60 0 54 22 H-34 Q-56 14 -56 0 Q-56 -14 -34 -22Z" fill="#5B6B86"' + s19("#1E2A4A", 5) + "/>" + R30(48, -27, 17, 54, 5, "#8FA4C4", "#1E2A4A", 5) + '<path d="M-14 -21 V21 M16 -21 V21"' + s19("#FFD84D", 7) + '/></g></g><path d="M-50 0 L0 -44 L46 0Z" fill="#8A4E28"' + s19("#4A2410", 5) + '/><circle cx="0" cy="-20" r="21" fill="#D98A45"' + s19("#4A2410", 6) + '/><path d="M0 -38 V-2 M-18 -20 H18"' + s19("#4A2410", 4) + "/>"; }
  var TW36g = { stage: [392, 262, 0.62], cage: [392, 175, 0.6], hedge: [392, 100, 0.62], bridge: [468, 70, 0.56] };
  function pile36g(w) { return w === "stage" ? stage36() : w === "cage" ? cage36() : w === "hedge" ? hedge36() : bridge36(0); }
  function big36g(w) { return w === "stage" ? gAt(0, 34, 0.42, stage36()) : w === "cage" ? gAt(0, 42, 0.68, cage36()) : w === "hedge" ? gAt(0, 24, 0.66, hedge36()) : gAt(0, 24, 0.4, bridge36(0)); }
  function plan36g(w) { return R30(-58, -48, 116, 96, 6, "#2F6FD6", "#173F85", 5) + R30(-51, -41, 102, 82, 4, "#EAF3FF", "#fff", 3) + big36g(w); }
  function puff36g(x, y, c, k) { return gAt(x, y, 1, '<g class="pop28"><circle cx="-20" cy="2" r="17" fill="' + c + '"' + s19(k, 4) + '/><circle cx="20" cy="4" r="18" fill="' + c + '"' + s19(k, 4) + '/><circle cx="0" cy="-12" r="22" fill="' + c + '"' + s19(k, 4) + '/><circle cx="2" cy="4" r="18" fill="' + c + '"/></g>'); }

  /* ---------- game 4: the film ---------- */
  function star36g(o) { return side21(my17.s || "cat", o || {}); }
  function hugb36g(r) { r = r || 104; return '<circle r="' + r + '" fill="#F2558A"' + s19("#8E1F4C", 6) + '/><path d="M0 ' + -r + " Q" + r * 0.8 + " 0 0 " + r + " Q" + -r * 0.8 + " 0 0 " + -r + 'Z" fill="#FFD84D"' + s19("#8E1F4C", 5) + '/><circle cy="' + -r * 0.8 + '" r="' + r * 0.16 + '" fill="#fff"' + s19("#8E1F4C", 4) + "/>"; }
  function bowlg36g(front) { return front ? '<path d="M-112 -56 Q-106 0 -56 6 H56 Q106 0 112 -56 Q0 -30 -112 -56Z" fill="#6CC3E8"' + s19("#1D5F8A", 6) + "/>" : '<ellipse cy="-56" rx="112" ry="22" fill="#8A4E28"' + s19("#1D5F8A", 6) + '/><path d="M-70 -60 q18 -8 36 0 M10 -52 q22 -8 44 0" fill="none"' + s19("#C98A5C", 5) + "/>"; }
  // scene w: z 0 waits, 1 plays, 2 the blooper. k: speed class for the big show
  function scn36g(w, z) {
    var a = function (c, h) { return '<g class="' + c + '">' + h + "</g>"; };
    if (w === "stage") return hall36({ t: "day" }) + gAt(330, 306, 1.95, stage36()) + (z === 1 ? gAt(330, 266, 1.75, a("dnc36g", star36g())) + note19(180, 130, "#FFD84D", 1.8) + note19(470, 130, "#8CE0FF", 1.8) : z === 2 ? gAt(330, 270, 1, a("crt36g", '<path d="M-150 0 V-60 Q-130 -96 -90 -88 Q-60 -150 0 -146 Q64 -150 90 -86 Q140 -92 150 -50 V0Z" fill="#E5533D"' + s19("#8E2415", 6) + '/><path d="M-90 -70 V-6 M-30 -120 V-6 M34 -120 V-6 M92 -66 V-6"' + s19("#B53A26", 6) + "/>")) + '<g class="pop28">' + [240, 330, 420].map(function (x, i) { return star31(x, 90 - i % 2 * 16, 19, "#FFD84D", "#9C5E00"); }).join("") + "</g>" : gAt(56, 318, 1.75, star36g()));
    if (w === "huge") return out36({ t: "day", nowater: 1 }) + (z === 1 ? a("rol36g", gAt(210, 212, 1, a("spn36g", hugb36g()))) + gAt(450, 316, 1.6, a("jmp19", star36g({ face: "o", back: 1 }))) : z === 2 ? gAt(190, 212, 1, a("pff36g", hugb36g())) + gAt(450, 316, 1.6, star36g({ face: "o", back: 1 })) : gAt(-22, 212, 1, hugb36g()) + gAt(450, 316, 1.6, star36g()));
    if (w === "bridge") return out36({ t: "day" }) + (z === 2 ? gAt(300, 312, 1.8, bridge36(1)) + gAt(300, 300, 1.4, a("snk36g", star36g({ face: "o" }))) + '<rect y="312" width="600" height="18" fill="#5BB8EE"/>' : gAt(300, 312, 1.8, bridge36(0)) + (z ? a("rnb36g", gAt(-10, 236, 1.4, star36g({ run: 1, face: "o" }))) + a("rnc36g", gAt(-190, 164, 0.72, a("spn36g", hugb36g()))) : gAt(52, 246, 1.4, star36g())));
    var K = kitch36({ t: "day" }).replace(/<g transform="translate\(470 280\)[\s\S]*$/, "") + R30(330, 40, 230, 12, 4, "#C98A45", "#3A2410", 5) + gAt(380, 38, 1, '<path d="M-20 0 V-22 H20 V0Z" fill="#E5533D"' + s19("#8E2415", 4) + "/>") + gAt(450, 38, 1, milk36g()) + gAt(510, 38, 1, '<path d="M-24 -16 H24 Q20 0 0 0 Q-20 0 -24 -16Z" fill="#FFD84D"' + s19("#9C5E00", 4) + "/>");
    if (z === 2) return K + gAt(396, 286, 1.7, star36g({ face: "o" })) + a("leg36g", gAt(396, 306, 1.05, '<path d="M-34 0 V14 H-20 M34 0 V14 H48" fill="none"' + s19(K19, 8) + "/>" + bowlg36g() + bowlg36g(1) + eye36(-22, -20, 9, 3) + eye36(22, -20, 9, 3))) + gAt(396, 100, 1, '<g class="pop28">' + [-46, 0, 46].map(function (x, i) { return star31(x, i % 2 * -14, 17, "#FFD84D", "#9C5E00"); }).join("") + "</g>");
    return K + gAt(396, 316, 1.25, bowlg36g()) + (z ? a("fll36g", gAt(396, 262, 1.55, star36g({ face: "o" }))) + a("spf36g", [[-90, -120, 13], [-50, -156, 17], [0, -172, 14], [54, -152, 18], [94, -112, 12]].map(function (p) { return '<circle cx="' + (396 + p[0]) + '" cy="' + (250 + p[1] * 0.8) + '" r="' + p[2] + '" fill="#8A4E28"' + s19("#4A2410", 4) + "/>"; }).join("")) : gAt(150, 178, 1.45, star36g())) + gAt(396, 316, 1.25, bowlg36g(1));
  }
  function perf36g(y) { var h = '<rect y="' + y + '" width="600" height="24" fill="#1E2233"/>', i; for (i = 0; i < 20; i++) h += '<rect x="' + (8 + i * 30) + '" y="' + (y + 6) + '" width="15" height="12" rx="3" fill="#fff"/>'; return h; }
  function shad36g(h) { return '<g class="shd36g">' + h + "</g>"; }
  function foot36g(x, y, r, s) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + (s || 1) + ')"><ellipse rx="7" ry="9" cy="3" fill="#4FA8E0"' + s19("#1D5F8A", 2) + '/><path d="M-6 -8 L-9 -15 M0 -9 V-18 M6 -8 L9 -15"' + s19("#1D5F8A", 5) + "/></g>"; }
  function shoe36g() { return '<path d="M-70 -24 Q-76 0 -58 0 H40 Q86 0 104 -16 Q60 -18 30 -34 Q0 -44 -20 -28 Q-46 -14 -70 -24Z" fill="#F2558A"' + s19("#6B1238", 5) + '/><path d="M-62 -4 V22 H-52 L-46 0Z" fill="#C7306E"' + s19("#6B1238", 4) + "/>" + star31(18, -22, 9, "#FFD84D", "#9C5E00"); }
  function glov36g() { return '<path d="M-38 70 L-46 24 H46 L38 70Z" fill="#8E98AC"' + s19("#3F4A63", 5) + '/><path d="M-40 26 V-10 Q-60 -34 -48 -46 Q-36 -52 -26 -24 V-60 Q-25 -74 -14 -74 Q-4 -74 -4 -60 V-66 Q-2 -80 8 -79 Q18 -78 17 -62 V-58 Q21 -70 30 -66 Q39 -62 37 -46 L40 26Z" fill="#C9D2E6"' + s19("#3F4A63", 5) + '/><path d="M-4 -60 V-30 M17 -58 V-30"' + s19("#3F4A63", 4) + "/>"; }
