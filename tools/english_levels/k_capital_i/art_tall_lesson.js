
  /* ================= K level 17, art of the lesson only (prefix 113) ================= */
  var ME113 = 0, ACT113 = 0;
  function cpI113(t) { return String(t).split(/(<[^>]*>)/).map(function (p) { return p.charAt(0) === "<" ? p : p.replace(/(^|[^A-Za-z'’])I(?![A-Za-z'’])/g, '$1<span class="I113">I</span>'); }).join(""); }
  function keep113() { try { localStorage.setItem("lef_k17_me", String(ME113)); } catch (e) { } }
  try { ME113 = +(localStorage.getItem("lef_k17_me") || 0) || 0; } catch (e) { }
  function fr113(w, x, k, o) { return gAt(x, 316, k || 0.8, w === "monkey" ? act72("wave", "monkey", o || { still: 1 }) : fig99(w, "stand", o || { still: 1 })); }
  function mor113(o) { o = o || {}; return tre111({ h: gAt(o.x || 226, o.y || 214, o.z || 1, crd111({ k: o.k })) + (o.h || "") }); }
  // the letter from near: the end of the first line, with Monkey; k height of the I, my = how high Monkey is above it (null: beside it)
  function spr113(k, my, fly) {
    var s = R30(0, 0, 600, 330, 0, "#BDE6FB") + R30(-10, 34, 620, 310, 0, "#FFFDF4", K19, 6) + cro111("and", 60, 262, 128, "#6B3A1C") + gI111(430, 262, 210, { k: k });
    if (k < 0.95) s += '<path d="M' + 366 + " 250 q-18 -8 -10 -22 M494 250 q18 -8 10 -22" + '" fill="none"' + s19("#FFB52E", 7) + "/>";
    return s + (fly != null ? '<g transform="translate(' + (430 + 60 * fly) + " " + (262 - 151 - 220 * fly) + ") rotate(" + 200 * fly + ')">' + act72("wave", "monkey", { still: 1 }) + "</g>" : gAt(my == null ? 546 : 430, my == null ? 318 : 262 - 151 * k - my, my == null ? 1.05 : 1, act72("wave", "monkey", { still: 1 })));
  }
  // calling up to the hill
  function cal113(n) {
    return R30(0, 0, 600, 330, 0, "#BDE6FB") + '<circle cx="60" cy="54" r="28" fill="#FFC93C"/><path d="M300 330 Q380 120 610 96 V334 H300Z" fill="#8ED06A"' + s19("#4C9A3A", 5) + '/><path d="M-4 284 Q300 262 604 300 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + '/>' + gAt(496, 142, 0.34, '<path d="M-90 0 V-120 M90 0 V-120"' + s19("#5B371B", 26) + '/><circle cx="-90" cy="-140" r="54" fill="#5FBF6A"/><circle cx="90" cy="-140" r="54" fill="#5FBF6A"/>' + R30(-76, -96, 152, 100, 0, "#F2784B", "#8A3A1C", 8) + '<path d="M-40 -96 V4 M0 -96 V4 M40 -96 V4"' + s19("#FFF1D6", 16) + "/>") + fr113("duck", 64, 0.95) + gAt(166, 316, 0.95, rab105(1, "stand", {})) + fr113("monkey", 270, 0.95)
      + (n === 1 ? bbl111(236, 96, 320, 60, 190, 190, txt80("Who wrote the card?", 0, 10, 28, K19)) : n === 2 ? bbl111(330, 70, 190, 72, 450, 104, lin111([["I"], ["did!"]], 0, 15, 44), "#C0243C") : "");
  }
  function stg113(h) { return R30(0, 0, 600, 330, 0, "#3B2F7A") + '<path d="M250 -6 L120 330 H480 L350 -6Z" fill="#6A5BC0"/><ellipse cx="300" cy="288" rx="190" ry="30" fill="#FFF0A8"/>' + '<path d="M0 262 H110 M490 262 H600"' + s19("#2A2160", 6) + "/>" + h; }
  function spk113(w, L) { var f = w === "me" ? gAt(230, 300, 1.45, me111(ME113, ["clap", "jump"][ACT113], {})) : gAt(230, 298, 1.35, w === "duck" ? '<ellipse cy="-6" rx="92" ry="24" fill="#5FB4EA"' + s19("#2F7FD9", 8) + "/>" + gAt(0, 0, 1, '<g class="bob30">' + fig99("duck", "sing", {}) + "</g>") + '<path d="M-88 -8 q14 -12 29 0 t29 0 t29 0 t29 0 t29 0 t29 0 Q80 18 0 20 Q-80 18 -88 -8Z" fill="#7CC8F2"' + s19("#fff", 4) + "/>" + '<path d="M-92 -6 A92 24 0 0 0 92 -6" fill="none"' + s19("#2F7FD9", 8) + "/>" : frg105(1, L ? "jump" : "stand", {})); return stg113(f + gAt(356, 306, w === "me" ? 1.1 : 0.9, mic111()) + (L ? bbl111(456, 90, 236, 84, 310, 170, lin111(L, 0, 16, 46)) : "")); }
  function kid113(i) { return gAt(78 + i * 148, 0, 1, R30(-70, 84, 140, 200, 18, ["#FFF1C9", "#DDF5E0", "#FFDFD6", "#E9DEFA"][i], K19, 5) + gAt(k3off(i), 270, 1.22, me111(i, "stand", {}))); }
  function k3off(i) { return i === 3 ? -8 : 0; }
  function act113(i) { return gAt(170 + i * 260, 0, 1, R30(-112, 74, 224, 220, 18, "#fff", K19, 5) + gAt(0, i ? 262 : 252, 1.3, me111(ME113, ["clap", "jump"][i], {})) + (i ? '<path d="M-30 270 H30"' + s19("#C9D3E6", 7) + "/>" : "")); }
  function who113(n) {
    var P = [["duck", 80], ["frog", 220], ["me", 360]], s = R30(0, 0, 600, 330, 0, "#EAF2FF") + R30(16, 14, 568, 302, 18, "#fff", K19, 5);
    s += P.map(function (q, i) { return bbl111(q[1] + 20, 66, 104, 72, q[1] + 6, 124, gI111(0, 24, 66)) + gAt(q[1], 226, i === 2 ? 0.78 : 0.74, q[0] === "me" ? me111(ME113, "sing", { still: 1 }) : q[0] === "frog" ? frg105(1, "stand", {}) : fig99("duck", "stand", { still: 1 })); }).join("") + bbl111(518, 66, 104, 72, 510, 124, gI111(0, 24, 66)) + gAt(500, 226, 0.72, act72("wave", "monkey", { still: 1 }));
    return s + (n ? '<g class="pop">' + R30(34, 242, 532, 64, 16, "#FFF3C8", "#FFB52E", 5) + txt80("who speaks", 186, 286, 36, K19) + '<path d="M306 274 H356 m-13 -13 l14 13 -14 13" fill="none"' + s19(K19, 7) + "/>" + gI111(440, 291, 52) + "</g>" : "");
  }
  function wcq113(i) { return gAt(170 + i * 260, 0, 1, R30(-112, 74, 224, 220, 18, "#fff", K19, 5) + (i ? txt80("?", 0, 226, 130, "#8C5BD9") : gAt(-6, 262, 1.5, sit46("cat", {}))) + txt80(i ? "somebody else" : "the cat", 0, 284, 28, K19)); }
  // Monkey's film: the king and his letter; o.k 0 small i, else the height of the I; o.col; o.ant; o.blow
  function kng113(o) {
    o = o || {}; var L = [["The"], ["cat"], ["and"], [o.k ? "I" : "i"], ["run."]], h = R30(0, 0, 600, 330, 0, "#E9D7A8") + R30(0, 268, 600, 70, 0, "#B98A56", K19, 5) + '<path d="M70 14 H190 V150 H70Z" fill="#BDE6FB"' + s19("#7A5A34", 8) + '/><path d="M130 14 V150 M70 82 H190"' + s19("#7A5A34", 5) + "/>";
    h += R30(188, 92, 366, 104, 8, "#FFFDF4", K19, 5); var b = lin111(L, 371, 158, 38), X = lin111.X[3]; if (o.k && o.k !== 1) b = lin111(L.slice(0, 3).concat([["i"], ["run."]]), 371, 158, 38).replace(gi111(lin111.X[3], 158, 38), gI111(lin111.X[3], 158, 38, { k: o.k })); kng113.X = X;
    h += b + gAt(110, 318, 1.42, prs47("king")) + '<path d="M150 236 Q176 214 194 196"' + s19(K19, 17) + ' fill="none"/><path d="M150 236 Q176 214 194 196"' + s19("#7A4FD8", 9) + ' fill="none"/><circle cx="196" cy="192" r="9" fill="#F6C9A0"' + s19(K19, 4) + "/>";
    if (o.ant) h += '<g class="pop">' + bbl111(456, 48, 160, 66, X, 112, '<g transform="scale(1.1)"><ellipse cx="-20" rx="15" ry="11" fill="#3A2A2A"/><circle r="9" fill="#3A2A2A"/><circle cx="17" cy="-2" r="10" fill="#3A2A2A"/><path d="M-10 8 l-8 13 M0 9 v13 M9 7 l9 13 M20 -10 l6 -11 M14 -11 l0 -11"' + s19("#3A2A2A", 3) + "/></g>") + txt80("?", 516, 60, 34, K19) + "</g>";
    if (o.blow) h += '<path d="M160 178 q22 -12 34 -4 M158 196 q24 -2 38 4"' + s19("#fff", 7) + ' fill="none"/>';
    return flm104(h, 0) + (o.gold ? '<g class="pop" style="transform-origin:' + X + 'px 145px">' + gI111(X, 158, 42) + "</g>" : "");
  }
  function prj113(on) { return R30(0, 0, 600, 330, 0, "#2B2A4A") + R30(330, 34, 244, 170, 6, on ? "#FFF6C4" : "#5A5880", K19, 6) + (on ? '<path d="M250 150 L330 40 V200 L250 176Z" fill="#FFF0A8"/>' : "") + R30(-6, 262, 612, 80, 0, "#6A4A34", K19, 5) + R30(120, 120, 130, 100, 14, "#8FA0B8", K19, 6) + R30(246, 146, 26, 36, 5, "#FFD84D", K19, 5) + [[140, 90], [216, 82]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="36" fill="#C9D3E6"' + s19(K19, 5) + "/>" + [0, 120, 240].map(function (a) { return '<circle cx="' + (q[0] + 18 * Math.cos(a / 57.3)) + '" cy="' + (q[1] + 18 * Math.sin(a / 57.3)) + '" r="8" fill="#5B6B86"/>'; }).join(""); }).join("") + '<path d="M150 262 L166 220 M220 262 L204 220"' + s19(K19, 9) + '/><g class="' + (on ? "spin7" : "") + '"><circle cx="120" cy="176" r="30" fill="none"/><path d="M120 176 L96 200"' + s19(K19, 11) + '/><circle cx="94" cy="202" r="12" fill="#E5324E"' + s19(K19, 5) + "/></g>" + fr113("monkey", 48, 1); }
  function rul113(n) {
    var s = R30(0, 0, 600, 330, 0, "#EAF2FF") + R30(16, 14, 568, 302, 18, "#fff", K19, 5);
    s += lin111([["The"], ["cat"], ["and"], ["I"], ["run."]], 300, 100, 60); s += '<path d="M' + lin111.X[3] + " 146 v-22 m-10 10 l10 -11 10 11" + '" fill="none"' + s19("#E08A00", 6) + "/>";
    if (n > 0) s += '<g class="pop">' + R30(40, 186, 520, 96, 18, "#FFF3C8", "#FFB52E", 5) + txt80("the word", 138, 246, 36, K19) + gI111(238, 251, 58) + '<path d="M276 234 H324 m-13 -13 l14 13 -14 13" fill="none"' + s19(K19, 7) + "/>" + txt80("capital letter", 446, 246, 34, C108) + "</g>";
    return s;
  }
  function cmp113(n) {
    lin111([["The"], ["frog"], ["and"], ["I"], ["run."]], 300, 96, 58); var X = lin111.X.slice(), W = lin111.W.slice(), box = function (i, c) { return R30(X[i] - W[i] / 2 - 9, 40, W[i] + 18, 76, 12, c); };
    var a = R30(0, 0, 600, 330, 0, "#EAF2FF") + R30(16, 14, 568, 302, 18, "#fff", K19, 5) + (n > 0 ? box(1, "#DDF5C8") : "") + (n > 1 ? box(3, "#FFF0B8") : "") + lin111([["The"], ["frog"], ["and"], ["I"], ["run."]], 300, 96, 58);
    if (n > 0) a += '<g class="' + (n === 1 ? "pop" : "") + '">' + R30(36, 150, 256, 146, 16, "#EEF9E4", "#4C9A3A", 5) + gAt(82, 230, 0.5, frg105(1, "stand", {})) + txt80("frog", 196, 214, 46, K19) + txt80("small letter", 172, 276, 28, "#2F7D45") + "</g>";
    if (n > 1) a += '<g class="pop">' + R30(308, 150, 256, 146, 16, "#FFF3C8", "#E08A00", 5) + gI111(436, 222, 66) + txt80("capital letter", 436, 276, 28, C108) + "</g>";
    return a;
  }
  function row113(L, y, z) { return R30(12, y - z * 0.86, 576, z * 1.36, 14, "#fff", K19, 5) + L.map(function (q, i) { return wrd111(q[0], q[1], y, z, {}); }).join(""); }
  function now113(c) { return R30(0, 0, 600, 330, 0, "#CFE6FF") + gAt(300, 322, 1.08, me111(ME113, "jump", {})) + row113([["Now", 110], [c ? "I" : "i", 300], ["jump.", 480]], 86, 74); }
  // up the hill, side view: friends one behind the other
  function wlk113(u) {
    var x = 30 + 330 * u, y = function (q) { return 300 - 0.00042 * Math.pow(Math.max(0, q), 2) * 0.9 - 0.05 * q; };
    return R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(140 + 40 * u, 50, 0.7, "#fff") + cld65(380 + 50 * u, 84, 0.5, "#fff") + '<path d="M-4 306 Q220 276 380 214 T606 128 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + [0, 1, 2].map(function (i) { var q = x - i * 92, g = q < 380 ? 304 - 78 * Math.pow(Math.max(0, q) / 380, 1.7) : 226; return gAt(q, g + 5, 0.8, [gAt(0, 0, 0.72, rab105(1, u < 1 ? "hop" : "stand", {})), me111(ME113, u < 1 ? "walk" : "stand", {}), side21("duck", {})][i]); }).join("") + '<path d="M470 120 h46 M500 146 h52 M440 96 h36"' + s19("#fff", 6) + "/>";
  }
  // the curtain from near with three big shadows; hi = who speaks
  function cur113(hi, w) {
    var i, s = ""; for (i = 0; i < 12; i++) s += R30(i * 50, 0, 50, 330, 0, ["#FFF1D6", "#F7B08A"][i % 2]); s += '<path d="M0 12 H600"' + s19("#6E4A1E", 12) + "/>";
    s += [104, 300, 492].map(function (x, i) { return (hi === i ? '<ellipse cx="' + x + '" cy="210" rx="94" ry="116" fill="#FFF6C4"/>' : ""); }).join("") + '<g style="filter:brightness(0) invert(.2)">' + gAt(104, 304, 1.5, frg105(1, "stand", {})) + gAt(292, 304, 1.36, fig99("bear", "stand", { still: 1 })) + gAt(476, 304, 0.92, dog105(1, "stand", { still: 1 })) + "</g>";
    return s + (hi != null ? bbl111([104, 300, 492][hi], 60, 150, 66, [104, 300, 516][hi], hi === 1 ? 128 : hi ? 168 : 170, lin111([["I"], ["did!"]], 0, 13, 36)) : "") + (w || "");
  }
  function dcw113(o) { o = o || {}; return hil111({ u: 1, b: gAt(220, 262, 0.95, dog105(1, "stand", { still: 1 })) + (o.nc ? "" : gAt(412, 262, 1, o.pc ? '<g class="pop">' + sit46("cat", {}) + "</g>" : sit46("cat", {}))), h: gAt(48, 316, 0.86, fig99("frog", "stand", { still: 1 })) + gAt(546, 316, 0.8, fig99("bear", "stand", { still: 1 })) + '<ellipse cx="316" cy="296" rx="60" ry="16" fill="#6B3A1C"' + s19("#4A2612", 4) + "/>" + gAt(420, 296, 0.6, paw105(1.3, "#6B3A1C")) + gAt(470, 306, 0.6, paw105(1.3, "#6B3A1C")) + (o.h || "") }); }
  function thr113(u) { // both jump through the hoop, one after the other
    var P = function (d) { var v = u * 1.5 - d; v = Math.max(0, Math.min(1, v)); return [60 + (d ? 300 : 430) * v, 300 - 74 * Math.sin(Math.PI * v), v]; }, a = P(0), b = P(0.45), H = gAt(300, 312, 1.45, hop111(0)), dg = gAt(a[0], a[1], 0.72, dog105(1, "run", { still: 1 })), ct = gAt(b[0], b[1], 0.95, qud46("cat", { run: 1 }));
    return hil111({ cur: 0, h: H + dg + ct + gAt(300, 312, 1.45, hop111(1)) });
  }
  // the magnifying glass: a small i, then the whole word
  function mag113(n) { return R30(0, 0, 600, 330, 0, "#DCEBFF") + (n ? '<g class="pop">' + R30(40, 26, 520, 200, 24, "#fff", K19, 6) + cap113() + "</g>" + gAt(300, 280, 0.72, fsw110(0)) : gAt(270, 140, 1.36, lup110(0, 0, 1, gi111(0, 48, 134, {})))); }
  function cap113() { return txt80("f", 170, 172, 150, K19) + gi111(236, 172, 150, { c: "#E08A00" }) + txt80("sh", 356, 172, 150, K19).replace('text-anchor="middle"', 'text-anchor="middle"'); }
  function gro113(i) { return gAt(170 + i * 260, 0, 1, R30(-112, 74, 224, 220, 18, "#fff", K19, 5) + (i ? gi111(0, 236, 130, {}) : gI111(0, 236, 170, { c: K19 })) + ""); }
  var FW113 = [["fish", 158], ["and", 318], ["i", 420], ["swim.", 500]];
  function fsh113(c, hi) { var W = [["The", 130, 0], ["fish", 300, 0], ["and", 470, 0], [c ? "I" : "i", 190, 1], ["swim.", 380, 1]]; return R30(0, 0, 600, 330, 0, "#9BD3F5") + R30(24, 16, 552, 218, 18, "#fff", K19, 5) + W.map(function (q, i) { return (hi === i ? R30(q[1] - 74, q[2] ? 136 : 34, 148, 88, 14, "#FFF0B8") : "") + wrd111(q[0], q[1], q[2] ? 202 : 100, 70, {}); }).join("") + gAt(190, 286, 0.62, fsw110(1)) + gAt(390, 306, 0.8, me111(ME113, "swim", {})) + '<path d="M0 300 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none"' + s19("#fff", 5) + "/>"; }
  function show113(h) { return hil111({ t: "eve", sand: 1, u: 0, h: R30(210, 26, 180, 58, 10, "#FFFDF4", K19, 5) + txt80("SHOW", 300, 68, 38, "#C0243C") + (h || "") }); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + b + '">' + kill19(h) + "</svg>"; }
    function row(n, w, z, h) { return '<div class="prow r74" id="pr_' + n + '" style="border-color:#E08A00;background:#fff"><span class="w110"><b class="q85">' + w + "<small>" + z + "</small></b>" + h + "</span></div>"; }
    $("poster").innerHTML = '<div class="zhead">' + ic(gI111(0, 40, 100), "-36 -46 72 100") + "THE WORD" + ic(gI111(0, 40, 100), "-36 -46 72 100") + "</div>"
      + row(1, "who speaks", "谁说话，谁就用这个词", '<span class="i104" style="grid-template-columns:repeat(4,1fr)">' + [fig99("duck", "stand", { still: 1 }), frg105(1, "stand", {}), me111(ME113, "stand", {}), gAt(0, 0, 0.9, dog105(1, "stand", { still: 1 }))].map(function (h, i) { return "<span>" + ic(h + gAt([44, 62, 46, 64][i], -96, 0.6, bbl111(0, 0, 70, 66, -26, 50, gI111(0, 22, 60))), "-90 -136 200 142") + "</span>"; }).join("") + "</span>")
      + row(2, "capital letter", "永远大写", '<span class="t113">' + ic(lin111([["I"], ["run."]], 0, 0, 40), "-70 -34 140 46") + ic(lin111([["The"], ["cat"], ["and"]], 0, 0, 40) + lin111([["I"], ["run."]], 0, 50, 40), "-126 -36 252 100").replace("<svg", '<svg class="two113"') + "</span>")
      + row(3, "in other words", "在别的词里，用小写字母", '<span class="t113">' + ic(txt80("f", -34, 0, 46, K19) + gi111(-13, 0, 46, { c: "#E08A00" }) + txt80("sh", 24, 0, 46, K19) + gAt(104, -16, 0.5, fsw110(0)), "-60 -40 210 52") + "</span>");
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(gAt(300, 110, 1.24, crd111({ gold: 1 })) + gAt(110, 318, 1.05, act72("wave", "monkey", { still: 1 })) + gAt(330, 318, 1, fig99("duck", "stand", { still: 1 })) + gAt(500, 318, 1, fig99("frog", "stand", { still: 1 }))) + "</svg>"; }
