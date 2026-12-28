  /* ---------- game 4 and the party ---------- */
  function fdt67(k) { return D.FOOD[k]; }
  function fdd67(k) { return k === "cheese" || k === "cookies" ? gAt(0, 0, 1.12, fd61(k)) : fod67(k); }
  // two things that are stuck: some pairs make another thing, the others hang together on a long tape
  var PAR67 = { "jelly fish": "jellyfish", "corn bread": "cornbread", "chicken soup": "chsoup" };
  function tap67(w) { return '<path d="M' + -w / 2 + " -34 L" + w / 2 + ' -22" fill="none"' + s19("#8A5A08", 21) + '/><path d="M' + -w / 2 + " -34 L" + w / 2 + ' -22" fill="none"' + s19("#FFE36B", 13) + "/>"; }
  // L foods, st the commas: gives one picture of everything Bolt brings, middle at x = 0
  function grp67(L, st) {
    var G = [[L[0]]], i, h = "", x = 0, W; for (i = 1; i < L.length; i++) if (!st[i]) G[G.length - 1].push(L[i]); else G.push([L[i]]);
    W = G.map(function (g) { return g.length === 1 ? 84 : g.length === 2 && PAR67[g.join(" ")] ? 104 : 62 * g.length; }); x = -W.reduce(function (a, b) { return a + b; }, 0) / 2;
    G.forEach(function (g, j) { var m = x + W[j] / 2, p = PAR67[g.slice(0, 2).join(" ")]; if (g.length === 1) h += gAt(m, 0, 1, fdd67(g[0])); else if (g.length === 2 && p) h += gAt(m, 0, 1, p === "jellyfish" ? bkt67({}) : fod67(p)); else { var q = p ? [p].concat(g.slice(2)) : g; h += q.map(function (t, z) { return gAt(m + (z - (q.length - 1) / 2) * 52, 0, t === "jellyfish" ? 0.8 : 0.94, t === "jellyfish" ? bkt67({}) : FODS67(t)); }).join("") + gAt(m, 0, 1, tap67(W[j] * 0.94)); } x += W[j]; }); return { h: h, n: G.length };
  }
  function FODS67(t) { return t === "cornbread" || t === "chsoup" ? fod67(t) : fdd67(t); }
  // the food stand with six places; F foods, on = chosen; the middle of place i
  function stp67(i) { return [62 + i % 3 * 90, i < 3 ? 166 : 262]; }
  function std67() { return '<path d="M20 118 V320 M286 118 V320"' + s19("#5A3410", 11) + "/>" + R30(12, 112, 284, 204, 10, "#C98A45", "#5A3410", 6) + [0, 1, 2, 3, 4, 5].map(function (i) { var p = stp67(i); return R30(p[0] - 42, p[1] - 45, 84, 90, 9, "#FFF3D6", "#8A5628", 4); }).join(""); }
  function sgn67() { return '<path d="M0 0 V-74"' + s19("#5A3410", 7) + "/>" + R30(-42, -112, 84, 46, 10, "#1F9D57", "#0E5A30", 5) + tt9("Go!", 0, -79, 32, "#fff", 800); }
  // everything that is on the blanket, up to 10 things in two rows
  function bnk67(A, x, y, k) { return gAt(x, y, k || 1, A.map(function (t, i) { return gAt((i % 5 - 2) * 49 + (i > 4 ? 6 : 0), i > 4 ? 14 : -10, 0.54, fdd67(t)); }).join("")); }
  var HC67 = ["#F2C45A", "#7CC4EE", "#FF9BB3", "#8FD8B0", "#C9A6F0", "#FFB04D"], HY67 = { Mia: -100, Kim: -100, Ben: -100, Dad: -118, Bolt: -92, Dino: -93, Mo: -84, Grandma: -106 };
  function hed67(w, i, k) { return gAt(0, HY67[w] || -96, k || 1, hat60().replace(/#F2C45A/g, HC67[i % 6])); }
  /* the night: the beach in the evening, darker */
  function nig67(h) { var s = bch67("", { t: "eve" }).replace("#FFC48A", "#232A5C").replace("#4E93C4", "#24508A").replace(/#FFD9A8/g, "#6FA0D0").replace("#EDC58A", "#D9B27C"); s = s.replace(/<circle cx="300" cy="120" r="44"[^>]*>/, ""); return s.replace(/(<path d="M0 118)/, str65([[40, 60], [120, 90], [210, 58], [330, 84], [420, 56], [560, 90]]) + "$1") + (h || ""); }
  function glo67(x, y, k, o) { return gAt(x, y, k, '<circle r="66" fill="#3F78B8"/><circle r="54" fill="#7FB6E6"/><circle r="42" fill="#CFEBFF"/>' + jfs67(o || {})); }
  function glw67(t) { return [[70, 150, 0.4], [178, 166, 0.5], [300, 146, 0.42], [424, 166, 0.5], [534, 150, 0.4]].map(function (p, i) { return glo67(p[0], p[1] + 4 * Math.sin((t || 0) * 3 + i), p[2]); }).join(""); }
  // the Charleston: b = beat. The legs kick by turns, the hands swing against them; everybody barefoot in the sand
  function kck67(b, i) { var p = ((b + (i % 2) * 2) % 4 + 4) % 4, s = Math.sin((p % 1) * 3.1416); return [p < 1 ? s : 0, p >= 2 && p < 3 ? s : 0, Math.abs(Math.sin(b * 3.1416)), p < 2 ? 1 : -1, s]; }
  function leg67(x, d, k, c, o) { var fx = x + d * (6 + 24 * k), fy = -3 - 20 * k, p = '<path d="M' + x + " -30 L" + (x + d * 10 * k).toFixed(1) + " " + (-17 - 3 * k).toFixed(1) + " L" + fx.toFixed(1) + " " + fy.toFixed(1) + '" fill="none"'; return p + s19(K19, 13) + "/>" + p + s19(c, 8) + '/><ellipse cx="' + (fx + d * 4).toFixed(1) + '" cy="' + fy.toFixed(1) + '" rx="9" ry="5" fill="' + (o || "#F6C9A0") + '"' + s19(K19, 3) + "/>"; }
  // the hat in the raised right hand, waved
  function cap67(w, i, b, a) { var P = { Mia: [30, -92], Kim: [30, -92], Ben: [30, -92], Dad: [34, -108], Bolt: [30 + a, -98], Dino: [34 + a, -100], Mo: [26 + a, -80], Grandma: [38, -88] }[w]; return '<g transform="translate(' + P[0] + " " + P[1] + ") rotate(" + (24 * Math.sin(b * 3.1416)).toFixed(1) + ')">' + gAt(0, -4, 0.92, hat60().replace(/#F2C45A/g, HC67[i % 6])) + "</g>"; }
  function chd67(w, b, i, o) {
    o = o || {}; var K = kck67(b, i), all = o.up || o.wave, up = all || K[3] > 0, a = 6 + 14 * Math.abs(Math.sin(b * 1.5708)), h, y = -5 * K[2];
    if (w === "Mia" || w === "Ben" || w === "Kim" || w === "Dad") { var c = w === "Ben" ? "#33437F" : w === "Dad" ? "#6E4E0C" : "#F6C9A0"; h = (w === "Dad" ? dad62({ arm: up ? "up" : "", f: "laugh" }) : kid40(w, { arm: up ? "up" : "", face: "laugh" })).replace(/<rect class="lg16"[\s\S]*?<ellipse cx="9" cy="-2"[^>]*>/, leg67(-7, -1, K[0], c) + leg67(7, 1, K[1], c)); }
    else if (w === "Bolt") { var q = 10 * K[4]; h = bot67(all ? { L: [-30 - a, -96], R: [30 + a, -96] } : up ? { L: [-38, -80 + q], R: [38, -30 - q] } : { L: [-38, -30 - q], R: [38, -80 + q] }).replace('<ellipse cx="-20" cy="-4"', '<ellipse cx="' + (-20 - 18 * K[0]).toFixed(1) + '" cy="' + (-4 - 16 * K[0]).toFixed(1) + '"').replace('<ellipse cx="20" cy="-4"', '<ellipse cx="' + (20 + 18 * K[1]).toFixed(1) + '" cy="' + (-4 - 16 * K[1]).toFixed(1) + '"'); }
    else if (w === "Dino") h = din51(all ? { L: [-34 - a, -98], R: [34 + a, -98] } : up ? { L: [-46, -76], R: [42, -30] } : { L: [-46, -30], R: [42, -76] }).replace('<ellipse cx="-15" cy="-6"', '<ellipse cx="' + (-15 - 14 * K[0]).toFixed(1) + '" cy="' + (-6 - 10 * K[0]).toFixed(1) + '"');
    else if (w === "Grandma") h = gman66({ arm: up ? "up" : "" }); else h = who67(w, {}) + [-1, 1].map(function (d, j) { var hi = all || (j ? up : !up), x = d * (hi ? (all ? 26 + a : 40) : 38), y1 = hi ? -78 : -24, p = '<path d="M' + d * 17 + " -42 Q" + d * 36 + " -44 " + x.toFixed(1) + " " + y1 + '" fill="none"'; return p + s19("#5B6B86", 12) + "/>" + p + s19("#AEB8C8", 6.5) + "/>"; }).join("");
    return '<g transform="translate(0 ' + y.toFixed(1) + ") rotate(" + (5 * Math.sin(b * 1.5708)).toFixed(1) + ')">' + h + (o.nohat ? "" : o.wave ? cap67(w, i, b, a) : hed67(w, i)) + "</g>";
  }
