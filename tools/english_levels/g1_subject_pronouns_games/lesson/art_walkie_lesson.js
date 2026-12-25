  /* ===================== Nobody Said the Name!, the lesson: the side board, the places, the poster (shared art: if/walkie.js) ===================== */
  function P47(p, t) { return '<b class="p47 p47' + p + '">' + t + "</b>"; }
  // the side board: the pronoun of this scene and the people or things it was used for
  var SD47 = {
    she: ["She", function () { return prs47("queen"); }, function () { return prs47("Mom"); }, function () { return prs47("girl"); }],
    he: ["He", function () { return prs47("king"); }, function () { return prs47("boy"); }, function () { return prs47("Grandpa"); }],
    it: ["It", function () { return gAt(0, -14, 1.1, bal47()); }, function () { return gAt(0, -58, 0.62, kite32(1)); }, function () { return gAt(0, -44, 1.15, alr47()); }],
    they: ["They", function () { return gAt(0, 0, 0.62, tri47(function () { return prs47("girl"); }, 46)); }, function () { return gAt(0, -14, 0.62, tri47(bal47, 62)); }, function () { return gAt(0, 0, 0.62, tri47(function () { return prs47("boy"); }, 46)); }]
  }, SK47 = "", SN47 = 0;
  function spt47(i) { return [54, 126 + i * 84]; }
  function spc47(p, i) { return R30(-42, -80, 84, 80, 9, "#fff", pk47(p)[0], 4) + gAt(0, -7, 0.56, SD47[p][i + 1]()); }
  function sid47(p, n) { if (!p || !n) return ""; var h = R30(4, 4, 100, 42 + n * 84, 10, pk47(p)[0], "#1E2A4A", 5) + tt9(SD47[p][0], 54, 35, 28, "#fff", 800), i; for (i = 0; i < n; i++) h += gAt(spt47(i)[0], spt47(i)[1], 1, spc47(p, i)); return h; }
  function fly47(p, i, x, y) { var id = "gs47" + i, q = spt47(i); add22('<g id="hd47"></g><g id="' + id + '"></g>'); SFX.whoosh(); setG("hd47", sid47(p, i) || R30(4, 4, 100, 42, 10, pk47(p)[0], "#1E2A4A", 5) + tt9(SD47[p][0], 54, 35, 28, "#fff", 800)); tw33(800, function (u) { var e = es33(u); setG(id, gAt(x + (q[0] - x) * e, y + (q[1] - y) * e, 1.9 - 0.9 * e, spc47(p, i))); }, function () { setG(id, ""); setG("hd47", sid47(p, i + 1)); SFX.ding(); sparkle(q[0], q[1] - 40, true); }); }
  function S47(a, v, x, y, o) { return gAt(x, y, 1, '<g class="pop28">' + snt47(a, v, o || {}) + "</g>"); }
  /* ---------- the actions ---------- */
  function nts47() { var n = function (x, y, c, d) { return '<g class="bob30" style="animation-delay:-' + d + 's">' + gAt(x, y, 0.8, '<ellipse cx="-6" cy="0" rx="10" ry="8" fill="' + c + '"' + s19("#1E2A4A", 3) + '/><path d="M3 -1 V-34 h14" fill="none"' + s19("#1E2A4A", 5) + "/>") + "</g>"; }; return n(62, -74, "#FF7A9C", 0) + n(-66, -64, "#4FA3F0", 0.5) + n(88, -34, "#FFD84D", 0.8); }
  function do47(w, v, i) {
    var d = i ? ' style="animation-delay:-' + i * 0.17 + 's"' : "";
    if (v === "jump") return '<g class="jmp45"' + d + ">" + prs47(w, { arm: "up" }) + "</g>";
    if (v === "dance") return '<g class="dan47"' + d + ">" + prs47(w, { arm: "up" }) + "</g>";
    if (v === "sing") return prs47(w, { face: "o" }) + nts47();
    if (v === "wave") return w === "king" ? '<g class="shw45">' + prs47(w, { arm: "wave" }) + "</g>" : prs47(w, { arm: "wave" });
    return prs47(w, {});
  }
  function rol47(id, x0, x1, y, s, ms) { tw33(ms, function (u) { var x = x0 + (x1 - x0) * u; setG(id, gAt(x, y, s, '<ellipse cy="2" rx="26" ry="5" fill="#4A3A5E"/><g transform="rotate(' + ((x - x0) * 2.1).toFixed(0) + ' 0 -30)">' + bal47() + "</g>")); }); }
  function alr47(on) { return '<path d="M-26 34 L-34 46 M26 34 L34 46"' + s19("#1E2A4A", 7) + '/><path d="M-36 -26 A18 18 0 0 1 -12 -44Z M36 -26 A18 18 0 0 0 12 -44Z" fill="#FFD84D"' + s19("#1E2A4A", 4) + "/>" + '<circle r="38" fill="#4FA3F0"' + s19("#1E2A4A", 5) + '/><circle r="28" fill="#fff"' + s19("#1E2A4A", 3) + '/><path d="M0 -20 V0 L13 10"' + s19("#1E2A4A", 5) + ' fill="none"/>' + (on ? '<path d="M-58 -30 q-10 20 0 42 M58 -30 q10 20 0 42" fill="none"' + s19("#E5533D", 6) + "/>" : ""); }
  /* ---------- the places ---------- */
  function drk47(h) { return R30(0, 0, 600, 330, 0, "#26305E") + '<path d="M0 262 H600 V330 H0Z" fill="#4A3560"/><path d="M0 262 H600"' + s19("#1B2145", 5) + "/>" + R30(40, 36, 128, 112, 6, "#0F1640", "#8A5A2E", 8) + '<circle cx="122" cy="76" r="20" fill="#FFF3B0"/><path d="M104 40 V144 M44 92 H164"' + s19("#8A5A2E", 6) + '/><path d="M356 0 L236 300 H480Z" fill="#5E6394"/><ellipse cx="358" cy="300" rx="122" ry="19" fill="#FFE9A8"/>' + (h || ""); }
  function nws47(h, sub) { return R30(0, 0, 600, 330, 0, "#1D4F8F") + '<path d="M0 60 H600 M0 130 H600 M0 200 H600"' + s19("#2A63AE", 6) + "/>" + R30(118, 12, 470, 224, 10, "#BDE6FF", "#0E2A54", 7) + '<path d="M122 190 H584 V232 H122Z" fill="#8FCB6B"/>' + (h || "") + '<path d="M0 262 H600 V330 H0Z" fill="#C7302B"/><path d="M0 262 H600"' + s19("#6B0F0A", 5) + "/>" + (sub ? "" : tt9("BREAKING NEWS", 352, 308, 38, "#fff", 800)); }
  function rai47(h) { return R30(0, 0, 600, 330, 0, "#8FA9C9") + [[0, 120, 104, "#B08A9A"], [104, 80, 120, "#8A9AB8"], [224, 110, 110, "#B5A08A"], [334, 70, 130, "#8AA89A"], [464, 104, 136, "#A08AB0"]].map(function (b) { var s = R30(b[0], b[1], b[2], 170, 0, b[3], "#4A5570", 4), i; for (i = 0; i < 4; i++) s += R30(b[0] + 18 + (i % 2) * 44, b[1] + 22 + Math.floor(i / 2) * 50, 26, 32, 3, "#FFE9A8", "#4A5570", 3); return s; }).join("") + '<path d="M0 262 H600 V330 H0Z" fill="#6B7590"/><path d="M0 262 H600"' + s19("#4A5570", 5) + '/><ellipse cx="180" cy="316" rx="50" ry="7" fill="#A9C4E6"/><ellipse cx="470" cy="318" rx="60" ry="7" fill="#A9C4E6"/>' + rain21() + (h || ""); }
  // somebody under an umbrella; u: 0 hidden ... 1 lifted
  function und47(w, u, h) { return (h || prs47(w, { arm: u > 0.5 ? "wave" : "" })) + gAt(0, 22 - 84 * u, 0.98, umb47()); }
  function flm47(h) { var i, s = R30(0, 0, 600, 330, 0, "#C9CCD2") + '<path d="M0 262 H600 V330 H0Z" fill="#A2A6B0"/>' + [[180, 214, 120], [420, 200, 150], [300, 246, 170]].map(function (e) { return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="26" fill="#DDE0E5"/>'; }).join("") + (h || "") + '<path d="M0 0 H600 V20 H0Z M0 312 H600 V330 H0Z" fill="#1A1C22"/>'; for (i = 0; i < 20; i++) s += R30(i * 30 + 8, 5, 14, 10, 2, "#C9CCD2") + R30(i * 30 + 8, 316, 14, 10, 2, "#C9CCD2"); return s; }
  function fog47(x, y, s) { return gAt(x, y, s || 1, '<path class="fog47" d="M-110 0 Q-120 -34 -80 -36 Q-70 -66 -30 -56 Q0 -84 34 -56 Q80 -66 84 -34 Q120 -30 110 0Z" fill="#EEF0F3"/>'); }
  function shw47(h) { return R30(0, 0, 600, 330, 0, "#6E3FA8") + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + i * 80 + ' 0 h40 V250 h-40Z" fill="#7C4CBA"/>'; }).join("") + '<path d="M0 250 H600 V330 H0Z" fill="#E8B45A"/><path d="M0 250 H600"' + s19("#7A5208", 5) + "/>" + R30(176, 10, 248, 44, 12, "#FFE98A", "#46258F", 5) + tt9("THE TALK SHOW", 300, 41, 27, "#46258F", 800) + '<path d="M40 0 L64 44 H16Z M560 0 L584 44 H536Z" fill="#1E2A4A"/><ellipse cx="40" cy="46" rx="25" ry="8" fill="#FFF3B0"/><ellipse cx="560" cy="46" rx="25" ry="8" fill="#FFF3B0"/>' + (h || ""); }
  function arm47(c) { return R30(-62, -84, 124, 84, 18, c, "#1E2A4A", 5) + R30(-78, -56, 30, 56, 12, c, "#1E2A4A", 5) + R30(48, -56, 30, 56, 12, c, "#1E2A4A", 5) + R30(-46, -34, 92, 24, 8, "#fff", "#1E2A4A", 4); }
  function bub47(a, v, d, o) { return '<path d="M' + (d > 0 ? "-18 20 L-52 58 L12 22Z" : "18 20 L52 58 L-12 22Z") + '" fill="#fff"' + s19("#5B6B86", 4) + "/>" + snt47(a, v, Object.assign({ fs: 34, end: "!" }, o || {})); }
  function hmc47(w, o) { return (o && o.jump ? '<g class="jmp45">' : "<g>") + prs47(w, { arm: o && o.arm || "", face: o && o.face }) + (o && o.mic ? gAt(25, -40, 0.8, mic44()) : "") + "</g>"; } // with the microphone in the hand
  function pht47(h, fl) { return lwn39() + R30(0, 0, 600, 330, 0, "none", "#1E2A4A", 26) + '<path d="M46 66 V46 H76 M554 66 V46 H524 M46 264 V284 H76 M554 264 V284 H524" fill="none"' + s19("#fff", 6) + "/>" + (h || ""); }
  function ngt47(h) { return R30(0, 0, 600, 330, 0, "#26305E") + '<circle cx="500" cy="54" r="26" fill="#FFF3B0"/>' + [[60, 40], [150, 80], [250, 34], [400, 60], [570, 120]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + bri45(0, 120, 210, 150, "#A8483F", "#7A2A24") + gAt(104, 176, 1, clk44(5)) + '<path d="M0 268 H600 V330 H0Z" fill="#54618C"/><path d="M0 268 H600"' + s19("#1B2145", 5) + "/>" + (h || ""); }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47" id="poster"></div>'); post47(); }
  function post47() {
    function im(h) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(h) + "</svg>"; }
    function row(n, L, pic, mn, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + pk47(L[0])[0] + ';background:#fff"><div class="pn">' + L.map(function (p) { return '<span style="color:' + pk47(p)[0] + '">' + p + "</span>"; }).join(" ") + "</div>" + im(pic) + '<div class="pt"><span class="mn">' + mn + '</span><span class="exm">' + ex + "</span></div></div>"; }
    var ic = '<svg viewBox="-60 -156 120 162">' + wlk47({}) + "</svg>", a = { arm: "wave" };
    $("poster").innerHTML = '<div class="zhead">' + ic + "NOBODY SAID THE NAME!" + ic + "</div>" +
      row(1, ["He", "She"], gAt(90, 146, 1.2, prs47("king", a)) + gAt(210, 146, 1.2, prs47("queen", a)), "one man or boy, one woman or girl", P47("he", "He") + " waves. " + P47("she", "She") + " waves.") +
      row(2, ["It"], gAt(150, 134, 1.7, bal47()), "one thing", P47("it", "It") + " rolls.") +
      row(3, ["They"], gAt(150, 146, 1.14, tri47(function () { return prs47("girl", { arm: "up" }); }, 74)), "more than one", P47("they", "They") + " dance.") +
      row(4, ["I", "You"], gAt(90, 146, 1.2, hmc47("Kim", { mic: 1 })) + gAt(210, 146, 1.2, prs47("Ben", {})), "I: the speaker. You: the listener.", P47("i", "I") + " jump. " + P47("you", "You") + " jump.") +
      row(5, ["We"], gAt(150, 146, 1.14, tri47(function (i) { return prs47(["Mia", "Ben", "Kim"][i], { arm: "up" }); }, 74)), "the speaker and others", P47("we", "We") + " jump."); SFX.ding();
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(drk47(gAt(358, 306, 1.5, wlk47({ on: 1 })) + gAt(150, 318, 1.35, prs47("Kim", { face: "o" })) + gAt(520, 318, 1.35, prs47("Ben", {})) + gAt(360, 52, 1, snt47("She", "comes at five", { fs: 32, end: "!" })))) + "</svg>"; }
