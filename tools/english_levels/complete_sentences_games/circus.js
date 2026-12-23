  /* ===================== The Frozen Circus: shared by the lesson and the games (needs herd.js, mirror.js and camp.js) =====================
     A complete sentence has two parts: who or what + what they do (or what they are like).
     Only "who": the performer is frozen. Only "what they do": the performer cannot be seen (a hat and two gloves do the trick). */
  var K19 = "#1E2A4A", P19 = { who: ["#F26B3A", "#9C3310", "#FFE7DA"], what: ["#14A0A0", "#0A5A5C", "#DDF5F3"] };
  var B19 = { lion: ["#F8B84A", "#8A4B0C", "#FFE3AE"], monkey: ["#A9714B", "#53301A", "#F3D2B0"], bear: ["#8B5E3C", "#43280F", "#E3C29B"], seal: ["#7D97BA", "#33476A", "#DCE6F2"], eleph: ["#A9BBD6", "#4A5B78", "#DCE5F2"], dog: ["#FFF4E2", "#4A3426", "#FFFFFF"], dog2: ["#D9A066", "#5A3410", "#FFF0DC"] };
  function s19(c, w) { return ' stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  // the red top hat: brim in the middle at (0, 0)
  function hat19(x, y, s, c) { c = c || ["#E5533D", "#8E2415"]; return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-15 0 L-18 -28 Q0 -34 18 -28 L15 0Z" fill="' + c[0] + '"' + s19(c[1]) + '/><path d="M-16 -9 H16 L15.500 -1 H-15.500Z" fill="#FFD84D"' + s19(c[1], 2) + '/><ellipse rx="27" ry="5.500" fill="' + c[0] + '"' + s19(c[1]) + "/></g>"; }
  // an arm from the shoulder; a: degrees (0 hangs down, 180 up); cl moves it
  function arm19(x, y, a, c, k, cl, end) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')"><g class="' + (cl || "") + '"><path d="M0 0 V27" stroke="' + k + '" stroke-width="15" stroke-linecap="round"/><path d="M0 0 V27" stroke="' + c + '" stroke-width="9.500" stroke-linecap="round"/>' + (end || "") + "</g></g>"; }
  function face19(o, y, k, mz) {
    var e = o.face === "sleep" ? '<path d="M-14 ' + y + " q5 5 10 0 M4 " + y + ' q5 5 10 0" fill="none"' + s19(K19, 3) + "/>" : '<g class="cblink">' + eye16(-9, y, 4) + eye16(9, y, 4) + "</g>";
    var my = y + 13, m = o.face === "o" ? '<ellipse cx="0" cy="' + (my + 4) + '" rx="6" ry="7" fill="#8E2415"' + s19(K19, 2.400) + "/>" : o.face === "sleep" ? '<path d="M-4 ' + (my + 3) + ' h8"' + s19(K19, 2.800) + "/>" : '<path d="M-9 ' + (my - 1) + " Q0 " + (my + 14) + " 9 " + (my - 1) + 'Z" fill="#8E2415"' + s19(K19, 2.400) + "/>";
    return (mz || "") + e + m;
  }
  // arms: o.arm "up", "wave", "out", "drum", "bar" (both hands hold a bar), or down; o.no: no arms
  function arms19(o, x, y, c, k) {
    var a = o.arm, L = a === "up" || a === "bar" ? 168 : a === "out" || a === "drum" ? 74 : 16, R = a === "up" || a === "wave" || a === "bar" ? -168 : a === "out" || a === "drum" ? -74 : -16, st = a === "drum" ? '<path d="M0 27 L0 52" stroke="#8A5A20" stroke-width="5" stroke-linecap="round"/><circle cy="54" r="5" fill="#FFF3DD" stroke="#8A5A20" stroke-width="2.500"/>' : "";
    if (a === "drum") { L = 34; R = -34; }
    return arm19(-x, y, L, c, k, a === "drum" ? "stk19" : a === "up" ? "wvv19" : "", st) + arm19(x, y, R, c, k, a === "drum" ? "stk19 b" : a === "up" || a === "wave" ? "wvv19 b" : "", st);
  }
  /* ---------- a performer, looking at us; feet at (0, 0), about 108 high ---------- */
  function perf19(w, o) {
    o = o || {}; var h;
    if (w === "bird" || w === "bird2") return '<g transform="translate(0 -40)">' + bird16({ v: w === "bird2" ? 1 : 0 }) + "</g>";
    if (o.hid) return hat19(0, -92, 1) + glov19(o);
    if (w === "Kim" || w === "Ben" || w === "Mia") return who17(w, o);
    if (w === "clown") {
      h = arms19(o, 17, -58, "#FFD84D", "#A8620A") + '<path d="M-14 -36 L-17 -5 H-3 L0 -26 L3 -5 H17 L14 -36Z" fill="#8C5BD9"' + s19("#4E2A94") + '/><path d="M-26 0 Q-26 -11 -12 -10 Q-3 -9 -3 0Z M26 0 Q26 -11 12 -10 Q3 -9 3 0Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M-19 -62 Q0 -72 19 -62 L21 -30 Q0 -22 -21 -30Z" fill="#FFD84D"' + s19("#A8620A") + '/><circle cy="-52" r="4" fill="#E5533D"/><circle cy="-39" r="4" fill="#2F6FD6"/><g fill="#F2558A"' + s19("#A81F52") + '><circle cx="-22" cy="-84" r="11"/><circle cx="-20" cy="-96" r="10"/><circle cx="22" cy="-84" r="11"/><circle cx="20" cy="-96" r="10"/></g><circle cy="-83" r="21" fill="#FFF3E6"' + s19(K19) + "/>" + face19(o, -87, K19) + '<circle cy="-80" r="6" fill="#E5533D"' + s19("#8E2415", 2.400) + '/><path d="M0 -122 L-11 -101 H11Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><circle cy="-123" r="5" fill="#FFD84D"' + s19("#A8620A", 2) + "/>";
      return h + (o.pie ? pieF19() : "");
    }
    var c = B19[w], C = c[0], K = c[1], L = c[2], st = s19(K), hd = -80;
    // tail, legs, body
    h = (w === "lion" ? '<path class="tl16" d="M16 -16 Q44 -14 40 -40" fill="none"' + s19(K, 9) + '/><path class="tl16" d="M16 -16 Q44 -14 40 -40" fill="none"' + s19(C, 4) + '/><circle cx="40" cy="-42" r="7" fill="#C8641B"' + s19(K, 2.500) + "/>" : w === "monkey" ? '<path class="tl16" d="M16 -14 Q48 -12 42 -36 Q36 -48 28 -38" fill="none"' + s19(K, 9) + '/><path class="tl16" d="M16 -14 Q48 -12 42 -36 Q36 -48 28 -38" fill="none"' + s19(C, 4) + "/>" : w.indexOf("dog") === 0 ? '<path class="tl16" d="M18 -18 Q38 -20 40 -38" fill="none"' + s19(K, 11) + '/><path class="tl16" d="M18 -18 Q38 -20 40 -38" fill="none"' + s19(C, 5) + "/>" : "");
    if (w === "seal") h += '<path d="M-4 -8 Q-30 -12 -34 2 Q-16 4 -2 -1 Q14 4 34 2 Q30 -12 4 -8Z" fill="' + C + '"' + st + "/>" + arms19(o, 19, -50, C, K) + '<path d="M-15 -66 Q-30 -30 -17 -6 Q0 2 17 -6 Q30 -30 15 -66Z" fill="' + C + '"' + st + '/><path d="M-9 -58 Q-18 -30 -9 -9 Q0 -5 9 -9 Q18 -30 9 -58Z" fill="' + L + '"/>';
    else h += arms19(o, 19, -54, C, K) + '<rect x="-18" y="-22" width="15" height="21" rx="7" fill="' + C + '"' + st + '/><rect x="3" y="-22" width="15" height="21" rx="7" fill="' + C + '"' + st + '/><path d="M-22 -3 Q-20 -10 -10 -9 Q-2 -8 -2 0 H-22Z M22 -3 Q20 -10 10 -9 Q2 -8 2 0 H22Z" fill="' + (w === "bear" ? K : C) + '"' + st + '/><path d="M-17 -64 Q-28 -38 -20 -14 Q0 -8 20 -14 Q28 -38 17 -64Z" fill="' + C + '"' + st + '/><path d="M-10 -56 Q-16 -36 -10 -18 Q0 -14 10 -18 Q16 -36 10 -56Z" fill="' + L + '"/>';
    // head
    if (w === "lion") h += '<g fill="#C8641B"' + s19(K) + ">" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var a = i * 36 * Math.PI / 180; return '<circle cx="' + (Math.sin(a) * 23).toFixed(1) + '" cy="' + (hd - Math.cos(a) * 22).toFixed(1) + '" r="10.500"/>'; }).join("") + '</g><circle cy="' + hd + '" r="24" fill="#C8641B"/><circle cy="' + hd + '" r="20" fill="' + C + '"' + st + "/>";
    else if (w === "monkey") h += '<circle cx="-22" cy="-82" r="9" fill="' + L + '"' + st + '/><circle cx="22" cy="-82" r="9" fill="' + L + '"' + st + '/><circle cy="' + hd + '" r="22" fill="' + C + '"' + st + '/><path d="M0 -92 Q18 -100 18 -80 Q18 -60 0 -60 Q-18 -60 -18 -80 Q-18 -100 0 -92Z" fill="' + L + '"/>';
    else if (w === "bear") h += '<circle cx="-17" cy="-98" r="9" fill="' + C + '"' + st + '/><circle cx="17" cy="-98" r="9" fill="' + C + '"' + st + '/><circle cy="' + hd + '" r="23" fill="' + C + '"' + st + "/>";
    else if (w === "seal") h += '<circle cy="' + hd + '" r="21" fill="' + C + '"' + st + "/>";
    else if (w === "eleph") h += '<path d="M-14 -96 Q-46 -108 -46 -80 Q-44 -56 -14 -66Z M14 -96 Q46 -108 46 -80 Q44 -56 14 -66Z" fill="#8FA4C4"' + st + '/><path d="M-19 -91 Q-38 -97 -38 -80 Q-36 -66 -18 -71Z M19 -91 Q38 -97 38 -80 Q36 -66 18 -71Z" fill="#FFC7D6"/><circle cy="' + hd + '" r="22" fill="' + C + '"' + st + "/>";
    else h += '<circle cy="' + hd + '" r="21" fill="' + C + '"' + st + '/><path d="M-16 -95 Q-34 -92 -30 -66 Q-20 -64 -17 -80Z M16 -95 Q34 -92 30 -66 Q20 -64 17 -80Z" fill="' + (w === "dog" ? "#4A3426" : "#A8703C") + '"' + st + "/>";
    var ns = '<path d="M-6 -80 Q0 -84 6 -80 Q4 -73 0 -73 Q-4 -73 -6 -80Z" fill="' + K19 + '"/>';
    if (w === "eleph") h += face19({ face: o.face === "sleep" ? "sleep" : o.face }, -86, K).replace(/<path d="M-9 [^>]*Z"[^>]*>|<ellipse cx="0"[^>]*>/, "") + trunk19(o, C, K);
    else h += face19(o, -86, K, w === "monkey" ? "" : '<ellipse cx="0" cy="-73" rx="13" ry="9" fill="' + L + '"/>').replace('<path d="M-9 -74', ns + '<path d="M-9 -74') + (o.face ? ns : "") + (w === "seal" ? '<path d="M-12 -74 L-25 -77 M-12 -71 L-25 -69 M12 -74 L25 -77 M12 -71 L25 -69"' + s19(K, 2.400) + "/>" : "");
    return h + (o.pie ? pieF19() : "");
  }
  function trunk19(o, C, K) {
    var d = o.trunk === "up" ? "M0 -76 Q2 -58 18 -60 Q36 -62 34 -88" : o.trunk === "out" ? "M0 -76 Q6 -62 26 -66 Q44 -70 58 -66" : "M0 -76 Q-2 -56 6 -48 Q14 -42 22 -50";
    return '<path class="' + (o.trunk ? "" : "trk19") + '" d="' + d + '" fill="none"' + s19(K, 17) + '/><path class="' + (o.trunk ? "" : "trk19") + '" d="' + d + '" fill="none"' + s19(C, 11) + "/>";
  }
  // two white gloves where the hands would be
  function glov19(o) {
    var a = o.arm, P = a === "up" || a === "bar" ? [[-25, -94], [25, -94]] : a === "wave" ? [[-28, -32], [25, -94]] : a === "out" ? [[-48, -52], [48, -52]] : a === "drum" ? [[-34, -32], [34, -32]] : [[-28, -30], [28, -30]];
    return P.map(function (p, i) { return '<g transform="translate(' + p[0] + " " + p[1] + ')"><g class="' + (a === "drum" ? "stk19" + (i ? " b" : "") : "") + '">' + (a === "drum" ? '<path d="M0 0 L' + (i ? -8 : 8) + ' 22" stroke="#8A5A20" stroke-width="5" stroke-linecap="round"/>' : "") + '<path d="M-7 4 Q-10 -8 -3 -9 Q0 -13 4 -9 Q10 -9 8 4 Q0 9 -7 4Z" fill="#fff"' + s19(K19, 2.600) + "/></g></g>"; }).join("");
  }
  /* ---------- props; the middle or the foot at (0, 0) ---------- */
  function pie19() { return '<path d="M-24 0 H24 L18 12 H-18Z" fill="#D9A066"' + s19("#7A4A1C") + '/><path d="M-24 0 Q-26 -12 -13 -11 Q-8 -20 2 -15 Q12 -20 16 -10 Q27 -10 24 0Z" fill="#fff"' + s19("#7E93B8") + '/><circle cy="-17" r="5.500" fill="#E5533D"' + s19("#8E2415", 2) + "/>"; }
  function pieF19() { return '<path d="M-20 -88 Q-24 -104 -8 -104 Q4 -110 14 -102 Q26 -98 21 -86 Q28 -72 14 -68 Q10 -56 2 -62 Q-8 -54 -13 -66 Q-28 -72 -20 -88Z" fill="#fff"' + s19("#7E93B8") + '/>' + eye16(-8, -88, 4) + eye16(8, -88, 4) + '<path d="M-7 -75 Q0 -66 7 -75" fill="none"' + s19("#E5533D", 3.400) + "/>"; }
  function ball19(r) { r = r || 20; return '<circle r="' + r + '" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M0 ' + -r + " Q" + r * 0.75 + " 0 0 " + r + " Q" + -r * 0.75 + " 0 0 " + -r + 'Z" fill="#FFD84D"' + s19("#1D3F8A", 2.500) + '/><circle cy="' + -r * 0.78 + '" r="' + r * 0.2 + '" fill="#E5533D"/>'; }
  function box19(w, h) { w = w || 74; h = h || 34; return '<path d="M' + -w / 2 + " 0 L" + -w * 0.4 + " " + -h + " H" + w * 0.4 + " L" + w / 2 + ' 0Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M' + -w * 0.16 + " 0 L" + -w * 0.13 + " " + -h + " H" + w * 0.13 + " L" + w * 0.16 + ' 0Z" fill="#FFD84D"/><ellipse cy="' + -h + '" rx="' + w * 0.42 + '" ry="7" fill="#FFF3DD"' + s19("#8E2415") + "/>"; }
  function drum19() { return '<path d="M-34 -30 V-4 Q0 12 34 -4 V-30Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M-33 -26 L-20 2 L-7 -22 L7 5 L20 -22 L33 -4" fill="none"' + s19("#FFD84D", 3.500) + '/><ellipse cy="-30" rx="34" ry="9" fill="#FFF3DD"' + s19("#1D3F8A") + "/>"; }
  // a bike that rolls to the right; the seat at (-8, -48), the wheels stand on y = 0
  function bike19() { function wh(x) { return '<g transform="translate(' + x + ' -19)"><g class="whl19"><circle r="18" fill="#fff"' + s19(K19, 5) + '/><path d="M-16 0 H16 M0 -16 V16"' + s19("#7E93B8", 2.500) + "/></g></g>"; } return wh(-32) + wh(34) + '<path d="M-32 -19 L-8 -44 L22 -44 L34 -19 M-8 -44 L4 -19 L22 -44 M-32 -19 H4 M22 -44 L20 -60 L36 -62" fill="none"' + s19("#E5533D", 6) + '/><path d="M-22 -48 H4"' + s19(K19, 8) + "/>"; }
  function bikeF19() { return '<path d="M20 -60 L36 -62"' + s19(K19, 8) + '/><circle cx="4" cy="-19" r="7" fill="#FFD84D"' + s19(K19) + "/>"; }
  function note19(x, y, c, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g class="nte19"><ellipse cx="-4" cy="8" rx="7" ry="5" fill="' + c + '"/><path d="M2 8 V-14 L14 -10 V-4" fill="none"' + s19(c, 4) + "/></g></g>"; }
  function mic19() { return '<path d="M0 0 V-62"' + s19(K19, 5) + '/><path d="M-13 0 H13"' + s19(K19, 6) + '/><circle cy="-68" r="9" fill="#AAB4C6"' + s19(K19) + "/>"; }
  function zz19(x, y) { return '<g class="nte19">' + tt9("Z", x, y, 20, "#1D3F8A", 800) + tt9("z", x + 17, y - 17, 17, "#1D3F8A", 800) + tt9("z", x + 30, y - 31, 13, "#1D3F8A", 800) + "</g>"; }
  function soup19(hot) { return '<path d="M-44 -34 H44 Q42 0 14 0 H-14 Q-42 0 -44 -34Z" fill="' + (hot === 0 ? "#C9D3E0" : "#2F6FD6") + '"' + s19(hot === 0 ? "#5B6B86" : "#1D3F8A") + '/><ellipse cy="-34" rx="44" ry="11" fill="' + (hot === 0 ? "#AAB4C6" : "#F5A623") + '"' + s19(hot === 0 ? "#5B6B86" : "#1D3F8A") + "/>" + (hot ? '<g class="stm19" fill="none"' + s19("#fff", 6) + '><path d="M-18 -52 q-8 -10 0 -19 t0 -19"/><path d="M4 -54 q-8 -10 0 -19 t0 -19"/><path d="M26 -52 q-8 -10 0 -19 t0 -19"/></g>' : ""); }
  function pool19(w) { w = w || 130; return '<path d="M' + -w / 2 + " -26 V-6 Q0 14 " + w / 2 + ' -6 V-26Z" fill="#F2558A"' + s19("#A81F52") + '/><ellipse cy="-26" rx="' + w / 2 + '" ry="12" fill="#6DC1F5"' + s19("#1D6FB0") + '/><path d="M' + -w * 0.3 + " -27 q8 -5 16 0 t16 0 M" + w * 0.08 + ' -24 q8 -5 16 0 t16 0" fill="none"' + s19("#fff", 3) + "/>"; }
  function cake19() { return '<path d="M-58 -34 V-2 Q0 14 58 -2 V-34Z" fill="#FFC9DA"' + s19("#A81F52") + '/><path d="M-36 -62 V-36 Q0 -24 36 -36 V-62Z" fill="#FFF3DD"' + s19("#A81F52") + '/><ellipse cy="-62" rx="36" ry="9" fill="#fff"' + s19("#A81F52") + '/><path d="M-58 -34 Q-48 -18 -38 -28 Q-28 -14 -18 -24 Q-8 -10 4 -23 Q16 -10 26 -25 Q38 -16 58 -34" fill="#fff"' + s19("#A81F52") + "/>" + [-18, 0, 18].map(function (x) { return '<path d="M' + x + ' -64 v-14"' + s19("#2F6FD6", 5) + '/><path class="fire18" d="M' + x + " -92 q7 8 0 13 q-7 -5 0 -13Z\" fill=\"#FFD84D\"" + s19("#D9540A", 2) + "/>"; }).join(""); }
  function balo19(n) { var C = [["#E5533D", "#8E2415"], ["#FFD84D", "#A8620A"], ["#5CC48A", "#1F7A4B"], ["#4FA3F0", "#1D4F8F"], ["#F2558A", "#A81F52"]]; return [[-34, -70], [0, -92], [34, -72], [-18, -44], [20, -44]].slice(0, n || 5).map(function (p, i) { return '<path d="M' + p[0] + " " + (p[1] + 20) + ' Q0 -10 0 0" fill="none"' + s19("#5B6B86", 2.500) + '/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="18" ry="22" fill="' + C[i][0] + '"' + s19(C[i][1]) + "/>"; }).join(""); }
  // clues
  function foot19(x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ')"><ellipse rx="19" ry="21" fill="#7A5A3A"/><circle cx="-12" cy="-21" r="5.500" fill="#7A5A3A"/><circle cy="-26" r="5.500" fill="#7A5A3A"/><circle cx="12" cy="-21" r="5.500" fill="#7A5A3A"/></g>'; }
  function peanut19(x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ')"><path d="M-20 0 Q-22 -12 -10 -11 Q0 -6 10 -11 Q22 -12 20 0 Q22 12 10 11 Q0 6 -10 11 Q-22 12 -20 0Z" fill="#E3B877"' + s19("#7A4A1C") + '/><path d="M-13 -4 v7 M-6 -4 v8 M7 -4 v8 M14 -4 v7"' + s19("#A8733A", 2.400) + "/></g>"; }
  function glass19() { return '<path d="M15 15 L38 38"' + s19("#5A3410", 12) + '/><path d="M15 15 L38 38"' + s19("#B5713A", 7) + '/><circle r="23" fill="#DFF5FF"' + s19(K19, 6) + '/><path d="M-12 -4 Q-9 -13 1 -14" fill="none"' + s19("#fff", 5) + "/>"; }
  /* ---------- one act: v says what they do. o.hid: only a hat and gloves; o.ice: frozen (no trick); o.stop: nothing moves ---------- */
  function act19(w, v, o) {
    o = o || {}; var q = { hid: o.hid, face: o.face }, h, m = function (c, x) { return '<g class="' + (o.stop ? "" : c) + '">' + x + "</g>"; };
    function P(a, f) { q.arm = a; if (f && !q.face) q.face = f; return perf19(w, q); }
    if (o.ice) return ice19(w, v === "pie" ? { pie0: 1 } : {});
    if (v === "jump") h = gAt(0, 0, 1, box19(66, 26)) + m("jmp19", gAt(0, -34, 0.9, P("up")));
    else if (v === "hop") h = m("jmp19", P("up"));
    else if (v === "pie") h = o.done ? gAt(0, 0, 1, perf19(w, { hid: o.hid, arm: "out", pie: !o.hid })) + (o.hid ? gAt(0, -72, 1, pie19()) : "") : P("out", "o") + m("pie19", gAt(34, -66, 1, pie19()));
    else if (v === "ball") h = P("wave") + gAt(25, -118, 1, m("spn19", ball19(17)));
    else if (v === "bike") h = m("rde19", bike19() + gAt(-8, -34, 0.86, P("out")) + bikeF19());
    else if (v === "drum") h = P("drum") + gAt(0, 6, 1, drum19());
    else if (v === "dance") h = note19(-50, -92, "#E5533D") + note19(48, -98, "#2F6FD6") + m("dnc19", P("up"));
    else if (v === "sleep") h = m("slp19", P("", "sleep")) + zz19(30, -98);
    else if (v === "sing") h = m("sng19", P("out", "o")) + gAt(34, 2, 1, mic19()) + note19(-46, -96, "#8C5BD9") + note19(56, -96, "#E5533D");
    else if (v === "swim") h = m("sng19", gAt(0, 8, 0.94, P("up"))) + gAt(0, 12, 1, pool19(120));
    else if (v === "wave") h = P("wave"); else if (v === "clap") h = P("up"); else if (v === "fly") h = m("fly19", gAt(0, -60, 1, perf19(w, q)));
    else h = P(o.arm || "");
    return h;
  }
  // a frozen performer: pale and blue, on an ice block, snow on the head, icicles
  function ice19(w, o) {
    o = o || {}; return '<path d="M-44 0 L-38 -112 Q-20 -124 4 -118 Q30 -124 40 -110 L46 0 Q0 8 -44 0Z" fill="#BFE6FA"' + s19("#3E8FC4") + '/><path d="M-32 -96 L-22 -104 M-33 -78 L-16 -98 M30 -20 L38 -30 M22 -10 L38 -46"' + s19("#fff", 4) + '/><g class="cold19"><g transform="translate(0 -4) scale(.92)">' + perf19(w, { arm: o.arm || "", face: "o", trunk: o.trunk }) + (o.pie0 ? gAt(30, -58, 0.9, pie19()) : "") + "</g></g>" + '<path d="M-41 -108 Q-34 -124 -16 -122 Q4 -130 20 -122 Q40 -124 43 -106 Q36 -100 32 -108 L26 -92 L20 -108 Q12 -102 6 -109 L-2 -96 L-8 -109 Q-18 -102 -22 -109 L-28 -90 L-34 -107Z" fill="#fff"' + s19("#3E8FC4", 2.600) + "/>";
  }
  // #id moves, #idb hops, #idi holds the drawing
  function pose19(id, x, y, s, h) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g id="' + id + 'b"><g id="' + id + 'i">' + h + "</g></g></g>"; }
  function setPose19(id, h) { var e = document.getElementById(id + "i"); if (e) e.innerHTML = h; }
  /* ---------- inside the big tent, 600 × 330; o.y: where the ring starts (default 236); o.up: high up, only cloth, poles and lights ---------- */
  function circus19(o) {
    o = o || {}; var y = o.up ? 330 : (o.y || 236), h = '<rect width="600" height="330" fill="#FFE9B8"/>', i;
    for (i = 0; i < 7; i++) h += '<path d="M300 -170 L' + (i * 100 - 50) + " 330 H" + (i * 100) + 'Z" fill="#F0705A"/>';
    h += '<path d="M0 0 H600 V34 Q575 58 550 34 Q525 58 500 34 Q475 58 450 34 Q425 58 400 34 Q375 58 350 34 Q325 58 300 34 Q275 58 250 34 Q225 58 200 34 Q175 58 150 34 Q125 58 100 34 Q75 58 50 34 Q25 58 0 34Z" fill="#C83A2A"' + s19("#8E2415") + "/>";
    for (i = 0; i < 12; i++) h += '<circle class="blb19' + (i % 2 ? " b" : "") + '" cx="' + (25 + i * 50) + '" cy="50" r="6" fill="#FFF3B0" stroke="#A8620A" stroke-width="2.500"/>';
    if (o.up) return h;
    h += '<rect y="' + (y - 34) + '" width="600" height="38" fill="#3F4C8C"/>'; for (i = 0; i < 20; i++) h += '<circle cx="' + (14 + i * 30) + '" cy="' + (y - 32 + (i % 2) * 5) + '" r="9" fill="' + ["#5A69B0", "#4C5AA0", "#6A79C0"][i % 3] + '"/>';
    return h + '<rect y="' + y + '" width="600" height="' + (330 - y) + '" fill="#F2D49B"/><path d="M0 ' + (y - 4) + " H600 V" + (y + 14) + ' H0Z" fill="#E5533D"' + s19("#8E2415") + '/><g fill="#FFD84D">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<circle cx="' + (30 + n * 60) + '" cy="' + (y + 5) + '" r="5"/>'; }).join("") + '</g><ellipse cx="300" cy="' + (y + 58) + '" rx="270" ry="32" fill="#F9E3B4"/>';
  }
  // the curtain: two halves #id0, #id1 (open19 pulls them away); x: middle, y: top, w × h
  function curt19(id, x, y, w, h) {
    function half(d) { var u = w / 2, p = '<path d="M0 0 H' + d * u + " V" + (h - 6); for (var i = 3; i >= 0; i--) p += " Q" + d * u * (i + 0.5) / 4 + " " + (h + 10) + " " + d * u * i / 4 + " " + (h - 6); return p + 'Z" fill="#C2325A"' + s19("#7A1638", 4) + "/>" + [1, 2, 3].map(function (i) { return '<path d="M' + d * u * i / 4 + " 6 Q" + d * (u * i / 4 + 5) + " " + h / 2 + " " + d * u * i / 4 + " " + (h - 10) + '"' + s19("#8E1F44", 4) + ' fill="none"/>'; }).join("") + '<path d="M' + d * 5 + " 0 V" + (h - 8) + '"' + s19("#FFD84D", 6) + "/>"; }
    return '<g transform="translate(' + x + " " + y + ')" style="--u:' + w / 2 + 'px"><g id="' + id + '0" class="cur19">' + half(-1) + '</g><g id="' + id + '1" class="cur19 r">' + half(1) + '</g><path d="M' + (-w / 2 - 14) + " -4 H" + (w / 2 + 14) + '"' + s19("#7A4A1C", 12) + '/><circle cx="' + (-w / 2 - 16) + '" cy="-4" r="9" fill="#FFD84D"' + s19("#7A4A1C") + '/><circle cx="' + (w / 2 + 16) + '" cy="-4" r="9" fill="#FFD84D"' + s19("#7A4A1C") + "/></g>";
  }
  function open19(id, on) { [0, 1].forEach(function (i) { var e = document.getElementById(id + i); if (e) e.classList.toggle("on", on !== false); }); }
  // the two halves of a sentence, joined like a puzzle; the middle of the pair at (x, y). a or b empty: a gap with a red ? (o.plain: no colours, so the look is no hint)
  function wid19(t, fs) { return t.length * fs * 0.54 + 30; }
  function half19(id, t, x, y, fs, k, side) {
    var w = Math.max(wid19(t, fs), 74), h = fs * 1.7, c = P19[k] || ["#8C5BC9", "#5A2A9E", "#fff"], X = -w / 2;
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + (side === "r" ? '<path d="M' + (X + 12) + " " + -h / 2 + " H" + (w / 2 - 12) + " Q" + w / 2 + " " + -h / 2 + " " + w / 2 + " " + (-h / 2 + 12) + " V" + (h / 2 - 12) + " Q" + w / 2 + " " + h / 2 + " " + (w / 2 - 12) + " " + h / 2 + " H" + X + " V8 A9 9 0 0 0 " + X + " -8 V" + -h / 2 + 'Z"' : side === "l" ? '<path d="M' + (X + 12) + " " + -h / 2 + " H" + w / 2 + " V-8 A9 9 0 0 1 " + w / 2 + " 8 V" + h / 2 + " H" + (X + 12) + " Q" + X + " " + h / 2 + " " + X + " " + (h / 2 - 12) + " V" + (-h / 2 + 12) + " Q" + X + " " + -h / 2 + " " + (X + 12) + " " + -h / 2 + 'Z"' : '<rect x="' + X + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="13"') + ' fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9(t, side === "l" ? 2 : 3, fs * 0.35, fs, t === "?" ? "#D6321E" : K19, 700) + "</g></g>";
  }
  function pair19(a, b, x, y, o) {
    o = o || {}; var fs = o.fs || 30, wa = Math.max(wid19(a || "?", fs), 74), wb = Math.max(wid19(b || "?", fs), 74), mx = o.w || 560; if (wa + wb > mx) { fs *= mx / (wa + wb); wa = Math.max(wid19(a || "?", fs), 74); wb = Math.max(wid19(b || "?", fs), 74); }
    var g = o.gap || 0, L = x - (wa + wb + g) / 2; return half19((o.id || "pr") + "a", a || "?", L + wa / 2, y, fs, o.plain ? "" : "who", "l") + half19((o.id || "pr") + "b", b || "?", L + wa + g + wb / 2, y, fs, o.plain ? "" : "what", "r");
  }
  // sneeze: a big wind to the left (d -1) or right
  function sneez19(x, y, d, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + d * (s || 1) + " " + (s || 1) + ')"><g class="snz19" fill="none"' + s19("#fff", 9) + '><path d="M0 -12 Q50 -30 100 -16 T190 -26"/><path d="M4 4 Q60 -8 120 6 T220 0"/><path d="M0 20 Q50 34 100 22 T180 34"/></g><g class="snz19" fill="none"' + s19("#6DB9EA", 3.500) + '><path d="M0 -12 Q50 -30 100 -16 T190 -26"/><path d="M4 4 Q60 -8 120 6 T220 0"/><path d="M0 20 Q50 34 100 22 T180 34"/></g></g>'; }
