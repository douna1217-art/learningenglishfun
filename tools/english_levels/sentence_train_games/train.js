  /* ===================== The Sentence Train: shared by the lesson and the games =====================
     A train faces LEFT (the first half of the sentence comes first). Wheels stand on y = TY.
     engine = a part that can stand alone (face, chimney, runs by itself). wagon = a because/when/if part (no chimney, sleepy, can not go).
     tr9(id, kind, cx, text, pic, o)  kind "E" | "W";  o.c colour 0-4 (engines), o.w width (default 214), o.s scale, o.deco extra drawing on the roof
     Move a car: tgo(id, dx, ms) from its own place; state classes on the car: "go" (wheels turn, smoke), "stuck" (wobbles), "asl" (asleep). */
  var TY = 284, TC9 = [["#E5533D", "#A32A18", "#FF8A73"], ["#2F86D6", "#1D5C9A", "#7DBDF2"], ["#2FB36B", "#16733F", "#7FDDA6"], ["#7A4FD8", "#4B2C9A", "#B49AF0"], ["#F0A000", "#A86A00", "#FFD36B"]];
  function tt9(t, x, y, fs, c, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="' + (w || 700) + '" fill="' + (c || "#1E2A4A") + '" style="font-family:Fredoka,sans-serif">' + t + "</text>"; }
  function tlen9(t) { return t.replace(/<[^>]+>/g, "").length; }
  function whl9(x, r, c) { return '<g transform="translate(' + x + " " + (TY - r) + ')"><g class="whl"><circle r="' + r + '" fill="#2B3A66" stroke="#1E2A4A" stroke-width="3"/><circle r="' + (r * 0.55).toFixed(1) + '" fill="' + c + '"/><path d="M0 ' + -r * 0.8 + " V" + r * 0.8 + " M" + -r * 0.8 + " 0 H" + r * 0.8 + '" stroke="#fff" stroke-width="2.5"/></g></g>'; }
  function tr9(id, kind, cx, text, pic, o) {
    o = o || {}; var w = o.w || 214, L = cx - w / 2, C = TC9[o.c || 0], E = kind === "E", h = "", fs = Math.min(21, (w - 20) / (tlen9(text || "") * 0.53 || 1)), px = E ? cx + (o.fl ? -21 : 21) : cx, ps = o.ps || (E ? 0.8 : 0.82);
    if (E) {
      // o.fl: the engine looks to the RIGHT, for a wagon that comes first in the sentence: the engine is still in front and pulls. o.fl = 2: it turns around as we watch
      if (o.fl) h += '<g transform="translate(' + 2 * cx + ' 0) scale(-1 1)"><g class="' + (o.fl > 1 ? "trn9" : "") + '">';
      h += '<g class="smk"><circle cx="' + (L + 25) + '" cy="96" r="9" fill="#fff" stroke="#8FA3C0" stroke-width="2"/><circle cx="' + (L + 34) + '" cy="82" r="12" fill="#fff" stroke="#8FA3C0" stroke-width="2"/></g>';
      h += '<path d="M' + (L + 15) + " 142 V114 H" + (L + 9) + " V104 H" + (L + 41) + " V114 H" + (L + 35) + ' V142Z" fill="' + C[1] + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/>';
      h += '<rect x="' + L + '" y="134" width="' + w + '" height="124" rx="18" fill="' + C[0] + '" stroke="#1E2A4A" stroke-width="3.5"/><rect x="' + (L + 6) + '" y="140" width="' + (w - 12) + '" height="9" rx="4.5" fill="' + C[2] + '"/>';
      // the face
      h += '<g class="tfc"><circle cx="' + (L + 15) + '" cy="172" r="7.5" fill="#fff" stroke="#1E2A4A" stroke-width="2"/><circle cx="' + (L + 33) + '" cy="172" r="7.5" fill="#fff" stroke="#1E2A4A" stroke-width="2"/><circle cx="' + (L + 13) + '" cy="173" r="3.4" fill="#1E2A4A"/><circle cx="' + (L + 31) + '" cy="173" r="3.4" fill="#1E2A4A"/><circle cx="' + (L + 23) + '" cy="185" r="6" fill="#FFD84D" stroke="#1E2A4A" stroke-width="2"/><path d="M' + (L + 13) + ' 197 q10 10 20 0" stroke="#1E2A4A" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
      h += '<path d="M' + (L + 2) + " 258 L" + (L - 13) + " 278 H" + (L + 26) + ' V258Z" fill="' + C[1] + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/>' + (o.fl ? "</g></g>" : "");
    } else {
      // a wagon is much smaller than an engine: it needs one. The words keep their size. o.shr: it starts as big as an engine and shrinks
      var bw = w * 0.6, B = cx - bw / 2;
      h += '<path d="M' + (L + 8) + " 262 H" + (L + w - 8) + '" stroke="#1E2A4A" stroke-width="6" stroke-linecap="round"/><g class="' + (o.shr ? "shr9" + (o.shr > 1 ? " late9" : "") : "") + '"><path d="M' + (B + 2) + " 178 H" + (B + bw - 2) + " L" + (B + bw - 7) + " 258 H" + (B + 7) + 'Z" fill="#E8B878" stroke="#8A5A20" stroke-width="3.5"/><path d="M' + (B + 4) + " 196 H" + (B + bw - 4) + " M" + (B + 5) + " 213 H" + (B + bw - 5) + '" stroke="#C99A4B" stroke-width="2.5"/><rect x="' + (B - 2) + '" y="171" width="' + (bw + 4) + '" height="10" rx="5" fill="#C98F4B" stroke="#8A5A20" stroke-width="3"/>' + (pic ? '<g class="tpc">' + pic9(id + "p", cx, 220, o.ps || 0.52, pic) + "</g>" : "") + "</g>";
    }
    if (pic && E) h += '<g class="tpc">' + pic9(id + "p", px, 214, ps, pic) + "</g>";
    h += '<g class="tbd">' + (text ? '<rect x="' + (L + 5) + '" y="230" width="' + (w - 10) + '" height="31" rx="8" fill="#FFF9E6" stroke="' + (E ? "#1E2A4A" : "#8A5A20") + '" stroke-width="3"/>' + tt9(text, cx, 245.5 + fs * 0.35, fs.toFixed(1), 0, 600) : "") + "</g>";
    var a = o.w && o.w < 150 ? [0.25, 0.75] : [0.17, 0.4, 0.63, 0.86]; if (!E) a = [0.29, 0.71];
    a.forEach(function (k) { h += whl9(L + w * k, E ? 14 : 11, E ? C[2] : "#E8B878"); });
    if (o.deco) h += '<g class="tdc" transform="translate(' + (cx + 21) + ' 134)">' + o.deco + "</g>";
    return '<g id="' + id + '" class="tmv" data-kind="' + kind + (o.fl ? '" data-fl="1' : "") + '" style="transform:translate(0px,0px)' + (o.s ? " scale(" + o.s + ")" : "") + '"><g class="tcar">' + h + "</g></g>";
  }
  // the hook between two cars; with a word it is a little sign on the hook
  function hook9(id, x, w) { return '<g id="' + id + '" class="tmv" style="transform:translate(0px,0px)"><path d="M' + (x - 30) + " 262 H" + (x + 30) + '" stroke="#1E2A4A" stroke-width="7" stroke-linecap="round"/><circle cx="' + (x - 22) + '" cy="262" r="6" fill="#C9D2DE" stroke="#1E2A4A" stroke-width="2.5"/><circle cx="' + (x + 22) + '" cy="262" r="6" fill="#C9D2DE" stroke="#1E2A4A" stroke-width="2.5"/>' + (w ? '<g class="pop"><path d="M' + x + ' 262 V236" stroke="#1E2A4A" stroke-width="5"/><rect x="' + (x - w.length * 7 - 12) + '" y="203" width="' + (w.length * 14 + 24) + '" height="36" rx="11" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3.5"/>' + tt9(w, x, 228.5, 23, "#1E2A4A", 800) + "</g>" : "") + "</g>"; }
  function tel9(id) { return document.getElementById(id); }
  // slide a car (or a hook) away from its own place, dx pixels; the wheels turn while it moves
  function tgo(id, dx, ms, dy) { var e = tel9(id); if (!e) return; e.style.transition = "transform " + ms + "ms cubic-bezier(.45,.05,.4,1)"; e.style.transform = "translate(" + dx + "px," + (dy || 0) + "px)"; e.classList.add("go"); setTimeout(function () { e.classList.remove("go"); }, ms); }
  function tset(id, c, on) { var e = tel9(id); if (e) e.classList.toggle(c, on !== false); }
  /* the land: sky, hills, grass and the track (y = TY). o.night, o.snow, o.gap */
  function land9(o) {
    o = o || {}; var h = '<rect id="sky" width="600" height="330" fill="' + (o.night ? "#26346B" : "#CDEBFF") + '"/>', i;
    if (o.night) for (i = 0; i < 14; i++) h += '<circle cx="' + (20 + i * 43) + '" cy="' + (18 + (i * 37) % 70) + '" r="2.4" fill="#FFE68A"/>';
    else h += '<g fill="#fff"><g transform="translate(74 40)"><ellipse rx="34" ry="13"/><circle cx="-12" cy="-10" r="13"/><circle cx="10" cy="-13" r="16"/></g><g transform="translate(520 34) scale(.85)"><ellipse rx="34" ry="13"/><circle cx="-12" cy="-10" r="13"/><circle cx="10" cy="-13" r="16"/></g></g>';
    h += '<path d="M0 214 Q90 128 190 204 Q290 118 400 200 Q500 134 600 206 V330 H0Z" fill="' + (o.snow ? "#E8F1FA" : "#A8DE8E") + '"/><path d="M0 244 Q150 204 310 238 Q460 208 600 240 V330 H0Z" fill="' + (o.snow ? "#fff" : "#7CCB6B") + '"/>';
    return h + (o.notrack ? "" : track9(-10, 610));
  }
  function track9(a, b) { var h = "", x; for (x = a; x < b; x += 26) h += '<rect x="' + x + '" y="' + (TY + 3) + '" width="13" height="11" rx="2" fill="#A86F36" stroke="#8A5A20" stroke-width="1.5"/>'; return "<g>" + h + '<path d="M' + a + " " + (TY + 2) + " H" + b + '" stroke="#5B6B86" stroke-width="5"/></g>'; }
  // a station with its name; k: "simple" one engine, "compound" two engines, "complex" engine + wagon
  var KC9 = { simple: ["#2F86D6", "#DCE9FF", "Simple", "简单句"], compound: ["#C23A6B", "#FFE0EA", "Compound", "并列句"], complex: ["#0E7C86", "#D6F3F5", "Complex", "复合句"] };
  function mini9(k, x, y, s, fl) { function en(a, c) { return '<g transform="translate(' + a + ' 0)"><path d="M-10 -20 v-8 h6 v8Z" fill="' + TC9[c][1] + '"/><rect x="-14" y="-20" width="28" height="16" rx="4" fill="' + TC9[c][0] + '" stroke="#1E2A4A" stroke-width="2"/><circle cx="-7" cy="-3" r="4" fill="#1E2A4A"/><circle cx="7" cy="-3" r="4" fill="#1E2A4A"/></g>'; } function wa(a) { return '<g transform="translate(' + a + ' 0)"><path d="M-14 -5 H-8" stroke="#1E2A4A" stroke-width="3"/><rect x="-9" y="-13" width="18" height="10" rx="2" fill="#E8B878" stroke="#8A5A20" stroke-width="2"/><circle cx="-5" cy="-2.5" r="3" fill="#1E2A4A"/><circle cx="5" cy="-2.5" r="3" fill="#1E2A4A"/></g>'; } var hk = '<path d="M-5 -8 h10" stroke="#1E2A4A" stroke-width="3"/>'; return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + (fl ? '<g transform="scale(-1 1)">' + hk + en(-19, 1) + wa(18) + "</g>" : k === "simple" ? en(0, 1) : k === "compound" ? hk + en(-19, 0) + en(19, 2) : hk + en(-19, 1) + wa(18)) + "</g>"; }
  function stat9(id, k, x, y, s) { var K = KC9[k]; return '<g id="' + id + '" data-k="' + k + '" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g><rect x="-62" y="-58" width="124" height="58" rx="4" fill="' + K[1] + '" stroke="' + K[0] + '" stroke-width="3.5"/><path d="M-74 -56 L0 -92 L74 -56Z" fill="' + K[0] + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/>' + tt9(K[2], 0, -37, 21, K[0], 800) + mini9(k, 0, -4, 0.98) + "</g></g>"; }
  // Mo in the driver's cap (feet at 0,0)
  function cap9t(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-17 0 Q-18 -18 0 -19 Q18 -18 17 0Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="2.5"/><path d="M-20 1 Q-2 -7 18 0 L15 5 Q-2 -1 -22 6Z" fill="#1D3F86"/><circle cy="-10" r="4" fill="#FFD84D"/></g>'; }
  // the whistle rope the child pulls (id for tapping)
  function rope9(id, x) { return '<g id="' + id + '" class="rope9"><path d="M' + x + ' 0 V60" stroke="#8A5A20" stroke-width="5"/><g transform="translate(' + x + ' 60)"><path d="M-9 0 H9 L17 26 Q0 36 -17 26Z" fill="#FFD84D" stroke="#A86A00" stroke-width="3" stroke-linejoin="round"/><circle cy="33" r="5" fill="#A86A00"/></g></g>'; }
  function mudpit9(x) { return '<path d="M' + (x - 74) + ' 292 q74 -30 148 0 q-10 26 -74 26 q-64 0 -74 -26Z" fill="#7A4A1A" stroke="#5B3512" stroke-width="3"/><g fill="#A8703A"><circle class="flt" cx="' + (x - 26) + '" cy="296" r="6"/><circle class="flt" style="animation-delay:.6s" cx="' + (x + 24) + '" cy="300" r="8"/></g>'; }
  function hay9(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-46 0 Q-44 -50 0 -52 Q44 -50 46 0Z" fill="#F2C84B" stroke="#B88A12" stroke-width="3"/><path d="M-30 -8 l12 -22 M-8 -6 l4 -30 M14 -8 l-2 -26 M32 -8 l-10 -22 M-20 -36 l10 -8 M10 -40 l12 6" stroke="#B88A12" stroke-width="3" stroke-linecap="round"/></g>'; }
