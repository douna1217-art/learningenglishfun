  /* ---------- the party: a big band swing in the castle. song_plain.mp3 (our own words and tune); 0.42 seconds a beat, 4 beats of intro, 8 beats a line. When d is named the band is silent for one beat and d snaps ---------- */
  var BT36 = 0.42;
  function mine17() { return my36(); }
  function dn36(x, h, s, d, y) { return gAt(x, y || 314, s || 1, '<g class="swg36g" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>"); }
  function ball36g() { // the ballroom: gold and deep red, the band on steps
    var h = R30(0, 0, 600, 330, 0, "#7A1F4B"), i; for (i = 0; i < 7; i++) h += '<path d="M' + (i * 100 - 50) + " 0 Q" + i * 100 + " 60 " + (i * 100 + 50) + ' 0Z" fill="#C7306E"' + s19("#4A0F2C", 4) + "/>"; for (i = 0; i < 7; i++) h += '<circle class="lit36g" style="animation-delay:-' + i % 2 * 0.42 + 's" cx="' + i * 100 + '" cy="72" r="8" fill="#FFD84D"' + s19("#4A0F2C", 3) + "/>";
    return h + R30(60, 168, 480, 42, 6, "#C98A45", "#5A3410", 5) + R30(20, 206, 560, 46, 6, "#D98A45", "#5A3410", 5) + '<rect y="248" width="600" height="82" fill="#F2C14E"/><path d="M0 248 H600"' + s19("#8A5A08", 5) + "/>" + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M' + (i * 110 - 10) + ' 290 l50 -24 l50 24 l-50 24Z" fill="#F7D98A"' + s19("#C99A1E", 3) + "/>"; }).join("");
  }
  function band36g() { return gAt(120, 208, 0.62, '<g class="swg36g">' + knight36() + "</g>") + gAt(172, 210, 0.7, bass33()) + gAt(300, 208, 0.74, '<g class="swg36g">' + judge36({ up: 1 }) + "</g>") + gAt(440, 208, 0.86, '<g class="swg36g">' + cook36({}) + "</g>") + gAt(494, 150, 0.62, horn33()) + gAt(376, 140, 0.8, parrot36()); }
  function d36s(sn, s) { return sn ? gAt(0, 0, s, d36({ arm: "up", badge: 1 })) + '<g class="pop28">' + [-52, 53].map(function (x) { return gAt(x * s, -106 * s, 1, '<path d="M-16 -8 L-28 -18 M0 -16 V-32 M16 -8 L28 -18"' + s19("#FFE45C", 6) + "/>"); }).join("") + "</g>" : '<g class="swg36g">' + gAt(0, 0, s, d36({ badge: 1 })) + "</g>"; }
  function row36(K) { return K.map(function (w, i) { return gAt(300 + (i - (K.length - 1) / 2) * 176, 0, 1, w); }).join(""); }
  function big36s(w) { return '<g class="hop36g">' + (w === "badge" ? gAt(0, 128, 1.05, badge36()) : w === "bridge" ? gAt(0, 172, 0.62, bridge36(0)) : w === "fudge" ? gAt(0, 172, 1.15, fudge36()) : w === "cage" ? gAt(0, 186, 0.86, cage36()) : w === "page" ? gAt(0, 176, 0.76, page36()) : gAt(0, 178, 0.64, stage36())) + "</g>"; }
  function all36() { return ball36g() + band36g() + dn36(110, queen36({ arm: "up" }), 0.92, 0.1) + dn36(186, side21(my36().s, {}), 0.95, 0.3) + gAt(306, 316, 1, d36s(0, 1.12)) + dn36(406, dragon36({ arm: "up" }), 1.25, 0.2) + dn36(508, e36({ cast: 1 }), 1.05, 0.4); }
  function photo17(id) { return photo25(id, all36().replace(/swg36g|lit36g|hop36g/g, ""), "", 520); }
  // sn: this beat is the snap; z: beat of the line
  function vs36(k, z, sn) {
    var h = ball36g(), sd = dn36(66, queen36({ arm: "up" }), 0.92, 0.1) + dn36(536, dragon36({ arm: "up" }), 1.25, 0.2);
    if (k === 0) return h + band36g() + sd + gAt(300, 316, 1, d36s(sn, 1.2)) + dn36(178, vow36("a", 0, { sing: 1 }), 0.96, 0.1) + dn36(424, e36({}), 1.02, 0.3);
    if (k === 1) return h + row36(["badge", "bridge", "fudge"].slice(0, z < 1.6 ? 1 : z < 3.6 ? 2 : 3).concat(["", ""]).slice(0, 3).map(function (w) { return w ? big36s(w) : ""; })) + sd + dn36(300, d36({ arm: "up", badge: 1 }), 1, 0) + dn36(168, side21(my36().s, {}), 0.95, 0.3) + dn36(420, vow36("i", 0, { sing: 1 }), 1, 0.2);
    if (k === 2) return h + band36g() + sd + dn36(196, vow36("a", 1, { sing: 1 }), 0.86, 0.1) + dn36(300, g36(), 1.1, 0.2) + dn36(414, e36({ cast: 1 }), 1.12, 0.3);
    if (k === 3) return h + row36(["cage", "page", "stage"].slice(0, z < 1.6 ? 1 : z < 3.6 ? 2 : 3).concat(["", ""]).slice(0, 3).map(function (w) { return w ? big36s(w) : ""; })) + sd + dn36(300, e36({ cast: 1 }), 1.05, 0) + dn36(168, side21(my36().s, {}), 0.95, 0.3) + dn36(420, g36(), 1.1, 0.2);
    if (k === 4) return h + band36g() + sd + gAt(300, 316, 1, z > 5.6 && !sn ? gAt(0, 0, 1.3, d36({ arm: "stop", badge: 1 })) : d36s(sn, 1.3)) + dn36(436, e36({ cast: z < 6 }), 1, 0.3) + dn36(164, side21(my36().s, {}), 0.95, 0.2);
    return all36();
  }
  function sgn36(k) { var C = [["Short", "a"], ["vowel?", "a"], ["d,", "s"], ["g,", "p"], ["e!", "p"]], L = k === 0 ? C : k === 1 ? "Badge and bridge and fudge for me!" : k === 2 ? [["Long", "b"], ["vowel?", "b"], ["g,", "p"], ["e!", "p"]] : k === 3 ? "Cage and page and stage: that's three!" : k === 4 ? [["Stop", ""], ["the", ""], ["magic,", ""], ["silent", ""], ["d!", "s"]] : "🎷 Swing! 🎺"; if (typeof L === "string") L = L.split(" ").map(function (t) { return [t, /^(Badge|bridge|fudge)$/.test(t) ? "a" : /^(Cage|page|stage:)$/.test(t) ? "b" : ""]; }); return line30(L, 300, 36, 33, 594).h; }
  function song36(done) {
    run++; var my = run, open = false, cur = ""; gtitle.innerHTML = "<b>🎷 The castle swing</b><span>城堡摇摆舞会</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + all36() + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎷 <b>Sing, dance and snap your fingers!</b><small>一起唱，一起跳！点一点，跟着打响指！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = b < -0.2 ? -1 : Math.min(5, Math.floor((b + 0.2) / 8)), z = b - q * 8, sn = (q === 0 && z > 4.35 && z < 5.2) || (q === 4 && z > 6.35 && z < 7.4) ? 1 : 0, p = q === 1 || q === 3 ? (z < 1.5 ? 0 : z < 3.5 ? 1 : 2) : q === 4 && z > 5.6 ? 1 : 0, key = q + "-" + sn + "-" + p; if (key === cur) return; var nl = cur.split("-")[0] !== String(q); cur = key;
      if (q < 0) { in28("sgn", line30([["🎺 1, 2, 3, 4!", ""]], 300, 36, 34).h); in28("bg", all36()); return; }
      in28("bg", vs36(q, z, sn)); if (nl) in28("sgn", sgn36(q)); if (nl && q === 5) confetti(60);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT36 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); note("🎷 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.snap36(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (m) { my17 = m; end36(function () { __lefTest.startGame(4, 0); }); };
