  /* ===================== Level 3 Abstract nouns: Bolt's Magic Noun Box ===================== */
  WINS.t = [404, 40];
  CUR = "t";
  SFX.meow = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(760, t + 0.18); o.frequency.linearRampToValueAtTime(430, t + 0.55); f.type = "bandpass"; f.frequency.value = 1300; f.Q.value = 2; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.03, 0.5, 0.5); o.start(t); o.stop(t + 0.6); };
  SFX.cough = function () { var c = ac(); if (!c) return; [0, 0.32].forEach(function (d) { var t = c.currentTime + d, n = noise(c, 0.25), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.value = 520; f.Q.value = 1.2; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.9, 0.22); n.start(t); }); };
  SFX.clang = function () { var c = ac(); if (!c) return; [520, 780, 1170].forEach(function (fq) { var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = fq; o.connect(g); g.connect(c.destination); env(c, g, t, 0.003, 0.25, 0.7); o.start(t); o.stop(t + 0.75); }); };
  var BOXX = 250, BOXY = 258;
  SFX.chomp = function () { var c = ac(); if (!c) return; [0, 0.16].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.1); o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.1, 0.2); o.start(t); o.stop(t + 0.12); }); };
  SFX.burp = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(110, t); o.frequency.linearRampToValueAtTime(70, t + 0.4); f.type = "lowpass"; f.frequency.value = 600; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.38, 0.35); o.start(t); o.stop(t + 0.45); };
  SFX.chime = function () { var c = ac(); if (!c) return; [880, 1175, 1568, 2093].forEach(function (fq, i) { var t = c.currentTime + i * 0.09, o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = fq; o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.5, 0.16); o.start(t); o.stop(t + 0.55); }); };
  SFX.thunder = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 1.6), f = c.createBiquadFilter(), g = c.createGain(); f.type = "lowpass"; f.frequency.value = 260; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 1.5, 0.9); n.start(t); };
  SFX.press = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(660, t); o.frequency.linearRampToValueAtTime(990, t + 0.08); o.connect(g); g.connect(c.destination); env(c, g, t, 0.003, 0.12, 0.3); o.start(t); o.stop(t + 0.14); };
  SFX.tap = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = 1400; o.connect(g); g.connect(c.destination); env(c, g, t, 0.002, 0.05, 0.25); o.start(t); o.stop(t + 0.06); };

  /* ---------- the Magic Noun Box: a treasure chest with a face; feet at (x, y) ---------- */
  var SUF = ["ness", "ship", "hood"], SUFC = { ness: ["#2FB36B", "#16733F"], ship: ["#4FA3E8", "#2F6FD6"], hood: ["#FF8FB1", "#C23A6B"] };
  function btnsHTML() { var b = ""; SUF.forEach(function (w, i) { var cx = -45 + i * 45; b += '<g id="bt_' + w + '" class="bt"><rect x="' + (cx - 21.5) + '" y="-30" width="43" height="25" rx="12" fill="' + SUFC[w][0] + '" stroke="' + SUFC[w][1] + '" stroke-width="2.5"/><text x="' + cx + '" y="-12.5" text-anchor="middle" font-size="13.5" font-weight="900" fill="#fff" style="font-family:Nunito,sans-serif">' + w + "</text></g>"; }); return b; }
  function nbox(x, y, s, btns) {
    var b = btns ? btnsHTML() : "";
    return '<g id="box" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g id="boxb" class="boxb">' +
      '<ellipse cx="0" cy="2" rx="74" ry="7" fill="#D5E1F0"/>' +
      '<g id="boxin"></g>' +
      '<rect x="-70" y="-80" width="140" height="80" rx="14" fill="#B8742E" stroke="#7A4A1A" stroke-width="4"/>' +
      '<rect x="-68" y="-80" width="136" height="12" fill="#E0B400"/><rect x="-74" y="-50" width="10" height="26" rx="4" fill="#E0B400" stroke="#8A6A00" stroke-width="2"/><rect x="64" y="-50" width="10" height="26" rx="4" fill="#E0B400" stroke="#8A6A00" stroke-width="2"/>' +
      '<g id="boxeyes" class="blink"><circle cx="-24" cy="-56" r="11" fill="#fff"/><circle cx="24" cy="-56" r="11" fill="#fff"/><circle cx="-22" cy="-54" r="5.5" fill="#1E2A4A"/><circle cx="26" cy="-54" r="5.5" fill="#1E2A4A"/></g>' +
      '<g id="boxmo"><path id="boxsm" d="M-12 -42 q12 8 24 0" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse class="mouth" id="boxmouth" cx="0" cy="-40" rx="10" ry="5" fill="#5A1530"/></g>' +
      '<g id="btns">' + b + "</g>" +
      '<g id="lid" class="lid"><path d="M-72 -82 Q-72 -124 0 -124 Q72 -124 72 -82Z" fill="#C9863C" stroke="#7A4A1A" stroke-width="4"/><path d="M-10 -124 V-82 M10 -124 V-82" stroke="#E0B400" stroke-width="6"/><circle cx="0" cy="-90" r="7" fill="#E0B400" stroke="#8A6A00" stroke-width="2"/></g>' +
      "</g></g>";
  }
  // a speaking box shows its open mouth
  function boxTalk(on) { var m = $("boxmouth"), sm = $("boxsm"); if (m) m.style.display = on ? "" : "none"; if (sm) sm.style.display = on ? "none" : ""; }
  function lid(open) { var L = $("lid"); if (L) { if (open !== false) { L.setAttribute("transform", "rotate(-18 -72 -82)"); later(function () { if (L.getAttribute("transform")) L.setAttribute("transform", "rotate(-38 -72 -82)"); }, 90); } else L.removeAttribute("transform"); } var g = $("boxin"); if (g) g.innerHTML = open !== false ? '<ellipse cx="0" cy="-82" rx="62" ry="12" fill="#FFE58A"/><ellipse cx="0" cy="-82" rx="40" ry="7" fill="#FFF7D6"/>' : ""; }
  function boxShake() { cls("boxb", "shake2", false); var b = $("boxb"); if (b) void b.getBoundingClientRect(); cls("boxb", "shake2"); later(function () { cls("boxb", "shake2", false); }, 700); }
  // a card flies from (x, y) into the box: open, chomp, close, burp (ms)
  function feedBox(html, x, y, then) {
    lid(true); SFX.pop();
    add('<g id="fly" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g class="pop">' + html + "</g></g>");
    later(function () { moveTo("fly", BOXX, BOXY - 92, 0.5, 600); }, 250);
    later(function () { moveTo("fly", BOXX, BOXY - 60, 0.2, 250); }, 850);
    later(function () { rm("fly"); lid(false); SFX.chomp(); boxShake(); }, 1100);
    later(function () { SFX.burp(); if (then) then(); }, 1600);
    return 1900;
  }
  // a little word card (centred at 0,0)
  function wtag(t, col, bg) { var n = t.replace(/<[^>]+>/g, "").length, w = n * 12 + 26; return '<rect x="' + (-w / 2) + '" y="-18" width="' + w + '" height="34" rx="11" fill="' + (bg || "#fff") + '" stroke="' + (col || "#2F6FD6") + '" stroke-width="3"/><text x="0" y="6" text-anchor="middle" font-size="20" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text>"; }
  // the box spits a card back out (it can't eat a feeling)
  function boxSpit(html) {
    lid(true); SFX.boing();
    add('<g id="spit" class="mv" style="transform:translate(' + BOXX + "px," + (BOXY - 90) + 'px)">' + html + "</g>");
    later(function () { moveTo("spit", BOXX - 70, BOXY - 150, 1, 500); }, 50);
    later(function () { lid(false); }, 700);
    later(function () { rm("spit"); }, 1800);
    return 1800;
  }

  /* ---------- the five senses ---------- */
  var SENSE = ["see", "touch", "hear", "smell", "taste"];
  function senseIcon(k) {
    if (k === "see") return '<ellipse cx="0" cy="0" rx="14" ry="9" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><circle cx="0" cy="0" r="5.5" fill="#2F6FD6"/><circle cx="0" cy="0" r="2.4" fill="#1E2A4A"/>';
    if (k === "touch") return '<rect x="-9" y="-3" width="18" height="15" rx="6" fill="#F6C9A0" stroke="#C98A5B" stroke-width="2"/><rect x="-9" y="-14" width="4.5" height="14" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="-4" y="-16" width="4.5" height="16" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="1" y="-15" width="4.5" height="15" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="6" y="-12" width="4.5" height="12" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="-15" y="0" width="9" height="5" rx="2.5" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6" transform="rotate(-30 -10 2)"/>';
    if (k === "hear") return '<path d="M-6 10 q-8 0 -8 -10 q0 -14 12 -14 q12 0 12 12 q0 7 -6 10 q-4 2 -4 6 q0 6 -6 6" fill="#F6C9A0" stroke="#C98A5B" stroke-width="2.5"/><path d="M-3 -2 q0 -5 5 -5 q5 0 5 5" stroke="#C98A5B" stroke-width="2" fill="none"/>';
    if (k === "smell") return '<path d="M-2 -14 q-6 14 -10 20 q-2 6 6 6 q2 2 6 2 q4 0 6 -2 q8 0 6 -6 q-4 -6 -8 -20" fill="#F6C9A0" stroke="#C98A5B" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-4" cy="9" r="2" fill="#8A5A3A"/><circle cx="6" cy="9" r="2" fill="#8A5A3A"/>';
    return '<ellipse cx="0" cy="0" rx="14" ry="10" fill="#5A1530"/><path d="M-8 2 q0 12 8 12 q8 0 8 -12Z" fill="#FF7A9A"/><rect x="-10" y="-9" width="20" height="5" rx="2" fill="#fff"/>';
  }
  // a row of the five senses across the top of the stage; lit = which ones are lit
  var SNX = 104, SNG = 58;
  function senses() {
    var h = '<g id="senses">';
    SENSE.forEach(function (k, i) { var x = SNX + i * SNG; h += '<g id="sn_' + k + '" class="sn" transform="translate(' + x + ' 46)"><g class="snb"><circle r="22" fill="#fff" stroke="#C9D7E8" stroke-width="3"/>' + senseIcon(k) + '</g><text y="38" text-anchor="middle" font-size="13" font-weight="900" fill="#5B6B86" style="font-family:Nunito,sans-serif">' + k + '</text><g class="snx"></g></g>'; });
    return h + "</g>";
  }
  function senseOn(k, on) {
    var g = $("sn_" + k); if (!g) return;
    var c = g.querySelector("circle"), t = g.querySelector("text");
    c.setAttribute("stroke", on ? "#2FB36B" : "#C9D7E8"); c.setAttribute("stroke-width", on ? 5 : 3); c.setAttribute("fill", on ? "#DDF7E8" : "#fff");
    t.setAttribute("fill", on ? "#16733F" : "#5B6B86");
    if (on) { g.classList.remove("bump"); void g.getBoundingClientRect(); g.classList.add("bump"); SFX.pop(); }
  }
  function sensesOff() { SENSE.forEach(function (k) { senseOn(k, false); var x = document.querySelector("#sn_" + k + " .snx"); if (x) x.innerHTML = ""; }); }
  // a red cross on a sense: you can't do that to a feeling
  function senseNo(k) { var x = document.querySelector("#sn_" + k + " .snx"); if (!x) return; x.innerHTML = '<g class="pop"><circle cx="15" cy="-15" r="10" fill="#E5533D"/><path d="M10 -20 l10 10 M20 -20 l-10 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>'; var g = $("sn_" + k); if (g) { var c = g.querySelector("circle"); c.setAttribute("stroke", "#E5533D"); c.setAttribute("fill", "#FFE1DB"); } SFX.buzz(); }

  /* ---------- feelings: a glowing ball that floats and can't be held ---------- */
  var FEEL = { joy: ["#FFD84D", "#FFF1A8", "#C99A00"], fear: ["#7FA7E8", "#DCE9FF", "#2F6FD6"], love: ["#FF7A9A", "#FFE0EA", "#C23A6B"], kindness: ["#5BD08A", "#DDF7E8", "#1F9E5A"], friendship: ["#4FA3E8", "#DCEFFF", "#2F6FD6"], happiness: ["#FFD84D", "#FFF1A8", "#C99A00"] };
  function glow(id, x, y, k, s, label) {
    var c = FEEL[k] || FEEL.joy, face = k === "fear" ? '<circle cx="-6" cy="-3" r="2.6" fill="#1E2A4A"/><circle cx="6" cy="-3" r="2.6" fill="#1E2A4A"/><ellipse cx="0" cy="7" rx="4" ry="5" fill="#1E2A4A"/>' : k === "love" ? '<path d="M-10 -6 l4 4 4 -4 M2 -6 l4 4 4 -4" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-6 5 q6 6 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<circle cx="-6" cy="-3" r="2.6" fill="#1E2A4A"/><circle cx="6" cy="-3" r="2.6" fill="#1E2A4A"/><path d="M-7 4 q7 7 14 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="fl"><g class="pop">' +
      '<g class="rays">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M0 -24 V-32" stroke="' + c[0] + '" stroke-width="4" stroke-linecap="round" transform="rotate(' + a + ')"/>'; }).join("") + "</g>" +
      '<circle r="19" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="5"/>' + face +
      (label ? '<text y="48" text-anchor="middle" font-size="16" font-weight="900" fill="' + c[2] + '" style="font-family:Fredoka,sans-serif">' + label + "</text>" : "") + "</g></g></g>";
  }
  function heart(x, y, s, c) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 8 l-10 -10 a6 6 0 0 1 10 -8 a6 6 0 0 1 10 8Z" fill="' + (c || "#FF5C8A") + '"/></g>'; }
  function hearts(x, y) { return '<g>' + [[0, 0], [16, -10], [-14, -6]].map(function (p, i) { return '<g class="flt" style="animation-delay:' + i * 0.5 + 's">' + heart(x + p[0], y + p[1], 0.9) + "</g>"; }).join("") + "</g>"; }

  /* ---------- the picture window (right): Kim's birthday ---------- */
  function stageA(label, withMo, extra) {
    CUR = "t";
    show(svg(BG + P0() + nbox(BOXX, BOXY, 1, withMo === "btn" || (extra && extra.btns)) + win1("t", label || "KIM'S DAY", false) + (withMo === true ? mo(MOX, MOY, 0.5) : "") + (typeof extra === "string" ? extra : "")));
  }
  var MOX = 352, MOY = 300;
  function pic(html, bk) { var b = $("wbkt"); if (b) b.innerHTML = bk ? BK[bk]() : ""; wact(html); }
  BK.party = function () { return '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#FFE9D6"/><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#D9A066"/><path d="M362 52 q20 16 40 0 q20 16 40 0 q20 16 40 0 q20 16 40 0 q20 16 40 0 q20 16 40 0" stroke="#FFB020" stroke-width="4" fill="none"/>' + '<g transform="translate(372 140)"><path d="M0 0 q-4 10 2 20" stroke="#5B6B86" stroke-width="1.6" fill="none"/><ellipse cx="0" cy="-12" rx="10" ry="12" fill="#2F6FD6"/></g><g transform="translate(570 130)"><path d="M0 0 q-4 10 2 20" stroke="#5B6B86" stroke-width="1.6" fill="none"/><ellipse cx="0" cy="-12" rx="10" ry="12" fill="#E5533D"/></g>'; };
  BK.storm = function () { return '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#5B6B86"/><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#3E4C66"/><g id="storm"><g transform="translate(440 70)"><ellipse rx="40" ry="18" fill="#AEB8C8"/><ellipse cx="30" cy="-10" rx="26" ry="18" fill="#C9D2DE"/><ellipse cx="-28" cy="-4" rx="20" ry="14" fill="#AEB8C8"/></g><path id="bolt1" class="zap" d="M452 88 l-14 30 h12 l-10 28 l26 -36 h-12 l10 -22Z" fill="#FFD84D"/></g>'; };
  BK.room = function () { return '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#FFE9D6"/><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#D9A066"/><rect x="368" y="58" width="50" height="44" rx="4" fill="#CFEFFF" stroke="#fff" stroke-width="5"/><path d="M393 58 v44 M368 80 h50" stroke="#fff" stroke-width="4"/>'; };
  // things to see, touch, hear, smell, taste
  function dog(id, x, y, s) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="wag2"><path d="M-30 -30 q-16 -10 -12 -26" stroke="#C98A4B" stroke-width="7" fill="none" stroke-linecap="round"/></g><rect x="-26" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><rect x="14" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><ellipse cx="-2" cy="-28" rx="32" ry="16" fill="#C98A4B"/><circle cx="28" cy="-46" r="16" fill="#C98A4B"/><ellipse cx="18" cy="-48" rx="7" ry="12" fill="#8A5A20" transform="rotate(20 18 -48)"/><circle cx="32" cy="-50" r="3" fill="#1E2A4A"/><circle cx="43" cy="-42" r="4" fill="#1E2A4A"/><path d="M30 -36 q5 4 10 0" stroke="#1E2A4A" stroke-width="2" fill="none"/></g>'; }
  function flowerBig(x, y) { return '<g transform="translate(' + x + " " + y + ')"><path d="M0 0 V-46" stroke="#2E8B57" stroke-width="5"/><path d="M0 -20 q14 -10 20 -2 q-10 8 -20 2Z" fill="#4FBF7A"/>' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-60" rx="8" ry="12" fill="#FF8FB1" transform="rotate(' + a + ' 0 -48)"/>'; }).join("") + '<circle cx="0" cy="-48" r="8" fill="#FFD84D"/></g>'; }
  function smell(x, y) { return '<g>' + [0, 1, 2].map(function (i) { return '<path class="flt" style="animation-delay:' + i * 0.5 + 's" d="M' + (x + i * 10 - 10) + " " + y + ' q-6 -8 0 -16 q6 -8 0 -16" stroke="#B9A3EE" stroke-width="3" fill="none" stroke-linecap="round"/>'; }).join("") + "</g>"; }
  function kitten(id, x, y, s) { var c = "#F4A340"; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><path d="M22 -10 Q40 -14 34 -34" stroke="#E08A2E" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-16" rx="24" ry="16" fill="' + c + '"/><path d="M-24 -44 L-20 -62 L-10 -50Z M-2 -50 L4 -64 L10 -48Z" fill="' + c + '"/><circle cx="-10" cy="-40" r="16" fill="' + c + '"/><circle cx="-15" cy="-42" r="2.8" fill="#1E2A4A"/><circle cx="-4" cy="-42" r="2.8" fill="#1E2A4A"/><ellipse cx="-10" cy="-35" rx="2.4" ry="1.6" fill="#E5533D"/></g>'; }
  function friend(x, o) { var k = { shirt: "#2FB36B", hair: "#2B1B0E" }, p; for (p in (o || {})) k[p] = o[p]; return kid("fr", x, GY, 0.82, k); }
  function photo(id, x, y, inner, rot) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) rotate(" + (rot || 0) + 'deg)"><g class="pop"><rect x="-30" y="-36" width="60" height="70" rx="4" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/><rect x="-24" y="-30" width="48" height="46" fill="#CFEFFF"/>' + inner + "</g></g>"; }
  function baby() { return '<g transform="translate(0 12) scale(.5)"><ellipse cx="0" cy="-16" rx="20" ry="16" fill="#FFE58A"/><circle cx="0" cy="-44" r="18" fill="#F6C9A0"/><circle cx="-6" cy="-46" r="2.6" fill="#1E2A4A"/><circle cx="6" cy="-46" r="2.6" fill="#1E2A4A"/><path d="M-5 -37 q5 4 10 0" stroke="#1E2A4A" stroke-width="2.2" fill="none"/><path d="M-4 -62 q4 -6 8 0" stroke="#5A3A1E" stroke-width="3" fill="none"/></g>'; }

  // who speaks: t = Bolt, m = Mo, v = the box, a = Kim
  function speakerEl(key) { var s = SPK[key]; if (s === "t") return $("prof"); if (s === "m") return $("mo"); if (s === "v") return $("box"); if (s === "a") return $("kim"); return null; }
