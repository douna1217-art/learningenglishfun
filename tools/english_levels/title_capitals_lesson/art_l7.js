
  /* ===================== Level 7: Mo's Magic Show (pronoun agreement). A theatre stage; feet on y = GY ===================== */
  GY = 306;
  var KS = 0.95, MOX7 = 146, HATX = 238;
  function star5(r, c, e) { var p = ""; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; p += (i ? "L" : "M") + (Math.cos(a) * q).toFixed(1) + " " + (Math.sin(a) * q).toFixed(1); } return '<path d="' + p + 'Z" fill="' + (c || "#FFD84D") + '" stroke="' + (e || "#C99A00") + '" stroke-width="2" stroke-linejoin="round"/>'; }
  // the theatre: wall, floor boards, side curtains and the red top with five star lamps
  function theatre() {
    var h = '<rect width="600" height="330" fill="#F4EDFF"/>', i;
    for (i = 0; i < 12; i++) h += '<g transform="translate(' + [70, 128, 196, 262, 330, 402, 470, 530, 96, 232, 368, 504][i] + " " + [120, 168, 112, 176, 118, 170, 110, 164, 232, 236, 228, 234][i] + ')">' + star5(6, "#E0D0FA", "#E0D0FA") + "</g>";
    h += '<rect y="262" width="600" height="68" fill="#D9A066"/><rect y="262" width="600" height="5" fill="#A86F36"/>';
    for (i = 0; i < 7; i++) h += '<path d="M' + (i * 100) + ' 267 L' + (i * 116 - 48) + ' 330" stroke="#C28A50" stroke-width="2.5"/>';
    return h;
  }
  function curtainFront() {
    var h = '<path d="M0 0 H34 Q22 90 30 180 Q36 240 22 296 H0Z" fill="#D8344A" stroke="#9E1F33" stroke-width="3"/><path d="M12 0 Q6 120 12 292" stroke="#9E1F33" stroke-width="2.5" fill="none"/><path d="M600 0 H566 Q578 90 570 180 Q564 240 578 296 H600Z" fill="#D8344A" stroke="#9E1F33" stroke-width="3"/><path d="M588 0 Q594 120 588 292" stroke="#9E1F33" stroke-width="2.5" fill="none"/>', i;
    h += '<rect width="600" height="16" fill="#D8344A"/>';
    for (i = 0; i < 10; i++) h += '<path d="M' + i * 60 + " 14 q30 32 60 0Z" + '" fill="#D8344A" stroke="#9E1F33" stroke-width="2.5"/>';
    h += '<g id="lamps">'; for (i = 0; i < 5; i++) h += '<g id="lp' + i + '" transform="translate(' + (210 + i * 60) + ' 13)">' + star5(9, "#F2A3AF", "#9E1F33") + "</g>";
    return h + "</g>";
  }
  // a big top hat standing on the floor, opening up: things pop out of it
  function magicHat(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g id="mhat"><ellipse cx="0" cy="-2" rx="24" ry="6" fill="#1E2A4A"/><path d="M-22 -4 L-27 -50 H27 L22 -4Z" fill="#2B3A66"/><path d="M-25.5 -38 L-26.5 -48 H26.5 L25.5 -38Z" fill="#7A4FD8"/><ellipse cx="0" cy="-51" rx="38" ry="9" fill="#2B3A66" stroke="#1E2A4A" stroke-width="2"/><ellipse cx="0" cy="-51" rx="25" ry="5" fill="#0F1730"/></g></g>'; }
  // Mo the magician: cape, top hat, wand
  function moM(x, y, s, nowand) {
    return mo(x, y, s).replace('<g class="mwig">', '<g class="mwig"><path d="M-14 -42 Q-46 -20 -38 -2 H38 Q46 -20 14 -42Z" fill="#7A4FD8" stroke="#5A35A8" stroke-width="2.5"/>')
      .replace(/<\/g><\/g><\/g>$/, '<path d="M-10 -40 L0 -35 L10 -40 L10 -29 L0 -34 L-10 -29Z" fill="#E5533D"/><g transform="rotate(-6 0 -82)"><path d="M-17 -84 L-19 -116 H19 L17 -84Z" fill="#2B3A66"/><path d="M-17.4 -90 L-18 -98 H18 L17.4 -90Z" fill="#FFD84D"/><rect x="-29" y="-87" width="58" height="7" rx="3.5" fill="#2B3A66"/></g>' +
        (nowand ? "" : '<g id="wand"><path d="M22 -30 L46 -62" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/><path d="M41 -55 L46 -62" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g transform="translate(49 -66)">' + star5(9) + '</g><circle cx="22" cy="-30" r="6" fill="#AEB8C8"/></g>') + "</g></g></g>");
  }
  // the whole stage: act = who is on, o.closed = the curtain is still shut, o.nowand
  function stage7(act, o) {
    o = o || {};
    show(svg(theatre() + magicHat(HATX, GY + 4, 0.92) + '<g id="act">' + (act || "") + "</g>" +
      (o.closed ? '<g id="cl" class="mv" style="transform:translate(0px,0px)"><g><rect x="20" y="10" width="282" height="312" fill="#D8344A"/><path d="M70 10 V322 M130 10 V322 M190 10 V322 M250 10 V322" stroke="#9E1F33" stroke-width="4"/></g></g><g id="cr" class="mv" style="transform:translate(0px,0px)"><g><rect x="300" y="10" width="282" height="312" fill="#D8344A"/><path d="M350 10 V322 M410 10 V322 M470 10 V322 M530 10 V322" stroke="#9E1F33" stroke-width="4"/></g></g>' : "") +
      curtainFront() + prof(66, 318, 0.56) + moM(MOX7, 318, 0.86, o.nowand) + '<g id="fx"></g>'));
  }
  function act(html) { var a = $("act"); if (a) a.innerHTML = html; }
  function actAdd(html) { var a = $("act"), g = document.createElementNS(NS, "g"); if (!a) return; g.innerHTML = html; while (g.firstChild) a.appendChild(g.firstChild); }
  function hop(id, on) { var e = $(id); if (e && e.firstChild) e.firstChild.classList.toggle("hopr", on !== false); }

  /* ---------- things that belong to somebody, centred at 0,0 ---------- */
  var THING = {
    kite: '<path d="M0 -26 l20 24 -20 28 -20 -28Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3"/><path d="M0 -26 V26 M-20 -2 H20" stroke="#C23A6B" stroke-width="2"/><path d="M0 26 q-8 8 0 15 q7 7 0 14" stroke="#FFB020" stroke-width="3" fill="none"/>',
    ball: '<circle r="15" fill="#E5533D" stroke="#9A2A1A" stroke-width="2.5"/><path d="M-15 0 h30" stroke="#fff" stroke-width="4"/>',
    balloon: '<path d="M0 20 q-6 14 0 26" stroke="#5B6B86" stroke-width="2.5" fill="none"/><ellipse rx="17" ry="20" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M-4 20 h8 l-4 -5Z" fill="#2F6FD6"/><ellipse cx="-6" cy="-7" rx="4" ry="6" fill="#CFEFFF"/>',
    apple: '<circle r="13" fill="#E5533D" stroke="#9A2A1A" stroke-width="2"/><path d="M0 -12 q2 -7 7 -7" stroke="#5B3A1E" stroke-width="3" fill="none"/><ellipse cx="8" cy="-14" rx="5" ry="2.6" fill="#4FBF7A"/>',
    bone: '<g fill="#FFFDF5" stroke="#8A6A3A" stroke-width="2.5"><circle cx="-17" cy="-6" r="7"/><circle cx="-17" cy="6" r="7"/><circle cx="17" cy="-6" r="7"/><circle cx="17" cy="6" r="7"/></g><rect x="-17" y="-5" width="34" height="10" fill="#FFFDF5"/><path d="M-11 -6 h22 M-11 6 h22" stroke="#8A6A3A" stroke-width="2.5"/>',
    drum: '<path d="M-24 -12 V12 Q0 26 24 12 V-12Z" fill="#E5533D" stroke="#9A2A1A" stroke-width="2.5"/><path d="M-24 -10 L-12 17 L0 -4 L12 17 L24 -10" stroke="#FFD84D" stroke-width="3" fill="none"/><ellipse cy="-12" rx="24" ry="8" fill="#FFF6DC" stroke="#9A2A1A" stroke-width="2.5"/>',
    hat: '<ellipse cy="9" rx="24" ry="6" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><path d="M-14 9 q0 -24 14 -24 q14 0 14 24Z" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><rect x="-13.5" y="1" width="27" height="6" fill="#FFD84D"/>',
    crown: '<path d="M-18 11 L-21 -11 L-9 -1 L0 -16 L9 -1 L21 -11 L18 11Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/><circle cy="5" r="3.5" fill="#E5533D"/>',
    bowl: '<path d="M-24 -6 H24 L18 13 H-18Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M-20 -6 q20 -16 40 0Z" fill="#B5763A"/>',
    bow: '<path d="M0 0 L-18 -11 V11Z M0 0 L18 -11 V11Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2.5" stroke-linejoin="round"/><circle r="5" fill="#C23A6B"/>'
  };
  function thing(id, k, x, y, s, still) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="' + (still ? "" : "fl") + '">' + THING[k] + "</g></g>"; }
  // a thing flies home to its owner and stays still there
  function home(id, x, y, s, ms) { var e = $(id); if (!e) return; moveTo(id, x, y, s || 1, ms || 700); SFX.whoosh(); later(function () { var f = $(id); if (f && f.firstChild) f.firstChild.classList.remove("fl"); SFX.pop(); }, ms || 700); }

  /* ---------- magic ---------- */
  function fx(html) { var a = $("fx"), g = document.createElementNS(NS, "g"); if (!a) return; g.innerHTML = html; var k = g.firstChild; a.appendChild(k); later(function () { if (k.parentNode) k.parentNode.removeChild(k); }, 1100); }
  var MC = ["#FFD84D", "#FF8FB1", "#7A4FD8", "#4FA3E8", "#2FB36B"];
  // a burst of little stars
  function sparkle(x, y, big) { var h = '<g transform="translate(' + x + " " + y + ')">'; for (var i = 0; i < 10; i++) h += '<g transform="rotate(' + i * 36 + ')"><g class="spk7' + (big ? " bg7" : "") + '" style="animation-delay:' + (i % 3) * 0.06 + 's">' + star5(i % 2 ? 6 : 8, MC[i % 5], MC[i % 5]) + "</g></g>"; fx(h + "</g>"); }
  function puff(x, y) { var h = '<g transform="translate(' + x + " " + y + ')">'; [[0, 0, 17], [-17, 5, 13], [17, 5, 13], [-9, -9, 12], [10, -10, 12]].forEach(function (p) { h += '<circle class="puf7" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#E4D6FF" stroke="#B9A3EE" stroke-width="2"/>'; }); fx(h + "</g>"); sparkle(x, y); }
  function wave7() { cls("wand", "wnd7", false); var w = $("wand"); if (w) void w.getBoundingClientRect(); cls("wand", "wnd7"); }
  // a star shoots from the wand to (x, y)
  var ZN = 0;
  function zap(x, y, then) { var id = "zp" + (++ZN); wave7(); SFX.whoosh(); add('<g id="' + id + '" class="mv" style="transform:translate(' + (MOX7 + 44) + 'px,256px)"><g class="spin7">' + star5(12) + "</g></g>"); moveTo(id, x, y, 0, 420); later(function () { rm(id); puff(x, y); SFX.chime(); if (then) then(); }, 440); }
  // the frog jumps out of the hat with the hat on: a spell went wrong
  function frogGag() {
    var m = $("mhat"); if (!m) return; m.style.visibility = "hidden"; SFX.boing(); puff(HATX, GY - 40); rm("gag");
    add('<g id="gag" class="mv" style="transform:translate(' + HATX + "px," + (GY + 2) + 'px)"><g class="hopr">' + frog(0, 0, 1.15) + '<g transform="translate(0 -40) scale(.62)"><path d="M-22 0 L-26 -44 H26 L22 0Z" fill="#2B3A66"/><path d="M-22.5 -8 L-23.5 -18 H23.5 L22.5 -8Z" fill="#7A4FD8"/><rect x="-38" y="-4" width="76" height="9" rx="4.5" fill="#2B3A66"/></g></g></g>');
    later(function () { moveTo("gag", HATX + 46, GY + 2, 0, 500); SFX.boing(); }, 500);
    later(function () { moveTo("gag", HATX, GY + 2, 0, 500); SFX.boing(); }, 2300);
    later(function () { rm("gag"); var q = $("mhat"); if (q) q.style.visibility = ""; SFX.pop(); }, 2900);
  }
  function lampsOn(n) { for (var i = 0; i < 5; i++) { var l = $("lp" + i); if (l) l.innerHTML = i < n ? star5(12) : star5(9, "#F2A3AF", "#9E1F33"); } }
  function fireworks() { [[300, 120], [420, 170], [220, 160], [500, 130], [350, 200]].forEach(function (p, i) { later(function () { sparkle(p[0], p[1], true); SFX.pop(); SFX.chime(); }, i * 420); }); }
  function confetti7() { var h = '<g>'; for (var i = 0; i < 44; i++) h += '<rect class="cnf7" style="animation-delay:' + ((i * 0.37) % 1.6).toFixed(2) + 's" x="' + (40 + (i * 53) % 520) + '" y="-14" width="7" height="10" rx="2" fill="' + MC[i % 5] + '"/>'; add('<g id="cnf">' + h + "</g></g>"); later(function () { rm("cnf"); }, 4600); }
  SFX.achoo = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.7), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(400, t + 0.6); n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 1, 0.6); n.start(t); };
  SFX.cheer = function () { for (var i = 0; i < 12; i++) later(SFX.clap, i * 130 + (i % 3) * 30); };
