  var pic9 = (function () {
  var F = "font-family:Fredoka,sans-serif";
  function back6(it) {
    var bg = it.bg || "park", h = "";
    if (bg === "room") h = '<rect x="-100" y="-112" width="200" height="134" fill="#FFE9D6"/><rect x="-100" y="0" width="200" height="24" fill="#D9A066"/><rect x="-86" y="-88" width="36" height="32" fill="#CFEFFF" stroke="#fff" stroke-width="4"/>';
    else if (bg === "pool") h = '<rect x="-100" y="-112" width="200" height="134" fill="#DCEFFF"/><circle cx="72" cy="-86" r="12" fill="#FFD84D"/>';
    else h = '<rect x="-100" y="-112" width="200" height="134" fill="' + (it.prop === "rain" ? "#C3D3E6" : "#CFEFFF") + '"/>' + (it.prop === "rain" ? '<ellipse cx="-30" cy="-98" rx="40" ry="13" fill="#8A97AD"/><ellipse cx="36" cy="-98" rx="44" ry="14" fill="#8A97AD"/>' : '<circle cx="76" cy="-90" r="11" fill="#FFD84D"/>') + '<path d="M-100 -4 Q-40 -16 20 -5 T100 -8 V24 H-100Z" fill="#8FD07A"/>';
    if (it.prop === "school") h += gAt(60, 2, 0.95, school6());
    if (it.prop === "slide") h += gAt(52, 2, 1, slide6());
    return h;
  }
  function mud6() { return '<g fill="#7A4A1A"><circle cx="-16" cy="-24" r="6"/><circle cx="2" cy="-18" r="7"/><circle cx="12" cy="-29" r="5"/><circle cx="30" cy="-38" r="4.5"/><circle cx="18" cy="-5" r="4"/></g>'; }
  function star5(r, c, e) { var p = ""; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; p += (i ? "L" : "M") + (Math.cos(a) * q).toFixed(1) + " " + (Math.sin(a) * q).toFixed(1); } return '<path d="' + p + 'Z" fill="' + (c || "#FFD84D") + '" stroke="' + (e || "#C99A00") + '" stroke-width="2" stroke-linejoin="round"/>'; }
  function frog(x, y, s, hat) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-14" rx="22" ry="15" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><ellipse cx="-14" cy="-2" rx="9" ry="4" fill="#3FA867"/><ellipse cx="14" cy="-2" rx="9" ry="4" fill="#3FA867"/><circle cx="-10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="-10" cy="-31" r="4" fill="#fff"/><circle cx="10" cy="-31" r="4" fill="#fff"/><circle cx="-9" cy="-31" r="2" fill="#1E2A4A"/><circle cx="11" cy="-31" r="2" fill="#1E2A4A"/><path d="M-8 -14 q8 6 16 0" stroke="#1E2A4A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    (hat ? '<g transform="translate(0 -40)"><ellipse cx="0" cy="0" rx="20" ry="5" fill="#E5533D"/><path d="M-11 0 q0 -20 11 -20 q11 0 11 20Z" fill="#E5533D"/><rect x="-11" y="-6" width="22" height="4" fill="#FFD84D"/></g>' : "") + "</g>"; }
  /* ===================== Level 6 pictures ===================== */
  var MIA = { girl: 1, shirt: "#7A4FD8", hair: "#2B1B0E" }, BEN = { shirt: "#2F6FD6", hair: "#2B1B0E", pants: "#3E5C99" };
  var KID6 = { Kim: KIM, Mia: MIA, Ben: BEN };
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  function txt(x, y, fs, col, t, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" font-size="' + fs + '" font-weight="700" fill="' + col + '" ' + F + ">" + t + "</text>"; }
  function sleepCat() { return '<ellipse cx="0" cy="-13" rx="27" ry="14" fill="#F4A340"/><path d="M24 -10 Q34 4 4 -1" stroke="#E08A2E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-32 -22 L-30 -38 L-20 -30Z M-14 -31 L-6 -39 L-5 -24Z" fill="#E08A2E"/><circle cx="-19" cy="-18" r="14" fill="#F9B75E"/><path d="M-28 -18 q3 3 6 0 M-17 -18 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-20 -13 l-2 3 h4Z" fill="#E5533D"/>'; }
  function apple6() { return '<circle cy="-12" r="12" fill="#E5533D"/><path d="M0 -22 q2 -7 6 -7" stroke="#5B3A1E" stroke-width="2.5" fill="none"/><ellipse cx="7" cy="-26" rx="5" ry="2.5" fill="#4FBF7A"/>'; }
  function cake6() { return '<rect x="-34" y="-5" width="68" height="6" rx="3" fill="#8FA3C0"/><rect x="-30" y="-36" width="60" height="31" rx="5" fill="#F7B6C8"/><rect x="-21" y="-62" width="42" height="26" rx="5" fill="#FF8FB1"/><path d="M-30 -27 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="-2.5" y="-76" width="5" height="14" fill="#4FA3E8"/><path d="M0 -86 q5 6 0 10 q-5 -4 0 -10Z" fill="#FFB020"/>'; }
  function kite6(hx, hy, x, y, c, d) { return '<path d="M' + hx + " " + hy + " Q" + (hx + 16) + " " + ((hy + y) / 2 + 14) + " " + x + " " + (y + 20) + '" stroke="#5B6B86" stroke-width="1.8" fill="none"/><path d="M' + x + " " + (y - 20) + " l16 18 -16 22 -16 -22Z" + '" fill="' + (c || "#E5533D") + '" stroke="' + (d || "#A32A18") + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + x + " " + (y - 20) + " v40 M" + (x - 16) + " " + (y - 2) + ' h32" stroke="' + (d || "#A32A18") + '" stroke-width="1.8"/>'; }
  function school6() { return '<rect x="-30" y="-52" width="60" height="52" fill="#FFE7B0" stroke="#C97A00" stroke-width="2.5"/><path d="M-37 -50 L0 -78 L37 -50Z" fill="#E5533D" stroke="#A32A18" stroke-width="2.5" stroke-linejoin="round"/><rect x="-8" y="-22" width="16" height="22" fill="#A86F36"/><rect x="-24" y="-42" width="12" height="11" fill="#CFEFFF"/><rect x="12" y="-42" width="12" height="11" fill="#CFEFFF"/>' + txt(0, -54, 9, "#fff", "SCHOOL"); }
  function slide6() { return '<path d="M-18 0 V-58 M-4 0 V-58" stroke="#5B6B86" stroke-width="4"/><path d="M-18 -14 h14 M-18 -28 h14 M-18 -42 h14" stroke="#5B6B86" stroke-width="3"/><path d="M-6 -58 Q14 -50 22 -22 Q26 -6 42 -5" stroke="#FFB020" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-22" y="-62" width="22" height="7" rx="3" fill="#E5533D"/>'; }
  function hat6() { return '<ellipse cx="0" cy="0" rx="20" ry="5" fill="#7A4FD8"/><path d="M-12 0 q0 -20 12 -20 q12 0 12 20Z" fill="#7A4FD8"/><rect x="-12" y="-7" width="24" height="4" fill="#FFD84D"/>'; }
  function bub6(x, y, t) { return '<g class="pop"><path d="M' + (x - 6) + " " + (y + 9) + " l5 13 7 -13Z" + '" fill="#fff" stroke="#1E2A4A" stroke-width="2.5" stroke-linejoin="round"/><rect x="' + (x - 22) + '" y="' + (y - 14) + '" width="44" height="25" rx="11" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><rect x="' + (x - 4.5) + '" y="' + (y + 6) + '" width="8.5" height="3.4" fill="#fff"/>' + txt(x, y + 5, 16, "#1E2A4A", t) + "</g>"; }
  function mud6() { return '<g fill="#7A4A1A"><circle cx="-16" cy="-24" r="6"/><circle cx="2" cy="-18" r="7"/><circle cx="12" cy="-29" r="5"/><circle cx="30" cy="-38" r="4.5"/><circle cx="18" cy="-5" r="4"/></g>'; }
  // who is in the picture: [{k, n}] one entry for every person or animal
  function crowd(it) { var out = []; it.who.split("+").forEach(function (p) { var a = p.split(":"), n = +(a[1] || 1); for (var i = 0; i < n; i++) out.push(a[0]); }); return out; }
  var ACT6 = { jump: "jump6v", dance: "dnc", hop: "jump6v", run: "run6v", walk: "walk6v", bob: "walk6v" };
  function animal6(k, it, i) {
    if (k === "dog") return gAt(0, 0, it.who === "dog:3" ? 0.61 : 0.72, dog("an" + i, 0, 0, 1) + (it.act === "mud" ? mud6() : ""));
    if (k === "cat") return it.act === "sleep" ? sleepCat() : gAt(0, 0, 0.9, kitten("an" + i, 0, 0, 1));
    if (k === "bird") return gAt(0, -14, 1.15, bird("an" + i, 0, 0)) + '<path d="M-3 -2 v3 M4 -2 v3" stroke="#FFB020" stroke-width="3"/>';
    if (k === "frog") return frog(0, 0, 1, false) + (it.act === "hat" ? gAt(0, -37, 0.95, hat6()) : "");
    if (k === "duck") return duck(0, 0, 1);
    if (k === "apple") return apple6();
    if (THING[k]) return gAt(0, -26, 1.4, THING[k]);
    if (k === "cake") return gAt(0, 0, 1.25, cake6());
    return "";
  }
  var KID6 = { Kim: KIM, Mia: MIA, Ben: BEN };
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
  function sleepCat() { return '<ellipse cx="0" cy="-13" rx="27" ry="14" fill="#F4A340"/><path d="M24 -10 Q34 4 4 -1" stroke="#E08A2E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-32 -22 L-30 -38 L-20 -30Z M-14 -31 L-6 -39 L-5 -24Z" fill="#E08A2E"/><circle cx="-19" cy="-18" r="14" fill="#F9B75E"/><path d="M-28 -18 q3 3 6 0 M-17 -18 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-20 -13 l-2 3 h4Z" fill="#E5533D"/>'; }
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  function kid(id, x, y, s, o) {
    o = o || {};
    var skin = o.skin || "#F6C9A0", shirt = o.shirt || "#FF7A9A", pants = o.pants || "#3E5C99", hair = o.hair || "#5A3A1E";
    function leg(cls, dx) { return '<g transform="translate(' + dx + ' -34)"><g class="' + cls + '"><rect x="-5" y="0" width="11" height="32" rx="5" fill="' + (o.girl ? skin : pants) + '"/><ellipse cx="4" cy="32" rx="10" ry="5" fill="#1E2A4A"/></g></g>'; }
    var body = o.girl ? '<path d="M-14 -74 H14 L24 -30 H-24Z" fill="' + shirt + '"/>' : '<rect x="-15" y="-74" width="30" height="30" rx="8" fill="' + shirt + '"/><rect x="-15" y="-48" width="30" height="16" rx="5" fill="' + pants + '"/>';
    var hairD = o.girl ? '<path d="M-19 -92 Q-20 -114 0 -114 Q20 -114 19 -92 Q8 -104 -19 -92Z" fill="' + hair + '"/><circle cx="-21" cy="-100" r="9" fill="' + hair + '"/><path d="M-24 -98 Q-34 -86 -28 -74" stroke="' + hair + '" stroke-width="8" fill="none" stroke-linecap="round"/>'
      : '<path d="M-19 -92 Q-20 -116 2 -114 Q22 -112 19 -94 Q6 -104 -19 -92Z" fill="' + hair + '"/>';
    return '<g id="' + id + '" class="kid" style="transform:translate(' + x + 'px,' + y + 'px) scale(' + s + ')"><g class="kbody">' + leg("lega", -8) + leg("legb", 4) +
      '<g class="arma"><rect x="-25" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(14 -20 -72)"/></g><g class="armb"><rect x="16" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(-14 20 -72)"/></g>' + body +
      '<circle cx="0" cy="-94" r="19" fill="' + skin + '"/>' + hairD + (o.sleep ? '<path d="M-10 -94 q4 3 8 0 M3 -94 q4 3 8 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<circle cx="-6" cy="-94" r="2.6" fill="#1E2A4A"/><circle cx="7" cy="-94" r="2.6" fill="#1E2A4A"/>') +
      (o.sad ? '<path d="M-6 -82 q6 -5 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-9 -90 q-3 6 0 8 q3 -2 0 -8Z" fill="#4FA3E8"/>' : o.eat ? '<ellipse cx="1" cy="-83" rx="5" ry="4" fill="#5A1530"/>' : '<path d="M-6 -85 q6 5 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>') +
      (o.apple ? '<g transform="translate(16 -84)"><circle r="9" fill="#E5533D"/><path d="M0 -8 q2 -6 6 -6" stroke="#5B3A1E" stroke-width="2" fill="none"/></g>' : "") +
      (o.book ? '<rect x="12" y="-66" width="26" height="20" rx="3" fill="#2F6FD6"/><path d="M25 -66 V-46" stroke="#fff" stroke-width="2"/>' : "") +
      (o.tag ? '<g transform="translate(0 -136)"><rect x="-' + (o.tag.length * 8 + 14) + '" y="-18" width="' + (o.tag.length * 16 + 28) + '" height="34" rx="12" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + o.tag + "</text></g>" : "") + "</g></g>";
  }
  function bird(id, x, y) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,' + y + 'px)"><g class="flapw"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#4FA3E8"/><circle cx="12" cy="-9" r="8" fill="#4FA3E8"/><circle cx="15" cy="-11" r="2" fill="#1E2A4A"/><path d="M20 -10 l8 2 -8 3Z" fill="#FFB020"/><path class="wingv" d="M-6 -4 Q-2 -22 10 -6Z" fill="#2F7FC8"/></g></g>'; }
  function kite6(hx, hy, x, y, c, d) { return '<path d="M' + hx + " " + hy + " Q" + (hx + 16) + " " + ((hy + y) / 2 + 14) + " " + x + " " + (y + 20) + '" stroke="#5B6B86" stroke-width="1.8" fill="none"/><path d="M' + x + " " + (y - 20) + " l16 18 -16 22 -16 -22Z" + '" fill="' + (c || "#E5533D") + '" stroke="' + (d || "#A32A18") + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + x + " " + (y - 20) + " v40 M" + (x - 16) + " " + (y - 2) + ' h32" stroke="' + (d || "#A32A18") + '" stroke-width="1.8"/>'; }
  function mo(x, y, s) {
    return '<g id="mo" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="pop"><g class="mwig">' +
      '<path d="M22 -14 Q52 -10 46 -40" stroke="#FF8FB1" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/><ellipse cx="12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/>' +
      '<ellipse cx="0" cy="-26" rx="26" ry="24" fill="#AEB8C8"/><ellipse cx="0" cy="-22" rx="15" ry="14" fill="#E8ECF2"/>' +
      '<circle cx="-26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="-26" cy="-84" r="11" fill="#FFB3C8"/><circle cx="26" cy="-84" r="11" fill="#FFB3C8"/>' +
      '<circle cx="0" cy="-62" r="24" fill="#AEB8C8"/>' +
      '<g class="blink"><circle cx="-9" cy="-66" r="4.5" fill="#1E2A4A"/><circle cx="9" cy="-66" r="4.5" fill="#1E2A4A"/></g>' +
      '<circle cx="0" cy="-55" r="5" fill="#FF6F9A"/><path d="M-6 -55 l-18 -3 M-6 -53 l-18 3 M6 -55 l18 -3 M6 -53 l18 3" stroke="#5B6B86" stroke-width="1.6"/>' +
      '<rect class="tmouth" x="-6" y="-48" width="12" height="5" rx="2.5" fill="#5A1530"/>' +
      "</g></g></g>";
  }
  function txt(x, y, fs, col, t, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" font-size="' + fs + '" font-weight="700" fill="' + col + '" ' + F + ">" + t + "</text>"; }
  function cake6() { return '<rect x="-34" y="-5" width="68" height="6" rx="3" fill="#8FA3C0"/><rect x="-30" y="-36" width="60" height="31" rx="5" fill="#F7B6C8"/><rect x="-21" y="-62" width="42" height="26" rx="5" fill="#FF8FB1"/><path d="M-30 -27 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="-2.5" y="-76" width="5" height="14" fill="#4FA3E8"/><path d="M0 -86 q5 6 0 10 q-5 -4 0 -10Z" fill="#FFB020"/>'; }
  function dog(id, x, y, s) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="wag2v"><path d="M-30 -30 q-16 -10 -12 -26" stroke="#C98A4B" stroke-width="7" fill="none" stroke-linecap="round"/></g><rect x="-26" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><rect x="14" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><ellipse cx="-2" cy="-28" rx="32" ry="16" fill="#C98A4B"/><circle cx="28" cy="-46" r="16" fill="#C98A4B"/><ellipse cx="18" cy="-48" rx="7" ry="12" fill="#8A5A20" transform="rotate(20 18 -48)"/><circle cx="32" cy="-50" r="3" fill="#1E2A4A"/><circle cx="43" cy="-42" r="4" fill="#1E2A4A"/><path d="M30 -36 q5 4 10 0" stroke="#1E2A4A" stroke-width="2" fill="none"/></g>'; }
  function duck(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-12" rx="20" ry="13" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><path d="M-20 -16 q-10 -6 -6 4Z" fill="#FFD84D"/><circle cx="12" cy="-30" r="10" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cx="15" cy="-32" r="2.2" fill="#1E2A4A"/><path d="M21 -29 l10 2 -10 3Z" fill="#FF8A1F"/></g>'; }
  function kitten(id, x, y, s) { var c = "#F4A340"; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><path d="M22 -10 Q40 -14 34 -34" stroke="#E08A2E" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-16" rx="24" ry="16" fill="' + c + '"/><path d="M-24 -44 L-20 -62 L-10 -50Z M-2 -50 L4 -64 L10 -48Z" fill="' + c + '"/><circle cx="-10" cy="-40" r="16" fill="' + c + '"/><circle cx="-15" cy="-42" r="2.8" fill="#1E2A4A"/><circle cx="-4" cy="-42" r="2.8" fill="#1E2A4A"/><ellipse cx="-10" cy="-35" rx="2.4" ry="1.6" fill="#E5533D"/></g>'; }
  function apple6() { return '<circle cy="-12" r="12" fill="#E5533D"/><path d="M0 -22 q2 -7 6 -7" stroke="#5B3A1E" stroke-width="2.5" fill="none"/><ellipse cx="7" cy="-26" rx="5" ry="2.5" fill="#4FBF7A"/>'; }
  function hat6() { return '<ellipse cx="0" cy="0" rx="20" ry="5" fill="#7A4FD8"/><path d="M-12 0 q0 -20 12 -20 q12 0 12 20Z" fill="#7A4FD8"/><rect x="-12" y="-7" width="24" height="4" fill="#FFD84D"/>'; }
  function bub6(x, y, t) { return '<g class="pop"><path d="M' + (x - 6) + " " + (y + 9) + " l5 13 7 -13Z" + '" fill="#fff" stroke="#1E2A4A" stroke-width="2.5" stroke-linejoin="round"/><rect x="' + (x - 22) + '" y="' + (y - 14) + '" width="44" height="25" rx="11" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><rect x="' + (x - 4.5) + '" y="' + (y + 6) + '" width="8.5" height="3.4" fill="#fff"/>' + txt(x, y + 5, 16, "#1E2A4A", t) + "</g>"; }
  function school6() { return '<rect x="-30" y="-52" width="60" height="52" fill="#FFE7B0" stroke="#C97A00" stroke-width="2.5"/><path d="M-37 -50 L0 -78 L37 -50Z" fill="#E5533D" stroke="#A32A18" stroke-width="2.5" stroke-linejoin="round"/><rect x="-8" y="-22" width="16" height="22" fill="#A86F36"/><rect x="-24" y="-42" width="12" height="11" fill="#CFEFFF"/><rect x="12" y="-42" width="12" height="11" fill="#CFEFFF"/>' + txt(0, -54, 9, "#fff", "SCHOOL"); }
  function crowd(it) { var out = []; it.who.split("+").forEach(function (p) { var a = p.split(":"), n = +(a[1] || 1); for (var i = 0; i < n; i++) out.push(a[0]); }); return out; }
  function animal6(k, it, i) {
    if (k === "dog") return gAt(0, 0, it.who === "dog:3" ? 0.61 : 0.72, dog("an" + i, 0, 0, 1) + (it.act === "mud" ? mud6() : ""));
    if (k === "cat") return it.act === "sleep" ? sleepCat() : gAt(0, 0, 0.9, kitten("an" + i, 0, 0, 1));
    if (k === "bird") return gAt(0, -14, 1.15, bird("an" + i, 0, 0)) + '<path d="M-3 -2 v3 M4 -2 v3" stroke="#FFB020" stroke-width="3"/>';
    if (k === "frog") return frog(0, 0, 1, false) + (it.act === "hat" ? gAt(0, -37, 0.95, hat6()) : "");
    if (k === "duck") return duck(0, 0, 1);
    if (k === "apple") return apple6();
    if (THING[k]) return gAt(0, -26, 1.4, THING[k]);
    if (k === "cake") return gAt(0, 0, 1.25, cake6());
    return "";
  }
  function slide6() { return '<path d="M-18 0 V-58 M-4 0 V-58" stroke="#5B6B86" stroke-width="4"/><path d="M-18 -14 h14 M-18 -28 h14 M-18 -42 h14" stroke="#5B6B86" stroke-width="3"/><path d="M-6 -58 Q14 -50 22 -22 Q26 -6 42 -5" stroke="#FFB020" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-22" y="-62" width="22" height="7" rx="3" fill="#E5533D"/>'; }
  function K9(n, x, o, cl) { var p = {}, q; for (q in KID6[n]) p[q] = KID6[n][q]; for (q in (o || {})) p[q] = o[q]; return '<g transform="translate(' + x + ' 0)"><g class="' + (cl || "") + '">' + kid("k9" + n, 0, 0, 0.66, p) + "</g></g>"; }
  function A9(x, y, s, h, cl) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="' + (cl || "") + '">' + h + "</g></g>"; }
  function dg(x, s, cl) { return A9(x, 0, s || 0.8, dog("d9", 0, 0, 1), cl); }
  function ct(x, s, cl) { return A9(x, 0, s || 0.95, kitten("c9", 0, 0, 1), cl); }
  function rain9() { var h = ""; for (var i = 0; i < 12; i++) h += '<path class="rain6v" style="animation-delay:' + (i * -0.13).toFixed(2) + 's" d="M' + (-88 + i * 16) + " " + (-88 + (i % 3) * 16) + ' l-3 11" stroke="#2F6FD6" stroke-width="3.5" stroke-linecap="round"/>'; return h; }
  function snow9() { var h = ""; for (var i = 0; i < 12; i++) h += '<circle class="rain6v" style="animation-duration:1.8s;animation-delay:' + (i * -0.31).toFixed(2) + 's" cx="' + (-88 + i * 16) + '" cy="' + (-90 + (i % 3) * 16) + '" r="3.5" fill="#fff"/>'; return h; }
  function umb9(x, y) { return gAt(x, y, 1, '<path d="M0 0 V-46" stroke="#5B3A1E" stroke-width="3.5"/><path d="M-36 -44 Q-32 -76 0 -76 Q32 -76 36 -44 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0Z" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="2.5"/>'); }
  function think9(x, y, h) { return '<g><circle cx="' + (x - 20) + '" cy="' + (y + 26) + '" r="4" fill="#fff" stroke="#8FA3C0" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="27" ry="21" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/>' + gAt(x, y, 0.75, h) + "</g>"; }
  function bed9(h) { return '<rect x="-62" y="-40" width="9" height="40" rx="3" fill="#A86F36"/><rect x="56" y="-28" width="8" height="28" rx="3" fill="#A86F36"/><rect x="-58" y="-20" width="118" height="14" rx="4" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>' + h + '<path d="M-14 -34 H58 V-8 H-14Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/>'; }
  function face9(sleep) { return '<ellipse cx="-34" cy="-27" rx="19" ry="9" fill="#FFE7B0"/><circle cx="-32" cy="-34" r="13" fill="#F6C9A0"/><path d="M-45 -34 Q-46 -51 -31 -50 Q-17 -49 -19 -36 Q-30 -44 -45 -34Z" fill="#2B1B0E"/>' + (sleep ? '<path d="M-39 -33 q3 3 6 0 M-29 -33 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<circle cx="-36" cy="-33" r="4" fill="#fff" stroke="#1E2A4A" stroke-width="1.5"/><circle cx="-26" cy="-33" r="4" fill="#fff" stroke="#1E2A4A" stroke-width="1.5"/><circle cx="-36" cy="-33" r="1.6" fill="#1E2A4A"/><circle cx="-26" cy="-33" r="1.6" fill="#1E2A4A"/>') ; }
  function zz9(x, y) { return '<text class="fltv" x="' + x + '" y="' + y + '" font-size="20" font-weight="700" fill="#7A4FD8">z</text><text class="fltv" style="animation-delay:.6s" x="' + (x + 12) + '" y="' + (y - 8) + '" font-size="24" font-weight="700" fill="#7A4FD8">z</text>'; }
  function box9() { return '<rect x="-34" y="-60" width="68" height="60" rx="3" fill="#D9A066" stroke="#8A5A20" stroke-width="3"/><path d="M-6 -60 h12 v60 h-12Z" fill="#F3D08A"/>'; }
  function flower9(x, c, d) { return '<g transform="translate(' + x + ' 0)"><g class="grow9v" style="animation-delay:' + d + 's"><path d="M0 0 V-34" stroke="#2FB36B" stroke-width="4"/><path d="M0 -12 q12 -10 16 0 q-10 6 -16 0Z" fill="#2FB36B"/><g fill="' + c + '"><circle cx="0" cy="-50" r="8"/><circle cx="-9" cy="-42" r="8"/><circle cx="9" cy="-42" r="8"/><circle cx="-5" cy="-33" r="8"/><circle cx="5" cy="-33" r="8"/></g><circle cx="0" cy="-41" r="6" fill="#FFD84D"/></g></g>'; }
  function sun9(s) { return '<g class="spin9v"><circle r="17" fill="#FFD84D" stroke="#F0B400" stroke-width="3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M0 -22 V-31" stroke="#F0B400" stroke-width="4" stroke-linecap="round" transform="rotate(' + a + ')"/>'; }).join("") + "</g>"; }
  function moon9() { return '<path d="M8 -20 A20 20 0 1 0 20 8 A16 16 0 0 1 8 -20Z" fill="#FFE68A" stroke="#E0B400" stroke-width="2"/>'; }
  function bang9(t, x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="pop">' + star5(24, "#FFD84D", "#E5533D") + txt(0, 6, 13, "#A32A18", t) + "</g></g>"; }
  function icecream9(x, y) { return gAt(x, y, 1, '<path d="M-8 0 L0 22 L8 0Z" fill="#E0A050" stroke="#A86F36" stroke-width="2"/><circle cy="-5" r="10" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2"/><circle cx="-3" cy="-16" r="7" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>'); }
  function thg(k, x, y, s, cl) { return A9(x, y, s, THING[k], cl); }
  function house9(h) { return '<rect x="-56" y="-62" width="112" height="62" fill="#FFE7B0" stroke="#C97A00" stroke-width="3"/><path d="M-66 -60 L0 -100 L66 -60Z" fill="#E5533D" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><rect x="-42" y="-52" width="84" height="46" rx="3" fill="#CFEFFF" stroke="#fff" stroke-width="4"/>' + h; }
  function shadow9(h) { return '<g style="filter:brightness(0)">' + h + "</g>" + txt(0, -66, 34, "#7A4FD8", "?"); }
  function flake9(x, y, s) { return gAt(x, y, s, '<g class="spin9v" stroke="#2F87C9" stroke-width="4" stroke-linecap="round">' + [0, 60, 120].map(function (a) { return '<path d="M0 -20 V20 M-6 -15 L0 -9 L6 -15 M-6 15 L0 9 L6 15" transform="rotate(' + a + ')"/>'; }).join("") + "</g>"); }
  function lamp9(on) { return '<path d="M34 0 V-44" stroke="#5B6B86" stroke-width="5"/><path d="M20 0 h28" stroke="#5B6B86" stroke-width="6" stroke-linecap="round"/><path d="M14 -42 L24 -70 H44 L54 -42Z" fill="' + (on ? "#FFD84D" : "#8A97AD") + '" stroke="#1E2A4A" stroke-width="2.5"/>' + (on ? '<path d="M4 -30 l-9 8 M64 -30 l9 8 M8 -74 l-8 -7 M60 -74 l8 -7" stroke="#F0B400" stroke-width="4.5" stroke-linecap="round"/>' : ""); }
  function hatc9(c, d) { return gAt(0, -14, 1.9, '<ellipse rx="26" ry="6" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><path d="M-15 0 q0 -26 15 -26 q15 0 15 26Z" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><path d="M-15 -7 h30 v5 h-30Z" fill="#fff"/>'); }
  function glass9(x, y, s, c) { return gAt(x, y, s, '<path d="M-11 -34 H11 L8 0 H-8Z" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/><path d="M-10 -24 H10 L7.4 -2 H-7.4Z" fill="' + (c === "#fff" ? "#F3F0E6" : c || "#4FA3E8") + '"/>' + (c === "#fff" ? txt(0, -8, 8, "#5B6B86", "milk") : "")); }
  function sman9(s) { return gAt(0, 0, s, '<circle cy="-18" r="21" fill="#fff" stroke="#8FB4D4" stroke-width="2.5"/><circle cy="-50" r="15" fill="#fff" stroke="#8FB4D4" stroke-width="2.5"/><circle cx="-5" cy="-54" r="2.4" fill="#1E2A4A"/><circle cx="5" cy="-54" r="2.4" fill="#1E2A4A"/><path d="M0 -50 L16 -47 L0 -45Z" fill="#FF8A3C"/><rect x="-14" y="-39" width="28" height="7" rx="3" fill="#E5533D"/><path d="M-20 -24 L-38 -38 M20 -24 L38 -38" stroke="#8A5A20" stroke-width="3.5" stroke-linecap="round"/><rect x="-11" y="-80" width="22" height="16" fill="#2B3A66"/><rect x="-17" y="-66" width="34" height="5" rx="2" fill="#2B3A66"/>'); }
  function zoom9(n, x, s) { return gAt(x, 0, s || 1, '<path d="M-30 -52 h-26 M-28 -36 h-34 M-26 -20 h-24" stroke="#4FA3E8" stroke-width="5" stroke-linecap="round"/><g fill="#fff" stroke="#8FA3C0" stroke-width="2"><circle class="fltv" cx="-30" cy="-3" r="6"/><circle class="fltv" style="animation-delay:.5s" cx="-44" cy="-5" r="8"/></g><g transform="rotate(16)">' + K9(n, 0, null, "run6v") + "</g>"); }
  var V9 = {
    redbus: ["park", function () { return '<g class="bob6v"><rect x="-66" y="-66" width="132" height="54" rx="10" fill="#E5533D" stroke="#A32A18" stroke-width="3.5"/><g fill="#CFEFFF" stroke="#A32A18" stroke-width="2.5"><rect x="-56" y="-56" width="25" height="20" rx="3"/><rect x="-24" y="-56" width="25" height="20" rx="3"/><rect x="8" y="-56" width="25" height="20" rx="3"/><rect x="41" y="-56" width="17" height="38" rx="3"/></g></g><g fill="#2B3A66" stroke="#1E2A4A" stroke-width="3"><circle cx="-36" cy="-11" r="12"/><circle cx="34" cy="-11" r="12"/></g><circle cx="-36" cy="-11" r="5" fill="#C9D2DE"/><circle cx="34" cy="-11" r="5" fill="#C9D2DE"/>'; }],
    mydog: ["park", function () { return K9("Kim", -44, null, "bob6v") + dg(20, 0.85) + '<path class="fltv" d="M-8 -66 C-26 -84 -14 -98 -8 -86 C-2 -98 10 -84 -8 -66Z" fill="#E5533D" stroke="#A32A18" stroke-width="2"/>'; }],
    benball: ["park", function () { return K9("Ben", -14) + thg("ball", 18, -30, 0.75, "bob6v"); }],
    miakite: ["park", function () { return K9("Mia", -20) + kite6(-6, -32, 34, -72); }],
    redball: ["park", function () { return thg("ball", 0, -24, 1.6, "hop7v"); }],
    blueballoon: ["park", function () { return thg("balloon", 0, -58, 1.35, "bob6v"); }],
    dogsmall: ["park", function () { return dg(0, 0.62) + '<path d="M42 0 V-30 M36 0 h12 M36 -30 h12" stroke="#7A4FD8" stroke-width="3.5"/>'; }],
    dogstrong: ["park", function () { return dg(0, 0.62) + '<g class="lift9v">' + thg("ball", 2, -72, 2) + "</g>" + bang9("WOW", 62, -66); }],
    dogtiny: ["park", function () { return dg(0, 0.3) + '<circle cx="4" cy="-12" r="27" fill="none" stroke="#5B6B86" stroke-width="5"/><path d="M24 6 L42 22" stroke="#5B6B86" stroke-width="7"/>'; }],
    doglittle: ["park", function () { return '<g class="shr9v">' + dg(0, 0.62) + "</g>"; }],
    bigbox: ["room", function () { return K9("Ben", -52) + A9(20, 0, 1.25, box9()); }],
    lightbox: ["room", function () { return A9(10, 0, 0.72, K9("Ben", 0)) + '<g class="bob6v">' + A9(10, -56, 0.78, box9()) + "</g>" + '<path d="M-6 -30 L-10 -58 M26 -30 L30 -58" stroke="#F6C9A0" stroke-width="6" stroke-linecap="round"/>'; }],
    swim: ["pool", function () { return A9(0, 22, 1, K9("Kim", -34) + K9("Ben", 30)); }],
    playball: ["park", function () { return K9("Kim", -56) + K9("Ben", 46) + '<g class="ballp9v">' + thg("ball", -24, -14, 0.7) + "</g>"; }],
    apple: ["room", function () { return thg("apple", 0, -34, 2, "bob6v"); }],
    cake: ["room", function () { return gAt(0, 0, 1.15, cake6()); }],
    rain: ["rain", function () { return rain9(); }],
    umbrella: ["rain", function () { return rain9() + K9("Kim", -8) + umb9(8, -26); }],
    dogmud: ["park", function () { return A9(0, 0, 0.95, dog("d9", 0, 0, 1) + mud6()); }],
    wash: ["park", function () { return K9("Ben", -52) + dg(24, 0.72, "shk9v") + '<path d="M-14 -20 H64 L56 2 H-6Z" fill="#8FC7F5" stroke="#2F6FD6" stroke-width="3"/><g fill="#fff" stroke="#8FC7F5" stroke-width="2"><circle class="fltv" cx="0" cy="-26" r="7"/><circle class="fltv" style="animation-delay:.5s" cx="24" cy="-28" r="9"/><circle class="fltv" style="animation-delay:.9s" cx="48" cy="-25" r="7"/></g>'; }],
    miahappy: ["park", function () { return K9("Mia", 0, null, "jump6v"); }],
    miaballoon: ["park", function () { return K9("Mia", -10) + thg("balloon", 16, -64, 0.8, "bob6v"); }],
    balloonpop: ["park", function () { return K9("Mia", -10, { sad: 1 }) + bang9("POP", 36, -72); }],
    balloongone: ["park", function () { return thg("balloon", 40, -78, 0.6, "away9v") + K9("Mia", -20, { sad: 1 }); }],
    miasad: ["park", function () { return K9("Mia", 0, { sad: 1 }); }],
    losthat: ["park", function () { return K9("Mia", -16, { sad: 1 }) + think9(40, -76, THING.hat); }],
    flowers: ["park", function () { return flower9(-50, "#FF8FB1", 0) + flower9(0, "#E5533D", 0.3) + flower9(50, "#7A4FD8", 0.6); }],
    stars: ["night", function () { return K9("Kim", -26) + K9("Ben", 26); }],
    dark: ["night", function () { return gAt(0, -58, 1.3, moon9()); }],
    home: ["rain", function () { return rain9() + house9('<svg x="-40" y="-50" width="80" height="42" viewBox="-60 -85 120 63">' + K9("Kim", -24) + K9("Ben", 26) + "</svg>"); }],
    benhungry: ["room", function () { return K9("Ben", -20, { sad: 0 }) + think9(38, -78, THING.apple); }],
    beneat: ["room", function () { return K9("Ben", 0, { eat: 1 }) + thg("apple", 16, -52, 0.62, "munch9v"); }],
    kimcat: ["park", function () { return K9("Kim", -30) + ct(30, 0.85); }],
    bendog: ["park", function () { return K9("Ben", -34) + dg(28, 0.7); }],
    frogjump: ["park", function () { return A9(0, 0, 1.05, frog(0, 0, 1, false), "jump6v"); }],
    frogfall: ["park", function () { return A9(0, 0, 1, '<path d="M-14 -24 L-44 -40 L-30 -10Z M14 -24 L44 -40 L30 -10Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/>' + frog(0, 0, 1, false), "flap9v") + txt(58, -52, 40, "#E5533D", "✗"); }],
    iscat: ["room", function () { return shadow9(ct(0, 1)); }],
    isdog: ["room", function () { return shadow9(dg(0, 0.85)); }],
    bensleep: ["night", function () { return bed9(face9(true)) + zz9(-20, -56); }],
    benawake: ["night", function () { return bed9(face9(false)) + A9(66, 0, 0.42, mo(0, 0, 1)) + thg("drum", 44, -52, 0.62, "hop7v"); }],
    bentired: ["room", function () { return K9("Ben", -4, { sleep: 1 }, "sw9v") + think9(42, -78, '<rect x="-20" y="-4" width="40" height="12" rx="3" fill="#4FA3E8"/><rect x="-20" y="-10" width="14" height="8" rx="3" fill="#FFE7B0"/>'); }],
    kimcold: ["snow", function () { return snow9() + K9("Kim", 0, null, "shiv9v"); }],
    kimcoat: ["snow", function () { return snow9() + K9("Kim", 0, { shirt: "#E5533D" }) + '<rect x="-11" y="-53" width="22" height="7" rx="3" fill="#FFD84D"/><rect x="4" y="-50" width="7" height="18" rx="3" fill="#FFD84D"/><path d="M-13 -72 Q0 -92 13 -72Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cy="-83" r="5" fill="#fff"/>'; }],
    icecube: ["snow", function () { return snow9() + '<rect x="-36" y="-88" width="72" height="92" rx="8" fill="#BDE6FB" stroke="#5BB4EE" stroke-width="4"/>' + K9("Kim", -4, null, "shiv9v") + icecream9(20, -44) + '<path d="M-28 -80 L-14 -80 M-28 -72 L-28 -60" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'; }],
    coldpool: ["pool", function () { return A9(0, 22, 1, K9("Kim", 0, null, "shiv9v")) + '<path d="M-60 -14 l16 -12 18 4 6 12Z M34 -14 l12 -10 20 3 4 9Z" fill="#fff" stroke="#8FD0F7" stroke-width="2"/>'; }],
    doghungry: ["park", function () { return dg(-20, 0.75) + think9(44, -70, THING.bone); }],
    dogbone: ["park", function () { return dg(-12, 0.8) + thg("bone", 38, -8, 0.7, "munch9v"); }],
    dogdrum: ["park", function () { return dg(-16, 0.8) + thg("drum", 36, -20, 1, "shk9v") + bang9("CRUNCH", 52, -70); }],
    dogking: ["park", function () { return dg(0, 0.8) + thg("crown", 26, -50, 0.9, "bob6v"); }],
    benrain: ["rain", function () { return rain9() + K9("Ben", 0, { sad: 1 }) + '<path d="M-24 2 q24 -8 48 0 q-24 8 -48 0Z" fill="#4FA3E8"/>'; }],
    benwet: ["park", function () { return K9("Ben", 0, null, "shiv9v") + '<g fill="#4FA3E8"><circle cx="-24" cy="-50" r="4"/><circle cx="25" cy="-42" r="4"/><circle cx="-20" cy="-22" r="4"/><circle cx="22" cy="-16" r="4"/></g><path d="M-30 2 q30 -9 60 0 q-30 9 -60 0Z" fill="#4FA3E8"/>'; }],
    bensun: ["park", function () { return A9(52, -72, 1.1, sun9()) + K9("Ben", -14, null, "hop7v"); }],
    catwake: ["room", function () { return ct(0, 1, "jump6v") + txt(44, -62, 34, "#E5533D", "!"); }],
    dogbark: ["park", function () { return dg(-20, 0.8, "shk9v") + bang9("WOOF", 50, -58); }],
    catsleep: ["room", function () { return A9(0, 0, 1.2, sleepCat()) + zz9(-20, -52); }],
    quiet: ["room", function () { return A9(0, 0, 1.2, sleepCat()) + zz9(-20, -52) + txt(48, -66, 24, "#2F6FD6", "Shh"); }],
    kiterain: ["rain", function () { return rain9() + K9("Ben", -26, { sad: 1 }) + '<path d="M-10 -32 Q14 0 34 -8" stroke="#5B6B86" stroke-width="2" fill="none"/>' + A9(44, -14, 1, '<g transform="rotate(70)">' + THING.kite + "</g>"); }],
    sunbathe: ["rain", function () { return rain9() + '<path d="M-60 0 L50 -8 L66 -34" stroke="#E5533D" stroke-width="8" fill="none" stroke-linecap="round"/>' + '<g transform="translate(46 -10) rotate(-84)">' + K9("Ben", 0) + "</g>"; }],
    umbtwo: ["rain", function () { return rain9() + A9(0, 0, 0.82, K9("Kim", -20) + K9("Ben", 24)) + A9(0, -22, 1.12, umb9(0, 0)); }],
    kimtwo: ["park", function () { return K9("Kim", -4) + ct(-54, 0.7) + dg(52, 0.6); }],
    nocat: ["park", function () { return K9("Kim", -30, { sad: 1 }) + ct(34, 0.85, "shk9v") + txt(34, -60, 24, "#E5533D", "?!"); }],
    catdog: ["park", function () { return K9("Kim", -38) + ct(30, 0.85) + bang9("WOOF", 56, -66); }],
    walk: ["park", function () { return K9("Kim", -26, null, "walk6v") + K9("Ben", 24, null, "walk6v"); }],
    feet: ["park", function () { function ft(x, y, d) { return '<g transform="translate(' + x + " " + y + ')"><g class="walk6v" style="animation-delay:' + d + 's"><ellipse cy="6" rx="15" ry="24" fill="#F6C9A0" stroke="#C98F63" stroke-width="2.5"/>' + [-13, -5, 3, 10, 16].map(function (a, i) { return '<circle cx="' + a + '" cy="' + [-22, -26, -26, -22, -16][i] + '" r="' + [6.5, 5, 4.6, 4.2, 3.8][i] + '" fill="#F6C9A0" stroke="#C98F63" stroke-width="2"/>'; }).join("") + "</g></g>"; } return ft(-34, -34, 0) + ft(34, -46, -0.4); }],
    dogrun: ["park", function () { return dg(0, 0.85, "run6v"); }],
    dogjump: ["park", function () { return dg(0, 0.8, "jump6v"); }],
    catjump: ["park", function () { return ct(0, 1, "jump6v"); }],
    catrun: ["park", function () { return ct(0, 1, "run6v"); }],
    kimcatonly: ["park", function () { return K9("Kim", -20) + ct(36, 0.85); }],
    snowy: ["snow", function () { return snow9() + flake9(0, -48, 2); }],
    benice: ["snow", function () { return snow9() + K9("Ben", -6, null, "shiv9v") + icecream9(18, -44); }],
    bencoat: ["snow", function () { return snow9() + K9("Ben", 0, { shirt: "#E5533D" }) + '<path d="M-13 -72 Q0 -92 13 -72Z" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><circle cy="-83" r="5" fill="#fff"/>'; }],
    mosmall: ["room", function () { return A9(0, 0, 0.5, mo(0, 0, 1)) + '<path d="M38 0 V-46 M32 0 h12 M32 -46 h12" stroke="#7A4FD8" stroke-width="3.5"/>'; }],
    mocake: ["room", function () { return A9(-46, 0, 0.5, mo(0, 0, 1)) + A9(24, 0, 1.12, cake6()); }],
    umbdry: ["rain", function () { return rain9() + K9("Kim", -8) + umb9(8, -26) + txt(62, -60, 30, "#1F9E5A", "♥"); }],
    umbwet: ["rain", function () { return rain9() + K9("Kim", -8, { sad: 1 }) + gAt(8, -26, 1, '<path d="M0 0 V-46" stroke="#5B3A1E" stroke-width="3.5"/><path d="M0 -46 L-34 -72 M0 -46 L-14 -78 M0 -46 L14 -78 M0 -46 L34 -72" stroke="#5B3A1E" stroke-width="3"/><path d="M-34 -72 L-24 -58 L-10 -66Z M34 -72 L22 -56 L10 -66Z" fill="#7A4FD8"/>') + '<g fill="#4FA3E8"><circle cx="-30" cy="-46" r="4"/><circle cx="-26" cy="-22" r="4"/><circle cx="20" cy="-14" r="4"/></g><path d="M-38 2 q30 -9 60 0 q-30 9 -60 0Z" fill="#4FA3E8"/>'; }],
    bendance: ["room", function () { return K9("Ben", 0, null, "sw9v") + txt(-44, -52, 28, "#7A4FD8", "♪") + txt(44, -62, 32, "#E5533D", "♫"); }],
    kimapple: ["room", function () { return K9("Kim", -8) + thg("apple", 18, -34, 0.9, "bob6v"); }],
    kimboth: ["room", function () { return K9("Kim", -2) + thg("apple", -40, -34, 0.9, "bob6v") + gAt(46, 0, 0.7, cake6()); }],
    darkroom: ["dark", function () { return A9(0, 0, 1, lamp9(false)) + K9("Ben", -46, { sad: 1 }); }],
    lighton: ["room", function () { return lamp9(true) + K9("Ben", -46); }],
    redhat: ["room", function () { return hatc9("#E5533D", "#A32A18"); }],
    bluehat: ["room", function () { return hatc9("#4FA3E8", "#2F6FD6"); }],
    thirsty: ["park", function () { return A9(52, -72, 1, sun9()) + K9("Mia", -24, { sad: 1 }) + think9(18, -78, glass9(0, 14, 0.8)); }],
    drink: ["park", function () { return K9("Mia", -6, { eat: 1 }) + glass9(16, -34, 0.9); }],
    eatsand: ["park", function () { return K9("Mia", -14, { eat: 1 }) + '<path d="M12 4 Q40 -44 72 4Z" fill="#F6D58A" stroke="#C99A4B" stroke-width="3"/><circle cx="6" cy="-50" r="4" fill="#C99A4B"/><circle cx="12" cy="-44" r="3" fill="#C99A4B"/>' + bang9("YUCK", 52, -72); }],
    miarun: ["park", function () { return zoom9("Mia", 14); }],
    milk: ["room", function () { return glass9(0, 0, 1.7, "#fff"); }],
    juice: ["room", function () { return glass9(0, 0, 1.7, "#FFB020"); }],
    shoe: ["room", function () { return gAt(0, 0, 1.3, '<path d="M-34 0 V-34 H-8 Q0 -16 24 -16 Q38 -14 38 0Z" fill="#E5533D" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><path d="M-36 0 H40 V7 H-36Z" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/><path d="M-6 -24 l10 -5 M2 -17 l9 -6" stroke="#fff" stroke-width="3.5"/>'); }],
    kimsing: ["park", function () { return K9("Kim", 0) + txt(-40, -58, 28, "#7A4FD8", "♪") + txt(40, -64, 32, "#2F6FD6", "♫"); }],
    miadance: ["park", function () { return K9("Mia", 0, null, "sw9v") + txt(44, -50, 28, "#C23A6B", "♪"); }],
    hot: ["park", function () { return A9(0, -48, 1.5, sun9()); }],
    runkids: ["park", function () { return zoom9("Kim", -14, 0.92) + zoom9("Ben", 62, 0.92); }],
    mowet: ["park", function () { return A9(0, 0, 0.62, mo(0, 0, 1)) + '<g fill="#4FA3E8"><circle cx="-34" cy="-58" r="5"/><circle cx="36" cy="-48" r="5"/><circle cx="-36" cy="-22" r="5"/><circle cx="38" cy="-16" r="4"/></g><path d="M-44 2 q44 -10 88 0 q-44 10 -88 0Z" fill="#4FA3E8"/>'; }],
    cakesafe: ["park", function () { return gAt(0, 0, 1.05, cake6()) + txt(58, -50, 40, "#1F9E5A", "✓"); }],
    birdfly: ["park", function () { return A9(0, -54, 1.7, bird("bf", 0, 0), "bob6v"); }],
    dognofly: ["park", function () { return dg(-10, 0.8) + txt(56, -46, 42, "#E5533D", "✗"); }],
    cannotrun: ["park", function () { return dg(0, 0.8) + txt(48, -52, 44, "#E5533D", "✗"); }],
    dogcat: ["park", function () { return ct(-10, 1) + txt(44, -56, 38, "#7A4FD8", "?!"); }],
    playmud: ["park", function () { return '<path d="M-70 6 q70 -24 140 0 q-70 20 -140 0Z" fill="#7A4A1A"/>' + A9(0, -2, 0.85, dog("dm", 0, 0, 1) + mud6(), "jump6v"); }],
    dogsleep: ["room", function () { return '<ellipse cy="-4" rx="58" ry="12" fill="#8FC7F5" stroke="#2F6FD6" stroke-width="3"/>' + A9(0, -8, 0.7, dog("ds", 0, 0, 1)) + zz9(34, -52); }],
    dogclean: ["park", function () { return dg(0, 0.85) + [[-44, -52], [44, -64], [54, -20]].map(function (p) { return gAt(p[0], p[1], 1, '<g class="tw9v">' + star5(9, "#fff", "#4FA3E8") + "</g>"); }).join(""); }],
    icemelt: ["park", function () { return A9(0, -46, 1.9, '<path d="M-9 0 L0 24 L9 0Z" fill="#E0A050" stroke="#A86F36" stroke-width="1.5"/><path d="M-12 1 Q0 -14 12 1 Q12 8 8 8 Q7 2 3 4 Q3 14 -2 12 Q-2 4 -6 5 Q-12 8 -12 1Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="1.5"/>') + '<ellipse cy="2" rx="34" ry="7" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2"/>' + '<path class="rain6v" d="M0 -14 q-6 10 0 14 q6 -4 0 -14Z" fill="#FF8FB1"/>'; }],
    snowman: ["snow", function () { return snow9() + sman9(1); }],
    snowkids: ["snow", function () { return snow9() + sman9(0.92) + K9("Kim", -58) + K9("Ben", 58); }],
    smelt: ["park", function () { return A9(58, -76, 1, sun9()) + '<ellipse cy="0" rx="46" ry="9" fill="#8FD0F7" stroke="#2F87C9" stroke-width="2.5"/>' + '<g class="smel9v">' + sman9(0.8) + "</g>"; }],
    bell: ["room", function () { return gAt(0, -20, 1.5, '<g class="munch9v"><path d="M-22 0 Q-18 -8 -18 -20 Q-18 -40 0 -40 Q18 -40 18 -20 Q18 -8 22 0Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/><circle cy="5" r="6" fill="#C99A00"/></g>') + txt(-58, -54, 24, "#E5533D", "♪") + txt(58, -54, 24, "#E5533D", "♪"); }],
    bencalls: ["park", function () { return K9("Ben", -24) + bang9("COME", 34, -58); }],
    dogcomes: ["park", function () { return dg(-6, 0.85, "run6v") + '<path d="M44 -34 h26 m-9 -8 l10 8 -10 8" stroke="#7A4FD8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }],
    sunny: ["park", function () { return A9(-40, -58, 1.2, sun9()) + flower9(20, "#FF8FB1", 0) + flower9(58, "#7A4FD8", 0.2); }],
    eyesshut: ["night", function () { return K9("Kim", 0, { sleep: 1 }) + txt(44, -66, 34, "#FFE68A", "?"); }],
    eatshoe: ["room", function () { return K9("Ben", -24, { eat: 1 }) + A9(26, -36, 0.62, '<path d="M-34 0 V-34 H-8 Q0 -16 24 -16 Q38 -14 38 0Z" fill="#E5533D" stroke="#A32A18" stroke-width="4"/>', "munch9v") + bang9("YUCK", 50, -80); }],
    benrun: ["park", function () { return zoom9("Ben", 14); }],
    boymoon: ["night", function () { return gAt(34, -64, 1.1, moon9()) + K9("Ben", -30); }],
    crumb: ["park", function () { return K9("Kim", 0, null, "jump6v"); }],
    kimlaugh: ["park", function () { return K9("Kim", -10, null, "hop7v") + txt(40, -58, 22, "#C23A6B", "Ha ha!"); }],
    birdsing: ["park", function () { return A9(0, -40, 1.7, bird("bs", 0, 0), "bob6v") + txt(-52, -58, 28, "#7A4FD8", "♪") + txt(52, -62, 32, "#C23A6B", "♫"); }],
    bus: ["park", function () { return gAt(0, 0, 1.1, '<rect x="-58" y="-56" width="116" height="46" rx="9" fill="#FFB020" stroke="#8A5A20" stroke-width="3"/><g fill="#CFEFFF" stroke="#8A5A20" stroke-width="2.5"><rect x="-48" y="-48" width="22" height="18" rx="3"/><rect x="-18" y="-48" width="22" height="18" rx="3"/><rect x="12" y="-48" width="22" height="18" rx="3"/></g><rect x="40" y="-48" width="13" height="37" rx="3" fill="#CFEFFF" stroke="#8A5A20" stroke-width="2.5"/><g fill="#2B3A66" stroke="#1E2A4A" stroke-width="2"><circle cx="-32" cy="-9" r="11"/><circle cx="26" cy="-9" r="11"/></g><g fill="#C9D2DE"><circle cx="-32" cy="-9" r="4"/><circle cx="26" cy="-9" r="4"/></g>'); }],
    notking: ["park", function () { return dg(-22, 0.8) + thg("crown", 52, -8, 0.9) + txt(52, -44, 40, "#E5533D", "✗"); }],
    brokenumb: ["rain", function () { return rain9() + gAt(0, -4, 1.15, '<g class="munch9v"><path d="M0 0 V-46 q0 8 10 8" stroke="#5B3A1E" stroke-width="4" fill="none"/><path d="M0 -46 L-34 -72 M0 -46 L-14 -80 M0 -46 L14 -80 M0 -46 L34 -72" stroke="#5B3A1E" stroke-width="3"/><path d="M-34 -72 L-22 -56 L-10 -66Z M34 -72 L20 -54 L10 -66Z" fill="#7A4FD8"/></g>'); }],
    kimread: ["room", function () { return K9("Kim", 0) + '<path d="M-22 -34 L0 -28 L22 -34 V-12 L0 -6 L-22 -12Z" fill="#fff" stroke="#2F6FD6" stroke-width="3" stroke-linejoin="round"/><path d="M0 -28 V-6 M-16 -26 l10 3 M-16 -20 l10 3 M16 -26 l-10 3 M16 -20 l-10 3" stroke="#2F6FD6" stroke-width="2"/>'; }],
    birdnofly: ["park", function () { return A9(0, -17, 1.7, bird("bn", 0, 0)) + txt(58, -52, 42, "#E5533D", "✗"); }],
    heavybox: ["room", function () { return A9(18, 0, 1.1, box9()) + K9("Ben", -44, { sad: 1 }, "shk9v") + '<path d="M-34 -34 L-16 -30" stroke="#F6C9A0" stroke-width="7" stroke-linecap="round"/><circle class="fltv" cx="-58" cy="-72" r="4" fill="#4FA3E8"/>'; }],
    dogdirtysit: ["park", function () { return dg(0, 0.8); }],
    coldswim: ["pool", function () { return A9(0, 22, 1, K9("Ben", 0, null, "shiv9v")) + '<path d="M-60 -14 l16 -12 18 4 6 12Z M34 -14 l12 -10 20 3 4 9Z" fill="#fff" stroke="#8FD0F7" stroke-width="2"/>'; }],
    sunup: ["park", function () { return '<g class="rise9v">' + A9(0, -14, 1.9, sun9()) + '</g><path d="M-96 16 V-2 Q-50 -26 0 -8 Q50 8 96 -12 V16Z" fill="#6CCB7F" stroke="#2E8B57" stroke-width="2.5"/>'; }],
    moeats: ["room", function () { return A9(-34, 0, 0.62, mo(0, 0, 1), "munch9v") + A9(30, 0, 1, cake6()) + '<g fill="#FF9EC0" stroke="#C23A6B"><circle class="fltv" cx="-6" cy="-30" r="4"/><circle class="fltv" style="animation-delay:.5s" cx="2" cy="-40" r="3"/></g>'; }],
    frogpool: ["pool", function () { return '<path d="M-96 16 V-22 H-40 V16Z" fill="#6CCB7F" stroke="#2E8B57" stroke-width="3"/><path d="M-60 -40 Q-10 -104 36 -34" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 -34 l-13 -3 M36 -34 l4 -13" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' + A9(-12, -46, 0.72, frog(0, 0, 1, false), "bob6v"); }],
    miapaint: ["room", function () { return K9("Mia", -34) + '<path d="M22 0 L34 -76 L48 0 M34 -76 L34 -84" stroke="#8A5A20" stroke-width="4" fill="none"/><rect x="6" y="-74" width="58" height="46" rx="3" fill="#fff" stroke="#8A5A20" stroke-width="3"/><circle cx="24" cy="-56" r="8" fill="#FFD84D"/><path d="M12 -34 q12 -16 22 -4 q10 -12 24 4Z" fill="#2FB36B"/><g class="munch9v"><path d="M-16 -36 L8 -48" stroke="#5B3A1E" stroke-width="4" stroke-linecap="round"/><circle cx="8" cy="-48" r="4" fill="#E5533D"/></g>'; }],
    benread: ["room", function () { return K9("Ben", 0) + '<path d="M-24 -36 L0 -29 L24 -36 V-12 L0 -5 L-24 -12Z" fill="#fff" stroke="#E5533D" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -29 V-5 M-17 -27 l11 3 M-17 -21 l11 3 M17 -27 l-11 3 M17 -21 l-11 3" stroke="#A32A18" stroke-width="2"/>'; }],
    frogsmall: ["park", function () { return A9(-6, 0, 0.6, frog(0, 0, 1, false)) + '<path d="M34 0 V-26 M28 0 h12 M28 -26 h12" stroke="#7A4FD8" stroke-width="3.5"/>'; }],
    froghigh: ["park", function () { return A9(0, -54, 0.6, frog(0, 0, 1, false), "jump6v") + '<path d="M0 -4 V-40 M-9 -30 L0 -42 L9 -30" stroke="#7A4FD8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }],
    windy: ["park", function () { return '<g class="sw9v"><path d="M-46 0 Q-40 -34 -20 -62" stroke="#8A5A20" stroke-width="8" fill="none"/><ellipse cx="-6" cy="-72" rx="34" ry="20" fill="#2FB36B" stroke="#16733F" stroke-width="3"/></g><path d="M-80 -88 h60 q16 -2 10 -13 q-8 -7 -14 2 M10 -40 h56 q16 2 10 13 q-8 7 -14 -2 M-10 -22 h44" stroke="#4FA3E8" stroke-width="5" fill="none" stroke-linecap="round"/>'; }],
    hatfly: ["park", function () { return K9("Kim", -34, { sad: 1 }) + A9(38, -72, 0.95, THING.hat, "bob6v") + '<path d="M-8 -60 h20 M-4 -72 h16 M-2 -84 h14" stroke="#4FA3E8" stroke-width="4" stroke-linecap="round"/>'; }],
    dogsad: ["park", function () { return dg(0, 0.85) + txt(-30, -62, 17, "#2F6FD6", "boo-hoo!") + '<path class="rain6v" d="M37 -34 q-5 8 0 12 q5 -4 0 -12Z" fill="#4FA3E8"/><path class="rain6v" style="animation-delay:.6s" d="M30 -34 q-5 8 0 12 q5 -4 0 -12Z" fill="#4FA3E8"/>'; }],
    bonegone: ["park", function () { return '<path d="M-44 -14 H44 L34 6 H-34Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="3"/><ellipse cy="-14" rx="44" ry="8" fill="#2F6FD6"/>' + think9(0, -72, THING.bone) + '<path d="M-22 -92 L22 -52" stroke="#E5533D" stroke-width="6" stroke-linecap="round"/>'; }],
    clap: ["park", function () { return K9("Kim", -28, null, "hop7v") + K9("Ben", 28, null, "hop7v") + txt(-60, -66, 18, "#C23A6B", "clap!") + txt(58, -80, 18, "#2F6FD6", "clap!"); }],
    miawin: ["park", function () { return '<rect x="-34" y="-16" width="68" height="18" rx="3" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/>' + txt(0, -1, 15, "#7A5200", "1") + A9(0, -16, 0.92, K9("Mia", 0), "bob6v") + '<g transform="translate(38 -58)"><path d="M-11 -15 H11 Q11 5 0 7 Q-11 5 -11 -15Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5"/><path d="M0 7 V14 M-8 15 H8" stroke="#C99A00" stroke-width="4"/></g>'; }],
    miatired: ["room", function () { return K9("Mia", -4, { sleep: 1 }, "sw9v") + zz9(24, -66); }],
    miabed: ["night", function () { return '<rect x="-62" y="-40" width="9" height="40" rx="3" fill="#A86F36"/><rect x="56" y="-28" width="8" height="28" rx="3" fill="#A86F36"/>' + '<g transform="translate(-54 -22) rotate(90) translate(0 0)">' + "</g>" + '<rect x="-58" y="-20" width="118" height="14" rx="4" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>' + '<ellipse cx="-34" cy="-27" rx="19" ry="9" fill="#FFE7B0"/><circle cx="-32" cy="-34" r="13" fill="#F6C9A0"/><path d="M-45 -32 Q-48 -52 -31 -50 Q-15 -50 -19 -34 Q-30 -44 -45 -32Z" fill="#1E1A24"/><path d="M-39 -33 q3 3 6 0 M-29 -33 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none"/><path d="M-18 -32 Q20 -44 60 -28 V-8 H-18Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="2.5"/>' + zz9(-14, -56); }],
    pizza: ["room", function () { return K9("Ben", -14, { eat: 1 }) + A9(22, -44, 0.9, '<path d="M-26 -14 Q0 -30 26 -14 L0 30Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3" stroke-linejoin="round"/><path d="M-26 -14 Q0 -30 26 -14" stroke="#B5763A" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-6" cy="-6" r="5" fill="#E5533D"/><circle cx="8" cy="-2" r="5" fill="#E5533D"/><circle cx="0" cy="12" r="4" fill="#E5533D"/>', "munch9v"); }],
    moface: ["park", function () { return A9(0, 0, 0.72, mo(0, 0, 1), "bob6v"); }],
    mosleep: ["room", function () { return A9(20, -6, 0.62, '<g transform="rotate(-84)">' + mo(0, 0, 1) + "</g>") + zz9(24, -58); }],
    mojump: ["park", function () { return A9(0, 0, 0.62, mo(0, 0, 1), "jump6v"); }],
    kimkite: ["park", function () { return K9("Kim", -20) + kite6(-6, -32, 34, -72); }],
    duckswim: ["pool", function () { return A9(0, 6, 1.1, duck(0, 0, 1), "bob6v"); }],
    benguitar: ["park", function () { return K9("Ben", 0) + '<g transform="translate(2 -30) rotate(-24)"><ellipse cx="-8" rx="17" ry="13" fill="#E8A34B" stroke="#8A5A20" stroke-width="3"/><ellipse cx="8" rx="12" ry="10" fill="#E8A34B" stroke="#8A5A20" stroke-width="3"/><circle r="5" fill="#5B3A1E"/><rect x="16" y="-3" width="34" height="6" fill="#8A5A20"/></g>' + txt(-44, -62, 26, "#7A4FD8", "♪"); }],
    trainstop: ["park", function () { return '<g transform="translate(0 0) scale(1.5)"><path d="M-22 -30 v-12 h10 v12Z" fill="#A32A18"/><rect x="-30" y="-30" width="60" height="26" rx="6" fill="#E5533D" stroke="#1E2A4A" stroke-width="3"/><rect x="-6" y="-25" width="14" height="11" fill="#CFEFFF"/><circle cx="-16" cy="-3" r="7" fill="#1E2A4A"/><circle cx="14" cy="-3" r="7" fill="#1E2A4A"/></g>'; }],
    boat: ["pool", function () { return A9(0, 4, 0.9, '<g class="bob6v"><path d="M4 -34 V-96 L52 -40Z" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/>' + K9("Kim", -28) + K9("Ben", 8) + '<path d="M-62 -34 H58 L42 6 H-46Z" fill="#E5533D" stroke="#A32A18" stroke-width="3"/></g>'); }],
    catfish: ["room", function () { return ct(-34, 0.95) + '<path d="M8 -12 H72 M14 -12 V0 M66 -12 V0" stroke="#8A5A20" stroke-width="5"/><circle cx="40" cy="-40" r="27" fill="#CFEFFF" stroke="#5B6B86" stroke-width="3"/><path d="M15 -48 Q40 -56 65 -48 A27 27 0 0 1 40 -13 A27 27 0 0 1 15 -48Z" fill="#7CC8F2"/><g class="bob6v"><path d="M26 -34 q12 -13 26 0 q-14 13 -26 0Z M28 -34 l-9 -8 v16Z" fill="#FF8A3C" stroke="#C2540A" stroke-width="2"/><circle cx="44" cy="-36" r="2" fill="#1E2A4A"/></g>'; }],
    kinghill: ["park", function () { return '<path d="M-84 6 Q-50 -52 0 -54 Q50 -52 84 6Z" fill="#7CC95F" stroke="#4E9A3B" stroke-width="3"/>' + A9(0, -50, 0.42, mo(0, 0, 1) + '<path d="M-24 -86 L-28 -116 L-12 -102 L0 -122 L12 -102 L28 -116 L24 -86Z" fill="#FFD84D" stroke="#C99A00" stroke-width="4" stroke-linejoin="round"/>', "bob6v"); }],
    catin: ["room", function () { return '<rect x="-20" y="-84" width="56" height="84" fill="#A8DE8E" stroke="#8A5A20" stroke-width="5"/><path d="M36 -84 L62 -96 V10 L36 0Z" fill="#C98F4B" stroke="#8A5A20" stroke-width="3" stroke-linejoin="round"/><circle cx="55" cy="-40" r="3.5" fill="#FFD84D"/>' + ct(-2, 0.8, "bob6v") + K9("Kim", -60, null, "bob6v"); }],
    frogsnow: ["snow", function () { return A9(0, 0, 1.05, frog(0, 0, 1), "jump6v") + '<path d="M-86 -4 q14 -30 30 -4Z M52 -2 q14 -30 30 -2Z" fill="#fff" stroke="#8FB4D4" stroke-width="2"/>'; }],
    moonbig: ["night", function () { return '<circle cx="24" cy="-60" r="36" fill="#FFE68A" stroke="#E0B400" stroke-width="3"/><g fill="#F3D05A"><circle cx="12" cy="-70" r="7"/><circle cx="36" cy="-50" r="9"/><circle cx="34" cy="-78" r="5"/></g>' + K9("Ben", -54); }]

  };
  function back9(k) {
    if (k === "dark") return '<rect x="-100" y="-112" width="200" height="134" fill="#4A5578"/><rect x="-100" y="0" width="200" height="24" fill="#39415E"/><rect x="60" y="-96" width="28" height="30" fill="#1E2A4A" stroke="#8A97AD" stroke-width="3"/>';
    if (k === "night") return '<rect x="-100" y="-112" width="200" height="134" fill="#27336B"/>' + [[-70, -90], [-34, -72], [0, -98], [40, -84], [76, -96], [70, -56], [-80, -50]].map(function (p, i) { return gAt(p[0], p[1], 1, '<g class="tw9v" style="animation-delay:' + i * 0.2 + 's">' + star5(6, "#FFE68A", "#FFE68A") + "</g>"); }).join("") + '<path d="M-100 0 H100 V24 H-100Z" fill="#3F5B4A"/>';
    if (k === "snow") return '<rect x="-100" y="-112" width="200" height="134" fill="#C9DDF0"/><path d="M-100 -4 Q-40 -16 20 -5 T100 -8 V24 H-100Z" fill="#fff"/>';
    return back6({ bg: k === "rain" ? "park" : k, prop: k === "rain" ? "rain" : "" });
  }
  function pic9(id, x, y, s, k) {
    var v = V9[k], C = id + "c";
    return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><defs><clipPath id="' + C + '"><rect x="-95" y="-110" width="190" height="126" rx="12"/></clipPath></defs><g class="pb6"><g clip-path="url(#' + C + ')">' + back9(v[0]) + v[1]() + (v[0] === "pool" ? '<g class="wvv"><path d="M-110 -14 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V30 H-110Z" fill="#4FA3E8"/></g>' : "") + '</g><rect x="-95" y="-110" width="190" height="126" rx="12" fill="none" stroke="#5B6B86" stroke-width="5"/></g></g>';
  }

  return pic9;
  })();
