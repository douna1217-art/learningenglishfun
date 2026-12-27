  /* ---------- game 1, Catch the Thief!: the same thing done before, during or after the show; every hand holds the thing ---------- */
  // the animals: colours [fill, line] of the arms, shoulders (x, y), mouth, top of the head (for the hat), the size in a photo
  var TF60 = {
    duck: { c: ["#FFD84D", "#8A5A08"], s: [21, -36], m: [0, -56], t: -91, k: 1.32, h: function (f) { return pic38("duck", { face: f }).replace(arm38("#FFD84D", "#8A5A08", { face: f }, -38), ""); } },
    cow: { c: ["#fff", "#3B2A20"], s: [25, -44], m: [0, -60], t: -106, k: 1.08, h: function (f) { return cow39({ face: f }).split("M-27 -44 L-38 -22 M27 -44 L38 -22").join("M0 -20 V-21"); } },
    monkey: { c: ["#A9714B", "#53301A"], s: [19, -54], m: [0, -68], t: -106, k: 1.2, h: function (f) { return pf60("monkey", f, -54); } },
    eleph: { c: ["#A9BBD6", "#4A5B78"], s: [19, -54], m: [24, -50], t: -106, k: 1.25, h: function (f) { return pf60("eleph", f, -54); } },
    seal: { c: ["#7D97BA", "#33476A"], s: [18, -50], m: [0, -66], t: -105, k: 1.2, h: function (f) { return pf60("seal", f, -50); } },
    pig: { c: ["#FFB3C7", "#A83E62"], s: [24, -30], m: [0, -42], t: -90, k: 1.3, h: function (f) { return pig37({ face: f }).replace('<path d="M-26 -30 L-38 -18 M26 -30 L38 -18"' + s19("#A83E62", 11) + "/>", ""); } },
    goat: { c: ["#FBF7EF", "#6B5B4E", "#5A4A3E"], s: [18, -48], m: [0, -58], t: -102, k: 1.12, h: function (f) { return goat29({ face: f }).replace(/<path d="M-?17 -48 Q[^>]*><path d="M-?17 -48 Q[^>]*><circle[^>]*>/g, ""); } },
    frog: { c: ["#6CC24A", "#1F6B2A"], s: [17, -36], m: [0, -50], t: -84, k: 1.45, h: function (f) { return frog20({ face: f }).replace(arms19({}, 17, -36, "#6CC24A", "#1F6B2A"), ""); } },
    owl: { c: ["#8A5228", "#4A2A12"], s: [32, -40], m: [0, -36], t: -76, k: 1.42, h: function () { return owl33({ awake: 1 }).replace(/<path d="M-34 -46 Q-58[^>]*>/, ""); } }
  };
  function pf60(w, f, y) { return perf19(w, { face: f }).replace(arms19({}, 19, y, B19[w][0], B19[w][1]), ""); }
  // an arm from the shoulder to the hand (d: -1 left, 1 right of the picture); cl: it moves
  function lim60(q, d, x, y, cl) { var sx = d * q.s[0], sy = q.s[1], p = "M0 0 Q" + ((x - sx) / 2 + d * 12).toFixed(1) + " " + ((y - sy) / 2 + 7).toFixed(1) + " " + (x - sx) + " " + (y - sy); return '<g transform="translate(' + sx + " " + sy + ')"><g class="' + (cl || "") + '"><path d="' + p + '" fill="none"' + s19(q.c[1], 14) + '/><path d="' + p + '" fill="none"' + s19(q.c[0], 8) + '/><circle cx="' + (x - sx) + '" cy="' + (y - sy) + '" r="7.500" fill="' + (q.c[2] || q.c[0]) + '"' + s19(q.c[1], 3) + "/>"; }
  function kern60(x, y, r) { return '<path transform="translate(' + x + " " + y + ") scale(" + (r || 1) + ')" d="M-7 2 q-5 -7 2 -8 q3 -7 8 -2 q8 0 5 7 q1 7 -6 5 q-7 4 -9 -2Z" fill="#FFF6D6"' + s19("#C99A00", 2.4) + "/>"; }
  // a glass of orange juice with a straw, 24 wide, the bottom at (0, 0); (sx, sy): the upper end of the straw
  function jui60(sx, sy) { sx = sx === undefined ? 12 : sx; sy = sy === undefined ? -52 : sy; return '<path d="M0 -8 L' + (sx * 0.4).toFixed(1) + " " + (-32 + (sy + 32) * 0.3).toFixed(1) + " L" + sx + " " + sy + '" fill="none"' + s19("#7A1210", 7) + '/><path d="M0 -8 L' + (sx * 0.4).toFixed(1) + " " + (-32 + (sy + 32) * 0.3).toFixed(1) + " L" + sx + " " + sy + '" fill="none"' + s19("#fff", 3) + '/><path d="M-14 -34 L-11 0 H11 L14 -34Z" fill="#EAF6FF"' + s19("#1D4F8F", 3.6) + '/><path d="M-11.500 -25 L-9.500 -2.500 H9.500 L11.500 -25Z" fill="#FF9E1F"/><path d="M-6 -20 l1 11"' + s19("#FFD08A", 3) + "/>"; }
  function sho60() { return hat19(0, 0, 1); }
  // the things on the shelf, about 50 high, feet at (0, 0)
  var TG60 = { popcorn: function () { return popcorn10(0, 0, 0.92); }, juice: function () { return gAt(0, 0, 1.05, jui60(10, -48)); }, drum: function () { return gAt(0, -1, 0.72, drum37()); }, hat: function () { return gAt(0, -4, 1.25, sho60()); } };
  // the animal w does it: eats popcorn, drinks juice, plays the drum, wears the hat; o.f: "o"; o.bare: without the thing; o.up: arms up; o.hold: [x, y] the right hand is there
  function thf60(w, a, o) {
    o = o || {}; var q = TF60[w], f = o.f || "", b = q.h(f), m = q.m, s = q.s;
    if (o.hold) return b + lim60(q, -1, -s[0] - 9, s[1] + 26) + "</g></g>" + lim60(q, 1, o.hold[0], o.hold[1]) + "</g></g>";
    if (o.up) return b + lim60(q, -1, -s[0] - 18, s[1] - 34, "stk19") + "</g></g>" + lim60(q, 1, s[0] + 18, s[1] - 34, "stk19 b") + "</g></g>";
    if (o.bare) return b + lim60(q, -1, -s[0] - 9, s[1] + 26) + "</g></g>" + lim60(q, 1, s[0] + 9, s[1] + 26) + "</g></g>";
    if (a === "popcorn") return b + gAt(-10, -2, 0.82, popcorn10(0, 0, 1)) + lim60(q, -1, -24, -17) + "</g></g>" + lim60(q, 1, m[0] + 15, m[1] + 7, "eat60") + gAt(m[0] + 7 - s[0], m[1] + 1 - s[1], 1, kern60(0, 0)) + "</g></g>";
    if (a === "juice") { var e = w === "eleph", gx = e ? 22 : 5, gy = Math.min(-2, m[1] + 45); return b + gAt(gx, gy, 1, jui60(e ? 0 : m[0] - 2, m[1] - gy + 2)) + lim60(q, e ? -1 : 1, e ? 9 : 19, gy - 17) + "</g></g>" + lim60(q, e ? 1 : -1, (e ? 1 : -1) * (s[0] + (e ? 16 : 9)), s[1] + 26) + "</g></g>"; }
    if (a === "drum") { var st = function (d) { return '<path d="M0 0 L' + -d * 15 + ' 17"' + s19("#5A3410", 7) + '/><path d="M0 0 L' + -d * 15 + ' 17"' + s19("#E0A35E", 3) + '/><circle cx="' + -d * 16 + '" cy="18" r="5.500" fill="#FFF3DD"' + s19("#5A3410", 2.6) + "/>"; }, hx = 38, hy = -64, L = function (d) { return lim60(q, d, d * hx, hy, "stk19" + (d > 0 ? " b" : "")) + gAt(d * hx - d * s[0], hy - s[1], 1, st(d)) + "</g></g>"; }; return b + gAt(0, 6, 0.7, drum37()) + L(-1) + L(1); }
    return b + gAt(0, q.t + 6, q.hk || 1.15, sho60()) + lim60(q, -1, -s[0] - 9, s[1] + 26) + "</g></g>" + lim60(q, 1, 32, q.t + 8) + "</g></g>";
  }
  // the photo of one moment: 340 x 330 of the garden theatre; z before | during | after; still (for cards): no movement
  function scn60(z, w, a, o) {
    o = o || {}; var q = TF60[w], X = 370, k = q.k * 1.5, h = gAt(X, z === "after" ? 312 : 318, k, o.nobody ? "" : thf60(w, a, o));
    var gs = function (i, x) { return gAt(x, 318, 1.12, (z === "before" ? i < 1 : z === "during") ? hbk60(["bunny", "sheep"][i], {}) : "") + gAt(x, 312, 1.12, set60()); };
    return the60(z, { moon: false, end: false, fl: 0, noseats: 1, act: z === "during" ? gAt(218, 240, 1.3, '<g class="sng12">' + lio60({ bow: 1, arm: "out", face: "o" }) + "</g>" + gAt(38, 0, 0.92, mic19())) + nte57(164, 104, "#E5324E") + nte57(282, 112, "#8A4FE0") : "", front: gs(0, 172) + gs(1, 246) + (z === "after" ? gAt(300, 44, 1.42, R30(-84, -20, 168, 42, 8, "#FFF7DC", "#7A4A08", 5) + tt9("The End", 0, 11, 31, "#8E1230", 800)) : "") + h });
  }
  // the scene in a paper photo, W wide, the middle at (0, 0)
  function pht60(h, W, c) { var H = W * 0.93; return R30(-W / 2 - 7, -H / 2 - 7, W + 14, H + 14, 5, "#fff", c || "#33425E", c ? 7 : 4) + sbx60(h, "130 8 340 316", -W / 2, -H / 2, W, H); }
  // the rope net, about 150 wide, 160 high, falls over somebody who stands at (0, 0)
  function net60() { var s = "", i; for (i = -2; i <= 2; i++) s += "M" + i * 10 + " -150 Q" + i * 40 + " -100 " + i * 38 + " 2 "; for (i = 0; i < 4; i++) s += "M" + -(36 + i * 14) + " " + (-122 + i * 36) + " Q0 " + (-104 + i * 37) + " " + (36 + i * 14) + " " + (-122 + i * 36) + " "; return '<path d="' + s + '" fill="none"' + s19("#5A3410", 5.5) + '/><path d="' + s + '" fill="none"' + s19("#FFE9B0", 2.4) + '/><path d="M-80 4 Q0 14 80 4" fill="none"' + s19("#5A3410", 11) + '/><path d="M-80 4 Q0 14 80 4" fill="none"' + s19("#E5483D", 5) + '/><path d="M-24 -151 H24"' + s19("#5A3410", 10) + '/><path d="M-24 -151 H24"' + s19("#E5483D", 4) + "/>"; }
  function shd60(h) { return h.replace(/fill="#[0-9A-Fa-f]+"/g, 'fill="#8E6238"').replace(/stroke="#[0-9A-Fa-f]+"/g, 'stroke="#8E6238"'); }
  // the wall of the detective: the wooden frame with the board for three photos (y 50 ... 256), below it the shelf for four things (feet at y = 322)
  var PX60 = [104, 300, 496], SX60 = [186, 296, 406, 516], TO60 = ["popcorn", "juice", "drum", "hat"];
  function wal60() { return R30(0, 0, 600, 330, 0, "#4B6FA8") + R30(4, 44, 592, 214, 8, "#E3B173", "#5A3410", 6) + [[40, 70], [204, 240], [398, 66], [566, 236], [208, 84], [392, 232]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#B98348"/>'; }).join("") + R30(118, 264, 470, 58, 0, "#6E4A2A") + R30(110, 320, 486, 12, 3, "#C98A45", "#5A3410", 4); }
  function pin60() { return '<circle r="8" fill="#E5324E"' + s19("#7A1210", 3) + '/><circle cx="-2.500" cy="-2.500" r="2.500" fill="#fff"/>'; }
