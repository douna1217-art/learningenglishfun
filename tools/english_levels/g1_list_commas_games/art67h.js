  /* ---------- game 3: Dino and the hat of Mo ---------- */
  function sth67(k, r) { return '<g transform="rotate(' + (r || 0) + ') scale(' + (k || 1) + ')">' + hat60() + "</g>"; }
  function log67() { return '<path d="M-42 -30 H42 Q52 -30 52 -15 Q52 0 42 0 H-42Z" fill="#B5763A"' + s19("#5A3410", 5) + '/><ellipse cx="-42" cy="-15" rx="11" ry="15" fill="#F0CB92"' + s19("#5A3410", 4) + '/><path d="M-42 -21 q7 6 0 12" fill="none"' + s19("#8A5628", 3) + '/><path d="M-18 -20 H16 M-8 -10 H30"' + s19("#8A5628", 4) + "/>"; }
  function sld67() { return '<path d="M-26 0 V-122 M14 0 V-122"' + s19("#8E1230", 9) + '/><path d="M-26 -22 H14 M-26 -47 H14 M-26 -72 H14 M-26 -97 H14"' + s19("#8E1230", 7) + '/><path d="M-32 -122 H52"' + s19("#7A4A08", 12) + '/><path d="M46 -120 V0"' + s19("#8E1230", 8) + '/><path d="M46 -124 Q96 -110 130 -56 Q150 -18 206 -12" fill="none"' + s19("#174A74", 19) + '/><path d="M46 -124 Q96 -110 130 -56 Q150 -18 206 -12" fill="none"' + s19("#6DB9F2", 9) + "/>"; }
  // the way down the slide, u 0 ... 1: [x, y, angle], the ladder foot at (0, 0)
  function sdp67(u) { var P = u < 0.55 ? [[46, -124], [96, -110], [130, -56]] : [[130, -56], [150, -18], [206, -12]], v = u < 0.55 ? u / 0.55 : (u - 0.55) / 0.45, a = 1 - v, x = a * a * P[0][0] + 2 * a * v * P[1][0] + v * v * P[2][0], y = a * a * P[0][1] + 2 * a * v * P[1][1] + v * v * P[2][1], dx = 2 * a * (P[1][0] - P[0][0]) + 2 * v * (P[2][0] - P[1][0]), dy = 2 * a * (P[1][1] - P[0][1]) + 2 * v * (P[2][1] - P[1][1]); return [x, y, Math.atan2(dy, dx) * 57.3]; }
  // a boat upside down on two stones: there is room to crawl under it
  function hul67() { return '<path d="M-86 -62 Q-70 -108 0 -110 Q70 -108 86 -62Z" fill="#B5763A"' + s19("#5A3410", 5) + '/><path d="M-80 -76 H80"' + s19("#fff", 8) + '/><path d="M-62 -90 H62"' + s19("#8A5628", 4) + '/><path d="M0 -110 V-118"' + s19("#7A3C00", 7) + "/>"; }
  function stn67(k) { return gAt(0, 0, k || 1, '<path d="M-24 0 Q-30 -34 -6 -44 Q24 -46 26 -20 Q28 -4 22 0Z" fill="#AEB8C8"' + s19("#5B6B86", 5) + '/><path d="M-10 -32 q8 -6 16 -4" fill="none"' + s19("#E4EAF3", 5) + "/>"); }
  function hol67(k) { return '<path d="M' + -40 * k + " 0 Q0 " + 20 * k + " " + 40 * k + ' 0Z" fill="#C98F3A"' + s19("#8A5A08", 4) + '/><path d="M' + (-40 * k - 44) + " 2 Q" + (-40 * k - 22) + " " + -46 * k + " " + -40 * k + ' 2Z" fill="#FFD98A"' + s19("#B57F3A", 4) + "/>"; }
  // the place of every round (behind Dino) and what stands before Dino
  function plc67(id) {
    if (id === "run") return [bch67('<path d="M372 334 Q376 262 420 244 Q500 226 604 236 V334Z" fill="#3FA9E0"' + s19("#fff", 7) + '/><path d="M430 306 q14 -9 28 0 t28 0 M520 262 q14 -9 28 0 t28 0"' + s19("#fff", 5) + ' fill="none"/>' + gAt(250, 304, 0.9, log67())), ""];
    if (id === "slide") return [bch67(gAt(222, 300, 1, sld67())), ""];
    if (id === "dig") return [bch67(""), gAt(262, 306, 1, hul67()) + gAt(338, 310, 1.5, stn67()) + gAt(188, 312, 1.5, stn67()) + '<path d="M352 322 Q372 302 404 302 Q436 302 456 322Z" fill="#FFD98A"' + s19("#B57F3A", 4) + "/>"];
    return [bch67(gAt(476, 306, 1.7, stn67())), ""];
  }
  // where the hat is: before the actions (j = -1) and while Dino does action j, u 0 ... 1
  function htp67(id, j, u) {
    if (id === "run") return j < 2 ? [512, 262 + 2 * Math.sin(u * 9), -4] : u < 0.72 ? [512, 262, -4] : [512 + 330 * (u - 0.72), 262 - 420 * (u - 0.72), 500 * (u - 0.72)];
    if (id === "slide") return j < 1 ? [250, 176, 0] : j === 1 ? [mix47(250, 468, Math.min(1, u * 1.7)), 176 + 124 * Math.min(1, u * 1.7) - 90 * Math.sin(Math.min(1, u * 1.7) * 3.14), 360 * Math.min(1, u * 1.7)] : [mix47(468, 660, u * u), 300 - 14 * Math.abs(Math.sin(u * 14)), 700 * u];
    if (id === "dig") return j < 1 ? [404, 306, 0] : j === 1 ? [404, mix47(306, 276, Math.max(0, u * 2 - 1)), 0] : [mix47(404, 680, u), 276 - 120 * Math.sin(u * 2), 600 * u];
    return j < 1 ? [476, 238, 0] : j === 1 ? [476, 238, 0] : null;
  }
  function snd67(x, y, u) { return [0, 1, 2, 3, 4].map(function (i) { var v = (u * 4 + i * 0.2) % 1; return '<circle cx="' + (x - 20 - 60 * v - i * 5).toFixed(1) + '" cy="' + (y - 70 * Math.sin(v * 3) - i * 4).toFixed(1) + '" r="6" fill="#F2C46D"' + s19("#B57F3A", 3) + "/>"; }).join(""); }
  // Dino does the word j of the round, u 0 ... 1
  function act67(id, j, u) {
    var s = Math.sin(u * 3.1416), k, p;
    if (id === "run") return j === 0 ? gAt(mix47(118, 180, u), 306, 0.92, dno67("run")) + '<path d="M' + (mix47(118, 180, u) - 78) + " 262 h-26 M" + (mix47(118, 180, u) - 72) + ' 284 h-34"' + s19("#fff", 6) + "/>" : j === 1 ? gAt(mix47(180, 324, u), 306 - 78 * s, 0.92, din51({ L: [-48, -78], R: [48, -78] })) : u < 0.2 ? gAt(mix47(324, 402, u * 5), 306 - 40 * Math.sin(u * 15.7), 0.92, din51({ L: [-48, -78], R: [48, -78] })) : gAt(mix47(414, 474, (u - 0.2) / 0.8), 292, 0.92, dno67("swim"));
    if (id === "slide") { if (j === 0) { if (u < 0.3) return gAt(mix47(118, 214, u / 0.3), 304, 0.86, dno67("run")); k = (u - 0.3) / 0.7; p = Math.sin(k * 22) * 14; return gAt(216, mix47(300, 178, k), 0.86, dsd51({ lean: -8, hand: [26, -70 + p], hand2: [24, -56 - p], walk: 1 })); } if (j === 1) { p = sdp67(u); return '<g transform="translate(' + (222 + p[0]).toFixed(1) + " " + (296 + p[1]).toFixed(1) + ") rotate(" + (p[2] * 0.7).toFixed(0) + ') scale(.86)">' + din51({ L: [-44, -82], R: [44, -82] }) + "</g>"; } return '<g transform="translate(' + mix47(436, 540, u).toFixed(1) + " " + 262 + ") rotate(" + (720 * u).toFixed(0) + ') scale(.8)">' + gAt(0, 48, 1, din51({ L: [-20, -20], R: [20, -20], face: "" })) + "</g>"; }
    if (id === "dig") return j === 0 ? '<g transform="translate(' + mix47(118, 350, u).toFixed(1) + " " + (306 - 4 * Math.abs(Math.sin(u * 14))).toFixed(1) + ') scale(.78)">' + crw67(u) + "</g>" : j === 1 ? gAt(404, 308, 0.3 + 0.7 * Math.min(1, u * 1.6), hol67(0.9)) + gAt(372, 306, 0.9, dsd51({ lean: 14, hand: [38 + 12 * Math.sin(u * 26), -8 + 10 * Math.cos(u * 26)], hand2: [40 - 12 * Math.sin(u * 26), -8 - 10 * Math.cos(u * 26)] })) + snd67(384, 300, u) : gAt(404, 308, 1, hol67(0.9)) + gAt(mix47(372, 540, u), 306 - 40 * Math.abs(Math.sin(u * 9.42)), 0.9, din51({ L: [-40, -56], R: [40, -56] }));
    if (j === 0) return gAt(mix47(118, 280, u), 306 - 9 * Math.abs(Math.sin(u * 12.56)), 0.92, dsd51({ lean: 6, hand: [28, -52], hand2: [16, -56], kick: 0 }));
    if (j === 1) return '<g transform="translate(' + mix47(280, 408, u).toFixed(1) + " " + (306 - 66 * s).toFixed(1) + ") rotate(" + (12 - 24 * u).toFixed(0) + ') scale(.92)">' + dsd51({ hand: [62, -58], hand2: [58, -44], kick: 1 }) + "</g>";
    return gAt(430, 306 - 26 * s, 0.95, din51({ L: [-26, -112], R: [26, -112], face: "" }) + gAt(0, -108, 1.1, hat60())) + (u > 0.3 ? brs67(430, 196, 0.7) : "");
  }
  // on hands and knees: low, long, the hands go forward one after the other
  function crw67(u) { var p = 12 * Math.sin(u * 26); return '<g transform="translate(0 -6) rotate(0)">' + lim67(-20, -14, -34 + p * 0.6, 4) + lim67(18, -18, 34 - p, 4) + '<path d="M-34 -30 Q-66 -34 -84 -58 Q-56 -56 -34 -46Z" fill="#5CC68A"' + s19("#14452B", 5) + '/><path d="M-40 -12 Q-46 -48 -8 -50 H20 Q38 -42 32 -16 Q-4 -4 -40 -12Z" fill="#5CC68A"' + s19("#14452B", 5) + "/>" + '<svg x="4" y="-84" width="90" height="64" viewBox="-36 -112 104 74">' + dsd51({}) + "</svg>" + lim67(-26, -14, -22 - p * 0.6, 4) + lim67(24, -18, 38 + p, 4) + "</g>"; }
  function lim67(x0, y0, x1, y1) { return ln67("#5CC68A", "#14452B", x0, y0, x1, y1, 17); }
  // all three things at once: Dino is a knot. n = 2 the whole knot, 1 the arms are free, 0 free
  function knt67(n) {
    if (!n) return din51({ L: [-42, -38], R: [38, -40] });
    var a = "#5CC68A", b = "#14452B", d = "M-30 -46 C 6 -76 34 6 2 0 C -32 6 -8 -76 30 -46", t = "M-24 -10 C -76 8 -98 -84 -60 -100 C -40 -112 -20 -120 4 -114", l = "M-16 -4 C 20 14 40 -16 56 2 M16 -4 C -20 14 -40 -16 -56 2";
    return '<g class="jig57">' + '<path d="' + l + '" fill="none"' + s19(b, 21) + '/><path d="' + l + '" fill="none"' + s19(a, 11) + "/>" + din51({ L: [-8, -30], R: [8, -30], face: "o" }) + (n === 2 ? '<path d="' + d + '" fill="none"' + s19(b, 19) + '/><path d="' + d + '" fill="none"' + s19(a, 10) + "/>" + '<path d="' + t + '" fill="none"' + s19(b, 19) + '/><path d="' + t + '" fill="none"' + s19(a, 10) + "/>" : "") + '<path d="M-60 -112 q8 -12 16 0 t16 0 M34 -120 q8 -12 16 0 t16 0" fill="none"' + s19("#8C5BD9", 6) + "/></g>";
  }
