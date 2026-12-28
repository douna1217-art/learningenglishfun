  /* ================= Who Ordered a Jellyfish?: things of the games (own drawings, 67n) ================= */
  // the row of 16 flags at the top: one more for every right answer
  function fx67(i) { return 32 + i * 35.7; }
  function flg67(c) { return '<path d="M-13 -9 H13 L0 14Z" fill="' + c + '"' + s19(c === "#fff" ? "#8A96B0" : K19, 3) + "/>"; }
  function bar67(n) { var i, s = '<path d="M6 8 H594"' + s19("#5A3410", 5) + "/>"; for (i = 0; i < 16; i++) s += gAt(fx67(i), 16, 1, flg67(i < n ? ["#FFC93C", "#FF7A9C", "#2FB36B", "#FF9F3D"][i >> 2] : "#fff")); return s; }
  function fst67(n, x, y, cb) { SFX.chime(); in28("sf", '<g id="s1">' + flg67("#FFC93C") + "</g>"); run37(T(560), function (v) { pos40("s1", mix47(x, fx67(n), es39(v)), mix47(y, 16, es39(v)) - 26 * Math.sin(v * 3.14), mix47(3, 1, v)); }, function () { in28("sf", ""); in28("st", bar67(n + 1)); cb(); }); }
  // the list on paper. W words (0 = who, the last ones the list), S what stands after word i: undefined | 0 yellow box | 1 comma; o.fs, o.max, o.tap (the gaps lie 78 apart), o.hl this word is lit, o.kind
  // gives { h, X: middle of every gap, P: middle of every word }
  function sg67(W, S, x, y, o) {
    o = o || {}; var fs = (o.fs || 36) + 1, w, X, P, all, i, max = (o.max || 576) - 34; S = S || {};
    function wd(t) { return /^_/.test(t) ? fs * (/\.$/.test(t) ? 2.9 : 2.1) : wd20(t, fs); }
    do { fs -= 1; X = {}; P = []; all = 0; var last = -99; for (i = 0; i < W.length; i++) { w = wd(W[i]); if (o.tap && last > -99 && S[i] !== undefined) { var need = 78 - (all + w + fs * 0.44 - last); if (need > 0) { all += need / 2; P.push(all + w / 2); all += w + need / 2; } else { P.push(all + w / 2); all += w; } } else { P.push(all + w / 2); all += w; } if (S[i] !== undefined) { X[i] = all + fs * 0.44; last = X[i]; all += fs * 0.88; } else if (i < W.length - 1) all += fs * 0.3; } } while (all > max && fs > 16);
    var H = fs * 1.9, h = R30(-all / 2 - 17, -H / 2, all + 34, H, 10, "#FFFDF3", "#8A5628", 5);
    W.forEach(function (t, i) { var a = t.replace(/\.$/, "") === "and"; if (o.hl === i) h += R30(P[i] - all / 2 - wd20(t, fs) / 2 - 5, -fs * 0.7, wd20(t, fs) + 10, fs * 1.4, 9, "#FFE88A", "#E08A00", 4); if (/^_/.test(t)) h += R30(P[i] - all / 2 - fs * 1.05, fs * 0.3, fs * 2.1, 5, 2, "#E08A00") + (/\.$/.test(t) ? tt9(".", P[i] - all / 2 + fs * 1.2, fs * 0.35, fs, "#1F55B5", 800) : ""); else h += tt9(t, P[i] - all / 2, fs * 0.35, fs, a ? "#137A3E" : i === 0 ? K19 : "#1F55B5", 800); });
    for (i in X) { X[i] -= all / 2; h += S[i] ? gAt(X[i] - fs * 0.12, fs * 0.36, fs / 88, com66(1, 0)) : R30(X[i] - fs * 0.33, -fs * 0.6, fs * 0.66, fs * 1.2, 8, "#FFF3B0", "#E08A00", 5); X[i] += x; }
    return { h: '<g class="' + (o.pop ? "pop28" : "") + '">' + gAt(x, y, 1, h) + "</g>", X: X, P: P.map(function (p) { return p - all / 2 + x; }), fs: fs };
  }
  // a thought bubble with pictures; the small circles go to (tx, ty)
  function tho67(x, y, w, h, inn, tx, ty) { return '<circle cx="' + tx + '" cy="' + ty + '" r="6" fill="#fff"' + s19("#5B6B86", 4) + '/><circle cx="' + (tx * 0.55 + (x - w * 0.3) * 0.45) + '" cy="' + (ty * 0.55 + (y + h / 2 + 6) * 0.45) + '" r="9" fill="#fff"' + s19("#5B6B86", 4) + "/>" + R30(x - w / 2, y - h / 2, w, h, 26, "#fff", "#5B6B86", 5) + inn; }
  function ln67(c, d, x0, y0, x1, y1, w) { var p = '<path d="M' + x0 + " " + y0 + " L" + x1 + " " + y1 + '"'; return p + s19(d, w || 13) + "/>" + p + s19(c, (w || 13) - 6) + "/>"; }
  // Bolt, foot at (0, 0), about 114 high; L, R [x, y]: where the hands are
  function bot67(o) {
    o = o || {}; var K = "#1E5E5C", c = "#5BC2BE", h = fr59("Bolt", {}).replace(/<rect x="-48" y="-66"[^>]*><g transform="rotate\(-35[\s\S]*?<\/g>/, "");
    function arm(x, p) { return ln67(c, K, x * 20, -40, p[0], p[1], 13) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + c + '"' + s19(K, 3) + "/>"; }
    return h + arm(-1, o.L || [-30, -18]) + arm(1, o.R || [30, -18]) + (o.com ? gAt(4, -132, 0.62, com66(1)) : "");
  }
  // what the friends look like, foot at (0, 0). f "o" | "laugh", up
  function who67(w, o) { o = o || {}; return w === "Grandma" ? gman66({ arm: o.up ? "up" : "" }) : w === "Dad" ? dad62({ arm: o.up ? "up" : "", f: o.f || "" }) : w === "Dino" ? din51(o.up ? { L: [-40, -62], R: [40, -62] } : { face: o.f === "o" ? "o" : "" }) : w === "Bolt" ? bot67(o.up ? { L: [-40, -84], R: [40, -84] } : {}) : w === "Mo" ? gAt(0, 0, 0.98, fr59("Mo", {})) : fr59(w, o); }
  // the big comma that splits a thing: it falls between the two halves
  function brs67(x, y, k) { return gAt(x, y, k || 1, '<path d="M-52 0 h-22 M52 0 h22 M-38 -38 l-15 -15 M38 -38 l15 -15 M-38 38 l-15 15 M38 38 l15 15 M0 -54 v-20"' + s19("#FFB020", 8) + "/>"); }
  // a tray with things on it, foot at (0, 0); two ropes meet at the hook (0, -112). k: how big the things are
  function trf67(L) { var d = L.length > 2 ? 58 : 82; return L.map(function (t, i) { return gAt((i - (L.length - 1) / 2) * d, -12, 0.68, fod67(t)); }).join(""); }
  function tra67(L, o) { o = o || {}; return '<path d="M-86 -12 L0 -112 L86 -12" fill="none"' + s19("#8A5628", 5) + "/>" + (o.no ? "" : trf67(L)) + '<path d="M-92 -20 H92 L82 6 H-82Z" fill="#C98A45"' + s19("#5A3410", 5) + '/><path d="M-84 -8 H84"' + s19("#8A5628", 4) + "/>" + '<circle cy="-112" r="6" fill="#fff"' + s19("#5A3410", 4) + "/>"; }
  // game 2: our beach on the left with two shelves, water, the island on the right; the rope from post to post
  var ZA67 = [232, 118], ZB67 = [582, 146];
  function zy67(x) { return ZA67[1] + (x - ZA67[0]) * (ZB67[1] - ZA67[1]) / (ZB67[0] - ZA67[0]); }
  function zip67() {
    var s = R30(0, 0, 600, 330, 0, "#A9E0FB") + '<circle cx="32" cy="134" r="20" fill="#FFD84D"' + s19("#E08A00", 5) + "/>" + '<path d="M0 176 H600 V330 H0Z" fill="#3FA9E0"/><path d="M250 214 q14 -9 28 0 t28 0 M262 262 q14 -9 28 0 t28 0 M240 304 q14 -9 28 0 t28 0 M480 196 q14 -9 28 0 t28 0"' + s19("#fff", 5) + ' fill="none"/>';
    s += '<path d="M0 250 Q120 236 226 262 Q244 296 236 330 H0Z" fill="#FFE3A3"' + s19("#D9A94A", 5) + '/><path d="M318 330 Q322 286 380 280 Q480 264 604 278 V334 H318Z" fill="#FFE3A3"' + s19("#D9A94A", 5) + "/>";
    s += '<path d="M' + ZA67[0] + " 300 V" + (ZA67[1] - 8) + '"' + s19("#5A3410", 13) + '/><path d="M' + ZA67[0] + " 300 V" + (ZA67[1] - 8) + '"' + s19("#A8692F", 6) + '/><path d="M' + ZB67[0] + " 296 V" + (ZB67[1] - 8) + '"' + s19("#5A3410", 13) + '/><path d="M' + ZB67[0] + " 296 V" + (ZB67[1] - 8) + '"' + s19("#A8692F", 6) + '/><path d="M' + ZA67.join(" ") + " L" + ZB67.join(" ") + '"' + s19("#33425E", 5) + "/>";
    return s + R30(8, 212, 206, 10, 3, "#A8692F", "#5A3410", 4) + R30(8, 319, 206, 10, 3, "#A8692F", "#5A3410", 4) + '<path d="M12 212 V330 M210 212 V330"' + s19("#5A3410", 7) + "/>";
  }
  function pul67(x) { return '<circle cx="' + x.toFixed(1) + '" cy="' + (zy67(x) - 4).toFixed(1) + '" r="10" fill="#FFC93C"' + s19("#5A3410", 5) + "/>"; }
  // a jug of lemonade (empty of ice), a pot of corn soup; foot at (0, 0)
  function jug67(ice) { return '<path d="M18 -44 q20 2 14 20 q-4 12 -16 10" fill="none"' + s19("#5B6B86", 6) + '/><path d="M-20 -56 H22 L18 0 H-16Z" fill="#fff"' + s19("#5B6B86", 4) + '/><path d="M-17 -40 H18 L15 -4 H-13Z" fill="#FFE36B"/><circle cx="2" cy="-20" r="9" fill="#FFF6B8"' + s19("#D9A800", 3) + "/>" + (ice ? R30(-12, -48, 14, 14, 3, "#CDEEFF", "#2F7FB8", 3) + R30(3, -45, 14, 14, 3, "#CDEEFF", "#2F7FB8", 3) : ""); }
  function pot67(p) { return '<path d="M-34 -30 h-10 M34 -30 h10"' + s19("#33425E", 9) + '/><path d="M-34 -42 V-10 Q-34 0 -22 0 H22 Q34 0 34 -10 V-42Z" fill="#8C96C0"' + s19("#33425E", 5) + '/><ellipse cy="-42" rx="34" ry="9" fill="' + (p ? "#FF9BB3" : "#FFD84D") + '"' + s19("#33425E", 4) + "/>"; }
  // cushion flies from the gap in a high arc and lands on a head; then slips down
  function bnc67(x0, y0, x1, y1, cb) { SFX.boi55(); run37(T(620), function (v) { in28("fly", '<g transform="translate(' + mix47(x0, x1, v).toFixed(1) + " " + (mix47(y0, y1, v) - 60 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + (360 * v).toFixed(0) + ") scale(" + mix47(0.42, 0.7, v).toFixed(2) + ')">' + com66(1) + "</g>"); }, function () { SFX.clo55(); cb(); }); }
  function gap67(id, x, y) { return '<g id="' + id + '" class="tapc">' + hitAt(x, y, 78, 84) + "</g>"; }
  // the hand shows every place that can be tapped, not the right one
  function swp67(X, y, y2) { var i = 0; in28("hd", '<g id="hn">' + hnp57() + "</g>"); (function go() { var a = X[Math.max(0, i - 1)], b = X[i], h = i && y2 ? y2 : y, h0 = i > 1 && y2 ? y2 : y; run37(T(i ? 240 : 320), function (u) { pos40("hn", i ? mix47(a, b, es39(u)) : mix47(b + 50, b, es39(u)), i ? mix47(h0, h, es39(u)) : mix47(h + 60, h, es39(u)), 1); }, function () { SFX.pop39(); run37(T(200), function (u) { pos40("hn", b, h, 1 - 0.2 * Math.sin(u * 3.14)); }, function () { if (++i < X.length) go(); }); }); })(); }
