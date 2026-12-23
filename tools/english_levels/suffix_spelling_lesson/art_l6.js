
  /* ---------- Level 6 people: Kim, Mia, Ben ---------- */
  var MIA = { girl: 1, shirt: "#7A4FD8", hair: "#2B1B0E" }, BEN = { shirt: "#2F6FD6", hair: "#2B1B0E", pants: "#3E5C99" };
  function mia(x, o, s) { var k = {}, p; for (p in MIA) k[p] = MIA[p]; for (p in (o || {})) k[p] = o[p]; return kid("mia", x, GY, s || 0.82, k); }
  function ben(x, o, s) { var k = {}, p; for (p in BEN) k[p] = BEN[p]; for (p in (o || {})) k[p] = o[p]; return kid("ben", x, GY, s || 0.82, k); }
  // wrap a picture so it moves (jump, dance, hop) without touching its own transform
  function moving(c, html, delay) { return '<g class="' + c + '"' + (delay ? ' style="animation-delay:' + delay + 's"' : "") + ">" + html + "</g>"; }

  /* ---------- little animals and things ---------- */
  function duck(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-12" rx="20" ry="13" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><path d="M-20 -16 q-10 -6 -6 4Z" fill="#FFD84D"/><circle cx="12" cy="-30" r="10" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cx="15" cy="-32" r="2.2" fill="#1E2A4A"/><path d="M21 -29 l10 2 -10 3Z" fill="#FF8A1F"/></g>'; }
  function drops(x, y) { var h = ""; [[-16, 0], [4, -10], [22, 4], [-4, 14]].forEach(function (p, i) { h += '<path class="rain6" style="animation-delay:-' + ((i * 0.37 + x * 0.013) % 1.1).toFixed(2) + 's" d="M' + (x + p[0]) + " " + (y + p[1]) + ' q-4 7 0 9 q4 -2 0 -9Z" fill="#4FA3E8"/>'; }); return h; }
  function frog(x, y, s, hat) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-14" rx="22" ry="15" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><ellipse cx="-14" cy="-2" rx="9" ry="4" fill="#3FA867"/><ellipse cx="14" cy="-2" rx="9" ry="4" fill="#3FA867"/><circle cx="-10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="-10" cy="-31" r="4" fill="#fff"/><circle cx="10" cy="-31" r="4" fill="#fff"/><circle cx="-9" cy="-31" r="2" fill="#1E2A4A"/><circle cx="11" cy="-31" r="2" fill="#1E2A4A"/><path d="M-8 -14 q8 6 16 0" stroke="#1E2A4A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    (hat ? '<g transform="translate(0 -40)"><ellipse cx="0" cy="0" rx="20" ry="5" fill="#E5533D"/><path d="M-11 0 q0 -20 11 -20 q11 0 11 20Z" fill="#E5533D"/><rect x="-11" y="-6" width="22" height="4" fill="#FFD84D"/></g>' : "") + "</g>"; }
  function kite(x, y, hx, hy) { return '<path d="M' + hx + " " + hy + " Q" + ((hx + x) / 2 + 20) + " " + ((hy + y) / 2) + " " + x + " " + (y + 26) + '" stroke="#5B6B86" stroke-width="2" fill="none"/><g class="wv"><path d="M' + x + " " + (y - 26) + " l20 24 -20 28 -20 -28Z" + '" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3"/><path d="M' + x + " " + (y - 26) + " V" + (y + 26) + " M" + (x - 20) + " " + (y - 2) + " H" + (x + 20) + '" stroke="#C23A6B" stroke-width="2"/><path d="M' + x + " " + (y + 26) + " q-8 10 0 18 q8 8 0 16" + '" stroke="#FFB020" stroke-width="3" fill="none"/></g>'; }
  function apple(x, y) { return '<g transform="translate(' + x + " " + y + ')"><circle r="11" fill="#E5533D"/><path d="M0 -10 q2 -6 6 -6" stroke="#5B3A1E" stroke-width="2" fill="none"/><ellipse cx="6" cy="-13" rx="4" ry="2" fill="#4FBF7A"/></g>'; }
  function mud(x, y) { return '<g fill="#8A5A20"><circle cx="' + (x - 10) + '" cy="' + (y - 22) + '" r="5"/><circle cx="' + (x + 8) + '" cy="' + (y - 14) + '" r="6"/><circle cx="' + (x + 18) + '" cy="' + (y - 30) + '" r="4"/><circle cx="' + (x - 20) + '" cy="' + (y - 8) + '" r="3.5"/></g>'; }
  function school(x) { return '<g transform="translate(' + x + " " + GY + ')"><rect x="-44" y="-80" width="88" height="80" fill="#F7B6C8" stroke="#C23A6B" stroke-width="3"/><path d="M-52 -80 L0 -112 L52 -80Z" fill="#E5533D"/><rect x="-12" y="-36" width="24" height="36" fill="#A86F36"/><rect x="-36" y="-66" width="18" height="16" fill="#CFEFFF"/><rect x="18" y="-66" width="18" height="16" fill="#CFEFFF"/></g>'; }
  function bigCake(x) { return '<g transform="translate(' + x + " " + GY + ') scale(2.2)">' + '<rect x="-26" y="-6" width="52" height="6" rx="3" fill="#C9D7E8"/><rect x="-22" y="-34" width="44" height="28" rx="5" fill="#F7B6C8"/><rect x="-16" y="-52" width="32" height="18" rx="4" fill="#FFE0EA"/><path d="M-22 -26 q5 5 11 0 q5 5 11 0 q5 5 11 0 q5 5 11 0" stroke="#fff" stroke-width="3" fill="none"/><rect x="-2" y="-62" width="4" height="10" fill="#4FA3E8"/><path d="M0 -68 q3 3 0 6 q-3 -3 0 -6Z" fill="#FFB020"/></g>'; }
  // a mouse-sized pair of socks over Mo's feet (Mo at x, y, scale s); same = the socks match
  function sock(dx, c) { return '<path d="M' + (dx - 7) + ' -20 h12 v12 q0 4 4 4 h4 q6 0 6 6 v2 h-26Z" fill="' + c + '" stroke="#1E2A4A" stroke-width="2"/><rect x="' + (dx - 7) + '" y="-20" width="12" height="4" fill="#fff"/>'; }
  function moS(x, y, s, same) { return mo(x, y, s).replace(/<\/g><\/g><\/g>$/, '<g id="socks">' + sock(-16, "#E5533D") + sock(10, same ? "#E5533D" : "#2F6FD6") + "</g></g></g></g>"); }
  // a big pair of socks to hold up (cx, cy): match or not
  function sockPair(id, cx, cy, same, nomark) { var a = '<path d="M-12 -40 h20 v34 q0 6 6 6 h10 q10 0 10 10 v4 h-46Z" fill="#E5533D" stroke="#1E2A4A" stroke-width="3"/><rect x="-12" y="-40" width="20" height="8" fill="#fff"/>', b = a.replace("#E5533D", same ? "#E5533D" : "#2F6FD6"); return '<g id="' + id + '" transform="translate(' + cx + " " + cy + ')"><g class="pop"><g transform="translate(-30 0)">' + a + '</g><g transform="translate(24 0)">' + b + "</g>" + (nomark ? "" : same ? '<g transform="translate(0 -58)"><circle r="14" fill="#2FB36B"/><path d="M-7 0 l5 5 9 -10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>' : '<g transform="translate(0 -58)"><circle r="14" fill="#E5533D"/><path d="M-6 -6 l12 12 M6 -6 l-12 12" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>') + "</g></g>"; }

  /* ---------- Bolt's Match Machine: WHO screen + VERB screen, a lamp on top ---------- */
  var MMX = 236;
  function gear(id, x, y, r) { var h = '<g transform="translate(' + x + " " + y + ')"><g id="' + id + '" class="gear">'; for (var a = 0; a < 360; a += 45) h += '<rect x="-5" y="' + (-r - 7) + '" width="10" height="12" rx="2" fill="#8FA3C0" transform="rotate(' + a + ')"/>'; return h + '<circle r="' + r + '" fill="#AEB8C8" stroke="#5B6B86" stroke-width="3"/><circle r="' + (r / 3) + '" fill="#5B6B86"/></g></g>'; }
  function machine6() {
    var x = MMX;
    return '<g id="mm"><g id="mmb" class="mmb">' +
      '<rect x="' + (x - 96) + '" y="226" width="22" height="20" rx="5" fill="#5B6B86"/><rect x="' + (x + 74) + '" y="226" width="22" height="20" rx="5" fill="#5B6B86"/>' +
      gear("gr1", x - 120, 150, 16) + gear("gr2", x + 120, 196, 14) +
      '<path d="M' + x + ' 120 V98" stroke="#5B6B86" stroke-width="6"/>' +
      '<circle id="mglow" cx="' + x + '" cy="82" r="27" fill="#FFFFFF"/><circle id="mlamp" cx="' + x + '" cy="82" r="17" fill="#C9D2DE" stroke="#5B6B86" stroke-width="4"/>' +
      '<rect x="' + (x - 118) + '" y="118" width="236" height="112" rx="22" fill="#FFB020" stroke="#B36B00" stroke-width="5"/>' +
      '<text x="' + (x - 56) + '" y="140" text-anchor="middle" font-size="13" font-weight="900" fill="#6B3A00" style="font-family:Nunito,sans-serif">WHO</text>' +
      '<text x="' + (x + 56) + '" y="140" text-anchor="middle" font-size="13" font-weight="900" fill="#6B3A00" style="font-family:Nunito,sans-serif">VERB</text>' +
      '<rect id="mwr" x="' + (x - 110) + '" y="146" width="108" height="50" rx="10" fill="#1E2A4A" stroke="#6B3A00" stroke-width="4"/>' +
      '<rect id="mdr" x="' + (x + 2) + '" y="146" width="108" height="50" rx="10" fill="#1E2A4A" stroke="#6B3A00" stroke-width="4"/>' +
      '<text id="mwho" x="' + (x - 56) + '" y="179" text-anchor="middle" font-size="22" font-weight="600" fill="#7CF2A8" style="font-family:Fredoka,sans-serif"></text>' +
      '<text id="mdoes" x="' + (x + 56) + '" y="179" text-anchor="middle" font-size="22" font-weight="600" fill="#7CF2A8" style="font-family:Fredoka,sans-serif"></text>' +
      '<path id="mmouth" d="M' + (x - 22) + ' 208 q22 14 44 0" stroke="#6B3A00" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<g id="mspark"></g></g></g>';
  }
  // what the screens say; a long word gets a smaller font
  function scrSet(id, html) { var t = $(id); if (!t) return; t.innerHTML = html; var n = html.replace(/<[^>]+>/g, "").length; t.setAttribute("font-size", n > 9 ? 15 : n > 7 ? 18 : 22); }
  function mWho(h) { scrSet("mwho", h); }
  function mDoes(h) { scrSet("mdoes", h); }
  var SY = function (t) { return '<tspan fill="#FFD84D">' + t + "</tspan>"; };
  // the lamp: g = green (they match), r = red (they don't), nothing = off
  function lamp(c) {
    var l = $("mlamp"), gl = $("mglow"), m = $("mmouth"); if (!l) return;
    l.setAttribute("fill", c === "g" ? "#2FB36B" : c === "r" ? "#E5533D" : "#C9D2DE");
    if (gl) { gl.setAttribute("fill", c === "g" ? "#C8F5DA" : c === "r" ? "#FFD3CC" : "#FFFFFF"); gl.classList.remove("lpls"); if (c) { void gl.getBoundingClientRect(); gl.classList.add("lpls"); } }
    if (m) m.setAttribute("d", c === "r" ? "M" + (MMX - 22) + " 216 q22 -14 44 0" : "M" + (MMX - 22) + " 208 q22 14 44 0");
    var w = $("mwr"), d = $("mdr"); [w, d].forEach(function (e) { if (e) e.setAttribute("stroke", c === "g" ? "#2FB36B" : c === "r" ? "#E5533D" : "#6B3A00"); });
  }
  function gears(on) { cls("gr1", "spin", on !== false); cls("gr2", "spin", on !== false); }
  // green: lamp, ding, the gears turn and the machine bounces
  function matchYes() { lamp("g"); gears(true); cls("mmb", "mjoy", false); var b = $("mmb"); if (b) void b.getBoundingClientRect(); cls("mmb", "mjoy"); later(function () { cls("mmb", "mjoy", false); gears(false); }, 1300); }
  // red: lamp, sparks and a shake
  function matchNo() {
    lamp("r"); SFX.boing(); cls("mmb", "shake2", false); var b = $("mmb"); if (b) void b.getBoundingClientRect(); cls("mmb", "shake2");
    var sp = $("mspark"); if (sp) sp.innerHTML = [[-40, 70], [40, 70], [0, 52]].map(function (p, i) { return '<g transform="translate(' + (MMX + p[0]) + " " + p[1] + ')"><g class="pop" style="animation-delay:' + i * 0.08 + 's"><path d="M0 -12 L4 -3 L12 -2 L5 3 L7 12 L0 7 L-7 12 L-5 3 L-12 -2 L-4 -3Z" fill="#FFD84D" stroke="#E5533D" stroke-width="2"/></g></g>'; }).join("");
    later(function () { cls("mmb", "shake2", false); var s2 = $("mspark"); if (s2) s2.innerHTML = ""; }, 900);
  }
  // an "s" hops from one screen to the other (from = "d" verb screen or "w" who screen)
  function sHop(from) {
    var x0 = from === "d" ? MMX + 92 : MMX - 20, x1 = from === "d" ? MMX - 20 : MMX + 92;
    add('<g id="shop" class="mv" style="transform:translate(' + x0 + 'px,172px)"><g class="hopr"><circle r="15" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/><text y="7" text-anchor="middle" font-size="22" font-weight="900" fill="#6B4E00" style="font-family:Fredoka,sans-serif">s</text></g></g>');
    SFX.whoosh(); later(function () { moveTo("shop", (x0 + x1) / 2, 104, 0, 450); }, 80); later(function () { moveTo("shop", x1, 172, 0, 450); }, 540); later(function () { rm("shop"); SFX.pop(); }, 1050);
    return 1100;
  }

  /* ---------- the usual stage: Bolt, the machine, the picture window ---------- */
  function stage6(label, old, extra) { CUR = "t"; show(svg(BG + P0() + machine6() + win1("t", label || "TODAY", !!old) + (extra || ""))); }
  var MOX = 380, MOY = 318;
  function pic(html, bk) { var b = $("wbkt"); if (b) b.innerHTML = bk ? BK[bk]() : ""; wact(html); }

  // who speaks: t = Bolt, m = Mo, a = Kim
  function speakerEl(key) { var s = SPK[key]; if (s === "t") return $("prof"); if (s === "m") return $("mo"); if (s === "a") return $("kim"); return null; }
