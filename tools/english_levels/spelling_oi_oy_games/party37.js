  /* ---------- the party: a steel drum calypso on the beach. song_plain.mp3 (our own words and tune); 0.42 seconds a beat, 4 beats of intro, 8 beats a line. One girl sings; in the pause of every line the piglet calls oink ---------- */
  var BT37 = 0.42, OK37 = [6.5, 7.25, 14, 14.75, 22.5, 23.25, 30, 30.75, 38, 38.75, 43.5, 44.25, 45];
  function mine17() { return my37(); }
  function dn37(x, h, s, d, y) { return gAt(x, y || 316, s || 1, '<g class="dan37g" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>"); }
  function palm37() { return '<path d="M0 0 Q-10 -70 14 -140"' + s19("#5A3410", 20) + ' fill="none"/><path d="M0 0 Q-10 -70 14 -140"' + s19("#C98A45", 11) + ' fill="none"/>' + ["M14 -140 Q-30 -176 -66 -140 Q-24 -150 14 -140Z", "M14 -140 Q60 -178 92 -136 Q52 -150 14 -140Z", "M14 -140 Q-24 -136 -44 -92 Q-8 -118 14 -140Z", "M14 -140 Q50 -134 68 -90 Q34 -118 14 -140Z", "M14 -140 Q6 -186 44 -196 Q30 -164 14 -140Z"].map(function (d) { return '<path d="' + d + '" fill="#5DB85A"' + s19("#1F5E22", 4) + "/>"; }).join(""); }
  function beach37() { return R30(0, 0, 600, 330, 0, "#FFC98A") + '<circle cx="300" cy="150" r="62" fill="#FF8A5B"' + s19("#C2410C", 5) + '/><rect y="160" width="600" height="80" fill="#4AAEE8"/><path d="M0 160 H600"' + s19("#1D5F8A", 5) + '/><path d="M150 186 q14 -9 28 0 t28 0 M390 190 q14 -9 28 0 t28 0 M260 212 q14 -9 28 0 t28 0" fill="none"' + s19("#C6ECFF", 5) + '/><path d="M0 236 Q150 220 300 236 T600 232 V330 H0Z" fill="#F7DFA0"' + s19("#8A6420", 5) + "/>" + gAt(34, 256, 1, palm37()) + gAt(566, 256, 1, '<g transform="scale(-1 1)">' + palm37() + "</g>"); }
  function pans37() { return '<path d="M-30 -8 L-22 -50 M30 -8 L22 -50"' + s19("#3F4A63", 7) + '/><path d="M-46 -76 V-46 Q0 -28 46 -46 V-76Z" fill="#A9B6D3"' + s19("#3F4A63", 4) + '/><ellipse cy="-76" rx="46" ry="14" fill="#E1E8F5"' + s19("#3F4A63", 4) + '/><path d="M-24 -76 q8 -6 16 0 M6 -79 q9 -6 18 1 M-8 -69 q8 5 18 0" fill="none"' + s19("#5B6B86", 3) + "/>"; }
  function band37() { return bol37g(142, 262, 0.62) + gAt(142, 272, 0.8, pans37()) + dn37(458, mo37(), 0.6, 0.3, 262) + gAt(458, 272, 0.8, pans37()); }
  function pgs37(ok) { return ok ? '<g class="oik37g">' + pig37({ arm: "up", face: "o" }) + "</g>" : '<g class="dan37g">' + pig37({ arm: "up" }) + "</g>"; }
  function row37p(K) { return K.map(function (w, i) { return w ? gAt(300 + (i - (K.length - 1) / 2) * 128, 176, 1, '<g class="pop28">' + R30(-58, -72, 116, 116, 14, "#fff", "#5B6B86", 4) + gAt(0, 4, 0.72, th37g(w)) + wrd37(w, { fs: 30, bg: false }).h.replace(/^/, '<g transform="translate(0 26)">') + "</g></g>") : ""; }).join(""); }
  function all37(ok) { return beach37() + band37() + dn37(66, sailor37g({ arm: "up" }), 1, 0.1) + dn37(208, kid37g({ arm: "up" }), 1, 0.3) + gAt(304, 316, 1.25, pgs37(ok)) + dn37(414, mytoy37g(), 0.95, 0.2) + dn37(534, person17("Mia", { arm: "up" }), 1, 0.4); }
  function photo17(id) { return photo25(id, all37(0).replace(/dan37g|bobp34/g, ""), "", 520); }
  function vs37(k, z, ok) { // k: the line, z: the beat of the line
    var h = beach37(), sd = dn37(56, sailor37g({ arm: "up" }), 0.95, 0.1) + dn37(546, person17("Mia", { arm: "up" }), 0.95, 0.4), pg = gAt(k === 1 ? 236 : 304, 324, 0.74, pgs37(ok));
    if (k === 0) return h + gAt(45, 2, 0.85, row37p(["toy", "boy", "joy"].slice(0, z < 1.4 ? 1 : z < 2.9 ? 2 : 3).concat(["", ""]).slice(0, 3).map(function (w) { return w; }))) + sd + pg;
    if (k === 1) return h + gAt(300, 180, 1, row37({ w: "toy", x: 0, y: 0, s: 0.95, drop: z > 2.3 ? 0.35 : 0 }).h) + sd + pg;
    if (k === 2) return h + gAt(45, 2, 0.85, row37p(["coin", "point", "noise", "voice"].slice(0, z < 1.4 ? 1 : z < 2.9 ? 2 : z < 4.4 ? 3 : 4).concat(["", "", ""]).slice(0, 4))) + sd + pg;
    if (k === 3) return h + gAt(300, 180, 1, row37({ w: "coin", x: 0, y: 0, s: 0.95 }).h) + sd + pg;
    if (k === 4) return har37({ t: "night", on: 1, fog: [[80, 240, 1.3], [400, 296, 1.3]] }) + gAt(240, 266, 1.7, '<g class="bobp34">' + pigb37g(ok ? { face: "o", arm: "up" } : { face: "sad" }) + "</g>");
    return all37(ok);
  }
  function sgn37p(k) { var L = k === 0 ? [["Toy", "y"], ["and", ""], ["boy", "y"], ["and", ""], ["joy,", "y"], ["ahoy!", "y"]] : k === 1 ? [["At", ""], ["the", ""], ["end:", ""], ["o,", "y"], ["y!", "y"]] : k === 2 ? [["Coin", "i"], ["and", ""], ["point", "i"], ["and", ""], ["noise", "i"], ["and", ""], ["voice!", "i"]] : k === 3 ? [["Letters", ""], ["follow:", ""], ["o,", "i"], ["i!", "i"]] : k === 4 ? [["Little", ""], ["piglet", ""], ["in", ""], ["the", ""], ["fog…", ""]] : [["Welcome", ""], ["home!", ""]]; return line30(L, 300, 36, 34, 594).h; }
  function song37(done) {
    run++; var my = run, open = false, cur = ""; gtitle.innerHTML = "<b>🥁 The steel drum party</b><span>沙滩钢鼓派对</span>"; D30.y = K37.y; D30.i = K37.i;
    world('<g class="tapc" id="swt"><g id="bg">' + all37(0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🥁 <b>Sing, dance and call: Oink!</b><small>一起唱，一起跳！小猪叫的时候，你也一起喊！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = b < -0.2 ? -1 : Math.min(5, Math.floor((b + 0.2) / 8)), z = b - q * 8, n = OK37.filter(function (x) { return b >= x - 0.08; }).length, ok = n && b < OK37[n - 1] + 0.6 ? n : 0, p = q === 0 ? (z < 1.4 ? 0 : z < 2.9 ? 1 : 2) : q === 2 ? (z < 1.4 ? 0 : z < 2.9 ? 1 : z < 4.4 ? 2 : 3) : q === 1 && z > 2.3 ? 1 : 0, key = q + "-" + ok + "-" + p; if (key === cur) return; var nl = cur.split("-")[0] !== String(q); cur = key;
      if (q < 0) { in28("sgn", line30([["🥁 1, 2, 3, 4!", ""]], 300, 36, 34).h); in28("bg", all37(0)); return; }
      in28("bg", vs37(q, z, ok)); in28("sgn", ok ? '<g class="pop28">' + line30([["Oink!", ""]], 300, 36, 40, 594).h + "</g>" : sgn37p(q)); if (nl && q === 5) confetti(60);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT37 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("bg", all37(0)); note("🥁 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { beepX(784, 0, 0.18, "sine"); beepX(1568, 0.02, 0.12, "sine"); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (m) { my17 = m; end37(function () { __lefTest.startGame(4, 0); }); };
