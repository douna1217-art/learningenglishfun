  // the start screen's background, drawn from each level's own games (light colours, thin lines, a few slow moving parts)
  function heroBg(t) {
    var C = { zoo: ["#E1F2E6", "#CFEBD6"], words: ["#E5EBFA", "#D3DDF5"], factory: ["#F5EBD3", "#EBDDB8"], time: ["#DFF0ED", "#C9E6E1"] }[t] || ["#E4EDF9", "#D3E0F3"];
    var g = C[0], d = C[1], s = "";
    s += '<defs><pattern id="hgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke="' + g + '" stroke-width="1.5"/></pattern></defs><rect width="1000" height="440" fill="url(#hgrid)"/>';
    function gear(x, y, r, cls) {
      var p = "", n = 10, i, a;
      for (i = 0; i < n; i++) { a = i * Math.PI * 2 / n; p += '<rect x="' + (x - 6) + '" y="' + (y - r - 9) + '" width="12" height="14" rx="3" fill="' + d + '" transform="rotate(' + (a * 180 / Math.PI).toFixed(1) + " " + x + " " + y + ')"/>'; }
      return '<g class="' + cls + '">' + p + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + d + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.45).toFixed(1) + '" fill="#fff"/></g>';
    }
    if (t === "zoo") {
      s += '<path d="M0 380 Q160 330 330 372 T660 360 T1000 350 V440 H0Z" fill="#DDF2E2"/><path d="M0 410 Q220 372 470 404 T1000 392 V440 H0Z" fill="#CFEBD6"/>';
      s += '<path d="M600 404 H1000 M620 404 V376 M680 404 V376 M740 404 V376 M800 404 V376 M860 404 V376 M920 404 V376 M980 404 V376 M600 386 H1000" stroke="#C3E3CC" stroke-width="5" stroke-linecap="round"/>';
      [[70, 70, 20], [930, 60, -30], [520, 34, 50], [40, 250, -10]].forEach(function (l) { s += '<g class="drift" transform="translate(' + l[0] + " " + l[1] + ") rotate(" + l[2] + ')"><path d="M0 -26 Q22 -6 0 26 Q-22 -6 0 -26Z" fill="#CFEBD6"/><path d="M0 -20 V20" stroke="#F1FAF3" stroke-width="3"/></g>'; });
      [[180, 300], [228, 276], [276, 300]].forEach(function (p) { s += '<g transform="translate(' + p[0] + " " + p[1] + ')" fill="#D3EDDA"><ellipse cx="0" cy="6" rx="10" ry="8"/><circle cx="-9" cy="-8" r="4"/><circle cx="0" cy="-12" r="4"/><circle cx="9" cy="-8" r="4"/></g>'; });
    } else if (t === "words") {
      var tiles = [[60, 60, "a", "#FFE1DB", "#F5B8AA"], [900, 70, "b", "#DCE9FF", "#A9C4F2"], [80, 330, "N", "#DCE9FF", "#A9C4F2"], [930, 330, "V", "#FFE1DB", "#F5B8AA"], [965, 200, "A", "#FFF1B8", "#EED57A"]];
      tiles.forEach(function (q, i) { s += '<g class="drift" style="animation-delay:' + (i * 0.5) + 's"><rect x="' + (q[0] - 26) + '" y="' + (q[1] - 26) + '" width="52" height="52" rx="12" fill="' + q[3] + '" stroke="' + q[4] + '" stroke-width="3"/><text x="' + q[0] + '" y="' + (q[1] + 11) + '" text-anchor="middle" font-size="30" font-weight="700" fill="' + q[4] + '" style="font-family:Fredoka,sans-serif">' + q[2] + "</text></g>"; });
      s += '<g fill="#fff" stroke="' + d + '" stroke-width="3"><path d="M30 380 h120 a14 14 0 0 1 14 14 v28 a14 14 0 0 1 -14 14 h-80 l-18 16 v-16 h-22 a14 14 0 0 1 -14 -14 v-28 a14 14 0 0 1 14 -14Z"/></g>';
      s += '<g fill="' + d + '"><circle cx="60" cy="409" r="5"/><circle cx="82" cy="409" r="5"/><circle cx="104" cy="409" r="5"/></g>';
    } else if (t === "factory") {
      s += '<rect x="0" y="396" width="1000" height="44" fill="#F6E7C1"/>';
      for (var i = 0; i < 1000; i += 20) s += '<rect x="' + i + '" y="396" width="3" height="' + (i % 100 === 0 ? 22 : 12) + '" fill="#E2CC94"/>';
      s += '<g fill="#fff" stroke="' + d + '" stroke-width="3"><rect x="846" y="340" width="30" height="40" rx="6"/><rect x="886" y="316" width="30" height="64" rx="6"/><rect x="926" y="284" width="30" height="96" rx="6"/></g>';
      s += gear(70, 70, 34, "spin") + gear(126, 118, 22, "spinb") + gear(940, 70, 30, "spin");
    } else if (t === "time") {
      s += '<g transform="translate(910 320)"><circle r="150" fill="none" stroke="' + d + '" stroke-width="4"/><circle r="128" fill="none" stroke="' + g + '" stroke-width="3"/>';
      for (var k = 0; k < 12; k++) s += '<rect x="-3" y="-146" width="6" height="' + (k % 3 ? 12 : 22) + '" rx="3" fill="' + d + '" transform="rotate(' + (k * 30) + ')"/>';
      s += '<g class="spin" style="transform-box:view-box;transform-origin:910px 320px;animation-duration:60s"><rect x="-4" y="-100" width="8" height="100" rx="4" fill="' + d + '"/></g><circle r="10" fill="' + d + '"/></g>';
      s += gear(80, 70, 32, "spin") + gear(134, 118, 20, "spinb");
      s += '<ellipse cx="500" cy="420" rx="520" ry="70" fill="none" stroke="' + g + '" stroke-width="4"/><circle class="drift" cx="200" cy="380" r="9" fill="' + d + '"/><circle class="drift" cx="760" cy="374" r="7" fill="' + d + '" style="animation-delay:1s"/>';
    }
    return '<div class="hbg"><svg viewBox="0 0 1000 440" preserveAspectRatio="xMidYMid slice">' + s + "</svg></div>";
  }
  function heroStars(t) {
    var P = { zoo: ["#7FCF95", "#F2B33D"], words: ["#7CA8F0", "#F5A08C"], factory: ["#F2B33D", "#E8742C"], time: ["#3CC2B0", "#F2B33D"] }[t] || ["#7CA8F0", "#F2B33D"], h = "";
    [[4, 12], [44, 6], [92, 14], [96, 60], [62, 92], [36, 82]].forEach(function (s, i) { h += '<i class="hst" style="left:' + s[0] + "%;top:" + s[1] + "%;background:" + P[i % 2] + ";animation-delay:" + (i * 0.37).toFixed(2) + 's"></i>'; });
    return h;
  }
