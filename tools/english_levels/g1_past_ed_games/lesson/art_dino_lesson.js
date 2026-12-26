  /* ===================== Why Is Dino So Big?, the lesson: the washing line, the places, the poster (shared art: ij/dino.js) ===================== */
  // the washing line at the left: every part has its own photos of yesterday
  var SD51 = { garden: ["painted", "kicked"], tv: ["kicked", "played"], lane: ["pulled", "splashed"], films: ["painted", "kicked", "pulled", "pushed"] }, SK51 = "", SN51 = 0;
  function mini51(v) { return v === "played" ? gAt(0, 0, 0.62, gir51("play")) : gAt(0, 0, v === "kicked" ? 0.62 : 0.5, act51(v.slice(0, -2).replace("splash", "splash"), { still: 1 })); }
  function brh51(g) { return SD51[g].length > 2 ? 79 : 104; }
  function spt51(g, i) { return [57, 7 + brh51(g) * (i + 1)]; }
  function spc51(g, i) { var v = SD51[g][i], H = brh51(g) - 5, T = wd20(v, 18), sm = H < 90; return R30(-52, -H, 104, H, 9, "#E4E7EC", YES51[0], 5) + '<svg x="-48" y="' + (4 - H) + '" width="96" height="' + (H - 30) + '" viewBox="-96 ' + (sm ? -92 : -124) + " 192 " + (sm ? 92 : 140) + '"><g class="old51">' + gAt(0, -6, 1, mini51(v)) + "</g></svg>" + R30(-52, -25, 104, 25, 7, "#fff", ED51[0], 4) + '<text x="' + -T / 2 + '" y="-7" ' + F51(18) + ' fill="' + K19 + '">' + v.slice(0, -2) + '<tspan fill="' + ED51[0] + '">ed</tspan></text>'; }
  function sid51(g, n) { var h = "", i; if (!g) return ""; for (i = 0; i < n; i++) h += gAt(spt51(g, i)[0], spt51(g, i)[1], 1, spc51(g, i)); return h; }
  function fly51(g, i, x, y) { var id = "gs51" + i, q = spt51(g, i); add22('<g id="hd51"></g><g id="' + id + '"></g>'); SFX.whoosh(); setG("hd51", sid51(g, i)); tw33(800, function (u) { var e = es33(u); setG(id, gAt(x + (q[0] - x) * e, y + (q[1] - y) * e, 1.7 - 0.7 * e, spc51(g, i))); }, function () { setG(id, ""); setG("hd51", sid51(g, i + 1)); SFX.ding(); sparkle(q[0], q[1] - 40, true); }); }
  function VR51(v, x, y, fs) { return gAt(x, y, 1, '<g class="pop28">' + vrb51(v, { fs: fs || 40 }) + "</g>"); }
  function SN51c(s, v, rest, x, y, o) { return gAt(x, y, 1, '<g class="pop28">' + snt51(s, v, rest, o || {}) + "</g>"); }
  // two girls: "pull" (a rope, the hook of the cart), "play" (a drum each)
  function gir51(v) {
    if (v === "play") return gAt(-50, 0, 1, per48("Mia", { L: [-22, -46], R: [22, -46] }) + gAt(0, 4, 0.6, drum37()) + drs51()) + gAt(50, 0, 1, per48("Kim", { L: [-22, -46], R: [22, -46] }) + gAt(0, 4, 0.6, drum37()) + drs51());
    return gAt(96, 0, 0.9, crt51({ mud: 1 })) + '<g class="tug51">' + rop51(-122, -42, 18, -31, 4) + gAt(-106, 0, 1, '<g transform="rotate(-7)">' + per48("Mia", { L: [16, -44], R: [34, -44] }) + "</g>") + gAt(-46, 0, 1, '<g transform="rotate(-7)">' + per48("Kim", { L: [16, -42], R: [32, -42] }) + "</g>") + rop51(-94, -42, -84, -42, 0) + "</g>";
  }
  function drs51() { return '<g class="dru51"><path d="M-22 -46 L-9 -36"' + s19("#5A3410", 6) + '/></g><g class="dru51 b"><path d="M22 -46 L9 -36"' + s19("#5A3410", 6) + "/></g>"; }
  /* ---------- the guess ---------- */
  function GU51(i) { return i === 0 ? gAt(-6, 6, 0.86, bsk51({ who: gAt(0, -6, 0.62, din51({ face: "sleep" })) })) + tt9("Z z z", 32, -100, 26, "#5B6B86", 800) : i === 1 ? gAt(0, 0, 0.7, cak50()) : gAt(-8, -34, 1, can51({ word: false, pour: 1 })); }
  function PH51(i, on) { return R30(-78, -170, 156, 170, 10, on ? "#FFE98A" : "#fff", on ? "#E08A00" : "#5B6B86", 5) + gAt(0, -48, 1, GU51(i)) + tt9(["sleep", "cake", "water"][i], 0, -14, 24, K19, 800); }
  /* ---------- places ---------- */
  function hus51(x, s, c) { return gAt(x, 266, s, R30(-60, -96, 120, 96, 3, "#FFF3DD", "#5A3410", 5) + '<path d="M-76 -90 L0 -154 L76 -90Z" fill="' + (c || "#E5533D") + '"' + s19("#5A1D10", 5) + "/>" + R30(-16, -54, 32, 54, 3, "#8A4B2E", "#3A2010", 4) + R30(-48, -76, 26, 26, 2, "#BFE6FF", "#3A2010", 4) + R30(22, -76, 26, 26, 2, "#BFE6FF", "#3A2010", 4)); }
  function vil51(h, o) { o = o || {}; return R30(0, 0, 600, 330, 0, o.late ? "#FFD3A0" : "#BFE6FF") + '<circle cx="548" cy="44" r="25" fill="' + (o.late ? "#FF9D3A" : "#FFD84D") + '"/><path d="M0 232 Q110 158 240 226 Q380 150 600 226 V330 H0Z" fill="' + (o.late ? "#B9C27A" : "#B8E0A0") + '"/>' + (o.bare ? "" : hus51(o.x || 520, 0.8)) + '<path d="M0 262 Q300 250 600 262 V330 H0Z" fill="' + (o.late ? "#8FAE62" : "#8FCB7A") + '"/>' + (h || ""); }
  // a house wall with the window (its sill at y = 0); d: how far it is to the ground
  function hwn51(x, y, s, d, o) { return gAt(x, y, s, R30(-92, -132, 184, 132 + d, 3, "#FFF3DD", "#5A3410", 5) + '<path d="M-116 -126 L0 -196 L116 -126Z" fill="#4C8FE0"' + s19("#1B2A6B", 5) + "/>" + win51(o)); }
  function cab51(x, y, s) { return gAt(x, y, s, '<circle cy="-36" r="38" fill="#7CC66A"' + s19("#2A6B1E", 5) + '/><path d="M-36 -26 Q-50 -64 -14 -70 M36 -26 Q50 -64 14 -70 M0 -4 Q-26 -30 0 -66 M0 -4 Q26 -30 0 -66 M0 -10 V-60" fill="none"' + s19("#2A6B1E", 4) + "/>"); }
  function msh51(x, y, s) { return gAt(x, y, s, '<path d="M-14 0 Q-10 -30 -14 -44 H14 Q10 -30 14 0Z" fill="#FFF3DD"' + s19("#5A3410", 5) + '/><path d="M-48 -42 Q-44 -92 0 -92 Q44 -92 48 -42Z" fill="#E0332B"' + s19("#6B0F0A", 5) + '/><circle cx="-18" cy="-62" r="8" fill="#fff"/><circle cx="12" cy="-74" r="7" fill="#fff"/><circle cx="26" cy="-54" r="6" fill="#fff"/>'); }
  // the breakfast table with n cups
  function brk51(c) { return R30(120, 236, 360, 20, 6, "#B9763A", "#5A3410", 5) + '<path d="M150 256 V318 M450 256 V318"' + s19("#5A3410", 13) + "/>" + [190, 260, 340, 410].map(function (x, i) { return '<g class="' + (c || "") + '" style="animation-delay:' + i * 0.03 + 's">' + gAt(x, 214, 0.9, thg50("cup")) + "</g>"; }).join(""); }
  // one eye of Dino fills the window
  function eyw51() { return R30(150, 20, 300, 210, 10, "#5CC48A", "#7A4A2A", 14) + '<ellipse cx="300" cy="124" rx="112" ry="88" fill="#fff"' + s19("#14402A", 8) + '/><circle cx="300" cy="130" r="50" fill="#1E2A4A"/><circle cx="282" cy="108" r="15" fill="#fff"/>'; }
  // a TV in colour (now) and an old cinema screen (yesterday)
  function two52(a, b, on) {
    var h = R30(0, 0, 600, 330, 0, "#2E3A5E") + '<path d="M0 286 H600 V330 H0Z" fill="#1E2746"/>';
    h += gAt(238, 0, 1, '<path d="M-20 88 L-46 58 M20 88 L46 58"' + s19("#1E1A2E", 6) + "/>" + R30(-112, 86, 224, 186, 18, "#E08A00", "#5A3410", 6) + '<svg x="-100" y="98" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="#BFE6FF"/><rect y="112" width="200" height="40" fill="#8FCB7A"/>' + (a || "") + "</svg>" + '<circle cx="-20" cy="260" r="5" fill="#fff"/><circle cy="260" r="5" fill="#fff"/><circle cx="20" cy="260" r="5" fill="#fff"/>');
    return h + gAt(478, 0, 1, '<path d="M-116 84 H116" ' + s19("#5A3410", 13) + "/>" + R30(-106, 90, 212, 178, 3, on ? "#E4E7EC" : "#5B6472", "#111", 7) + (on ? '<svg x="-100" y="96" width="200" height="166" viewBox="0 0 200 166"><g class="old51"><rect width="200" height="166" fill="#D5DCE4"/><rect y="126" width="200" height="40" fill="#8FCB7A"/>' + (b || "") + "</g></svg>" : tt9("?", 0, 206, 80, "#C9CCD2", 800)));
  }
  // the recording studio: 3 lamps with the three words
  function stu51(n, h) { var W = ["kicked", "played", "painted"], C = ["#E5533D", "#FFC93C", "#5CC48A"]; return R30(0, 0, 600, 330, 0, "#3A2A5E") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<path d="M' + (i * 66 + 6) + ' 0 V262"' + s19("#46346E", 20) + "/>"; }).join("") + '<path d="M0 262 H600 V330 H0Z" fill="#241A3E"/>' + W.map(function (w, i) { var on = i < n || n === 9; return gAt(110 + i * 190, 60, 1, '<circle cy="0" r="17" fill="' + (on ? C[i] : "#5B5478") + '"' + s19("#1A1230", 5) + "/>" + (on ? gAt(0, 56, 1, vrb51(w, { fs: 32, w: 168 })) : gAt(0, 56, 1, R30(-84, -25, 168, 50, 12, "#4E4276", "#1A1230", 5)))); }).join("") + (h || ""); }
  // the news with the big snail
  function nws51(h, t) { return vil51((h || ""), { bare: 1, late: 1 }) + '<g id="bnr">' + bnr51(0, t) + "</g>"; }
  function bnr51(u, t) { return '<g transform="translate(' + 640 * u + ' 0)">' + R30(0, 286, 600, 44, 0, "#C7302B") + R30(10, 292, 96, 32, 5, "#fff", "#fff", 1) + tt9("NEWS", 58, 317, 27, "#C7302B", 800) + tt9(t || "Dino! What a day!", 340, 317, 26, "#fff", 800) + "</g>"; }
  function snl51(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + -s + " " + s + ')">' + snail34() + "</g>"; }
  // the greenhouse in the late sun
  function grh51(h) { var i, s = R30(0, 0, 600, 330, 0, "#FFD9A8"); for (i = 0; i < 7; i++) s += '<path d="M' + i * 100 + ' 0 V262"' + s19("#fff", 9) + "/>"; return s + '<path d="M0 88 H600"' + s19("#fff", 9) + '/><path d="M0 262 H600 V330 H0Z" fill="#B9763A"/><path d="M0 262 H600"' + s19("#5A3410", 6) + "/>" + [34, 566].map(function (x) { return '<path d="M' + x + ' 262 V120" ' + s19("#2A6B1E", 7) + "/>" + [[-14, 150], [14, 186], [-12, 222]].map(function (q) { return '<circle cx="' + (x + q[0]) + '" cy="' + q[1] + '" r="17" fill="#E0332B"' + s19("#6B0F0A", 4) + "/>"; }).join(""); }).join("") + (h || ""); }
  // the big lens with a film: the whole picture
  function BL51(f) { return gAt(352, 150, 1, lns51("bl51", 142, '<rect x="-150" y="62" width="300" height="90" fill="#8FCB7A"/>' + gAt(0, 86, 0.86, f))); }
  function flm51(k, u) {
    if (k === "gate") return gAt(-108, 0, 0.8, slp50(0)) + gAt(66, 0, 0.94, act51("paint")) + zz50(-86, -122);
    if (k === "ball") return '<path d="M-150 -96 Q-110 -108 -62 -92"' + s19("#5A3410", 13) + ' fill="none"/>' + gAt(-104, -104, 0.86, nst51()) + (u < 1 ? gAt(20 - 90 * u, -150 + 40 * u, 0.8, bal47()) + gAt(-30, 0, 1, dsd51({ face: "o", walk: 1 })) : gAt(20, 0, 0.92, act51("kick")));
    if (k === "cart") return gAt(104, 0, 0.7, crt51({ mud: 1 })) + '<g class="tug51">' + rop51(-134, -38, 44, -24, 4) + gAt(-20, 0, 0.86, '<g transform="scale(-1 1)">' + dsd51({ lean: 6, hand: [-10, -38], face: "o" }) + "</g>") + gAt(-124, 0, 0.8, '<g transform="rotate(-7)">' + per48("Mia", { L: [12, -48], R: [28, -48] }) + "</g>") + gAt(-80, 0, 0.8, '<g transform="rotate(-7)">' + per48("Kim", { L: [12, -46], R: [28, -46] }) + "</g>") + "</g>";
    return R30(-158, -72, 74, 74, 2, "#B9A48A", "#5A3410", 5) + '<path d="M-158 -48 H-84 M-158 -24 H-84 M-120 -72 V-48 M-138 -48 V-24 M-104 -48 V-24"' + s19("#5A3410", 3) + "/>" + (u < 1 ? gAt(-100, -76, 0.8, can51({})) : gAt(-92, -98, 0.8, can51({ tip: 1 })) + [[-38, -104], [-22, -78], [-50, -66], [-10, -112], [-62, -96]].map(function (q) { return '<path d="M' + q[0] + " " + q[1] + ' q8 12 0 17 q-8 -5 0 -17Z" fill="#6CC3F5"' + s19("#1D5FA0", 3) + "/>"; }).join("")) + (u < 1 ? gAt(20 + 30 * u, 0, 0.84, act51("push")) : gAt(-34, 0, 0.92, dsd51({ face: "o", hand: [40, -52] })) + gAt(100, 0, 0.7, snail34()));
  }
  // the wet foot of Dino (the lane) and one tear
  function fot51() { return '<path d="M392 0 V186 Q392 214 352 224 Q312 236 330 268 H574 V0Z" fill="#5CC48A"' + s19("#14402A", 8) + "/>" + [362, 410, 458].map(function (x) { return '<path d="M' + (x - 20) + " 268 Q" + (x - 20) + " 238 " + x + " 238 Q" + (x + 20) + " 238 " + (x + 20) + ' 268Z" fill="#FFF3DD"' + s19("#14402A", 6) + "/>"; }).join(""); }
  function ter51(s) { return '<g transform="scale(' + s + ')"><path d="M0 -70 Q50 -6 34 24 Q0 60 -34 24 Q-50 -6 0 -70Z" fill="#6CC3F5"' + s19("#1D5FA0", 5) + '/><path d="M-18 8 Q-18 26 -4 32" fill="none"' + s19("#fff", 6) + "/></g>"; }
  function crw51(L, o) { return L.map(function (w, i) { return gAt(i * 56, 0, 1, per48(w, o || { arm: "up", face: "o" })); }).join(""); }
  // big Dino; the feet at y = 324
  function DD51(x, s, o) { return gAt(x, 322, s, din51(o || {})); }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47 tmap48 tmap50 tmap51" id="poster"></div>'); post51(); }
  function post51() {
    function im(h) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(h) + "</svg>"; }
    function wd(p) { var q = spl51(p); return '<span class="pr48" style="color:#1E2A4A">' + q[0] + '<span style="color:' + ED51[0] + '">' + q[1] + "</span></span>"; }
    function row(n, L, c, pic, mn, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + c + ';background:#fff"><div class="pn">' + L.map(wd).join("") + "</div>" + im(pic) + '<div class="pt"><span class="mn">' + mn + '</span><span class="exm">' + ex + "</span></div></div>"; }
    var ic = '<svg viewBox="-60 -112 124 124">' + din51() + "</svg>", gr = function (h) { return '<g class="old51">' + h + "</g>"; };
    $("poster").innerHTML = '<div class="zhead">' + ic + "NOW AND YESTERDAY" + ic + "</div>" +
      row(1, ["plays"], NOW51[0], gAt(150, 146, 1.24, act51("play", { still: 1 })), "now", "Now, Dino " + E51("plays") + ".") +
      row(2, ["played"], ED51[0], gr(gAt(150, 146, 1.24, act51("play", { still: 1 }))), "yesterday: the action is over", "Yesterday, Dino " + E51("played") + ".") +
      row(3, ["pulled"], "#7A4FD8", gr(gAt(80, 146, 1, '<g transform="scale(-1 1)">' + dsd51({ lean: 6, hand: [38, -40] }) + "</g>") + gAt(196, 146, 1, per48("Mia")) + gAt(252, 146, 1, per48("Kim"))), "one or many: the same word", "Dino " + E51("pulled") + ". The girls " + E51("pulled") + ".") +
      row(4, ["kicked", "played", "painted"], "#E08A00", gAt(150, 146, 1.1, mic13(0, 0, 1.3)), "three sounds, one spelling: ed", E51("kicked") + " · " + E51("played") + " · " + E51("painted"));
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(vil51(DD51(330, 2.7, { face: "" }) + gAt(80, 316, 1.3, per48("king", { face: "o" })) + gAt(168, 316, 1.3, per48("Kim", { face: "o" })) + gAt(520, 318, 0.9, bsk51({ burst: 1 })), { x: 500 })) + "</svg>"; }
