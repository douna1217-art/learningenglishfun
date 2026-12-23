  /* ===================== The Snow Globe That Remembers, the lesson: stage and tasks (the globe and the verbs come from sg/snow.js) ===================== */
  D22.past = D23.night; D22.day = D23.day; D22.time = ["#2F6FD6", "#1D3F8A", "#E2EDFF"];
  var V23 = { sit: [["s", "i", "t"], ["s", "a", "t"]], give: [["g", "i", "ve"], ["g", "a", "ve"]], hide: [["h", "i", "de"], ["h", "i", "d"]], meet: [["m", "ee", "t"], ["m", "e", "t"]], find: "found", tell: "told", ride: [["r", "i", "de"], ["r", "o", "de"]], write: [["wr", "i", "te"], ["wr", "o", "te"]] };
  function run23(ms, f) { later(f, ms); }
  function atX23(k, w, f, n, p) { atW(k, w, f, n, p); }
  // everybody has a warm hat, only the duck has none
  function hatted23(w, a, f) { var y = { bear: -101, eleph: -99, Kim: -98, Ben: -98, Mia: -98 }[w], c = { bear: "#2F6FD6", eleph: "#1F9D55" }[w]; return who22(w)(a || "", f || "") + (y ? gAt(0, y + 6, 0.86, hat23(c)) : ""); }
  function moS23(x, y, s) { var h = mo(x, y, s), i = h.lastIndexOf("</g></g></g>"); return h.slice(0, i) + gAt(0, -84, 0.72, hat23("#8C5BD9")) + h.slice(i); }
  function profS23(x, y, s) { return prof(x, y, s).replace("</g></g>", gAt(0, -74, 1.3, scarf23("#E5533D")) + "</g></g>"); }
  function np23(h) { return h.replace('<g class="pop">', "<g>"); }
  function cast23() { return '<g id="moH">' + np23(moS23(44, 322, 0.6)) + "</g>" + np23(profS23(558, 322, 0.5)); }
  /* ---------- the stage ---------- o: w (place), g (scene in the globe), t (the globe's label), gs, grp, act, ui, its, cast */
  var GY23 = 326, GS23 = 0.86;
  function in23(h, day, s, o) { return snow23(Object.assign({ night: !day }, o || {})) + gAt(300, 296, s || 1.4, h); }
  function gl23(h, t, s) { return gAt(300, GY23, s || GS23, globe23("gl", h, { t: t || "Last night" })); }
  function st23(o) {
    o = o || {}; LM.sc = null; PN23 = o.p || "room"; PC = PLS23[PN23];
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + (o.w || back23(PN23)) + '</g><g id="grp">' + (o.g ? (PC.bx ? pic23(o.g, o.t) : gl23(o.g, o.t, o.gs)) + over23(PN23) : "") + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="cst">' + (o.cast == null ? castOf23(PN23, o) : o.cast) + '</g><g id="ui">' + (o.ui || "") + '</g><g id="sb"></g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  function lbl23(t) { var e = document.querySelector("#gl > text"); if (e) e.textContent = t; if (PN23 === "torch") setG("dkn", t === "Every day" ? "" : dark23(300, 200, 142)); }
  // the snow storm, then the new scene (only the globe itself is shaken); now: at once
  function go23(h, t, now) { if (now) { var s = document.querySelector("#gl-in svg"); if (s) s.innerHTML = h; lbl23(t || "Last night"); return; } shake23("gl", h, run23); SFX.whoosh(); later(SFX.rewind, 200); run23(540, function () { lbl23(t || "Last night"); }); }
  function frz23(on) { cls("gl-in", "frz23", on !== false); }
  /* ===================== the places of the lesson: every part has its own stage ===================== */
  // sy: where the sentence is, vy: the big verb card, cy: the small cards, vx, wx: where the two choices are, bx: the picture (x, y, w, h), mx: how wide a sentence may be
  var HI23 = { sy: 30, vy: 40, cy: 116, vx: [[470, 112], [548, 112]], wx: [[76, 112], [524, 112]], mx: 586 }, FU23 = Object.assign({}, HI23, { bx: [0, 0, 600, 330] }), LO23 = { sy: 230, vy: 266, cy: 70, bx: [130, 4, 340, 187], vx: [[528, 60], [528, 142]], wx: [[210, 298], [390, 298]], mx: 580 };
  var PLS23 = { out: FU23, room: HI23, inside: FU23, torch: FU23, news: LO23, shop: FU23, race: FU23, card: FU23, sea: FU23, note: Object.assign({}, HI23, { sy: 44, cy: 146, vx: [[500, 142], [500, 226]], bx: [170, 84, 260, 143], mx: 530 }), cinema: Object.assign({}, LO23, { sy: 254, bx: [114, 14, 372, 204.6], mx: 440 }), quiz: LO23, quiz2: Object.assign({}, LO23, { bx: [184, 6, 232, 127.6] }) }, PC = HI23, PN23 = "room";
  function bulbs23(n, x0, x1, y) { return Array.apply(null, Array(n)).map(function (_, i) { return '<circle class="blb23" style="animation-delay:' + (i % 2 ? 0 : -0.5) + 's" cx="' + (x0 + (x1 - x0) * i / (n - 1)) + '" cy="' + y + '" r="6"' + s19("#8A5A08", 2.4) + "/>"; }).join(""); }
  function back23(p) {
    var h = "", i;
    if (p === "room") return '<rect width="600" height="330" fill="#FBD9A8"/>' + [60, 140, 220, 300, 380, 460, 540].map(function (x) { return '<rect x="' + (x - 14) + '" width="28" height="262" fill="#F7CC8F"/>'; }).join("") + gAt(54, 206, 1, '<rect x="-42" y="-46" width="84" height="80" rx="8" fill="#BFE8FF"' + s19("#7A4A12", 7) + '/><path d="M-38 18 Q0 -4 38 16 V30 H-38Z" fill="#fff"/><path d="M0 -44 V32 M-40 -8 H40"' + s19("#7A4A12", 5) + "/>") + gAt(546, 200, 1, '<rect x="-42" y="-40" width="84" height="60" rx="6" fill="#fff"' + s19("#7A4A12", 7) + "/>" + gAt(-3, 6, 0.4, sled23([]))) + '<rect y="256" width="600" height="74" fill="#C98A45"/><path d="M0 256 H600"' + s19("#7A4A12", 6) + '/><path d="M0 284 H600 M0 308 H600"' + s19("#B0733A", 3) + "/>";
    if (p === "news") { for (i = 0; i < 7; i++) h += '<path d="M' + (i * 100 - 40) + ' 0 h46 l-60 330 h-46Z" fill="#14647A"/>'; return '<rect width="600" height="330" fill="#0F5266"/>' + h; }
    if (p === "cinema") return '<rect width="600" height="330" fill="#3A1020"/><rect y="280" width="600" height="50" fill="#230812"/>';
    if (/^quiz/.test(p)) return '<rect width="600" height="330" fill="#3B1A78"/><g class="spt23"><path d="M40 330 L170 -20 H260Z" fill="#5A2FA8"/></g><g class="spt23" style="animation-delay:-1.4s"><path d="M560 330 L340 -20 H430Z" fill="#5A2FA8"/></g><path d="M-6 218 H606 V336 H-6Z" fill="#F5A623"' + s19("#8A5A08", 5) + "/>";
    if (p === "note") return '<rect width="600" height="330" fill="#A8672F"/><path d="M0 60 H600 M0 150 H600 M0 240 H600"' + s19("#8A4F20", 4) + '/><g transform="rotate(-1 300 170)"><rect x="18" y="8" width="564" height="312" rx="8" fill="#FFFDF2"' + s19("#8FA4C4", 4) + '/><path d="M40 252 H560 M40 280 H560 M40 306 H560"' + s19("#BFD3EE", 3) + "/></g>";
    return "";
  }
  function over23(p) { // in front of the picture, behind the cards
    var h = "", y;
    if (p === "news") return gAt(55, 24, 1, '<rect x="-50" y="-16" width="100" height="32" rx="8" fill="#E5533D"' + s19("#fff", 3) + "/>" + tt9("SNOW NEWS", 0, 6, 15.5, "#fff", 800)) + gAt(545, 24, 1, '<rect x="-44" y="-16" width="88" height="32" rx="8" fill="#fff"' + s19("#8E2415", 3) + '/><circle class="blk23" cx="-24" r="7" fill="#E5533D"/>' + tt9("LIVE", 10, 7, 19, "#8E2415", 800));
    if (p === "cinema") { for (y = 18; y < 220; y += 22) h += '<rect x="94" y="' + y + '" width="12" height="13" rx="3" fill="#fff"/><rect x="494" y="' + y + '" width="12" height="13" rx="3" fill="#fff"/>'; return '<path d="M86 4 H114 V228 H86Z M486 4 H514 V228 H486Z M86 4 H514 V14 H86Z M86 218 H514 V228 H86Z" fill="#111"/>' + h + '<path d="M-6 -6 H84 Q58 120 76 292 H-6Z M606 -6 H516 Q542 120 524 292 H606Z" fill="#C62839"' + s19("#7A0F1C", 4) + '/><path d="M22 0 Q12 140 20 288 M54 0 Q36 140 48 288 M578 0 Q588 140 580 288 M546 0 Q564 140 552 288"' + s19("#8E1624", 5) + ' fill="none"/>'; }
    if (p === "quiz") return bulbs23(10, 140, 460, 7);
    if (p === "quiz2") return bulbs23(8, 190, 410, 6);
    if (p === "note") return '<path d="M150 82 l44 -8 l4 16 l-44 8Z M450 82 l-44 -8 l-4 16 l44 8Z" fill="#FFD84D"' + s19("#8A5A08", 2.4) + "/>";
    return "";
  }
  function moL23(x, y, s, ex) { return '<g id="moH">' + np23(moS23(x, y, s)) + (ex || "") + "</g>"; }
  function moIn23(x, y, s) { return '<g id="moH">' + np23(mo(x, y, s)) + "</g>"; }
  function boL23(x, y, s) { return np23(prof(x, y, s)); }
  function castOf23(p, o) {
    if (p === "news") return moIn23(54, 222, 0.66) + boL23(546, 222, 0.56) + (o && /mcp/.test(o.act || "") ? "" : gAt(506, 164, 0.9, mic23(1))) + '<path d="M-6 218 H606 V336 H-6Z" fill="#2F6FD6"' + s19("#1D3F8A", 5) + "/>";
    if (p === "cinema") return moIn23(44, 312, 0.56) + duckC23(552, 306, 0.8) + [44, 556].map(function (x) { return '<rect x="' + (x - 38) + '" y="296" width="76" height="50" rx="14" fill="#E5533D"' + s19("#7A0F1C", 4) + "/>"; }).join("");
    if (/^quiz/.test(p)) return moIn23(54, 222, 0.66) + boL23(546, 222, 0.56);
    if (p === "torch") return moIn23(44, 322, 0.6) + gAt(76, 294, 1, flash23(-50));
    if (p === "shop") return boL23(552, 254, 0.5) + gAt(516, 200, 0.9, mic23(1));
    if (p === "race") return moIn23(40, 322, 0.56);
    if (/^(note|card|sea)$/.test(p)) return "";
    return p === "room" ? moIn23(44, 322, 0.6) + boL23(558, 322, 0.5) : cast23();
  }
  function mic23(d) { return '<g transform="rotate(' + (d > 0 ? -28 : 28) + ')"><path d="M0 0 V34"' + s19(K19, 11) + '/><path d="M0 0 V34"' + s19("#8FA4C4", 5) + '/><circle r="12" fill="#C9D3E0"' + s19(K19) + '/><path d="M-9 -3 H9 M-8 4 H8"' + s19(K19, 2) + "/></g>"; }
  function flash23(r) { return '<g transform="rotate(' + r + ')"><rect x="-26" y="-8" width="34" height="16" rx="5" fill="#E5533D"' + s19("#fff") + '/><path d="M8 -9 L22 -15 V15 L8 9Z" fill="#8FA4C4"' + s19("#fff") + '/><path d="M22 -13 V13"' + s19("#FFE98A", 6) + "/></g>"; }
  /* the picture of the place: #gl, #gl-in like the globe, so that changing works everywhere */
  function pic23(h, t) {
    var b = PC.bx, c = "pc" + (++CP23), F = b[2] === 600, fl = Array.apply(null, Array(F ? 100 : 70)).map(function (_, i) { return '<circle cx="' + ((i * 83) % (b[2] + 20) + b[0]) + '" cy="' + ((i * 59) % (b[3] + 10) + b[1]) + '" r="' + ((F ? 22 : 13) + i % 4 * 6) + '" fill="' + (i % 3 ? "#fff" : "#DCEBFA") + '"/>'; }).join("");
    return '<g id="gl" class="ful23"><clipPath id="' + c + '"><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '"/></clipPath><g clip-path="url(#' + c + ')"><g id="gl-in"><svg x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice">' + h + '</svg></g><g id="dkn">' + (PN23 === "torch" && t !== "Every day" ? dark23(300, 200, 142) : "") + '</g><g id="gl-gl" class="gfl23">' + fl + "</g></g>" + (F ? "" : '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="4" fill="none"' + s19(PN23 === "note" ? "#8FA4C4" : "#111", 9) + "/>") + plate23(t) + "</g>";
  }
  function plate23(t) { var b = PC.bx, F = b[2] === 600, s = F ? 17 : 14, x = b[0] + b[2] / 2, y = b[1] + b[3] - (F ? 15 : 0); if (PN23 === "cinema") return ""; return '<rect class="plt" x="' + (x - s * 4) + '" y="' + (y - s * 0.8) + '" width="' + s * 8 + '" height="' + s * 1.6 + '" rx="7" fill="#FFD84D"' + s19("#8A5A08") + "/>" + tt9(t || "Last night", x, y + s * 0.36, s, "#6B3410", 800); }
  function darkD23(x, y, r) { return "M0 0H600V330H0Z M" + (x - r) + " " + y + "a" + r + " " + r + " 0 1 0 " + 2 * r + " 0a" + r + " " + r + " 0 1 0 " + -2 * r + " 0Z"; }
  function dark23(x, y, r) { return '<path id="dkp" fill="#0B1030" fill-rule="evenodd" d="' + darkD23(x, y, r) + '"/><circle id="dkr" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none"' + s19("#FFE98A", 6) + "/>"; }
  function eyes23(x, y) { return '<g class="eye23">' + [-11, 11].map(function (d) { return '<circle cx="' + (x + d) + '" cy="' + y + '" r="8" fill="#fff"/><circle cx="' + (x + d + 1) + '" cy="' + y + '" r="3.6" fill="#111"/>'; }).join("") + "</g>"; }
  /* where the sentences happen: h stands on the ground at (300, 296) */
  function win23(day, x) { return gAt(x, 104, 1, '<rect x="-52" y="-46" width="104" height="88" rx="6" fill="' + (day ? "#BFE8FF" : "#27306B") + '"' + s19("#fff", 8) + "/>" + (day ? gAt(8, -8, 0.62, sun23(0, 0)) : gAt(10, -8, 0.8, moon23(0, 0))) + '<path d="M0 -44 V40 M-50 0 H50"' + s19("#fff", 5) + "/>"); }
  function env23(k, day, h, s) {
    var w;
    if (k === "home" || k === "bed") { w = k === "home" ? (day ? ["#FFE3B0", "#F2C27A", "#B0733A"] : ["#8C7BC4", "#6E5CA8", "#3F2F73"]) : (day ? ["#CFE6FF", "#A9CDF2", "#8A6A4A"] : ["#5C6BB0", "#48579C", "#2B3570"]); return '<rect width="600" height="330" fill="' + w[0] + '"/>' + [20, 120, 220, 320, 420, 520].map(function (x) { return '<rect x="' + x + '" width="36" height="250" fill="' + w[1] + '"/>'; }).join("") + win23(day, k === "home" ? 150 : 300) + (k === "home" && h ? gAt(456, 110, 1, '<rect x="-40" y="-30" width="80" height="58" rx="5" fill="#fff"' + s19("#7A4A12", 6) + "/>" + note19(0, 0, "#8C5BD9", 1.3)) : "") + '<rect y="250" width="600" height="80" fill="' + w[2] + '"/><path d="M0 250 H600"' + s19("#fff", 5) + "/>" + gAt(300, 296, s || 1.5, h); }
    w = '<g>' + snow23({ night: !day, grass: 1, bare: 1 }) + "</g>";
    if (k === "pond") w += '<ellipse cx="450" cy="300" rx="170" ry="26" fill="' + (day ? "#8FD0F5" : "#4E78C4") + '"' + s19("#2F5FB8", 4) + '/><path d="M560 292 V226 M576 296 V240 M330 296"' + s19("#2E7D3A", 5) + '/><path d="M560 236 V214 M576 250 V230"' + s19("#7A4A12", 11) + "/>";
    if (k === "zoo") w += '<path d="M352 250 V140 M412 250 V140 M472 250 V140 M532 250 V140 M592 250 V140 M340 162 H606 M340 226 H606"' + s19("#5B6B86", 7) + "/>" + gAt(96, 236, 1, '<path d="M-34 24 V-60 M34 24 V-60"' + s19("#7A4A12", 8) + '/><rect x="-56" y="-86" width="112" height="46" rx="8" fill="#FFF3C9"' + s19("#7A4A12", 5) + "/>" + tt9("ZOO", 0, -52, 32, "#0E5A2E", 800));
    if (k === "wood") w += pineG23(70, 250, 1.1) + pineG23(150, 236, 0.8) + pineG23(540, 250, 1.1);
    return w + gAt(300, 296, s || 1.5, h);
  }
  function pineG23(x, y, s) { return pine23(x, y, s).replace(/<path[^>]*fill="#fff"[^>]*\/>/gi, ""); }
  function E23(k, h, s) { return env23(k, 0, h, s); }
  function D_23(k, h, s) { return env23(k, 1, h, s); }
  // a plain dog cookie (no chocolate: that is bad for dogs)
  function giveL23() { return give23("Kim", "dog", "cookie").replace(/<g fill="#6B3410">.*?<\/g>/, '<path d="M-7 5 q7 -9 14 0 q-7 7 -14 0Z" fill="#B87A34"/><circle cx="-8" cy="-3" r="2.6" fill="#B87A34"/><circle cy="-8" r="2.6" fill="#B87A34"/><circle cx="8" cy="-3" r="2.6" fill="#B87A34"/>'); }
  function tellL23(a, b, k) { return '<g transform="translate(12 0)">' + tell23(a, b, k) + "</g>"; }
  /* ---------- 1. a round light or a magnifying glass that the child moves ---------- q: x, y (start), spots [[x, y], ...], hit, near, move(x, y) */
  function pt23(e) { var b = $("sv").getBoundingClientRect(); return [(e.clientX - b.left) * 600 / b.width, (e.clientY - b.top) * 600 / b.width]; }
  function follow23(e, mv, up) { function u(x) { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", u); document.removeEventListener("pointercancel", u); if (up) up(); } document.addEventListener("pointermove", mv); document.addEventListener("pointerup", u); document.addEventListener("pointercancel", u); return u; }
  function lookTask23(q, cb) {
    var U = base21(q), T = U.T, X = q.x, Y = q.y, H = q.spots[q.hit]; T.kind = "look"; T.spots = q.spots; T.hit = q.hit;
    function to(x, y) { X = Math.max(40, Math.min(560, x)); Y = Math.max(50, Math.min(300, y)); q.move(X, Y); put21("lk", X, Y, 0); }
    function test() { if (U.ok() && Math.abs(X - H[0]) < q.near && Math.abs(Y - H[1]) < q.near) { U.lock(); glide(H[0], H[1], 220, function () { rm("lk"); rm("lkb"); U.yes(cb); }); } }
    function glide(x, y, ms, f) { var x0 = X, y0 = Y, n = Math.max(4, Math.round(ms / 30)), i = 0; T.ready = false; (function go() { if (!U.live()) return; i++; to(x0 + (x - x0) * i / n, y0 + (y - y0) * i / n); if (i < n) later(go, 30); else { T.ready = !U.busy; f(); } })(); }
    to(X, Y);
    $("lkb").addEventListener("pointerdown", function (e) { if (!U.ok() || !T.ready) return; e.preventDefault(); U.stop(); var p = pt23(e); SFX.tick(); glide(p[0], p[1], 420, test); });
    $("lk").classList.add("grabT");
    $("lk").addEventListener("pointerdown", function (e) { if (!U.ok() || !T.ready) return; e.preventDefault(); U.stop(); var p0 = pt23(e), dx = X - p0[0], dy = Y - p0[1]; follow23(e, function (m) { if (!U.ok() || !T.ready) return; var p = pt23(m); to(p[0] + dx, p[1] + dy); test(); }); });
  }
  function lkb23() { return '<rect id="lkb" class="grabT" width="600" height="330" fill="#fff" fill-opacity="0"/>'; }
  /* ---------- 2. something that is moved along: a moon, a bike, a pencil, a crank ---------- q: sel, dir [x, y] (the whole way), at23(t), ms */
  function trackTask23(q, cb) {
    var U = base21(q), T = U.T, t = 0, e = $(q.sel), D = q.dir, L = D[0] * D[0] + D[1] * D[1]; T.kind = "track"; T.sel = "#" + q.sel; T.dir = D; e.classList.add("grabT"); q.at23(0);
    function run1() { U.lock(); var t0 = t, n = Math.max(3, Math.round((q.ms || 1200) * (1 - t0) / 30)), i = 0; (function go() { if (!U.live()) return; i++; t = t0 + (1 - t0) * i / n; q.at23(t); if (i < n) later(go, 30); else U.yes(cb); })(); }
    e.addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); U.stop(); var p0 = pt23(ev), t0 = t, mvd = false, u; if (q.snd) q.snd();
      u = follow23(ev, function (m) { if (!U.ok()) return; var p = pt23(m), dx = p[0] - p0[0], dy = p[1] - p0[1]; if (Math.abs(dx) + Math.abs(dy) > 8) mvd = true; if (!mvd) return; t = Math.max(0, Math.min(1, t0 + (q.turn ? (Math.abs(dx) + Math.abs(dy)) / D[0] : (dx * D[0] + dy * D[1]) / L))); T.t = t; q.at23(t); if (t > 0.93) { u(); run1(); } }, function () { if (!mvd && U.ok()) run1(); });
    });
  }
  /* ---------- cards ---------- */
  function pl23(id, t, x, y, k, fs) { var c = D23[k] || ["", "#5A2A9E", "#fff"], w = w22(t, fs) + fs * 0.9; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><rect x="' + -w / 2 + '" y="' + -fs * 0.78 + '" width="' + w + '" height="' + fs * 1.56 + '" rx="' + Math.min(16, fs * 0.4) + '" fill="' + c[2] + '"' + s19(c[1], 4.5) + "/>" + tt9(t, 0, fs * 0.35, fs, K19, 800) + "</g>"; }
  function vw23(id, v, k, x, y, fs) { var q = V23[v]; return typeof q === "string" ? pl23(id, k === "day" ? v : q, x, y, k, fs) : word23(id, q[k === "day" ? 0 : 1], x, y, { k: k, fs: fs }); }
  function ico23(x, y, day) { return gAt(x, y, day ? 0.56 : 0.6, (day ? sun23 : moon23)(0, 0)); }
  // the pair in the two upper corners: every day and last night
  function sx23() { return PC.cy === 70 ? 54 : PN23 === "note" ? 98 : 72; }
  function base23(v) { var x = sx23(), S = x === 54; return (S ? "" : ico23(x, PC.cy - 44, 1)) + vw23("pb", v, "day", x, PC.cy, S ? 26 : 30); }
  function pair23(v) { var x = 600 - sx23(), S = x === 546; return base23(v) + (S ? "" : ico23(x, PC.cy - 44, 0)) + vw23("pp", v, "night", x, PC.cy, S ? 26 : 30); }
  function term23(t, zh, x, y, k, f) { return trm22(t, zh, x, y, k, f); }
  /* sentences: P = [[text, colour, id]] with ids s0, s1, ... ; vi = the place of the verb */
  function sen23(P, vi, col, o) { return row22(P.map(function (t, i) { return [t, col ? (i === vi ? "past" : i === 0 && /^(Last|Yes)/.test(t) ? "time" : "") : "", "s" + i]; }), Object.assign({ y: PC.sy, fs: 29, max: PC.mx }, o || {})); }
  function vlab23(vi) { return lab22("s" + vi, "s" + vi, "past tense", "过去式"); }
  /* ---------- shake: the vowel drops out, a new one goes in ---------- */
  function change23(v) {
    var q = V23[v];
    if (typeof q === "string") { setG("sb", pl23("wd", v, 300, PC.vy, "day", 44)); later(function () { cls("wd", "shk21"); }, 60); later(function () { fx(poof20(300, PC.vy, 1)); setG("sb", pl23("wd", q, 300, PC.vy, "night", 44)); SFX.pop(); }, 800); return; }
    if (v === "hide") { later(function () { setG("sb", word23("wd", q[1], 300, PC.vy, { k: "night", fs: 44 })); $("fx").insertAdjacentHTML("beforeend", gAt(372, PC.vy + 16, 1, '<g class="hop23">' + tt9("e", 0, 0, 44, "#8A5A08", 800) + "</g>")); SFX.boing(); }, 700); return; }
    put21("wd-v", 0, 0, 0); later(function () { put21("wd-v", 0, 130, 420, "ease-in"); SFX.pop(); }, 40);
    later(function () { setG("sb", word23("wd", q[1], 300, PC.vy, { k: "night", fs: 44 })); put21("wd-v", 0, 120, 0); later(function () { put21("wd-v", 0, 0, 380); SFX.click(); }, 40); }, 640);
  }
  /* the act of the part: o.act { html, sel, dir, at(t), ms, hint, turn, snd, end } a thing to move along; o.look a light to move; else a button (o.sel) or the globe to press */
  function SHAKE23(key, v, en, zh, day, night, P, vi, ok, okzh, o) {
    o = o || {}; var A = o.act, T;
    function ok1() { var k = key + "ok"; setG("ui", pair23(v)); if (!o.nosen) atW(k, "last", function () { setG("sb", sen23(P, vi, 1)); SFX.pop(); }, 1, -100); light20(k, { pb: v, pp: P ? P[vi] : o.past }); if (P && !o.nosen) atW(k, P[vi], function () { if ($("s" + vi)) { cls("s" + vi, "glo20"); later(function () { cls("s" + vi, "glo20", false); if (!o.nolab) add22(vlab23(vi)); }, 500); } }, 2); H9(k, 1300); }
    T = { hint: (A || o).hint || "Shake the snow globe <small>摇一摇雪花球</small>", onOk: ok1, ok: [key + "ok", ok, okzh] };
    if (o.look) Object.assign(T, { act9: "look" }, o.look, { good: function () { setG("act", ""); change23(v); go23(night, 0, 1); SFX.chime(); return 1300; } });
    else if (A) Object.assign(T, { act9: "track", sel: A.sel, dir: A.dir, at23: A.at, ms: A.ms, turn: A.turn, snd: A.snd, good: function () { if (A.end) A.end(); change23(v); go23(night, 0, A.now); return A.now ? 1200 : 1500; } });
    else Object.assign(T, { act9: "pull", sel: o.sel || "gl", doit: function () { if (o.sel) { cls(o.sel, "prs23"); SFX.click(); later(function () { setG("its", ""); }, 500); } change23(v); go23(night); return 1500; } });
    return [key, en, zh, function () { st23({ p: o.p, g: day, t: o.t0 || "Every day", act: (A && A.html) || o.html, its: o.its }); if (o.look) o.look.move(o.look.x, o.look.y); if (o.snd) SFX[o.snd](); setG("sb", vw23("wd", v, "day", 300, PC.vy, 44)); atW(key, v, function () { cls("wd", "glo20"); later(function () { cls("wd", "glo20", false); }, 700); }); }, T];
  }
  /* ---------- tap the past tense verb ---------- X: for every card the line that explains it */
  var XWHY23 = { when: ["xwhen", "These words tell when. Look for the verb!", "这些词说的是什么时候。找一找动词！"], who: ["xwho", "This tells who. Look for the verb!", "这里说的是谁。找一找动词！"], where: ["xwhere", "This tells where. Look for the verb!", "这里说的是在哪里。找一找动词！"], what: ["xwhat", "This tells what. Look for the verb!", "这里说的是什么东西。找一找动词！"] };
  function shkc23(id) { cls(id, "shk21"); later(function () { cls(id, "shk21", false); }, 420); return 450; }
  function TAP23(key, v, P, vi, X, night, en, zh, ok, okzh, o) {
    return [key, en, zh, function () { st23(Object.assign({ g: night }, o)); setG("sb", sen23(P, vi, 0)); },
      { act9: "car", tp: true, items: P.map(function (p, i) { return "s" + i; }), ans: vi, hint: "Tap a word <small>点一个词</small>", bad: function (i) { SFX.boing(); return shkc23("s" + i); }, good: function () { setG("sb", sen23(P, vi, 1)); setG("ui", pair23(v)); sparkle(R22.P["s" + vi].x, PC.sy, true); SFX.chime(); return 400; },
        onOk: function () { var m = { pb: v, pp: P[vi] }; m["s" + vi] = P[vi]; light20(key + "ok", m); add22(vlab23(vi)); H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: X.map(function (x) { return x && XWHY23[x]; }) }];
  }
  /* ---------- put the vowel into the verb ---------- A, B: the words before and after; W the two vowels, ans */
  function VOW23(key, v, A, B, W, ans, night, day, en, zh, ok, okzh, no, o) {
    o = o || {}; var q = V23[v][1], PP = PLS23[o.p || "room"], X = PP.vx;
    function row() { setG("sb", row22([[A, "", "s0"], ["MMMM", "", "s1"], [B, "", "s2"]], { y: PC.sy, fs: 29, max: PC.mx })); }
    function verb(k, t) { var e = $("s1"); e.innerHTML = word23("wx", [q[0], t || "", q[2]], 0, 0, { k: k, fs: R22.fs, gap: !t }).replace(' class="mv"', ""); }
    return [key, en, zh, function () { st23({ p: o.p, g: night, its: [0, 1].map(function (i) { return itm("k" + i, '<g transform="translate(' + X[i][0] + " " + X[i][1] + ')">' + vb23(W[i], "", 52) + "</g>"); }).join("") }); setG("ui", base23(v)); row(); verb("", ""); window.__q23 = key; frz23(); light20(key, { pb: v }); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 90, at0: function () { var P = q[0].length * 0.56, w = P + 1.2 + q[2].length * 0.56 + 0.9, gx = R22.P.s1.x + (-w / 2 + 0.45 + P + 0.6) * R22.fs; return X.map(function (x) { return [gx - x[0], PP.sy - x[1]]; }); }, hint: "Drag a vowel into the word, or tap it <small>把元音拖进单词，也可以点一下</small>",
        good: function (i) { window.__q23 = ""; setG("its", ""); verb("night", W[i]); frz23(false); if (o.after) go23(o.after); setG("ui", pair23(v)); sparkle(R22.P.s1.x, PC.sy, true); SFX.click(); return o.after ? 900 : 600; },
        bad: function (i) { $("k" + i).style.visibility = "hidden"; verb("day", W[i]); cls("s1", "shk21"); later(function () { cls("s1", "shk21", false); }, 500); go23(day, "Every day"); frz23(false); return 1100; },
        back: function (i) { $("k" + i).style.visibility = ""; verb("", ""); go23(night); later(function () { if (window.__q23 === key) frz23(); }, 1000); },
        onOk: function () { light20(key + "ok", { s0: A, s1: q.join(""), s2: B }); if (o.more) o.more(key + "ok"); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- put the whole word in ---------- */
  function WORD23(key, v, A, B, W, ans, night, day, en, zh, ok, okzh, no, o) {
    o = o || {}; var PP = PLS23[o.p || "room"], X = PP.wx;
    function row(t, k) { setG("sb", row22([[A, "", "s0"], [t, k || "", "s1"], [B, "", "s2"]], { y: PC.sy, fs: 29, max: PC.mx })); }
    return [key, en, zh, function () { st23({ p: o.p, g: night, its: [0, 1].map(function (i) { return itm("k" + i, pl23("kk" + i, W[i], X[i][0], X[i][1], "", 27)); }).join("") }); row(""); window.__q23 = key; frz23(); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 100, at0: function () { return X.map(function (x) { return [R22.P.s1.x - x[0], PP.sy - x[1]]; }); }, hint: "Drag a word into the sentence, or tap it <small>把词拖进句子，也可以点一下</small>",
        good: function (i) { window.__q23 = ""; setG("its", ""); row(W[i], "past"); frz23(false); setG("ui", pair23(v)); sparkle(R22.P.s1.x, PC.sy, true); SFX.click(); return 600; },
        bad: function (i) { $("k" + i).style.visibility = "hidden"; row(W[i], "day"); cls("s1", "shk21"); later(function () { cls("s1", "shk21", false); }, 500); go23(day, "Every day"); frz23(false); return 1100; },
        back: function (i) { $("k" + i).style.visibility = ""; row(""); go23(night); later(function () { if (window.__q23 === key) frz23(); }, 1000); },
        onOk: function () { light20(key + "ok", { s0: A, s1: W[ans], s2: B }); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- words in order, after "Last night," ---------- */
  function ORDER23(key, p, en, zh, night, B, right, all, vi, ok, okzh, nos) {
    var q = { act9: "ord", B: B, right: right, nos: nos, hint: "Tap the words in order, or drag them <small>按顺序点一点，也可以拖上去</small>", ok: [key + "ok", ok, okzh] };
    q.why = function (o) { return { n: o[0] === right[1] ? 0 : o[0] === right[0] ? 1 : 2 }; };
    q.done22 = function () { setG("sb", sen23(all, vi, 1)); frz23(false); setG("ui", pair23("write")); };
    q.onOk = function () { var m = {}; all.forEach(function (t, i) { m["s" + i] = t; }); light20(key + "ok", m); H9(key + "ok", 1000); };
    return [key, en, zh, function () {
      st23({ p: p, g: night }); frz23(); var fs = 23, sw = 146, X = [0, 1, 2].map(function (i) { return 210 + i * 152; }), c = D22.time; q.G = { X: X, y0: 32, y1: 96, fs: fs };
      setG("ui", '<rect x="6" y="9" width="122" height="46" rx="11" fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9("Last night,", 67, 41, 23, K19, 700) + X.map(function (x, i) { return '<rect x="' + (x - sw / 2) + '" y="8" width="' + sw + '" height="48" rx="13" fill="#FFF7DC"' + s19("#8A5A08", 4) + "/>" + tt9(i + 1, x, 41, fs, "#B57E42", 800); }).join(""));
      setG("sb", B.map(function (b, i) { return bl21("b" + i, b[0], X[i], 96, { fs: fs, w: 138 }); }).join(""));
    }, q];
  }
  /* ---------- the four pieces of the memory ---------- */
  var PC23 = [[178, 118], [330, 96], [236, 218], [404, 206]];
  function shape23(n, f, s) { return '<path d="M-44 -30 L-8 -46 L40 -34 L50 8 L22 42 L-26 38 L-52 12Z" fill="' + (f || "#CFE0FF") + '"' + s19("#1D3F8A", s || 5) + "/>" + (n ? '<circle r="21" fill="#fff"' + s19("#1D3F8A") + "/>" + tt9(n, 0, 11, 32, "#1D3F8A", 800) : ""); }
  function brk23(n) { return snow23({ night: 1 }) + PC23.map(function (p, i) { return i < n ? "" : gAt(p[0], p[1], 1.5, shape23(0, "#fff") + tt9("?", 0, 16, 46, "#1D3F8A", 800)); }).join(""); }
  function PIECE23(n, key, en, zh, sc, ok, okzh, more) {
    var x = 78, y = 118, H = PC23[n - 1], tx = 300 + (H[0] - 300) * 0.773 * GS23, ty = GY23 - GS23 * (296 - H[1] * 0.773);
    return [key, en, zh, function () { st23({ g: brk23(n - 1), its: itm("k0", '<g transform="translate(' + x + " " + y + ')">' + shape23(n) + "</g>") }); SFX.chime(); },
      { act9: "car", items: ["k0"], ans: 0, r: 130, at: [[tx - x, ty - y]], hint: "Drag the piece into the globe, or tap it <small>把碎片拖进雪花球，也可以点一下</small>", good: function () { setG("its", ""); SFX.click(); go23(sc); return 1200; },
        onOk: function () { if (more) more(key + "ok"); H9(key + "ok", 1500); }, ok: [key + "ok", ok, okzh], nos: [null] }];
  }
  /* ---------- the shadow: a body, a head, no beak to be seen ---------- */
  function bod23(ears) { return shad23('<ellipse cy="-26" rx="28" ry="24"/><circle cx="2" cy="-60" r="20"/><path d="M-16 0 Q-8 -9 0 0Z M2 0 Q10 -9 18 0Z"/>' + (ears ? gAt(2, -76, 0.95, ears23()) : ""), "#0B1030"); }
  function sha23(n) {
    if (n === 1) return in23('<g class="sit23">' + sled23([bod23(1)]) + "</g>", 0, 1.5);
    if (n === 2) return in23('<g id="shw">' + gAt(44, 0, 1, bod23(0)) + '<g id="hts">' + gAt(46, -76, 0.95, shad23(ears23(), "#0B1030")) + "</g></g>" + pine23(0, 4, 1.35) + '<g id="htp"></g>', 0, 1.35);
    if (n === 3) return in23('<g id="prs"></g><g id="shw" class="mv" style="transform:translate(-175px,0px)"><g id="shh">' + bod23(0) + '</g></g><g id="bts" class="mv" style="transform:translate(-70px,0px)">' + gAt(0, 0, 1.15, boots23()) + "</g>", 0, 1.35);
    if (n === 4) return in23(bod23(0) + gAt(0, -34, 1.25, thing23("note")) + gAt(6, -32, 1.2, pen22()), 0, 1.6);
    return in23('<g class="rid23"><g class="jog23">' + sled23([bod23(1)]) + "</g></g>", 0, 1.35);
  }
  function hatFalls23() { setG("hts", ""); setG("htp", gAt(46, -76, 0.95, '<g class="hatf23">' + ears23() + "</g>")); SFX.boing(); }
  function bootsOn23() {
    put21("shw", -70, -58, 420); SFX.boing(); later(function () { put21("shw", -70, -40, 160); SFX.stomp(); }, 430);
    [0, 1, 2, 3].forEach(function (i) { later(function () { var x = -70 + i * 52; if (!$("prs")) return; $("prs").insertAdjacentHTML("beforeend", print23(x - 8, 12 - (i % 2) * 22, 1)); put21("shw", x + 52, -40, 300); put21("bts", x + 52, 0, 300); SFX.stomp(); }, 900 + i * 480); });
  }
  /* ---------- who is it? four cards ---------- */
  var SUS23 = ["bunny", "bear", "eleph", "duck"], SN23 = ["rabbit", "bear", "elephant", "duck"], VX23 = [80, 227, 373, 520];
  function vote23(i, on, y) { var w = SUS23[i]; return '<g transform="translate(' + VX23[i] + " " + (y || 72) + ')"><rect x="-68" y="-62" width="136" height="128" rx="17" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(w === "duck" ? -8 : 0, 32, w === "duck" ? 0.95 : w === "bunny" ? 0.6 : 0.68, kill19(hatted23(w))) + tt9(SN23[i], 0, 57, 24, K19, 800) + "</g>"; }
  // the line-up in the snow: tap an animal
  function LINE23(key, en, zh, ok, okzh) {
    var X = [120, 214, 398, 492], y = 256;
    function an(i, on) { var w = SUS23[i]; return gAt(X[i], y, 1.06, '<g class="' + (on ? "bob23" : "") + '">' + hatted23(w, on ? "up" : "") + "</g>") + '<rect x="' + (X[i] - 45) + '" y="' + (y + 8) + '" width="90" height="30" rx="10" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 5 : 3.5) + "/>" + tt9(SN23[i], X[i], y + 30, 20, K19, 800); }
    return [key, en, zh, function () { st23({ p: "out", w: snow23({ bare: 1 }) + gAt(304, 244, 0.95, rack23()), cast: moS23(32, 326, 0.5).replace(/^/, '<g id="moH">') + "</g>" + np23(profS23(572, 328, 0.42)), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, an(i)); }).join("") }); SN23.forEach(function (w, i) { atW(key, w, function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); $("p" + i).firstChild.innerHTML = an(i, 1); SFX.pop(); sparkle(X[i], 180, true); return 500; }, onOk: function () { H9(key + "ok", 200); }, ok: [key + "ok", ok, okzh] }];
  }
  // the detective's board: four photos and the new clue
  function cork23(clue) { return '<rect width="600" height="330" fill="#D9A55B"/><rect x="7" y="7" width="586" height="316" rx="8" fill="none"' + s19("#7A4A12", 14) + "/>" + [[40, 180], [170, 300], [470, 190], [450, 290], [120, 200]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#B9843F"/>'; }).join("") + VX23.map(function (x) { return '<path d="M' + x + ' 140 L300 196"' + s19("#C62839", 4) + "/>"; }).join("") + '<rect x="218" y="186" width="164" height="124" rx="6" fill="#fff"' + s19(K19, 4) + "/>" + clue + '<circle cx="300" cy="192" r="8" fill="#E5533D"' + s19("#8E2415") + "/>"; }
  function BOARD23(key, en, zh, clue) {
    return [key, en, zh, function () { st23({ w: cork23(clue), cast: moIn23(66, 316, 0.66) + boL23(530, 316, 0.56), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote23(i, 0, 80)); }).join("") }); atW(key, "hat", function () { sparkle(300, 250, true); SFX.pop(); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { [0, 1, 2, 3].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote23(j, i === j, 80); }); SFX.pop(); sparkle(VX23[i], 80, true); return 1300; } }];
  }
  function BACK23() {
    var f = function () { var g = gget19(), k = g === null ? "j4" : "j" + g, two = g !== null && g !== 3; function cd(i, x, on) { return '<g transform="translate(' + (x - VX23[i]) + ' 0)">' + vote23(i, on) + "</g>"; } st23({ p: "inside", g: ride23x("duck"), act: two ? cd(g, 160) : "" }); atW(k, "duck", function () { $("fx").insertAdjacentHTML("beforeend", '<g class="pop">' + cd(3, two ? 440 : 480, 1) + "</g>"); SFX.chime(); SFX.quack(); confetti7(); }); H9(k, 1200); };
    var s = XL13.j4.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null ? "j4" : "j" + g].concat([f]); }; return s;
  }
  // the duck in its warm hat with the long ears
  var DHAT23 = gAt(13, -82, 0.8, ears23());
  function duckL23() { return who22("duck")("", "") + DHAT23; }
  function ride23x(w) { return in23('<g class="rid23"><g class="spr23"><circle cx="-92" cy="-8" r="8" fill="#fff"/><circle cx="-106" cy="-20" r="6" fill="#fff"/></g><g class="jog23">' + sled23([side23(w) + DHAT23]) + "</g></g>", 0, 1.35); }
  /* ---------- the film of last night: light up the verb, and the globe plays it ---------- L: [[words], key, zh, scene] */
  function filmDots23(n) { return [0, 1, 2, 3, 4].map(function (i) { return gAt(246 + i * 27, 305, 0.38, i < n ? moon23(0, 0) : '<circle r="28" fill="#fff"' + s19("#8FA4C4", 6) + "/>"); }).join(""); }
  function filmTask23(q, cb) {
    var U = base21(q), n = 0, T = U.T; T.kind = "film";
    function row(col) { setG("sb", sen23(q.L[n][0], 1, col)); if (!col) q.L[n][0].forEach(function (t, i) { var e = $("s" + i); e.classList.add("grabT"); e.addEventListener("pointerdown", function (ev) { if (!U.ok()) return; ev.preventDefault(); pick(i); }); }); T.n = n; }
    function pick(i) {
      U.lock();
      if (i !== 1) { shkc23("s" + i); return U.no(i ? XWHY23.what : XWHY23.who, 450); }
      var L = q.L[n]; row(1); SFX.ding(); go23(L[3]); setG("ui", filmDots23(n + 1)); caption("<b>" + L[0].join(" ") + "</b>", L[2]);
      wait(function () { if (!U.live()) return; light20(L[1], { s0: "i", s1: L[0][1], s2: L[0][2] }); say(L[1], function () { if (!U.live()) return; wait(function () { if (!U.live()) return; n++; if (n === q.L.length) return cb(); U.busy = false; T.ready = true; row(0); caption(q.ask[1], q.ask[2]); U.hint(); }, 250); }); }, 900);
    }
    row(0);
  }
  function act9Task(q, cb) { var a = q.act9; return a === "look" ? lookTask23(q, cb) : a === "track" ? trackTask23(q, cb) : a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : a === "film" ? filmTask23(q, cb) : carTask(q, cb); }
  /* ---------- the rest: sit, hide, ride ---------- */
  function mov23(k) {
    var h = k === 0 ? sit23(["Ben", "Mia"], "bench") : k === 1 ? hid23("Ben", "box") : ride23("Ben", "sled");
    var s = document.querySelector("#gl-in svg"); if (s) s.innerHTML = in23(h, 1, 1.4); [SFX.boing, SFX.squeak, SFX.whoosh][k]();
    setG("ui", '<g class="pop"><rect x="180" y="6" width="240" height="62" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Sit!", "Hide!", "Ride!"][k], 300, 52, 44, K19, 800) + "</g>");
  }
  function REST23(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      st23({ p: "out", g: in23(who22("Ben")("wave", ""), 1, 1.4), t: "Snow break!" }); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) mov23(k); }; }
      ["sit", "hide", "ride"].forEach(function (w, i) { atW(key, w, f(i), 1, -250); });
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; mov23(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1500);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; mov23(2); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "r" ? $("dkc") : null; }
  function duckC23(x, y, s, a) { return '<g id="dkc" transform="translate(' + x + " " + y + ") scale(" + s + ')"><g>' + who22("duck")(a || "", "") + "</g></g>"; }
  /* ---------- the place where the sled should be ---------- */
  function rack23() { return '<path d="M-46 0 V-118 M46 0 V-118"' + s19("#5A3410", 10) + '/><rect x="-74" y="-150" width="148" height="66" rx="10" fill="#fff"' + s19("#5A3410", 5) + "/>" + gAt(-3, -96, 0.62, sled23([])); }
  function crowd23(o) { o = o || {}; return snow23({ bare: 1 }) + pine23(60, 236, 0.8) + pine23(520, 236, 0.8) + (o.sled ? gAt(300, 262, 0.76, sled23([])) : gAt(300, 252, 0.95, rack23())) + [["bunny", 130], ["bear", 205], ["eleph", 398], ["duck", 482]].map(function (p) { return gAt(p[1], 270, p[0] === "duck" ? 0.95 : 0.85, hatted23(p[0], o.arm)); }).join(""); }
  function prints23(n) { return Array.apply(null, Array(n)).map(function (_, i) { return print23(120 + i * 60, 312 - (i % 2) * 26, 1.2); }); }
  // the letters e d run away from the word sit
  function ed23(c) { return '<g class="' + c + '"><g class="leg23">' + '<path d="M-10 18 V34 h8"' + s19(K19, 5) + ' fill="none"/></g><g class="leg23" style="animation-delay:-.16s"><path d="M12 18 V34 h8"' + s19(K19, 5) + ' fill="none"/></g><rect x="-34" y="-28" width="68" height="50" rx="14" fill="#DDF6E5"' + s19("#0E5A2E", 5) + "/>" + tt9("ed", 0, 10, 38, "#0E5A2E", 800) + "</g>"; }
  // two birds with their feet on the fence
  function birdsL23() { return fence23() + '<g class="sit23">' + [-46, 46].map(function (x) { return gAt(x, -BIRDY23, 1, '<path d="M-6 -30 V-15 M8 -30 V-15"' + s19("#A8620C", 5) + "/>" + perf19("bird", {})); }).join("") + "</g>"; }
  var BIRDY23 = 54;
  /* ---------- quizzes ---------- */
  var RQ23 = ["We sit on a log.", "We met a bear.", "We write a song."];
  function rwq23(i, c) { var y = 170 + i * 50; return '<rect x="136" y="' + (y - 22) + '" width="328" height="44" rx="13" fill="#fff"' + s19(c || "#2F5FB8", c ? 7 : 4.5) + "/>" + tt9(RQ23[i], 300, y + 10, 28, K19, 700); }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + kill19(snow23({ bare: 1, nosky: 1 }) + print23(470, 312, 1.3) + print23(520, 298, 1.3)) + gAt(300, 322, 1.06, globe23("hg", sha23(1), {})) + kill19(np23(moS23(98, 324, 0.74)) + np23(profS23(506, 324, 0.6))) + "</svg></svg>"; }
  /* ---------- the pictures of the places ---------- */
  function zoom23(h) { st23({ g: h }); later(function () { cls("grp", "zin23"); SFX.whoosh(); }, 900); later(function () { st23({ p: "inside", g: h }); SFX.chime(); }, 1750); }
  function INV23(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" fill-opacity="0"/>'; }
  var MOON23 = { sel: "mnp", dir: [0, -128], ms: 900, html: '<g id="snp" class="mv">' + sun23(300, 124) + '</g><g id="mnp">' + INV23(520, 226, 50) + gAt(520, 226, 1.15, moon23(0, 0)) + '<path d="M520 180 V156 M508 168 L520 154 L532 168"' + s19("#8A5A08", 7) + ' fill="none"/></g>', hint: "Pull up the moon <small>把月亮拉上去</small>", snd: function () { SFX.chime(); }, at: function (t) { put21("mnp", 0, -110 * t, 0); put21("snp", 0, 260 * t, 0); }, end: function () { later(function () { setG("act", ""); }, 520); } };
  // close to the ground: what is in the snow?
  function near23() { return '<rect width="600" height="330" fill="#F4FAFF"/>' + [[60, 60], [210, 40], [380, 70], [540, 50], [110, 190], [300, 160], [500, 220], [230, 296], [420, 300], [40, 300]].map(function (p) { return '<path d="M' + (p[0] - 34) + " " + p[1] + ' q34 -16 68 0" fill="none"' + s19("#CFE0F2", 4) + "/>"; }).join("") + '<path d="M156 118 q-18 -26 6 -40 q20 16 6 40Z M160 112 V130" fill="#C98A45"' + s19("#7A4A12", 2.4) + "/>" + gAt(310, 246, 0.5, '<path d="M0 12 V-22 M0 0 L-16 -16 M0 0 L16 -16"' + s19("#8FA4C4", 6) + ' fill="none"/>') + gAt(470, 154, 0.8, print23(0, 0, 1.2)); }
  function LENS23(x, y) { var g = $("lng"); if (!g) return; [$("lnc"), $("lnr")].forEach(function (e) { e.setAttribute("cx", x); e.setAttribute("cy", y); }); g.setAttribute("transform", "translate(" + x + " " + y + ") scale(2.4) translate(" + -x + " " + -y + ")"); }
  function CLUE23(key, en, zh, ok, okzh) {
    return [key, en, zh, function () { st23({ p: "out", w: near23(), cast: "", act: '<clipPath id="lnp"><circle id="lnc" cx="130" cy="230" r="66"/></clipPath><g clip-path="url(#lnp)"><g id="lng">' + near23() + '</g></g><circle id="lnr" cx="130" cy="230" r="66" fill="none"' + s19(K19, 12) + "/>" + lkb23() + '<g id="lk" class="mv" style="transform:translate(130px,230px)">' + INV23(0, 0, 66) + '<path d="M50 50 L92 92"' + s19(K19, 24) + '/><path d="M58 58 L90 90"' + s19("#E5533D", 14) + "/></g>" }); LENS23(130, 230); SFX.tick(); },
      { act9: "look", hint: "Move the magnifying glass <small>移动放大镜</small>", x: 130, y: 230, near: 34, hit: 2, spots: [[160, 104], [310, 246], [470, 154]], move: LENS23,
        onOk: function () { SFX.stomp(); atW(key + "ok", "very", function () { st23({ p: "out", w: crowd23({}), cast: cast23() }); prints23(7).forEach(function (h, i) { later(function () { $("act").insertAdjacentHTML("beforeend", '<g class="pop">' + h + "</g>"); SFX.stomp(); }, i * 200); }); }, 1, -300); H9(key + "ok", 2600); }, ok: [key + "ok", ok, okzh] }];
  }
  // a calendar, very near
  function cal23() { return back23("room") + [["Yesterday", 106], ["Today", 300], ["Tomorrow", 494]].map(function (d, i) { return gAt(d[1], 210, 1, '<rect x="-86" y="-86" width="172" height="176" rx="12" fill="#fff"' + s19(K19, 5) + "/>" + (i ? "" : '<path d="M-84 -44 H84 V78 Q84 88 74 88 H-74 Q-84 88 -84 78Z" fill="#27306B"/>') + '<path d="M-86 -44 V-74 Q-86 -86 -74 -86 H74 Q86 -86 86 -74 V-44Z" fill="' + (i ? "#8FA4C4" : "#2F6FD6") + '"' + s19(K19, 5) + "/>" + tt9(d[0], 0, -55, 27, "#fff", 800) + (i === 1 ? sun23(0, 22) : i ? tt9("?", 0, 50, 80, "#8FA4C4", 800) : gAt(0, 22, 1.4, moon23(0, 0)))); }).join(""); }
  // two lamps for two sounds
  function lamps23() { return '<rect width="600" height="330" fill="#0B1030"/>' + [150, 450].map(function (x, i) { return '<path d="M' + (x - 30) + " 0 H" + (x + 30) + " L" + (x + 124) + " 270 H" + (x - 124) + 'Z" fill="' + (i ? "#4A35A0" : "#8A6A12") + '"/><ellipse cx="' + x + '" cy="270" rx="124" ry="26" fill="' + (i ? "#6A50D0" : "#D9A81E") + '"/>'; }).join(""); }
  // hide-and-seek in a dark bedroom: the monkey under the bed; the toy box and the wardrobe are empty
  function DARK23(x, y) { if (!$("dkp")) return; $("dkp").setAttribute("d", darkD23(x, y, 78)); [["cx", x], ["cy", y], ["r", 78]].forEach(function (a) { $("dkr").setAttribute(a[0], a[1]); }); }
  function beam23(x, y) { return '<g id="lk" class="mv" style="transform:translate(' + x + "px," + y + 'px)">' + INV23(0, 0, 78) + gAt(68, 68, 1.7, flash23(-135)) + "</g>"; }
  function bedr23(day) { return env23("bed", day, gAt(-150, 0, 1, box23(78, 50, "#5CC48A", "#0E5A2E") + gAt(-10, -62, 0.9, thing23("ball"))) + gAt(152, 0, 1, '<rect x="-36" y="-136" width="72" height="136" rx="5" fill="#C98A45"' + s19("#5A3410", 4) + '/><path d="M0 -134 V-2 M-8 -70 v12 M8 -70 v12"' + s19("#5A3410", 4) + "/>") + gAt(0, 0, 0.98, hid23("monkey", "bed")), 1.4); }
  // Ben walks in the dark to the frog at the pond
  function way23(x) { return env23("pond", 0, "") + '<g id="bnw" class="mv" style="transform:translate(' + (x || 110) + 'px,286px)"><g class="jog23">' + gAt(0, 0, 1.3, side23("Ben")) + "</g></g>" + gAt(478, 288, 1.3, who22("frog")("wave", "")); }
  // the lost and found desk
  function shop23(day) { return '<rect width="600" height="330" fill="' + (day ? "#CDEBC2" : "#3E6B5C") + '"/><rect x="20" y="156" width="560" height="14" rx="4" fill="#E8C08A"' + s19("#5A3410", 5) + "/>" + [["sock", 70], ["hat", 140], ["ball", 460], ["scarf", 528]].map(function (t) { return gAt(t[1], 128, 1.3, thing23(t[0])); }).join("") + gAt(236, 306, 1.5, who22("Mia")("up", "")) + '<g class="fnd23">' + gAt(368, 200, 2, thing23("key")) + "</g>" + gAt(368, 262, 1.3, box23(96, 52)) + '<rect x="-6" y="250" width="612" height="90" fill="#A8672F"' + s19("#5A3410", 5) + "/>" + tt9("LOST AND FOUND", 300, 288, 28, "#fff", 800); }
  // the race in the park from the side
  function track23(day, w) { return snow23({ night: !day, grass: 1, bare: 1, nosky: 1 }) + (day ? sun23(400, 110) : moon23(400, 110)) + [130, 186, 242, 310, 364].map(function (x, i) { return gAt(x, 222, 0.56, who22(["bear", "Mia", "eleph", "bunny", "Kim"][i])("up", "")); }).join("") + '<path d="M0 214 H600"' + s19("#E5533D", 8) + '/><path d="M0 238 H600 V330 H0Z" fill="' + (day ? "#D9C9A8" : "#9C92A8") + '"/><path d="M0 238 H600"' + s19("#8A7A58", 4) + "/>" + gAt(490, 296, 1, '<path d="M0 0 V-116 M84 0 V-116"' + s19(K19, 8) + '/><rect x="-10" y="-134" width="104" height="34" rx="6" fill="#fff"' + s19(K19, 4) + "/>" + tt9("FINISH", 42, -110, 24, "#D6321E", 800)) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<rect x="' + (524 + i % 2 * 9) + '" y="' + (240 + i * 7.4) + '" width="9" height="7.4" fill="' + K19 + '"/>'; }).join("") + (w || ""); }
  var RACE23 = { sel: "rdr", dir: [330, 0], ms: 1700, now: 1, hint: "Push Ben to the finish line <small>把 Ben 推到终点</small>", html: '<g id="rdr" class="mv" style="transform:translate(130px,302px)"><g class="jog23">' + bikeR23("Ben") + "</g></g>", snd: function () { SFX.whoosh(); }, at: function (t) { put21("rdr", 130 + 330 * t, 302, 0); }, end: function () { setG("act", ""); SFX.cheer(); confetti7(); } };
  // a card, very near: Mia sits at the desk and the pencil writes the lines
  var LINES23 = ["Dear Ben,", "You are kind!", "Mia"];
  function desk23(t, day) { return env23("home", day, "").replace(/<rect y="250"[\s\S]*$/, "") + gAt(104, 268, 1.25, who22("Mia")("", t >= 1 ? "o" : "")) + '<rect x="-6" y="236" width="612" height="100" fill="#C98A45"' + s19("#7A4A12", 5) + '/><rect x="190" y="132" width="282" height="178" rx="10" fill="#FFF7DC"' + s19("#8A5A08", 5) + '/><path d="M214 180 H450 M214 226 H450 M214 272 H370"' + s19("#BFD3EE", 3) + "/>" + gAt(424, 278, 1.5, '<path d="M0 9 Q-14 -2 -7 -9 Q-2 -12 0 -5 Q2 -12 7 -9 Q14 -2 0 9Z" fill="#E5533D"' + s19("#8E2415", 2) + "/>") + '<g id="wrl">' + write1(t) + "</g>"; }
  function write1(t) { var n = Math.round(LINES23.join("").length * t); return LINES23.map(function (l, i) { var s = l.slice(0, Math.max(0, n)); n -= l.length; return s ? tt9(s, 218, 172 + i * 46, 30, "#1D3F8A", 700).replace('text-anchor="middle"', 'text-anchor="start"') : ""; }).join(""); }
  function penAt23(t) { var n = Math.round(LINES23.join("").length * t), i; for (i = 0; i < 2 && n > LINES23[i].length; i++) n -= LINES23[i].length; return [220 + n * 15.5, 170 + i * 46]; }
  var PEN23 = { sel: "pnc", dir: [260, 0], ms: 1700, now: 1, hint: "Move the pencil <small>移动铅笔</small>", html: '<g id="pnc" class="mv" style="transform:translate(220px,170px)">' + INV23(28, -36, 48) + '<path d="M0 0 L8 -22 L48 -78 L64 -66 L24 -10Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><path d="M0 0 L8 -22 L24 -10Z" fill="#FFE9C9"' + s19("#8A5A08", 3) + '/><path d="M48 -78 L64 -66 L72 -78 L56 -90Z" fill="#FF9DBB"' + s19("#A81F52", 3) + "/></g>", snd: function () { SFX.tick(); }, at: function (t) { var p = penAt23(t); put21("pnc", p[0], p[1], 0); setG("wrl", write1(t)); }, end: function () { setG("act", ""); } };
  // under the sea
  function octo23(day) { return '<rect width="600" height="330" fill="' + (day ? "#5DB8EE" : "#173B7A") + '"/><path d="M0 286 Q150 262 320 284 T600 278 V330 H0Z" fill="#E3C27F"' + s19("#8A5A08") + "/>" + [90, 120, 480, 510].map(function (x, i) { return '<path d="M' + x + " 290 q-16 -30 0 -56 q16 -28 0 -" + (50 + i * 6) + '" fill="none"' + s19(i % 2 ? "#2E9E62" : "#1F7A48", 10) + "/>"; }).join("") + [[170, 170], [194, 140], [418, 180], [440, 150], [400, 150]].map(function (p, i) { return '<circle class="flb23" style="animation-delay:-' + i * 0.7 + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (6 + i % 3 * 3) + '" fill="#BFE7FF"' + s19("#fff", 2.4) + "/>"; }).join("") + gAt(300, 296, 1.6, write23("octo", "song")); }
  // tell: the microphone for the witness
  var MIC23 = { sel: "mcp", dir: [-240, 0], ms: 900, now: 1, hint: "Take the microphone to the parrot <small>把话筒递给鹦鹉</small>", html: '<g id="mcp" class="mv">' + INV23(456, 160, 46) + gAt(456, 146, 1.7, mic23(1)) + "</g>", snd: function () { SFX.tap(); }, at: function (t) { put21("mcp", -166 * t, 0, 0); }, end: function () { later(function () { setG("act", ""); }, 900); } };
  var BUT23 = '<g id="rpl">' + INV23(520, 284, 46) + gAt(520, 284, 1, '<circle r="33" fill="#8E2415"' + s19("#fff", 4) + '/><circle cy="-5" r="28" fill="#E5533D"/><path d="M-2 -17 L-16 -5 L-2 7Z M14 -17 L0 -5 L14 7Z" fill="#fff"/>') + "</g>";
  // the projector with its crank
  function reel23(x, y) { return gAt(x, y, 1, '<g class="rel23"><circle r="24" fill="#C9D3E0"' + s19(K19, 5) + '/><circle cy="-12" r="5.500" fill="#3A1020"/><circle cx="10" cy="7" r="5.500" fill="#3A1020"/><circle cx="-10" cy="7" r="5.500" fill="#3A1020"/></g>'); }
  function proj23() { return gAt(300, 286, 0.86, reel23(-40, -52) + reel23(14, -52) + '<rect x="-70" y="-30" width="112" height="62" rx="12" fill="#5B6B86"' + s19(K19, 5) + '/><path d="M-70 -14 L-98 -26 V24 L-70 12Z" fill="#8FA4C4"' + s19(K19, 5) + '/><path d="M-52 32 L-62 50 M24 32 L34 50"' + s19(K19, 9) + '/><g id="crk">' + INV23(68, 0, 62) + '<g id="crk1"><path d="M46 0 H78 V-34"' + s19(K19, 13) + ' fill="none"/><path d="M46 0 H78 V-34"' + s19("#C9D3E0", 5) + ' fill="none"/><circle cx="78" cy="-40" r="14" fill="#FFD84D"' + s19("#8A5A08", 4) + "/></g></g>"); }
  function CRANK23(key, en, zh) {
    return [key, en, zh, function () { st23({ p: "cinema", g: '<rect width="600" height="330" fill="#F4E9D0"/><circle cx="300" cy="160" r="112" fill="none"' + s19("#8A7A58", 8) + '/><path d="M300 20 V300 M150 160 H450"' + s19("#8A7A58", 4) + '/><circle cx="300" cy="160" r="76" fill="#F4E9D0"/><g id="cnt">' + tt9("3", 300, 206, 130, "#3A2A18", 800) + "</g>", act: proj23() }); cls("gl", "nol23"); SFX.tick(); },
      { act9: "track", sel: "crk", dir: [260, 0], turn: 1, ms: 1500, hint: "Turn the crank <small>转动手柄</small>", snd: function () { SFX.whir(); }, at23: function (t) { var e = $("crk1"), c = $("cnt"), n = String(3 - Math.min(2, Math.floor(t * 3))); if (e) e.setAttribute("transform", "rotate(" + Math.round(t * 720) + " 46 0)"); if (c && c.textContent !== n) { setG("cnt", tt9(n, 300, 206, 130, "#3A2A18", 800)); SFX.tick(); } }, good: function () { SFX.rewind(); return 200; } }];
  }
  // a buzzer with a word on it
  function buz23(i, t) { var c = [["#E5533D", "#8E2415"], ["#2F6FD6", "#1D3F8A"], ["#1F9D55", "#0E5A2E"]][i]; return gAt(158 + i * 142, 314, 1, '<path d="M-46 -36 Q-46 -74 0 -74 Q46 -74 46 -36Z" fill="' + c[0] + '"' + s19(c[1], 5) + '/><path d="M-24 -54 Q-18 -64 -4 -65"' + s19("#fff", 6) + ' fill="none"/><rect x="-60" y="-36" width="120" height="44" rx="11" fill="#fff"' + s19(c[1], 5) + "/>" + tt9(t, 0, -3, 31, K19, 800)); }
