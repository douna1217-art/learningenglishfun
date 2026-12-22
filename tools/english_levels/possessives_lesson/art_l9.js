
  /* ===================== Joining words: Bolt's Word Bridge. Two islands, a gap, a plank with a word. Feet on y = GY ===================== */
  GY = 246;
  var K9 = 0.86, HOMEX = 88, LX = 121, RX = 479;
  function svg9(id, x, y, inner, s) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g>' + inner + "</g></g>"; }
  function txt9(t, x, y, fs, c, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="' + (w || 700) + '" fill="' + (c || "#1E2A4A") + '" style="font-family:Fredoka,sans-serif">' + t + "</text>"; }
  function plain(t) { return t.replace(/<[^>]+>/g, ""); }
  function boardIn(cx, t) { var n = plain(t).length, fs = Math.min(21, 206 / (n * 0.53)); return '<rect x="' + (cx - 109) + '" y="255" width="218" height="37" rx="9" fill="#FFF6DC" stroke="#A86F36" stroke-width="3.5"/>' + txt9(t, cx, 273.5 + fs * 0.36, fs.toFixed(1), 0, 600); }
  function island(id, cx) {
    var a = cx - 117, b = cx + 117;
    return '<g id="' + id + '" class="mv" style="transform:translate(0px,0px)"><g><path d="M' + a + " 250 L" + (a + 12) + " 318 H" + (b - 12) + " L" + b + ' 250Z" fill="#D9A066" stroke="#A86F36" stroke-width="3"/><rect x="' + (a - 2) + '" y="240" width="' + (b - a + 4) + '" height="17" rx="8" fill="#6CCB7F" stroke="#2E8B57" stroke-width="3"/><g id="' + id + 'b"></g></g></g>';
  }
  function waves(y, c, id) { var d = "M-60 " + y, i; for (i = 0; i < 18; i++) d += " q20 -9 40 0"; return '<g class="wv9"><path' + (id ? ' id="' + id + '"' : "") + ' d="' + d + ' V340 H-60Z" fill="' + c + '"/></g>'; }
  function cloud9(x, y, s, c) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')" fill="' + (c || "#fff") + '"><ellipse rx="40" ry="17"/><circle cx="-16" cy="-12" r="16"/><circle cx="12" cy="-16" r="20"/></g>'; }
  // Party Island far away: it gets bigger as Mo gets closer
  function farParty(s) { return '<g transform="translate(300 252) scale(' + s + ')"><path d="M-58 2 Q0 -26 58 2Z" fill="#6CCB7F" stroke="#2E8B57" stroke-width="2.5"/><path d="M-24 -10 V-46 M24 -10 V-46" stroke="#A86F36" stroke-width="3"/><path d="M-24 -44 Q0 -32 24 -44" stroke="#1E2A4A" stroke-width="1.5" fill="none"/><path d="M-20 -43 h9 l-4 11Z" fill="#E5533D"/><path d="M-5 -39 h9 l-4 11Z" fill="#FFD84D"/><path d="M10 -40 h9 l-4 11Z" fill="#7A4FD8"/><circle cx="-34" cy="-46" r="8" fill="#FF8FB1"/><path d="M-34 -38 L-30 -8" stroke="#5B6B86"/><circle cx="36" cy="-50" r="8" fill="#4FA3E8"/><path d="M36 -42 L32 -8" stroke="#5B6B86"/></g>'; }
  // the whole stage. o.far = size of Party Island, o.dark = grey sky
  function stage9(actHtml, o) {
    o = o || {}; PLW = "";
    show(svg('<rect id="sky" width="600" height="330" fill="' + (o.sky || "#CDEBFF") + '"/>' + (o.noclouds ? "" : cloud9(70, 44, 0.8) + cloud9(548, 34, 0.7)) + '<g id="far"><g>' + (o.far ? farParty(o.far) : "") + "</g></g>" + waves(258, "#4FA3E8") + '<g id="bk"></g>' + island("iL", LX) + island("iR", RX) +
      '<g id="raft"><rect x="1" y="241" width="62" height="11" rx="5" fill="#B5763A" stroke="#8A5A20" stroke-width="2"/></g>' +
      '<g id="act">' + (actHtml || "") + '</g><g id="pk"></g><g id="trav"></g><g id="dip"></g>' + waves(302, "#2F86D6") + prof(32, 243, 0.42) + '<g id="flags"></g><g id="ui"></g><g id="fx"></g>'));
  }
  function setG(id, html) { var e = $(id); if (e) e.innerHTML = html || ""; }
  function bd(side, t) { var e = $("i" + side + "b"); if (!e || e.getAttribute("data-t") === t) return; e.setAttribute("data-t", t || ""); e.innerHTML = t ? '<g class="pop">' + boardIn(side === "L" ? LX : RX, t) + "</g>" : ""; }
  function bds(l, r) { bd("L", l); bd("R", r); }

  /* ---------- the plank ---------- */
  var PLW = "";
  function plankIn(w) { var c = WC9[w] || ["#1E2A4A", "#FFE3B8"]; return '<rect x="-60" y="0" width="120" height="36" rx="8" fill="#FFE3B8" stroke="#A86F36" stroke-width="4"/><circle cx="-51" cy="18" r="3" fill="#8A5A20"/><circle cx="51" cy="18" r="3" fill="#8A5A20"/>' + (w ? txt9(w, 0, 26, w.length > 5 ? 23 : 27, c[0], 800) : ""); }
  function plank(w, still, fromY) {
    PLW = w; setG("pk", '<g id="pl" class="mv" style="transform:translate(300px,' + (still ? GY : fromY || -50) + 'px)"><g id="plr">' + plankIn(w) + "</g></g>");
    if (still) return; SFX.whoosh(); later(function () { moveTo("pl", 300, GY, 0, 330); }, 30);
    later(function () { SFX.tap(); sparkle(300, GY); }, 370);
  }
  function buoy() { setG("pk", '<g transform="translate(300 296)"><g class="fl"><path d="M-17 0 Q-17 -36 0 -36 Q17 -36 17 0Z" fill="#E5533D" stroke="#9A2A1A" stroke-width="2.5"/><circle cy="-17" r="11" fill="#fff"/>' + txt9("?", 0, -10, 19, "#9A2A1A", 800) + "</g></g>"); }
  function noPlank() { setG("pk", ""); PLW = ""; }

  /* ---------- Mo and the cake ---------- */
  var MS9 = 0.62, CKH = 60;
  // what Mo carries: the cake (level 1) or the present (level 2)
  function present9() { return '<rect x="-30" y="-44" width="60" height="44" rx="5" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="3"/><rect x="-35" y="-55" width="70" height="15" rx="5" fill="#9B78E8" stroke="#4B2C9A" stroke-width="3"/><rect x="-6" y="-55" width="12" height="55" fill="#FFD84D"/><path d="M0 -55 q-24 -22 -18 0Z M0 -55 q24 -22 18 0Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/>'; }
  function cakeIn() { return '<g id="ckw">' + (LEVEL_ID === "g3-conjunctions-2" ? '<g transform="translate(0 6)">' + present9() + "</g>" : cake(0, 0, 0.85)) + "</g>"; }
  function mo9(x, y, noCake) { setG("trav", svg9("mo9", x, y == null ? GY : y, mo(0, 0, MS9)) + (noCake ? "" : svg9("ck", x, (y == null ? GY : y) - CKH, cakeIn()))); }
  function moTo(x, y, ms) { moveTo("mo9", x, y, 1, ms); }
  function ckTo(x, y, ms) { moveTo("ck", x, y, 1, ms); }
  function carry(x, ms) { cls("mo9", "trot"); cls("ckw", "sway7"); moTo(x, GY, ms); ckTo(x, GY - CKH, ms); later(function () { cls("mo9", "trot", false); cls("ckw", "sway7", false); }, ms); }
  function splash9(x, big) {
    SFX.splash(); var h = '<g transform="translate(' + x + ' 298)">', i, A = [-62, -40, -20, 0, 20, 40, 62];
    for (i = 0; i < 7; i++) h += '<g transform="rotate(' + A[i] + ')"><path class="spl9' + (big ? " b" : "") + '" style="animation-delay:' + (i % 3) * 0.05 + 's" d="M0 -12 q-8 13 0 18 q8 -5 0 -18Z" fill="' + (i % 2 ? "#fff" : "#8FD0FF") + '" stroke="#2F86D6" stroke-width="2"/></g>';
    fx(h + "</g>");
  }
  function frogUp(x) { setG("dip", svg9("fg", x, 350, frog(0, 0, 1.05))); moveTo("fg", x, 304, 1, 260); }
  function frogDown() { moveTo("fg", 334, 356, 1, 350); later(function () { setG("dip", ""); }, 360); }
  // Mo runs onto a bad plank: it tips like a seesaw, Mo flies up, the frog catches the cake
  function seesaw(d) {
    later(function () { carry(262, 420); }, d);
    later(function () { var p = $("plr"); if (p) { p.style.transition = "transform .16s ease-out"; p.style.transform = "rotate(-30deg)"; } SFX.boing(); cls("mo9", "spin9"); moTo(268, 118, 330); ckTo(330, 66, 330); }, d + 450);
    later(function () { moveTo("pl", 300, 372, 0, 420); frogUp(334); }, d + 760);
    later(function () { moTo(268, 326, 380); ckTo(334, 304 - 40, 420); }, d + 860);
    later(function () { cls("mo9", "spin9", false); splash9(268, true); noPlank(); }, d + 1230);
    later(function () { SFX.pop(); sparkle(334, 240); }, d + 1300);
    later(function () { SFX.whoosh(); moTo(170, 190, 260); ckTo(220, 120, 260); }, d + 2900);
    later(function () { moTo(HOMEX, GY, 260); ckTo(HOMEX, GY - CKH, 300); frogDown(); buoy(); }, d + 3170);
  }

  /* ---------- things ---------- */
  function rain9(x0, x1, y0) { var h = "", x, y, i = 0; for (x = x0; x <= x1; x += 30) for (y = y0 || 96; y < 232; y += 36) h += '<path class="rain6" style="animation-delay:-' + ((i++ * 0.37) % 1.1).toFixed(2) + 's" d="M' + (x + (y % 72 ? 10 : 0)) + " " + y + ' q-5 9 0 11 q5 -2 0 -11Z" fill="#2F86D6"/>'; return "<g>" + h + "</g>"; }
  function rainCloud(x) { return rain9(x - 45, x + 45, 100) + cloud9(x, 78, 1.35, "#8FA3C0"); }
  function sun9(x, y, s) { var h = '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g class="sunr">', i; for (i = 0; i < 10; i++) h += '<path d="M-6 -36 L0 -52 L6 -36Z" fill="#FFB020" transform="rotate(' + i * 36 + ')"/>'; return h + '</g><circle r="32" fill="#FFD84D" stroke="#F0A000" stroke-width="3"/><circle cx="-10" cy="-5" r="3.5" fill="#1E2A4A"/><circle cx="10" cy="-5" r="3.5" fill="#1E2A4A"/><path d="M-10 7 q10 10 20 0" stroke="#1E2A4A" stroke-width="3" fill="none" stroke-linecap="round"/></g>'; }
  function umb(x) { return '<g transform="translate(' + x + " " + GY + ')"><g class="pop"><path d="M21 -40 V-122" stroke="#5B3A1E" stroke-width="4"/><path d="M-32 -104 Q-26 -146 21 -148 Q68 -146 74 -104 Q64 -114 53 -104 Q42 -114 31 -104 Q21 -114 11 -104 Q0 -114 -11 -104 Q-22 -114 -32 -104Z" fill="#E5533D" stroke="#9A2A1A" stroke-width="3"/></g></g>'; }
  function note(x, y, d, c) { return '<g class="fl" style="animation-delay:-' + d + 's"><path d="M' + x + " " + y + " v-20 l12 -4 v18" + '" stroke="' + c + '" stroke-width="3" fill="none"/><ellipse cx="' + (x - 4) + '" cy="' + y + '" rx="6" ry="4.5" fill="' + c + '"/><ellipse cx="' + (x + 8) + '" cy="' + (y - 6) + '" rx="6" ry="4.5" fill="' + c + '"/></g>'; }
  function notes(x) { return note(x + 34, 150, 0, "#7A4FD8") + note(x + 58, 176, 1.2, "#C23A6B") + note(x - 42, 158, 2, "#2F6FD6"); }
  function ice(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g id="icec"><path d="M-9 0 L0 26 L9 0Z" fill="#E0A458" stroke="#A86F36" stroke-width="2"/><g id="icet"><circle cy="-7" r="12" fill="#FF9EC0" stroke="#C23A6B" stroke-width="2"/><circle cy="-22" r="9" fill="#FFF6DC" stroke="#C99A00" stroke-width="2"/></g></g></g>'; }
  function snow(x0, x1) { var h = "", x, y, i = 0; for (x = x0; x <= x1; x += 34) for (y = 60; y < 230; y += 46) h += '<circle class="rain6" style="animation-duration:2.4s;animation-delay:-' + ((i++ * 0.61) % 2.4).toFixed(2) + 's" cx="' + (x + (i % 3) * 7) + '" cy="' + y + '" r="4.5" fill="#fff" stroke="#A9CDEB" stroke-width="1.5"/>'; return "<g>" + h + "</g>"; }
  function gift(id, x) { return svg9(id, x, GY, '<rect x="-36" y="-56" width="72" height="56" rx="5" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="3"/><rect x="-42" y="-68" width="84" height="17" rx="5" fill="#9B78E8" stroke="#4B2C9A" stroke-width="3"/><rect x="-7" y="-68" width="14" height="68" fill="#FFD84D"/><path d="M0 -68 q-26 -22 -20 0Z M0 -68 q26 -22 20 0Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cy="-26" r="15" fill="#fff"/>' + txt9("?", 0, -18, 24, "#4B2C9A", 800)); }
  function clock9(x) { return svg9("clk", x, GY, '<path d="M-22 -4 L-14 -16 M22 -4 L14 -16" stroke="#5B6B86" stroke-width="6" stroke-linecap="round"/><circle cx="-20" cy="-70" r="12" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5"/><circle cx="20" cy="-70" r="12" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5"/><circle cy="-40" r="32" fill="#E5533D" stroke="#9A2A1A" stroke-width="3"/><circle cy="-40" r="24" fill="#fff"/><path d="M0 -40 V-56 M0 -40 L11 -34" stroke="#1E2A4A" stroke-width="4" stroke-linecap="round"/>', 1.15); }
  function ringing(x) { return '<g id="rng">' + [-1, 1].map(function (k) { return '<path class="big" d="M' + (x + k * 52) + " 180 q" + k * 14 + " 22 0 44 M" + (x + k * 66) + " 172 q" + k * 20 + ' 30 0 60" stroke="#F0A000" stroke-width="5" fill="none" stroke-linecap="round"/>'; }).join("") + "</g>"; }
  function zzz(x, y) { return '<g id="zz">' + [0, 1, 2].map(function (i) { return '<g class="fl" style="animation-delay:-' + i * 0.7 + 's">' + txt9("Z", x + i * 18, y - i * 20, 18 + i * 6, "#5A35A8", 800) + "</g>"; }).join("") + "</g>"; }
  function kids9(x1, x2, s) { return kim(x1, null, s || K9) + ben(x2, null, s || K9); }
  function house9(x, inside) {
    return '<g transform="translate(' + x + " " + GY + ')"><rect x="-72" y="-104" width="144" height="104" fill="#FFE0A8" stroke="#A86F36" stroke-width="3"/><rect x="-60" y="-90" width="' + (inside ? 120 : 52) + '" height="60" fill="' + (inside ? "#FFF6DC" : "#BFE3FF") + '" stroke="#A86F36" stroke-width="3"/>' +
      (inside ? "" : '<rect x="16" y="-62" width="36" height="62" fill="#B5763A" stroke="#8A5A20" stroke-width="3"/><circle cx="44" cy="-30" r="3" fill="#FFD84D"/><path d="M-34 -90 V-30 M-60 -60 H-8" stroke="#A86F36" stroke-width="3"/>') + "</g>" +
      (inside ? kid("kim", x - 28, GY - 2, 0.7, {girl: 1}).replace(/<g class="lega[\s\S]*?<\/g><\/g>/, "</g>") + kid("ben", x + 28, GY - 2, 0.7, BEN) + '<g transform="translate(' + x + " " + GY + ')"><rect x="-70.5" y="-30" width="141" height="29" fill="#FFE0A8"/><path d="M-60 -30 H60" stroke="#A86F36" stroke-width="4"/><path d="M-60 -92 V-28 M60 -92 V-28" stroke="#A86F36" stroke-width="4"/></g>' : "") +
      '<path d="M' + (x - 86) + " " + (GY - 102) + " L" + x + " " + (GY - 158) + " L" + (x + 86) + " " + (GY - 102) + 'Z" fill="#E5533D" stroke="#9A2A1A" stroke-width="3" stroke-linejoin="round"/>';
  }
  function bubb9(x, y, inner, w) { w = w || 34; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><circle cx="-8" cy="' + (w + 7) + '" r="5" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><circle r="' + w + '" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + inner + "</g></g>"; }
  function tower9(x) { var C = ["#E5533D", "#FFD84D", "#2FB36B", "#4FA3E8", "#7A4FD8"], h = "", i; for (i = 0; i < 5; i++) h += svg9("bk" + i, x + (i % 2 ? 4 : -4), GY - i * 23, '<rect x="-15" y="-23" width="30" height="22" rx="4" fill="' + C[i] + '" stroke="#1E2A4A" stroke-width="2"/>'); return h; }
  function towerFall() { for (var i = 0; i < 5; i++) moveTo("bk" + i, 135 + i * 21, GY, 1, 380 + i * 90); SFX.clang(); }
  function pool9(x) { return '<g transform="translate(' + x + " " + GY + ')"><path d="M-46 -20 H46 L42 0 H-42Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3"/><ellipse cy="-20" rx="46" ry="8" fill="#8FD0FF" stroke="#C23A6B" stroke-width="3"/></g>'; }
  function poolFront(x) { return '<path d="M' + (x - 46) + " " + (GY - 20) + " Q" + x + " " + (GY - 4) + " " + (x + 46) + " " + (GY - 20) + " L" + (x + 42) + " " + GY + " H" + (x - 42) + 'Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3"/>'; }
  function bubbles9(x) { var h = "", i; for (i = 0; i < 9; i++) h += '<circle class="flt" style="animation-delay:' + ((i * 0.23) % 1.4).toFixed(2) + 's" cx="' + (x - 90 + i * 22) + '" cy="' + (304 + (i % 3) * 7) + '" r="' + (5 + i % 3 * 2) + '" fill="#D8F1FF" stroke="#fff" stroke-width="2"/>'; return '<g id="bub9">' + h + "</g>"; }
  function balloons9(xs, y) { return xs.map(function (x, i) { return '<g transform="translate(' + x + " " + (y + (i % 2) * 14) + ')"><g class="fl" style="animation-delay:-' + i * 0.6 + 's"><path d="M0 18 q-5 18 0 34" stroke="#5B6B86" stroke-width="2" fill="none"/><ellipse rx="15" ry="18" fill="' + MC[(i + 1) % 5] + '" stroke="#1E2A4A" stroke-width="2"/></g></g>'; }).join(""); }
  // five flags across the top
  function flags9(n) { var h = '<path d="M216 5 Q300 20 384 5" stroke="#5B6B86" stroke-width="3" fill="none"/>', i; for (i = 0; i < 5; i++) { var x = 236 + i * 32, y = [9, 12, 13, 12, 9][i]; h += '<path d="M' + (x - 11) + " " + (y - 2) + " h22 l-11 20Z" + '" fill="' + (i < n ? MC[i] : "#fff") + '" stroke="' + (i < n ? "#1E2A4A" : "#8FA3C0") + '" stroke-width="2.5" stroke-linejoin="round"' + (i === n - 1 ? ' class="pop"' : "") + "/>"; } setG("flags", h); }
  function walk9(id, x, ms) { var e = $(id); if (!e) return; cls(id, "walking"); moveTo(id, x, GY, K9, ms); later(function () { cls(id, "walking", false); }, ms); }
  // a big arrow above the bridge
  function arrow9(t, c) { setG("ui", '<g transform="translate(300 152)"><g id="arr" style="transition:transform .9s ease-in-out"><path d="M-52 -9 H18 V-24 L54 0 L18 24 V9 H-52Z" fill="' + c + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/></g></g><g id="arrt"></g>'); arrowText(t, c); }
  function arrowText(t, c) { setG("arrt", '<g class="pop"><rect x="' + (300 - t.length * 5.6 - 14) + '" y="90" width="' + (t.length * 11.2 + 28) + '" height="32" rx="12" fill="#fff" stroke="' + c + '" stroke-width="3"/>' + txt9(t, 300, 113, 20, c) + "</g>"); }
  // a short happy tune
  SFX.tune = function () { var c = ac(); if (!c) return; [523, 659, 784, 659, 784, 1047].forEach(function (f, i) { var t = c.currentTime + i * 0.17, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.35, 0.2); o.start(t); o.stop(t + 0.26); }); };
