  /* ===================== The Float Parade, the lesson: street, sentences and tasks (the bike itself comes from tb/bike.js) ===================== */
  var SX22 = 1.1;
  // the verbs of do22, with the action easy to see: a microphone, a twirl, a spoon, a high jump
  function mic22() { return '<g transform="translate(-19 -58) rotate(28)"><path d="M0 4 V30"' + s19(K19, 9) + '/><path d="M0 4 V30"' + s19("#5B6B86", 4) + '/><circle r="9" fill="#8FA4C4"' + s19(K19) + '/><path d="M-6 -2 H6 M-5 3 H5"' + s19(K19, 1.6) + "/></g>"; }
  function W22(w, v) {
    var F = who22(w), m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    if (v === "sing") return m("sng19", F("", "o")) + mic22() + note19(-44, -92, "#8C5BD9") + note19(48, -104, "#E5533D") + note19(56, -64, "#2F6FD6");
    if (v === "dance") return note19(-52, -92, "#E5533D") + note19(54, -96, "#2F6FD6") + m("twl22", m("dnc19", F("up", "")));
    if (v === "jump") return '<path d="M-26 -4 v-16 M0 2 v-16 M26 -4 v-16"' + s19("#fff", 5) + "/>" + m("hjp22", F("up", ""));
    if (v === "soup") return F("", "o") + gAt(0, -8, 0.62, soup19(1)) + '<g class="spo22"><path d="M10 -40 L30 -58"' + s19("#5B6B86", 6) + '/><path d="M10 -40 L30 -58"' + s19("#fff", 2.4) + '/><ellipse cx="7" cy="-37" rx="8" ry="5.500" fill="#F5A623"' + s19("#5B6B86", 2.6) + "/></g>";
    return do22(w, v);
  }
  // Mo and Bolt roll along on boards
  function brd22(x) { return '<g transform="translate(' + x + ' 312)"><rect x="-32" y="-15" width="64" height="8" rx="4" fill="#FFD84D"' + s19("#8A5A08") + "/>" + [-20, 20].map(function (w) { return '<g transform="translate(' + w + ' -4)"><g class="whlS22"><circle r="6" fill="#fff"' + s19(K19, 3) + '/><path d="M-5 0 H5"' + s19("#7E93B8", 2) + "/></g></g>"; }).join("") + "</g>"; }
  function np22(h) { return h.replace('<g class="pop">', "<g>"); } // no new entrance at every step
  function cast22() { return brd22(42) + '<g id="moH">' + np22(mo(42, 298, 0.6)) + "</g>" + brd22(560) + np22(prof(560, 298, 0.52)); }
  /* ---------- the stage ---------- o: w (world html), p (place), ride, grp, act, its, ui, cast (html; not given = Mo and Bolt), sgn */
  function wld22(p) { return stre22({ p: p }) + pass22(); }
  function st22(o) {
    o = o || {}; LM.sc = null;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + (o.w || wld22(o.p)) + '</g><g id="sgn">' + (o.sgn || "") + '</g><g id="cst">' + (o.cast == null ? cast22() : o.cast) + '</g><g id="grp">' + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="its">' + (o.its || "") + '</g><g id="sb"></g><g id="fx"></g>')); board(false); cls("sv", "stop22", !o.ride);
  }
  function ride22(on) { cls("sv", "stop22", on === false); }
  // the road turns: a new street comes in from the left
  function turn22(p, more) { var w = $("wld"); if (!w) return; w.innerHTML = '<g class="swp22">' + wld22(p) + '<g class="old22" transform="translate(600 0)">' + w.innerHTML + "</g></g>"; setG("sgn", ""); ride22(); var b = $("t1b"); if (b) { b.classList.remove("lea22"); void b.getBoundingClientRect(); b.classList.add("lea22"); } SFX.whoosh(); later(function () { var e = w.querySelector(".old22"); if (e) e.parentNode.removeChild(e); }, 1200); if (more) later(more, 950); }
  // a road sign between the riders: straight on (and), a turn (but)
  function arr22(k, c) { return k === "and" ? '<path d="M0 15 V-13 M-11 -3 L0 -15 L11 -3" fill="none"' + s19(c, 7) + "/>" : '<path d="M11 16 V2 Q11 -7 2 -7 H-12 M-3 -17 L-14 -7 L-3 3" fill="none"' + s19(c, 7) + "/>"; }
  function sign22(k, x) { var c = D22[k]; return '<g transform="translate(' + (x || 300) + ' 262)"><path d="M0 0 V-54"' + s19("#5B6B86", 7) + '/><g transform="translate(0 -84)"><g class="cldn16"><rect x="-27" y="-27" width="54" height="54" rx="12" fill="#fff"' + s19(c[1], 5) + "/>" + arr22(k, c[0]) + "</g></g></g>"; }
  /* ---------- halves ---------- */
  function sup22() {} // every float has its own wheels
  function T22(a, b, t, o) { return tan22("t1", 300, 306, SX22, a, b, t, o); }
  function join22(t) { rm("t1Aw"); rm("t1Bw"); setG("t1L", link22(t, t)); SFX.click(); }
  /* ---------- the sentence: a row of cards ---------- P: [[text, "one" | "two" | "and" | "but" | "", id]]; "" text = an empty card */
  var R22 = { P: {} };
  function row22(P, o) {
    o = o || {}; var fs = o.fs || 28, mx = o.max || 586, y = o.y || 34, x0 = o.x || 300, W, S, h = "", X, gp = function (i) { return P[i + 1] ? (P[i + 1][1] && P[i + 1][1] === P[i][1] ? 2 : 7) : 0; };
    for (;;) { W = P.map(function (p) { return p[0] ? w22(p[0], fs) + 24 : 60; }); S = W.reduce(function (q, w, i) { return q + w + gp(i); }, 0); if (S <= mx) break; fs *= 0.98; }
    R22 = { P: {}, y: y, fs: fs }; X = x0 - S / 2;
    P.forEach(function (p, i) { var c = D22[p[1]] || ["", "#5A2A9E", "#fff"], H = fs * 1.72, w = W[i], x = X + w / 2; R22.P[p[2]] = { x: x, w: w, k: p[1] }; h += '<g id="' + p[2] + '" class="mv" style="transform:translate(' + x.toFixed(1) + "px," + y + 'px)"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="11" fill="' + (p[0] ? c[2] : "#FFF7DC") + '"' + s19(p[0] ? c[1] : "#8A5A08", 4) + "/>" + (p[0] ? tt9(p[0], 0, fs * 0.35, fs, K19, 700) : tt9("?", 0, fs * 0.35, fs, "#8A5A08", 800)) + '<rect x="' + (-w / 2 - 3) + '" y="' + (-H / 2 - 10) + '" width="' + (w + 6) + '" height="' + (H + 20) + '" fill="#fff" fill-opacity="0"/></g>'; X += w + gp(i); });
    return h;
  }
  function w22(t, fs) { var w = 0, i, c; for (i = 0; i < t.length; i++) { c = t.charAt(i); w += /[mwMW]/.test(c) ? 0.8 : /[il.,'!j]/.test(c) ? 0.27 : /[ tfr]/.test(c) ? 0.36 : /[A-Z]/.test(c) ? 0.62 : 0.54; } return w * fs; }
  // the usual row: sentence one, the joining word, sentence two; col 0 = neutral
  function rs22(a, t, b, o) { o = o || {}; var c = o.col !== 0; setG("sb", row22([[a, c ? "one" : "", "sa"], [t, c ? t : "", "st"], [b, c ? "two" : "", "sb1"]].filter(function (p) { return p[0] != null; }), o)); }
  function lt22(key, a, t, b) { var m = {}; if (a) m.sa = a; if (t) m.st = t; if (b) m.sb1 = b; light20(key, m); }
  // a label right under the words it explains, in their colour
  function lab22(a, z, t, zh, d) { // d: -1 the label ends at the right edge of its words, 1 it starts at their left edge
    var A = R22.P[a], Z = R22.P[z || a], c = D22[A.k] || ["", "#5A2A9E", "#fff"], x0 = A.x - A.w / 2, x1 = Z.x + Z.w / 2, y = R22.y + R22.fs * 0.86 + 6, w = Math.max(w22(t, 24), zh.length * 19) + 26, m = Math.min(Math.max(d && w > x1 - x0 - 6 ? (d < 0 ? x1 - w / 2 - 2 : x0 + w / 2 + 2) : (x0 + x1) / 2, w / 2 + 4), 596 - w / 2);
    return '<g id="' + "lb" + a + '"><path d="M' + (x0 + 5) + " " + y + " v7 H" + (x1 - 5) + ' v-7" fill="none"' + s19(c[1], 5) + '/><g class="cldn16"><rect x="' + (m - w / 2) + '" y="' + (y + 10) + '" width="' + w + '" height="54" rx="13" fill="' + c[2] + '"' + s19(c[1], 4.5) + "/>" + tt9(t, m, y + 34, 24, c[1], 800) + tt9(zh, m, y + 57, 19, K19, 700) + "</g></g>";
  }
  function add22(h) { var u = $("ui"); if (u && h) { u.insertAdjacentHTML("beforeend", h); SFX.pop(); } }
  // a word with its meaning on a white card
  function trm22(t, zh, x, y, k, big) { var c = k ? D22[k][1] : "#1D3F8A", f = big || 28, w = Math.max(w22(t, f), zh.length * f * 0.78) + 40; return '<g class="cldn16"><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + f * 2.45 + '" rx="16" fill="#fff"' + s19(c, 5) + "/>" + tt9(t, x, y + f * 1.12, f, c, 800) + tt9(zh, x, y + f * 2.02, f * 0.74, K19, 700) + "</g>"; }
  /* ---------- riders who do something special ---------- */
  function big22(w, s) { return gAt(0, 0, s, who22(w)("", "")); }
  function bub22(x, y, h) { return '<g transform="translate(' + x + " " + y + ')"><circle cx="-34" cy="34" r="5" fill="#fff"' + s19(K19, 2.4) + '/><circle cx="-26" cy="22" r="8" fill="#fff"' + s19(K19, 2.6) + '/><ellipse rx="36" ry="27" fill="#fff"' + s19(K19, 3) + "/>" + h + "</g>"; }
  function loud22() { return W22("lion", "sing") + note19(-62, -50, "#2F6FD6", 1.3) + note19(-14, -124, "#D6247A", 1.3); }
  function want22() { return who22("bear")("up", "o") + bub22(66, -112, gAt(0, 4, 1, pie19())); }
  function hot22(w) { return who22(w)("", "o") + '<g transform="translate(40 -122)"><g class="shw22"><circle r="14" fill="#FFD84D"' + s19("#D98A0A") + '/><path d="M0 -21 V-26 M0 21 V26 M-21 0 H-26 M21 0 H26 M-15 -15 L-19 -19 M15 15 L19 19 M15 -15 L19 -19 M-15 15 L-19 19"' + s19("#F28C1E", 4) + '/></g></g><g fill="#4FA3F0"' + s19("#1D4F8F", 2) + ">" + [[-27, -92, 0], [27, -84, 0.3]].map(function (p) { return '<g transform="translate(' + p[0] + " " + p[1] + ')"><path class="drp22" style="animation-delay:-' + p[2] + 's" d="M0 -8 Q7 2 0 5 Q-7 2 0 -8Z"/></g>'; }).join("") + '</g><circle cx="-12" cy="-76" r="5" fill="#FF7A6B"/><circle cx="12" cy="-76" r="5" fill="#FF7A6B"/>'; }
  function flk22(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g class="shw22"><path d="M0 -12 V12 M-10 -6 L10 6 M-10 6 L10 -6"' + s19("#2F6FD6", 4) + "/></g></g>"; }
  function cold22(w) { return '<g class="shv22">' + who22(w)("", "o") + '<path d="M-19 -64 Q0 -54 19 -64 L18 -54 Q0 -45 -18 -54Z M6 -54 L18 -56 L20 -30 L9 -29Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M10 -40 L20 -42"' + s19("#fff", 3) + "/></g>" + flk22(-42, -98) + flk22(42, -106) + flk22(-46, -56, 0.8) + flk22(46, -62, 0.8); }
  function pool22(h) { return h + '<path d="M-50 -22 Q-40 -30 -28 -22 T-4 -22 T20 -22 T50 -22 L46 2 Q0 12 -46 2Z" fill="#6DC1F5"' + s19("#1D6FB0") + '/><path d="M-32 -10 q8 -6 16 0 t16 0 t16 0" fill="none"' + s19("#fff", 3) + "/>"; }
  function cld22(h) { return h + [[-26, 0], [-8, 0.35], [10, 0.15], [28, 0.5]].map(function (p) { return '<g transform="translate(' + p[0] + ' -112)"><path class="drp22" style="animation-delay:-' + p[1] + 's" d="M0 -6 V6"' + s19("#2F6FD6", 4) + "/></g>"; }).join("") + '<path d="M-38 -120 q-6 -16 12 -18 q8 -18 28 -8 q20 -8 24 10 q16 2 12 16Z" fill="#C9D3E0"' + s19("#4A5670") + "/>"; }
  function swim22(ok) { return pool22('<g class="' + (ok ? "swm22" : "shv22") + '">' + who22(ok ? "duck" : "cat")(ok ? "" : "up", ok ? "" : "o") + "</g>"); }
  // two friends on one float: one sentence, no hook
  function solo22(id, a, b, x, s) { return '<g transform="translate(' + (x || 300) + " 306) scale(" + (s || 1.18) + ')"><g id="' + id + '" class="mv"><g id="' + id + 'b">' + flt22([a, b], 88) + "</g></g></g>"; }
  function solb22(a, b) { return '<g transform="translate(300 306) scale(1.3)">' + long22([a, b], 88) + "</g>"; } // two riders on a bike
  function steer22(id, x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g id="' + id + '"><circle r="58" fill="#fff"' + s19(K19, 5) + '/><g id="' + id + 't" class="trnO22"><circle r="33" fill="none"' + s19(K19, 16) + '/><circle r="33" fill="none"' + s19("#FFD84D", 8) + '/><path d="M-30 0 H30 M0 0 V30"' + s19(K19, 13) + '/><path d="M-30 0 H30 M0 0 V30"' + s19("#FFD84D", 6) + '/><circle r="9" fill="#E5533D"' + s19(K19) + '/></g><path d="M20 -47 Q0 -56 -20 -46 M-14 -57 L-22 -45 L-8 -41" fill="none"' + s19("#D6247A", 4.5) + "/></g></g>"; }
  function handle22(id, x, y, s, c) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g id="' + id + '"><circle r="58" fill="#fff"' + s19(K19, 5) + '/><g id="' + id + 't" class="' + (c || "trnO22") + '"><path d="M0 34 V-6 M-36 -14 Q-20 -22 0 -8 Q20 -22 36 -14"' + s19(K19, 14) + ' fill="none"/><path d="M0 34 V-6 M-36 -14 Q-20 -22 0 -8 Q20 -22 36 -14"' + s19("#FFD84D", 7) + ' fill="none"/><path d="M-44 -16 L-30 -18 M44 -16 L30 -18"' + s19("#E5533D", 14) + '/></g><path d="M22 -40 Q0 -54 -22 -40 M-20 -53 L-24 -39 L-9 -36" fill="none"' + s19("#D6247A", 5) + "/></g></g>"; }
  /* ---------- the guess cards ---------- */
  var SUS22 = ["bus", "train", "dragon", "bike"], SN22 = ["bus", "train", "dragon", "long bike"], VX22 = [80, 227, 373, 520], OFF22 = {};
  function vote22(i, on, y) { return '<g transform="translate(' + VX22[i] + " " + (y || 70) + ')"><rect x="-68" y="-58" width="136" height="122" rx="17" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + '/><g transform="translate(0 -12)">' + kill19(sus22(SUS22[i])) + "</g>" + tt9(SN22[i], 0, 54, 25, K19, 800) + "</g>"; }
  function x22(i, y) { return '<g transform="translate(' + VX22[i] + " " + ((y || 70) - 14) + ')"><g class="crs22"><path d="M-44 -34 L44 34 M44 -34 L-44 34"' + s19("#fff", 17) + '/><path d="M-44 -34 L44 34 M44 -34 L-44 34"' + s19("#D6321E", 10) + "/></g></g>"; }
  function crumbs22() { return gAt(96, 326, 0.5, carr22()) + gAt(500, 325, 0.44, carr22()) + '<g fill="#FF8A1F"' + s19("#A8480A", 1.6) + '><circle cx="112" cy="320" r="3"/><circle cx="120" cy="325" r="2.600"/><circle cx="482" cy="324" r="3"/></g>'; }
  // the thing under the cloth, up: the cloth is lifted a little and wheels show
  function hid22(s, up) { return '<g transform="translate(300 312) scale(' + (s || 0.92) + ')">' + (up ? whe22(-150) + whe22(150) : "") + '<g transform="translate(0 ' + (up ? -24 : 0) + ')">' + hide22("hh") + "</g></g>"; }
  function wig22(ms) { cls("hh", "wig"); SFX.squeak(); later(function () { cls("hh", "wig", false); }, ms || 1300); }
  function VOTE22(key, en, zh, ok, okzh) {
    return [key, en, zh, function () { st22({ grp: hid22(0.92) + crumbs22(), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote22(i)); }).join("") }); later(function () { wig22(1600); }, 900); SN22.forEach(function (w, i) { atW(key, w.split(" ")[0], function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1, 2, 3].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote22(j, i === j); }); SFX.pop(); sparkle(VX22[i], 70, true); return 500; }, onOk: function () { wig22(1500); H9(key + "ok", 300); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- a clue: the sentence and the cloth; then the cards ---------- */
  function CLUE22(key, en, zh, A, t, B, lit, more, m) {
    return [key, en, zh, function () { st22({ grp: hid22(1, m && m.up) + crumbs22() }); rs22(A, t, B); lt22(key, lit[0], t, lit[1]); later(function () { wig22(1200); }, 300); if (more) more(); H9(key, 900); }];
  }
  var CY22 = 126;
  function CROSS22(key, en, zh, S3, need, ok, okzh, nos, onok) {
    function redraw() { setG("ui", Object.keys(OFF22).map(function (i) { return x22(+i, CY22); }).join("")); }
    return [key, en, zh, function () {
      OFF22 = key === "cq3" ? {} : { 2: 1 };
      st22({ grp: hid22(0.74), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote22(i, 0, CY22)); }).join("") }); $("its").parentNode.insertBefore($("its"), $("ui")); rs22(S3[0], S3[1], S3[2], { fs: 26, y: 30 }); redraw();
    }, { act9: "cross", items: ["p0", "p1", "p2", "p3"], need: need, nos: nos, hint: need.length > 1 ? "Tap two pictures <small>点两幅图</small>" : "Tap the picture <small>点这幅图</small>", redraw: redraw, ok: [key + "ok", ok, okzh], onOk: function () { if (onok) onok(); H9(key + "ok", 900); } }];
  }
  function crossTask22(q, cb) {
    var U = base21(q), left = q.need.slice(), T = U.T; T.need = q.need; T.items = q.items; T.off = Object.keys(OFF22).map(Number);
    q.items.forEach(function (id, i) {
      if (OFF22[i]) return; var e = $(id); e.classList.add("grabT");
      e.addEventListener("pointerdown", function (ev) {
        if (!U.ok() || OFF22[i]) return; ev.preventDefault();
        if (q.need.indexOf(i) >= 0) { U.stop(); OFF22[i] = 1; q.redraw(); SFX.stomp(); e.classList.remove("grabT"); left.splice(left.indexOf(i), 1); if (!left.length) { U.lock(); later(function () { U.yes(cb); }, 500); } return; }
        U.lock(); e.classList.add("shk21"); if (i !== 2) { $("fx").insertAdjacentHTML("beforeend", '<g id="hnk">' + say9(Math.min(Math.max(VX22[i], 80), 520), CY22 + 92, ["Beep, beep!", "Choo, choo!", "", "Ring, ring!"][i]) + "</g>"); (i === 3 ? ring22 : SFX.honk)(); later(function () { rm("hnk"); }, 2200); } later(function () { e.classList.remove("shk21"); }, 450); U.no(q.nos[i], 500);
      });
    });
  }
  /* ---------- drag the back half that fits ---------- A [rider, text], t, B [[rider, text, falls?]], ans */
  function HALF22(key, en, zh, A, t, B, ans, lit, ok, okzh, no, o) {
    o = o || {}; var X = o.X || [300, 486], CX = o.C || X, s = 0.86, AX = 116, JX = AX + 92 * s;
    function cardH(i) { var w = w22(B[i][1], 24) + 22; return '<g transform="translate(' + CX[i] + ' 104)"><rect x="' + -w / 2 + '" y="-22" width="' + w + '" height="44" rx="11" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(B[i][1], 0, 8, 24, K19, 700) + "</g>"; }
    function half(i) { return '<g transform="translate(' + X[i] + " 306) scale(" + s + ')"><g id="k' + i + 't" class="tip22 b22"><g id="k' + i + 'r">' + halfIn22("B", '<g id="k' + i + 'f">' + B[i][0] + "</g>", { c: ["#C9B6F5", "#5A2A9E"] }) + "</g></g></g>"; }
    return [key, en, zh, function () {
      st22({ cast: '<g id="moH">' + mo(22, 318, 0.42) + "</g>" + prof(577, 318, 0.4), grp: '<g transform="translate(' + AX + " 306) scale(" + s + ')">' + half22("t1A", "A", 0, 0, A[0]) + '<g transform="translate(92 -34)">' + link22(t, "") + "</g></g>", its: [0, 1].map(function (i) { return itm("k" + i, '<rect x="' + (X[i] - 84) + '" y="86" width="150" height="230" fill="#fff" fill-opacity="0"/>' + half(i) + cardH(i)); }).join("") }); rs22(A[1], t, "", { col: 0 }); lt22(key, lit[0], t, null);
    }, { act9: "car", items: ["k0", "k1"], ans: ans, r: 120, at: [0, 1].map(function (i) { return [JX + 92 * s - X[i], 0]; }), hint: "Drag a float to the first one, or tap it <small>把花车拖过去，也可以点一下</small>",
      good: function () { st22({ ride: 1, grp: T22(A[0], B[ans][0], t, { k: t }) }); rs22(A[1], t, B[ans][1]); SFX.click(); if (t === "but") turn22(o.p || "park"); else setG("sgn", sign22(t)); return t === "but" ? 900 : 300; },
      bad: function (i) { $("fx").insertAdjacentHTML("beforeend", '<g id="jlk" transform="translate(' + JX + " " + (306 - 34 * s) + ") scale(" + s + ')">' + link22(t, "") + "</g>"); if (i) put21("k0", X[1] - X[0], 0, 240); if (B[i][2]) { cls("k" + i + "t", "fall22"); later(function () { cls("k" + i + "f", "fal22"); SFX.stomp(); }, 350); } else { cls("k" + i + "r", "wob22"); SFX.honk(); } return 900; },
      back: function (i) { rm("jlk"); if (i) put21("k0", 0, 0, 350); cls("k" + i + "t", "fall22", false); cls("k" + i + "f", "fal22", false); cls("k" + i + "r", "wob22", false); },
      onOk: function () { lt22(key + "ok", lit[0], t, lit[1]); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- put "and" or "but" on the joint ---------- */
  function JOIN22(key, en, zh, A, B, ans, lit, ok, okzh, no, p) {
    var L = ["and", "but"], X = [218, 382], JY = 306 - 34 * SX22;
    return [key, en, zh, function () { st22({ grp: T22(A[0], B[0], "", {}), its: [0, 1].map(function (i) { return itm("w" + i, '<g transform="translate(' + X[i] + ' 104) scale(1.5)">' + link22(L[i], "") + "</g>"); }).join("") }); rs22(A[1], "", B[1], { col: 0 }); lt22(key, lit[0], null, lit[1]); },
      { act9: "car", items: ["w0", "w1"], ans: ans, r: 80, at: X.map(function (x) { return [300 - x, JY - 104]; }), hint: "Drag a word to the joint, or tap it <small>把词拖到连接处，也可以点一下</small>",
        good: function () { var t = L[ans]; setG("its", ""); setG("t1L", link22(t, t)); rs22(A[1], t, B[1]); SFX.click(); ride22(); if (t === "but") turn22(p || "garden"); else setG("sgn", sign22(t)); return 700; },
        bad: function () { cls("t1b", "wob22"); SFX.honk(); return 700; }, back: function () { cls("t1b", "wob22", false); },
        onOk: function () { lt22(key + "ok", lit[0], L[ans], lit[1]); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- one sentence or two? ---------- */
  function ONE22(key, en, zh, T, R, ans, ok, okzh, no) {
    var L = [["one sentence", "一个句子"], ["two sentences", "两个句子"]];
    function cd(i, st) { var x = i ? 445 : 155; return '<rect x="' + (x - 116) + '" y="66" width="232" height="70" rx="17" fill="' + (st ? st[0] : "#fff") + '"' + s19(st ? st[1] : "#2F5FB8", st ? 7 : 5) + "/>" + tt9(L[i][0], x, 97, 29, K19, 800) + tt9(L[i][1], x, 125, 22, K19, 700); }
    function P(col) { return ans ? [[T[0], col ? "one" : "", "sa"], ["and", col ? "and" : "", "st"], [T[1], col ? "two" : "", "sb1"]] : [[T[0], col ? "one" : "", "sa"], [T[1], col ? "one" : "", "st"]]; }
    function whole() { setG("sb", row22([[ans ? T[0] + " and " + T[1] : T.join(" "), "", "sa"]])); }
    function crowd() { setG("grp", gAt(228, 314, 1.12, R[0]) + gAt(372, 314, 1.12, R[1])); ride22(false); }
    return [key, en, zh, function () { st22({ its: itm("p0", cd(0)) + itm("p1", cd(1)) }); crowd(); whole(); light20(key, { sa: (T[0] + (ans ? " and " : " ") + T[1]) }); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: ans, hint: "Tap your answer <small>点你的答案</small>",
        good: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#DFF5E7", "#1F8F55"]); later(function () {
          setG("its", ""); setG("sb", row22(P(1))); fx(poof20(300, 250, 2)); SFX.poof(); ride22();
          if (ans) { setG("grp", T22(R[0], R[1], "and", { k: "and" })); later(apart22, 1000); } else { setG("grp", solo22("s1", R[0], R[1])); add22(lab22("sa", "sa", "who", "谁", -1) + lab22("st", "st", "what they do", "做什么", 1)); }
        }, 650); return ans ? 1900 : 1100; },
        bad: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#FFE1DB", "#E5533D"]); if (ans) { setG("grp", T22(R[0], R[1], "and")); later(apart22, 500); return 1300; } setG("grp", solo22("s1", R[0], R[1])); later(function () { cls("s1b", "wob22"); SFX.honk(); }, 400); return 1000; },
        back: function (i) { $("p" + i).firstChild.innerHTML = cd(i); crowd(); },
        onOk: function () { if (ans) light20(key + "ok", { sa: T[0], sb1: T[1] }); else light20(key + "ok", { sa: T[0], st: T[1] }); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: [no, no] }];
  }
  // the two halves go apart, and each one rides alone
  function apart22() { put21("t1L", 0, -250, 420); put21("t1A", -92 - 34, 0, 500); put21("t1B", 92 + 34, 0, 500); SFX.pop(); later(function () { setG("t1L", ""); sup22("t1A", "A"); sup22("t1B", "B"); SFX.chime(); ride22(); }, 520); }
  /* ---------- which one is a compound sentence? three rows ---------- */
  var PQ22 = ["The dog and the frog jump.", "The big red bus.", "Mia sings, and the bear dances."];
  function rwp22(i, c) { var y = 34 + i * 51; return '<rect x="76" y="' + (y - 22) + '" width="448" height="44" rx="13" fill="#fff"' + s19(c || "#2F5FB8", c ? 7 : 4.5) + "/>" + tt9(PQ22[i], 300, y + 10, 28, K19, 700); }
  /* ---------- choose the road ---------- */
  function ROAD22(key, en, zh, A, B, ans, lit, ok, okzh, no, p) {
    var L = ["and", "but"], X = [77, 523];
    function bd(i, st) { return '<rect x="' + (X[i] - 73) + '" y="68" width="146" height="72" rx="15" fill="' + (st ? st[0] : "#fff") + '"' + s19(st ? st[1] : "#2F5FB8", st ? 7 : 5) + "/>" + gAt(X[i] - 42, 104, 1.2, arr22(L[i], "#5B6B86")) + tt9(L[i], X[i] + 24, 116, 35, K19, 800); }
    return [key, en, zh, function () { st22({ grp: T22(A[0], B[0], "", {}), its: itm("p0", bd(0)) + itm("p1", bd(1)) }); rs22(A[1], "", B[1], { col: 0 }); lt22(key, lit[0], null, lit[1]); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: ans, hint: "Tap a road sign <small>点一块路牌</small>",
        good: function (i) { $("p" + i).firstChild.innerHTML = bd(i, ["#DFF5E7", "#1F8F55"]); later(function () { var t = L[ans]; setG("its", ""); setG("t1L", link22(t, t)); rs22(A[1], t, B[1]); ride22(); SFX.click(); if (t === "but") turn22(p || "beach"); else setG("sgn", sign22(t)); }, 450); return 1200; },
        bad: function (i) { $("p" + i).firstChild.innerHTML = bd(i, ["#FFE1DB", "#E5533D"]); cls("t1b", "wob22"); fx(poof20(118, 290, 1)); SFX.honk(); return 900; }, back: function (i) { $("p" + i).firstChild.innerHTML = bd(i); cls("t1b", "wob22", false); },
        onOk: function () { lt22(key + "ok", lit[0], L[ans], lit[1]); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  function act9Task(q, cb) { var a = q.act9; return a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : a === "cross" ? crossTask22(q, cb) : carTask(q, cb); }
  /* ---------- the rest: ride along ---------- */
  function mov22(k) {
    var g = k === 0 ? '<g class="rid22">' + solb22(who22("Ben")("", ""), who22("Mia")("", "")) + "</g>" : k === 1 ? gAt(300, 230, 2.7, bell22("rb")) : handle22("rh", 300, 196, 1.75, "trnL22");
    setG("grp", g); ride22(k !== 1); if (k === 1) { cls("rb", "on"); ring22(); } else if (k === 0) SFX.whir(); else SFX.whoosh();
    setG("ui", '<g class="pop"><rect x="110" y="10" width="380" height="58" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Pedal, pedal, pedal!", "Ring the bell!", "Turn left!"][k], 300, 51, 36, K19, 800) + "</g>");
  }
  function ring22() { [0, 0.16, 0.32].forEach(function (d) { bz(1760, d, 0.18, "sine", 0.16); bz(2217, d + 0.07, 0.2, "sine", 0.12); }); }
  function REST22(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      st22({ ride: 1, grp: solb22(who22("Ben")("", ""), who22("Mia")("", "")) }); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) mov22(k); }; }
      atW(key, "pedal", f(0), 1, -400); atW(key, "ring", f(1), 1, -200); atW(key, "turn", f(2), 1, -200);
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; mov22(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; mov22(0); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "r" ? $("bun") : null; }
  function bunR22(x, y, s, o) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g id="bun"><g>' + bun22(Object.assign({ cap: 1 }, o)) + "</g></g></g>"; }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="60 0 500 330">' + kill19(stre22({ flags: 1 }) + gAt(424, 268, 0.6, hide22("h")) + tan22("h", 296, 308, 1, W22("dog", "wave"), W22("cat", "sing"), "and", { k: "and" }) + mo(516, 322, 0.76) + prof(98, 322, 0.62)) + "</svg></svg>"; }
