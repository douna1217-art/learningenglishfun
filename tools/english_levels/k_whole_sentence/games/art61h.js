  /* helpers of the level before that are used again */
  function cd60(t, x, y, fs, o) { o = o || {}; var w = function (f) { return t.split(" ").reduce(function (s, q) { return s + (o.hide && prp60(q) ? f * 3.2 : wd20(q, f)) + f * 0.28; }, f * 0.9); }; while (w(fs) > (o.max || 560)) fs *= 0.98; return gAt(x, y, 1, '<g class="' + (o.pop ? "pop28" : "") + '">' + crd60(t, Object.assign({ fs: fs }, o)) + "</g>"); }
  function sbx60(h, vb, x, y, w, hh, id) { return '<svg' + (id ? ' id="' + id + '"' : "") + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" viewBox="' + vb + '">' + h + "</svg>"; }
  function hd60(x, y, c, k) { return '<circle cx="' + x + '" cy="' + y + '" r="7.500" fill="' + (c || "#A9714B") + '"' + s19(k || "#53301A", 3) + "/>"; }
  function wait60(n, f) { var k = 0; return function () { if (++k === n) f(); }; }
  function at60(e) { var b = $("sv").getBoundingClientRect(), k = 600 / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; }
  function drag60(id, dn, mv, up) {
    $(id).addEventListener("pointerdown", function (e) {
      var q = at60(e), pid = e.pointerId; if (dn(q[0], q[1]) === false) return; e.preventDefault();
      function m(ev) { if (ev.pointerId !== pid) return; if (!$("sv")) return u(ev); var z = at60(ev); mv(z[0], z[1]); }
      function u(ev) { if (ev.pointerId !== pid) return; window.removeEventListener("pointermove", m); window.removeEventListener("pointerup", u); window.removeEventListener("pointercancel", u); if (!$("sv")) return; var z = at60(ev); up(z[0], z[1], ev.type !== "pointerup"); }
      window.addEventListener("pointermove", m); window.addEventListener("pointerup", u); window.addEventListener("pointercancel", u);
    });
  }
  function arm60(c, d, k) { return '<path d="' + d + '" fill="none"' + s19("#1E2A4A", 13) + '/><path d="' + d + '" fill="none"' + s19(c, 8) + "/>"; }
  function dc60(h, x, y, s, i, c) { return gAt(x, y, s, '<g class="' + (c || "jig57") + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  function brs60(w, c) { return fr59(w, { f: "laugh" }) + arm60(c, "M16 -54 Q44 -54 34 -84") + '<g class="saw60"><g transform="translate(26 -96) rotate(60)">' + R30(-16, -5, 32, 10, 5, "#8A4FE0", "#36207A", 3) + '<path d="M-12 5 v7 M-6 5 v7 M0 5 v7 M6 5 v7 M12 5 v7"' + s19("#36207A", 3) + "/></g></g>" + hd60(35, -86, "#F6C9A0", "#1E2A4A"); }
  function cnc60(w, i, still) {
    var Q = { Kim: ["#F6C9A0", "#E5324E", "#7A1210", "#E5324E"], Mia: ["#F6C9A0", "#8A4FE0", "#36207A", "#8A4FE0"], duck: ["#FF9A3D", "#2F9FE0", "#17507A", ""], ostrich: ["#F2A08C", "#E5324E", "#7A1210", ""], Ben: ["#2A3F78", "", "", "#1E2A4A"] }[w], os = w === "ostrich", dk = w === "duck", hy = os ? -58 : dk ? -22 : -34, L = os ? 58 : dk ? 30 : 38;
    var leg = function (x) { return '<path d="M0 0 V' + (L - 5) + '"' + s19("#1E2A4A", dk || os ? 11 : 16) + '/><path d="M0 0 V' + (L - 5) + '"' + s19(Q[0], dk || os ? 6 : 10) + "/>" + (Q[3] ? '<path d="M-8 ' + (L - 16) + " H8 V" + (L - 7) + " H16 V" + L + ' H-8Z" fill="' + Q[3] + '"' + s19("#1E2A4A", 3.4) + "/>" : '<path d="M-6 ' + L + " L0 " + (L - 9) + " L16 " + L + 'Z" fill="' + Q[0] + '"' + s19("#1E2A4A", 3.4) + "/>"); };
    var up = os ? sbx60(ost57({ arm: "" }), "-80 -260 160 204", -80, -260, 160, 204) : sbx60(fr59(w, { up: 1, f: w === "duck" ? "" : "laugh" }), "-60 -150 120 " + (150 + hy + 4), -60, -150, 120, 150 + hy + 4);
    var sk = Q[1] ? '<path d="M-20 ' + (hy - 14) + " H20 L46 " + (hy + 14) + ' q-9 12 -18 0 q-9 12 -18 0 q-10 12 -20 0 q-9 12 -18 0 q-9 12 -18 0Z" fill="#fff"' + s19(Q[2], 3.4) + '/><path d="M-20 ' + (hy - 14) + " H20 L41 " + (hy + 6) + ' q-8 10 -16 0 q-8 10 -17 0 q-8 10 -16 0 q-8 10 -17 0 q-8 10 -16 0Z" fill="' + Q[1] + '"' + s19(Q[2], 3.4) + "/>" : "";
    return gAt(-9, hy, 1, leg()) + sk + up + '<g class="kck60' + (i % 2 ? " b" : "") + (still ? " st" : "") + '" style="--k:' + (dk ? 1.75 : os ? 1.05 : 1.45) + ';transform-origin:9px ' + hy + 'px">' + gAt(9, hy, 1, leg()) + "</g>" + '<circle cx="9" cy="' + (hy - (Q[1] ? 1 : 0)) + '" r="' + (dk || os ? 11 : 13) + '" fill="' + (Q[1] || Q[0]) + '"/>';
  }
  function snore60() { SFX.snr59(0.35); }
  function ice60(c) { return '<path d="M-9 -20 L0 4 L9 -20Z" fill="#E9B36A"' + s19("#7A4A1C", 3) + '/><circle cy="-27" r="12" fill="' + (c || "#FF9EC4") + '"' + s19("#8E1F5B", 3) + '/><circle cx="-3" cy="-31" r="3" fill="#fff"/>'; }
  function sou60() { return '<path d="M-26 -22 H26 Q24 0 0 0 Q-24 0 -26 -22Z" fill="#E5483D"' + s19("#7A1210", 4) + '/><ellipse cy="-22" rx="26" ry="6" fill="#B8E06A"' + s19("#7A1210", 3.4) + '/><path d="M-9 -34 q-5 -7 0 -13 M9 -34 q-5 -7 0 -13" fill="none"' + s19("#fff", 4) + "/>"; }
