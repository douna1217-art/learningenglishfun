/* ===================== Grade 4, level 2 "Whose Box Is This?": the shared art =====================
   Stage 600 x 330. Every function returns an SVG string (no ids). Motion comes from u = 0 ... 1, so a function can be called again and again.
   Needs the helpers of the lesson pages: R30, s19, gAt, tt9, wd20, din51, K19.
   Kim, Mia and Ben here can kneel, sit, row and pull: kid40 and sid40 only stand, so the kids are drawn from joints, in the colours of sid40.
   A42X.miss lists every hand or foot that could not reach its place (empty = every hand touches its thing). */
var A42X = (function () {
  var SK = "#F6C9A0", SHOE = "#E5533D";
  var KID = { Kim: { c: "#FF7A9C", h: "#6B4423", g: 1, l: SK }, Mia: { c: "#8C5BD9", h: "#241A16", g: 1, l: SK }, Ben: { c: "#2F6FD6", h: "#241A16", g: 0, l: "#33437F" } };
  var MO = { c: "#AEB8C8", l: "#E8ECF2", p: "#FF8FB1", e: "#FFB3C8" };
  var WAT = ["#7FC4EC", "#2F7DB8"], GR = ["#9BD56A", "#5E9E3A"];
  var miss = [], CUR = "";
  function f1(n) { return Math.round(n * 10) / 10; }
  function mix(a, b, u) { return a + (b - a) * u; }
  function cl(u) { return u < 0 ? 0 : u > 1 ? 1 : u; }
  function seg(u, a, b) { return cl((u - a) / (b - a)); }
  function ez(u) { return u * u * (3 - 2 * u); }
  function pt(p) { return f1(p[0]) + " " + f1(p[1]); }
  function pmx(a, b, u) { return [mix(a[0], b[0], u), mix(a[1], b[1], u)]; }
  function rot(x, y, a, h) { return '<g transform="translate(' + f1(x) + " " + f1(y) + ") rotate(" + f1(a) + ')">' + h + "</g>"; }
  function line(a, b, c, w) { return '<path d="M' + pt(a) + " L" + pt(b) + '" fill="none"' + s19(c, w) + "/>"; }
  // a limb in two parts from a towards b; sg: which way the joint bends; it ends at b if it can reach, else as far as it can (and says so in A42X.miss)
  function limb(a, b, L1, L2, sg, c, w, tag) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.sqrt(dx * dx + dy * dy) || 0.01, D = Math.min(Math.max(d, Math.abs(L1 - L2) + 0.01), L1 + L2 - 0.01);
    if (d > L1 + L2 + 1.5 && tag) { var m = CUR + ": " + tag + " is " + Math.round(d - L1 - L2) + " short"; if (miss.indexOf(m) < 0) miss.push(m); }
    var ux = dx / d, uy = dy / d, A = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - A * A));
    var j = [a[0] + A * ux - sg * h * uy, a[1] + A * uy + sg * h * ux], e = [a[0] + D * ux, a[1] + D * uy], p = '<path d="M' + pt(a) + " L" + pt(j) + " L" + pt(e) + '" fill="none"';
    return { h: p + s19(K19, w + 6) + "/>" + p + s19(c, w) + "/>", e: e, j: j };
  }
  /* ---------- a kid from the side, drawn from its joints (world points). J: hip, sh (shoulder), hd (middle of the head), hf, hb (front and back hand), ff, fb (front and back foot);
     left: looks left; kf, kb: which way the knees bend (1 or -1, default forward); ef, eb: elbows; s: size (1 = as tall as sid40); face: "" | o; hold: drawn inside the front hand ---------- */
  function kid42x(w, J, s, tag) {
    var k = KID[w], d = J.left ? -1 : 1, S = s || 1, t = (tag || w) + " ", a = Math.atan2(J.sh[0] - J.hip[0], J.hip[1] - J.sh[1]) * 180 / Math.PI;
    var kn = function (q) { return (q == null ? 1 : q) * -d; }, el = function (q) { return (q == null ? 1 : q) * d; };
    function leg(f, sg, nm) { var L = limb(J.hip, f, 17 * S, 17 * S, sg, k.l, 9 * S, t + nm); return L.h + gAt(L.e[0], L.e[1], 1, '<g transform="scale(' + d * S + " " + S + ')"><path d="M-6 0 Q-8 -11 3 -10 Q17 -9 16 0Z" fill="' + SHOE + '"' + s19(K19) + "/></g>"); }
    function arm(hn, sg, nm) { var L = limb(J.sh, hn, 17 * S, 18 * S, sg, k.c, 8 * S, t + nm); return L.h + '<circle cx="' + f1(L.e[0]) + '" cy="' + f1(L.e[1]) + '" r="' + f1(6 * S) + '" fill="' + SK + '"' + s19(K19, 2.4) + "/>"; }
    var body = rot(J.hip[0], J.hip[1], a, '<g transform="scale(' + d * S + " " + S + ')">' + (k.g ? '<path d="M-11 -34 H12 L24 10 Q0 18 -22 10Z" fill="' + k.c + '"' + s19(K19) + "/>" : '<path d="M-12 -32 Q0 -38 12 -32 L13 4 H-13Z" fill="' + k.c + '"' + s19(K19) + "/>") + "</g>");
    var st = s19(K19), eye = '<circle cx="9" cy="-3" r="5.500" fill="#fff"/><circle cx="10.500" cy="-3" r="4" fill="' + K19 + '"/><circle cx="11.800" cy="-4.500" r="1.400" fill="#fff"/>';
    var head = '<g transform="translate(' + pt(J.hd) + ") scale(" + d * S + " " + S + ')">' + (k.g ? '<g transform="translate(-14 -8)"><path d="M0 -6 Q-30 -10 -34 14 Q-34 24 -28 30 Q-20 14 0 8Z" fill="' + k.h + '"' + st + "/></g>" : "") + '<circle r="20" fill="' + SK + '"' + st + '/><path d="M19 0 Q26 3 19 7" fill="' + SK + '"' + st + '/><path d="M16 -13 Q4 -14 2 -4 Q-2 8 -12 14 Q-24 6 -21 -8 Q-12 -28 8 -21 Q16 -18 16 -13Z" fill="' + k.h + '"' + st + "/>" + eye + (J.face === "o" ? '<ellipse cx="12" cy="11" rx="4.500" ry="5" fill="#8E2415"' + s19(K19, 2) + "/>" : '<path d="M5 9 Q11 15 16 8" fill="none"' + s19(K19, 3) + "/>") + (J.hat ? '<path d="M-22 -10 Q0 -40 22 -10Z" fill="' + J.hat + '"' + st + "/>" : "") + "</g>";
    return arm(J.hb, el(J.eb), "back hand") + (J.under || "") + leg(J.fb, kn(J.kb), "back foot") + body + leg(J.ff, kn(J.kf), "front foot") + head + (J.hold || "") + arm(J.hf, el(J.ef), "front hand");
  }
  // a standing kid at x, feet at y fy; returns joints that kid42x takes (change what you need)
  function stK(x, fy, s, left, lean) { var d = left ? -1 : 1, l = lean || 0; return { left: left, hip: [x, fy - 33 * s], sh: [x + l, fy - 59 * s], hd: [x + l * 1.2 + d * 2 * s, fy - 85 * s], hf: [x + l + d * 5 * s, fy - 26 * s], hb: [x + l - d * 5 * s, fy - 26 * s], ff: [x + d * 7 * s, fy], fb: [x - d * 7 * s, fy] }; }
  function stM(x, fy, s, left) { var d = left ? -1 : 1; return { left: left, hip: [x, fy - 19 * s], sh: [x + d * 2 * s, fy - 44 * s], hd: [x + d * 8 * s, fy - 66 * s], hf: [x + d * 8 * s, fy - 18 * s], hb: [x - d * 2 * s, fy - 18 * s], ff: [x + d * 6 * s, fy], fb: [x - d * 6 * s, fy] }; }
  function ext(J, o) { for (var k in o) J[k] = o[k]; return J; }
  /* ---------- Mo from the side, drawn from its joints (as kid42x); Mo is the grey mouse ---------- */
  function mo42x(J, s, tag) {
    var d = J.left ? -1 : 1, S = s || 1, t = (tag || "Mo") + " ", st = s19(K19, 3), a = Math.atan2(J.sh[0] - J.hip[0], J.hip[1] - J.sh[1]) * 180 / Math.PI;
    function leg(f, nm) { var L = limb(J.hip, f, 10 * S, 10 * S, -d, MO.c, 7 * S, t + nm); return L.h + '<ellipse cx="' + f1(L.e[0] + d * 4 * S) + '" cy="' + f1(L.e[1] - 3 * S) + '" rx="' + f1(9 * S) + '" ry="' + f1(4.5 * S) + '" fill="' + MO.p + '"' + s19(K19, 2.4) + "/>"; }
    function arm(hn, nm) { var L = limb(J.sh, hn, (J.arm || 14) * S, (J.arm || 14) * S, d, MO.c, 6 * S, t + nm); return L.h + '<circle cx="' + f1(L.e[0]) + '" cy="' + f1(L.e[1]) + '" r="' + f1(4.5 * S) + '" fill="' + MO.p + '"' + s19(K19, 2.2) + "/>"; }
    var tail = '<path d="M' + pt([J.hip[0] - d * 14 * S, J.hip[1] - 4 * S]) + " Q" + pt([J.hip[0] - d * 44 * S, J.hip[1] + 4 * S]) + " " + pt([J.hip[0] - d * 40 * S, J.hip[1] - 30 * S]) + '" fill="none"' + s19(K19, 7 * S) + '/><path d="M' + pt([J.hip[0] - d * 14 * S, J.hip[1] - 4 * S]) + " Q" + pt([J.hip[0] - d * 44 * S, J.hip[1] + 4 * S]) + " " + pt([J.hip[0] - d * 40 * S, J.hip[1] - 30 * S]) + '" fill="none"' + s19(MO.p, 3.5 * S) + "/>";
    var body = rot(J.hip[0], J.hip[1], a, '<g transform="scale(' + d * S + " " + S + ')"><ellipse cx="0" cy="-14" rx="19" ry="22" fill="' + MO.c + '"' + st + '/><ellipse cx="5" cy="-12" rx="11" ry="14" fill="' + MO.l + '"/></g>');
    var head = '<g transform="translate(' + pt(J.hd) + ") scale(" + d * S + " " + S + ')"><circle cx="-10" cy="-20" r="15" fill="' + MO.c + '"' + st + '/><circle cx="-10" cy="-20" r="9" fill="' + MO.e + '"/><path d="M-18 -8 Q-20 -24 0 -24 Q18 -24 26 -4 Q28 6 18 8 Q2 14 -10 8 Q-20 4 -18 -8Z" fill="' + MO.c + '"' + st + '/><circle cx="29" cy="-3" r="5" fill="#FF6F9A"' + s19(K19, 2) + '/><circle cx="8" cy="-8" r="4" fill="' + K19 + '"/><circle cx="9.300" cy="-9.300" r="1.300" fill="#fff"/><path d="M20 2 l14 4 M20 5 l12 8"' + s19("#5B6B86", 1.6) + '/>' + (J.face === "o" ? '<ellipse cx="16" cy="9" rx="3.500" ry="3" fill="#5A1530"/>' : '<path d="M12 7 Q17 11 21 6" fill="none"' + s19(K19, 2.2) + "/>") + "</g>";
    return arm(J.hb, "back hand") + tail + leg(J.fb, "back foot") + body + leg(J.ff, "front foot") + head + (J.hold || "") + arm(J.hf, "front hand");
  }
  /* ---------- a dog from the side, looks right, feet at (0, 0), legs walk with u. k: 0 brown, 1 dark and big, 2 small with spots. The ring of its collar is at (26, -36) ---------- */
  var DOG = [{ c: "#D9964E", k: "#6B3A12", l: "#FFF4E2", e: "#8A5228" }, { c: "#4A4F66", k: "#1E2A4A", l: "#FFFFFF", e: "#2E3246" }, { c: "#FFF4E2", k: "#4A3426", l: "#FFFFFF", e: "#3A2A1E" }];
  function dog42x(n, u, o) {
    o = o || {}; var D = DOG[n], st = s19(D.k, 3), w = (u || 0) * Math.PI * 4, h = "";
    function lg(x, ph, back) { var a = 22 * Math.sin(w + ph); return rot(x, -24, a, '<path d="M0 0 V22"' + s19(D.k, 12) + '/><path d="M0 0 V22"' + s19(back ? D.e : D.c, 6.5) + '/><ellipse cx="3" cy="24" rx="6" ry="3.500" fill="' + (back ? D.e : D.c) + '"' + s19(D.k, 2.4) + "/>"); }
    h += lg(-22, Math.PI, 1) + lg(12, 0, 1);
    h += n === 1 ? '<path d="M-28 -38 Q-40 -44 -42 -58"' + s19(D.k, 15) + ' fill="none"/><path d="M-28 -38 Q-40 -44 -42 -58"' + s19(D.c, 9.5) + ' fill="none"/><path d="M-41.600 -54 L-42 -58"' + s19("#FFFFFF", 9.5) + "/>" : (n === 2 ? '<path d="M-28 -34 Q-46 -44 -38 -56 Q-30 -60 -32 -50"' + s19(D.k, 9) + ' fill="none"/><path d="M-28 -34 Q-46 -44 -38 -56 Q-30 -60 -32 -50"' + s19(D.c, 4) + ' fill="none"/>' : '<path d="M-28 -34 Q-48 -38 -52 -58"' + s19(D.k, 10) + ' fill="none"/><path d="M-28 -34 Q-48 -38 -52 -58"' + s19(D.c, 5) + ' fill="none"/>');
    h += '<ellipse cx="0" cy="-32" rx="32" ry="14" fill="' + D.c + '"' + st + "/>" + (n < 2 ? '<path d="M-6 -20 Q4 -30 18 -22 Q8 -18 -6 -20Z" fill="' + D.l + '"/>' : "") + (n === 2 ? '<circle cx="-12" cy="-36" r="5" fill="' + D.e + '"/><circle cx="6" cy="-28" r="4" fill="' + D.e + '"/>' : "");
    h += lg(-14, 0) + lg(20, Math.PI);
    h += '<path d="M18 -40 H30" ' + s19(o.collar || "#E5533D", 6) + '/><circle cx="26" cy="-36" r="3.500" fill="#FFD84D"' + s19(D.k, 2) + "/>";
    h += '<circle cx="34" cy="-50" r="14" fill="' + D.c + '"' + st + '/><path d="M40 -48 Q54 -48 54 -42 Q52 -36 40 -38Z" fill="' + D.l + '"' + st + '/><ellipse cx="53" cy="-45" rx="3.500" ry="3" fill="' + K19 + '"/><circle cx="37" cy="-54" r="2.600" fill="' + K19 + '"/>';
    // dog 1: long muzzle, tongue, light eyebrow and a long hanging ear, so that nobody takes it for a cat
    if (n === 1) h += '<path d="M48 -36 Q50 -24 56 -27 Q59 -32 56 -38Z" fill="#FF7E9D"' + st + '/><path d="M38 -52 Q50 -53 62 -49 Q66 -42 60 -38 Q50 -35 38 -37Z" fill="#FFFFFF"' + st + '/><ellipse cx="61" cy="-48" rx="4.500" ry="3.600" fill="' + K19 + '"/><circle cx="39" cy="-57" r="4" fill="#FFFFFF"/><circle cx="39.500" cy="-56" r="2.400" fill="' + K19 + '"/><path d="M35 -62 Q39 -65 43 -62"' + s19("#E8A25A", 3) + ' fill="none"/>';
    h += n === 1 ? '<path d="M27 -62 Q11 -62 13 -38 Q17 -28 25 -36 Q31 -46 32 -58Z" fill="' + D.e + '"' + st + "/>" : '<path d="M26 -60 Q14 -58 18 -40 Q26 -44 30 -56Z" fill="' + D.e + '"' + st + "/>";
    return h;
  }
  /* ---------- the school garden. t: dawn | day | eve; kites: how many are stuck in the tree; tree: 0 leaves it out. The left part (x 20 ... 300, y 250 ... 325) is left free for the pond ---------- */
  function gar42x(o) {
    o = o || {}; var t = o.t || "day", sky = { dawn: "#FFD9B8", day: "#BFE6FF", eve: "#FFB37A" }[t], h = R30(0, 0, 600, 330, 0, sky);
    h += t === "day" ? '<circle cx="80" cy="54" r="24" fill="#FFD84D"' + s19("#E0A800", 3) + "/>" : '<circle cx="' + (t === "dawn" ? 90 : 120) + '" cy="196" r="34" fill="' + (t === "dawn" ? "#FFE08A" : "#FF7A3D") + '"/>';
    h += R30(150, 120, 150, 90, 6, "#F2E3C6", K19, 4) + '<path d="M140 122 L225 82 L310 122Z" fill="#C9553F"' + s19(K19, 4) + "/>" + R30(170, 140, 30, 28, 3, "#CDE7FF", K19, 3) + R30(250, 140, 30, 28, 3, "#CDE7FF", K19, 3) + R30(212, 168, 28, 42, 3, "#8A5A34", K19, 3);
    h += R30(0, 206, 600, 124, 0, GR[0]) + '<path d="M0 206 H600"' + s19(K19, 4) + "/>";
    h += [[330, 300], [372, 312], [560, 300], [588, 318]].map(function (p) { return '<path d="M' + p[0] + " " + (p[1] + 10) + " V" + p[1] + '"' + s19("#2FA36B", 4) + '/><circle cx="' + p[0] + '" cy="' + (p[1] - 6) + '" r="7" fill="#F48FB1"' + s19(K19, 2.4) + "/>"; }).join("");
    if (o.tree !== 0) {
      h += '<path d="M455 210 L462 96 M462 132 L420 100 M462 120 L508 92 M462 150 L500 138"' + s19(K19, 22) + '/><path d="M455 210 L462 96 M462 132 L420 100 M462 120 L508 92 M462 150 L500 138"' + s19("#8A5A34", 14) + "/>";
      h += [[400, 70, 52], [470, 40, 60], [540, 76, 52], [430, 120, 42], [520, 126, 40]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#3FA35B"' + s19(K19, 4) + "/>"; }).join("") + [[400, 70, 44], [470, 40, 52], [540, 76, 44], [430, 120, 34], [520, 126, 32]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#3FA35B"/>'; }).join("");
      var K = [[420, 84, "#FFD84D", 26], [528, 104, "#5BC0BE", -20]];
      K.slice(0, o.kites || 0).forEach(function (q) { h += gAt(q[0], q[1], 0.75, kite42x(q[2], { stuck: 1, a: q[3] })) + kitS42x(q[0], q[1] + 4, q[0] + 18, q[1] + 96, "#F4F0E6"); });
    }
    return h;
  }
  /* ---------- the mole pushes the box up. u 0: only the earth moves; 1: the box stands on the heap and the mole looks out beside it. Middle of the heap at (300, 306) ---------- */
  function mole42x(u) {
    u = cl(u || 0); var hh = 26 + 12 * seg(u, 0, 0.3) + 4 * Math.sin(u * Math.PI * 10) * (1 - u), top = 306 - hh, h = "";
    var by = mix(306 + 64, top + 8, ez(seg(u, 0.3, 0.8))), my = mix(360, top + 6, ez(seg(u, 0.75, 1)));
    h += gAt(300, by, 1, box42x({}));
    h += gAt(368, my, 1, '<path d="M-24 0 Q-26 -40 0 -42 Q26 -40 24 0Z" fill="#5B4A5E"' + s19(K19, 4) + '/><ellipse cx="2" cy="-26" rx="9" ry="7" fill="#FF8FB1"' + s19(K19, 3) + '/><circle cx="-10" cy="-32" r="3" fill="' + K19 + '"/><circle cx="12" cy="-32" r="3" fill="' + K19 + '"/><path d="M-20 -6 l-6 -6 M-16 -4 l-4 -9 M20 -6 l6 -6 M16 -4 l4 -9"' + s19("#FFB3C8", 4) + "/>");
    h += R30(190, 312, 220, 18, 0, GR[0]);
    h += '<path d="M206 312 Q232 ' + f1(top + 6) + " 300 " + f1(top) + " Q368 " + f1(top + 6) + ' 394 312Z" fill="#8A5A34"' + s19(K19, 4) + '/><path d="M238 296 q10 -6 18 0 M330 290 q10 -6 18 0 M276 304 q8 -5 14 0"' + s19("#5E3A1C", 3) + " fill=\"none\"/>";
    [[260, 0.4, -40], [300, 0.7, 0], [340, 0.2, 40], [282, 0.9, -20], [322, 0.55, 22]].forEach(function (c) { var k = (u * 3 + c[1]) % 1, f = 1 - u; if (f > 0.05) h += '<circle cx="' + f1(c[0] + c[2] * k) + '" cy="' + f1(top - 6 - 40 * Math.sin(k * Math.PI)) + '" r="' + f1(5 * f + 2) + '" fill="#8A5A34"' + s19(K19, 2.4) + "/>"; });
    return h;
  }
  /* ---------- the metal box, middle of its bottom at (0, 0); o.open: 0 ... 1 the lid opens ---------- */
  function box42x(o) {
    o = o || {}; var u = cl(o.open || 0), h = "";
    if (u > 0) h += R30(-46, -64, 92, 10, 3, "#3E4A66", K19, 3);
    h += R30(-50, -58, 100, 58, 8, "#9AA8BE", K19, 4) + '<path d="M-50 -30 H50"' + s19("#7C8AA2", 4) + '/><circle cx="-38" cy="-12" r="3.500" fill="' + K19 + '"/><circle cx="38" cy="-12" r="3.500" fill="' + K19 + '"/><circle cx="-38" cy="-46" r="3.500" fill="' + K19 + '"/><circle cx="38" cy="-46" r="3.500" fill="' + K19 + '"/>';
    h += rot(-50, -58, -100 * ez(u), R30(-2, -14, 104, 16, 5, "#B8C4D6", K19, 4) + (u < 0.5 ? R30(46, -6, 12, 14, 3, "#FFD84D", K19, 3) : ""));
    return h;
  }
  // a wrapped present, middle of its bottom at (0, 0); c: [paper, ribbon]
  function pre42x(c) { c = c || ["#E5533D", "#FFD84D"]; return R30(-26, -40, 52, 40, 4, c[0], K19, 4) + R30(-6, -40, 12, 40, 0, c[1], K19, 3) + R30(-29, -50, 58, 12, 3, c[0], K19, 4) + R30(-6, -50, 12, 12, 0, c[1], K19, 3) + '<path d="M0 -50 Q-22 -70 -16 -52Z M0 -50 Q22 -70 16 -52Z" fill="' + c[1] + '"' + s19(K19, 3) + "/>"; }
  // a card with one or two lines of text that fit, middle at (0, 0)
  function crd42x(t, fs) { fs = fs || 22; var W = t.split(" "), L = [t], i, best = 1e9; if (wd20(t, fs) > 260) { for (i = 1; i < W.length; i++) { var a = W.slice(0, i).join(" "), b = W.slice(i).join(" "), m = Math.max(wd20(a, fs), wd20(b, fs)); if (m < best) { best = m; L = [a, b]; } } } var w = Math.max.apply(null, L.map(function (x) { return wd20(x, fs); })) + 40, hh = L.length * fs * 1.25 + 24; return R30(-w / 2, -hh / 2, w, hh, 10, "#FFF8E8", "#8A5A34", 4) + L.map(function (x, j) { return tt9(x, 0, f1(-hh / 2 + 12 + fs * 0.95 + j * fs * 1.25), fs, K19, 800); }).join(""); }
  /* ---------- a kite, middle at (0, 0); its string is tied at (0, 4). o.stuck: tipped over, o.a: angle ---------- */
  function kite42x(c, o) { o = o || {}; c = c || "#FFD84D"; return rot(0, 0, o.stuck ? (o.a || 24) : 0, '<path d="M0 -40 L28 0 L0 46 L-28 0Z" fill="' + c + '"' + s19(K19, 4) + '/><path d="M0 -40 V46 M-28 0 H28"' + s19(K19, 2.4) + '/><path d="M0 46 Q-12 58 0 70 Q12 82 0 94"' + s19(K19, 2.4) + ' fill="none"/><path d="M-7 62 L7 70 M-7 70 L7 62 M-7 86 L7 94 M-7 94 L7 86"' + s19("#E5533D", 4) + "/>"); }
  // a kite string between two points, hanging in a soft curve
  function kitS42x(x1, y1, x2, y2, c) { var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), p = '<path d="M' + f1(x1) + " " + f1(y1) + " Q" + f1((x1 + x2) / 2 + L * 0.08) + " " + f1((y1 + y2) / 2 + L * 0.18) + " " + f1(x2) + " " + f1(y2) + '" fill="none"'; return p + s19(K19, 4.5) + "/>" + p + s19(c || "#F4F0E6", 2) + "/>"; }
  /* ---------- the pond with the duck (left part of the garden); wx: where its right bank is ---------- */
  function pond42x(o) { o = o || {}; var r = o.r || 140; return '<ellipse cx="' + (r + 20) + '" cy="290" rx="' + r + '" ry="36" fill="' + WAT[0] + '"' + s19(WAT[1], 4) + '/><path d="M60 292 q12 -6 24 0 M150 304 q12 -6 24 0 M210 284 q12 -6 24 0"' + s19("#fff", 3) + ' fill="none"/>' + (o.duck === 0 ? "" : gAt(o.dx || 74, 286, 1, '<path d="M-20 0 Q-24 -18 -6 -18 H8 Q22 -18 20 0Z" fill="#fff"' + s19(K19, 3) + '/><path d="M-22 -6 L-30 -14 L-20 -12Z" fill="#fff"' + s19(K19, 3) + '/><circle cx="12" cy="-24" r="9" fill="#fff"' + s19(K19, 3) + '/><path d="M20 -26 L30 -22 L20 -19Z" fill="#FF9A3D"' + s19("#A84B0A", 2.4) + '/><circle cx="14" cy="-26" r="2" fill="' + K19 + '"/>')) + '<path d="M28 270 V246 M36 274 V240 M44 272 V250"' + s19("#2F7A3A", 4) + "/>"; }
  /* ---------- the rowing boat from the side, middle of its bottom at (0, 0), front to the right, 210 long, room for two on its benches (x -46 and 40, at y -20).
     o.hole: 0 ... 1 water comes in through the hole and the boat sits lower ---------- */
  function boat42x(o) {
    o = o || {}; var u = cl(o.hole || 0), h = "", y = 10 * u;
    if (u > 0) h += '<path d="M-58 ' + f1(-34 + y) + " Q-48 " + f1(-34 + y - 56 * u) + " -40 " + f1(-34 + y) + '" fill="none"' + s19(WAT[1], 10) + '/><path d="M-58 ' + f1(-34 + y) + " Q-48 " + f1(-34 + y - 56 * u) + " -40 " + f1(-34 + y) + '" fill="none"' + s19(WAT[0], 4) + "/>" + [[-64, -40], [-34, -44], [-50, -54]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + f1(c[1] + y - 30 * u) + '" r="' + f1(3 + 2 * u) + '" fill="' + WAT[0] + '"' + s19(WAT[1], 2) + "/>"; }).join("");
    h += '<path d="M-100 ' + f1(-36 + y) + " Q0 " + f1(-46 + y) + " 104 " + f1(-40 + y) + " Q0 " + f1(-32 + y) + " -100 " + f1(-36 + y) + 'Z" fill="' + (u > 0 ? mixC("#5A3A1E", WAT[0], u) : "#5A3A1E") + '"' + s19(K19, 3) + "/>";
    h += '<path d="M-105 ' + f1(-38 + y) + " Q-8 " + f1(-30 + y) + " 108 " + f1(-42 + y) + " Q96 " + f1(-8 + y) + " 66 " + f1(y) + " H-70 Q-98 " + f1(-8 + y) + " -105 " + f1(-38 + y) + 'Z" fill="#C9553F"' + s19(K19, 4) + '/><path d="M-102 ' + f1(-30 + y) + " Q-8 " + f1(-22 + y) + " 104 " + f1(-34 + y) + '" fill="none"' + s19("#F4F0E6", 5) + '/><circle cx="96" cy="' + f1(-34 + y) + '" r="4" fill="#FFD84D"' + s19(K19, 2.4) + "/>";
    if (o.hole != null) h += '<ellipse cx="-50" cy="' + f1(-12 + y) + '" rx="7" ry="5" fill="' + K19 + '"/>';
    return h;
  }
  function mixC(a, b, u) { var A = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), B = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); }); return "#" + A.map(function (x, i) { var v = Math.round(mix(x, B[i], u)).toString(16); return v.length < 2 ? "0" + v : v; }).join(""); }
  /* ---------- the bike upside down: Kim kneels beside it and turns the wrench on the back wheel; the wheel spins with u; Dino stands and watches ---------- */
  function whl(x, y, r, a) { var sp = ""; for (var i = 0; i < 4; i++) sp += rot(x, y, a + i * 45, '<path d="M' + -r + " 0 H" + r + '"' + s19("#8FA0BA", 2.4) + "/>"); return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#E3EEFF"' + s19(K19, 9) + '/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none"' + s19("#3A3F55", 5) + "/>" + sp + rot(x, y, a, '<path d="M0 ' + (-r + 2) + ' V-' + (r - 12) + '"' + s19("#E5533D", 5) + "/>") + '<circle cx="' + x + '" cy="' + y + '" r="7" fill="#FFD84D"' + s19(K19, 3) + "/>"; }
  function bikF42x(w1, w2, u) {
    CUR = "bikF42x"; u = cl(u || 0); var h = "", R = [372, 206], F = [226, 206], BB = [300, 196], SC = [326, 262], HT = [256, 260], C = "#2FA36B";
    var th = 50 + 15 * Math.sin(u * Math.PI * 2), E = [R[0] + 52 * Math.cos(th * Math.PI / 180), R[1] + 52 * Math.sin(th * Math.PI / 180)];
    h += w2 === "Dino" || !w2 ? gAt(110, 316, 0.95, din51({})) : gAt(110, 316, 1, kid40(w2, {}));
    h += whl(F[0], F[1], 38, u * 720) + whl(R[0], R[1], 38, u * 720);
    [[HT, F], [BB, R], [SC, R], [HT, SC], [HT, BB], [BB, SC]].forEach(function (q) { h += line(q[0], q[1], K19, 11) + line(q[0], q[1], C, 6); });
    h += line(SC, [330, 286], K19, 9) + line(SC, [330, 286], "#8FA0BA", 4) + '<ellipse cx="332" cy="292" rx="18" ry="7" fill="#3A3F55"' + s19(K19, 3) + "/>";
    h += line(HT, [252, 284], K19, 9) + line(HT, [252, 284], "#8FA0BA", 4) + line([230, 290], [274, 290], K19, 10) + line([230, 290], [274, 290], "#8FA0BA", 5) + '<circle cx="230" cy="292" r="6" fill="#3A3F55"' + s19(K19, 2.4) + '/><circle cx="274" cy="292" r="6" fill="#3A3F55"' + s19(K19, 2.4) + "/>";
    h += '<circle cx="300" cy="196" r="9" fill="#8FA0BA"' + s19(K19, 3) + "/>";
    var wr = rot(R[0], R[1], th, '<path d="M0 0 H52"' + s19(K19, 12) + '/><path d="M0 0 H52"' + s19("#C9D3E2", 6) + '/><path d="M-12 -10 A13 13 0 1 0 -12 10 L-4 4 V-4Z" fill="#C9D3E2"' + s19(K19, 3) + "/>");
    var k = w1 || "Kim", hip = [438, 282], sh = [430, 254];
    h += kid42x(k, { left: 1, hip: hip, sh: sh, hd: [426, 228], hf: E, hb: [446, 280], ff: [450, 300], fb: [470, 300], kf: -1, kb: -1, eb: -1, hold: wr }, 1.1, k);
    return h;
  }
  /* ---------- Mo walks three different dogs; every lead runs unbroken from a collar into Mo's hand; they walk with u ---------- */
  function dogs42x(u) {
    u = u || 0; CUR = "dogs42x"; var gx = mix(-50, 30, cl(u)), x = 150 + gx, w = u * Math.PI * 4, s = 1.1, h = "";
    var hip = [x, 300 - 16 * s + 2 * Math.abs(Math.sin(w))], sh = [x + 4, 300 - 42 * s], hd = [x + 12, 300 - 66 * s], hand = [x + 26, 300 - 46 * s];
    var D = [[x + 120, 314, 0, 1.0, "#E5533D"], [x + 236, 296, 1, 1.15, "#2F6FD6"], [x + 346, 318, 2, 0.8, "#FFD84D"]];
    D.slice().sort(function (a, b) { return a[1] - b[1]; }).forEach(function (q, i) { var c = [q[0] + 26 * q[3], q[1] - 36 * q[3]], m = [(hand[0] + c[0]) / 2, Math.max(hand[1], c[1]) + 4 + 9 * q[2]], p = '<path d="M' + pt(hand) + " Q" + pt(m) + " " + pt(c) + '" fill="none"'; h += gAt(q[0], q[1], q[3], dog42x(q[2], u + q[2] * 0.13, { collar: q[4] })) + p + s19(K19, 5.5) + "/>" + p + s19(q[4], 2.6) + "/>"; });
    h += mo42x({ hip: hip, sh: sh, hd: hd, hf: hand, hb: [x - 6 + 6 * Math.sin(w), 300 - 26 * s], ff: [x + 10 + 10 * Math.sin(w), 300], fb: [x - 8 - 10 * Math.sin(w), 300] }, s, "Mo");
    return h;
  }
  /* ---------- Mo and Mia sit in the boat on the pond and row, the oars in their hands; one stroke while u goes 0 ... 1 ---------- */
  function oar(P, a) { var d = [Math.cos(a), Math.sin(a)], A = [P[0] - 30 * d[0], P[1] - 30 * d[1]], B = [P[0] + 56 * d[0], P[1] + 56 * d[1]]; return { h: line(A, B, K19, 9) + line(A, B, "#D9A05B", 4) + rot(B[0], B[1], a * 180 / Math.PI, R30(-6, -9, 30, 18, 6, "#D9A05B", K19, 3)), g1: [P[0] - 26 * d[0], P[1] - 26 * d[1]], g2: [P[0] - 16 * d[0], P[1] - 16 * d[1]] }; }
  function row42x(u) {
    u = u || 0; var bx = 150 + 20 * cl(u), a = (62 + 16 * Math.sin(u * Math.PI * 2)) * Math.PI / 180, h = pond42x({ duck: 0, r: 150 }); CUR = "row42x";
    var by = 300, O1 = oar([bx - 36, by - 38], a), O2 = oar([bx + 66, by - 40], a);
    h += mo42x({ hip: [bx - 60, by - 32], sh: [bx - 56, by - 58], hd: [bx - 48, by - 80], hf: O1.g1, hb: O1.g2, ff: [bx - 42, by - 20], fb: [bx - 46, by - 18] }, 1.05, "Mo");
    h += kid42x("Mia", { hip: [bx + 40, by - 30], sh: [bx + 42, by - 58], hd: [bx + 46, by - 85], hf: O2.g1, hb: O2.g2, ff: [bx + 66, by - 16], fb: [bx + 60, by - 14] }, 1, "Mia");
    h += gAt(bx, by, 1, boat42x({})) + O1.h + O2.h;
    return h;
  }
  /* ---------- Ben stands on the bank and holds the rope; Kim pulls along it and steps out of the boat (u 0 in the boat, 1 on the bank) ---------- */
  // the point on the line a-b that is r away from p, ahead of p (towards b)
  function onL(a, b, p, r) { var best = b, bd = 1e9; for (var t = 0; t <= 1; t += 0.005) { var q = pmx(a, b, t); if (q[0] < p[0]) continue; var dd = Math.abs(Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1])) - r); if (dd < bd) { bd = dd; best = q; } } return best; }
  function hull(x, y) { return gAt(x, y, 1, '<path d="M-105 -38 Q-8 -30 108 -42 Q96 -8 66 0 H-70 Q-98 -8 -105 -38Z" fill="#C9553F"' + s19(K19, 4) + '/><path d="M-102 -30 Q-8 -22 104 -34" fill="none"' + s19("#F4F0E6", 5) + '/><circle cx="96" cy="-34" r="4" fill="#FFD84D"' + s19(K19, 2.4) + "/>"); }
  function rope42x(u) {
    CUR = "rope42x"; u = ez(cl(u || 0)); var h = R30(0, 206, 600, 124, 0, GR[0]) + pond42x({ r: 140, duck: 0 }), Rb = [272, 264];
    var B = ext(stK(476, 304, 1, 1, 6), {}), Hf = [B.sh[0] - 26, B.sh[1] + 6], dx = Hf[0] - Rb[0], dy = Hf[1] - Rb[1], dl = Math.sqrt(dx * dx + dy * dy), Hb = [Hf[0] + 12 * dx / dl, Hf[1] + 12 * dy / dl];
    B.hf = Hf; B.hb = Hb; B.ff = [466, 304]; B.fb = [486, 304];
    h += gAt(176, 298, 1, boat42x({}));
    var p = '<path d="M' + pt(Rb) + " L" + pt(Hb) + " Q" + pt([Hb[0] + 40, Hb[1] - 4]) + " 516 292 Q506 306 540 306" + '" fill="none"'; h += p + s19(K19, 8) + "/>" + p + s19("#D9A05B", 4) + "/>" + '<ellipse cx="540" cy="306" rx="22" ry="7" fill="none"' + s19(K19, 7) + '/><ellipse cx="540" cy="306" rx="22" ry="7" fill="none"' + s19("#D9A05B", 3) + "/>";
    h += kid42x("Ben", B, 1, "Ben");
    var hip = pmx([246, 262], [330, 276], u), sh = pmx([262, 238], [342, 251], u), hd = pmx([268, 212], [348, 225], u);
    h += kid42x("Kim", { hip: hip, sh: sh, hd: hd, hf: onL(Rb, Hf, sh, 25), hb: onL(Rb, Hf, sh, 12), ff: pmx([262, 288], [348, 304], u), fb: pmx([236, 288], [308, 300], u) }, 1, "Kim");
    if (u < 0.5) h += hull(176, 298);
    return h;
  }
  /* ---------- Mo gives Kim a flower: it goes from Mo's hand into Kim's hand ---------- */
  function flw42x(u) {
    CUR = "flw42x"; u = cl(u || 0); var M = stM(226, 316, 1.2), K = stK(332, 316, 1.15, 1), h = "";
    M.arm = 18; var dx = K.sh[0] - M.sh[0], dy = K.sh[1] - M.sh[1], dl = Math.sqrt(dx * dx + dy * dy), Mt = [M.sh[0] + 42 * dx / dl, M.sh[1] + 42 * dy / dl + 22];
    var A = [M.sh[0] + 32, M.sh[1] + 26], B = [K.sh[0] - 26, K.sh[1] + 26], F = u < 0.5 ? pmx(A, Mt, ez(seg(u, 0.1, 0.5))) : pmx(Mt, B, ez(seg(u, 0.5, 0.9)));
    var fl = '<path d="M' + pt([F[0], F[1] + 6]) + " V" + f1(F[1] - 24) + '"' + s19(K19, 6) + '/><path d="M' + pt([F[0], F[1] + 6]) + " V" + f1(F[1] - 24) + '"' + s19("#2FA36B", 3) + '/><path d="M' + pt([F[0], F[1] - 8]) + ' q12 -10 16 2 q-10 6 -16 -2Z" fill="#2FA36B"' + s19(K19, 2.4) + "/>" + [0, 72, 144, 216, 288].map(function (d) { return rot(F[0], F[1] - 30, d, '<ellipse cx="0" cy="-9" rx="6" ry="9" fill="#F48FB1"' + s19(K19, 2.4) + "/>"); }).join("") + '<circle cx="' + f1(F[0]) + '" cy="' + f1(F[1] - 30) + '" r="6" fill="#FFD84D"' + s19(K19, 2.4) + "/>";
    if (u < 0.55) M.hf = F; if (u > 0.45) K.hf = [F[0] + 2, F[1] - 6];
    h += mo42x(M, 1.2, "Mo") + kid42x("Kim", K, 1.15, "Kim");
    return h + fl;
  }
  return { gar42x: gar42x, mole42x: mole42x, box42x: box42x, pre42x: pre42x, crd42x: crd42x, kite42x: kite42x, kitS42x: kitS42x, pond42x: pond42x, boat42x: boat42x, bikF42x: bikF42x, dogs42x: dogs42x, row42x: row42x, rope42x: rope42x, flw42x: flw42x, kid42x: kid42x, mo42x: mo42x, dog42x: dog42x, miss: miss };
})();
