  /* ===================== Where Is the Cup? shared by the lesson and the games (Grade 1, level 3; needs everything up to ib/sport.js) =====================
     The magpie's cup is gone, wet prints lead away. 's tells whose it is: first the owner (blue), then 's (red), then the thing (orange).
     Figures stand with their feet on (0, 0); all places are 600 x 330. */
  var K41 = { own: ["#2F7FE0", "#174A8F", "#DDEEFF"], ap: "#D91E3A", thg: ["#F08A24", "#8A4300", "#FFEBD2"] };
  // "the dog's bone" as ONE text in three colours; o.the, o.plain (all dark), o.fs, middle at (x, y)
  function phr41(own, thg, x, y, o) {
    o = o || {}; var c = o.plain ? [K19, K19, K19] : [K41.own[1], K41.ap, K41.thg[1]], t = function (s, f) { return '<tspan fill="' + f + '">' + s + "</tspan>"; };
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (o.fs || 36) + '" font-weight="800" xml:space="preserve" style="font-family:Fredoka,sans-serif;white-space:pre">' + (o.the ? t("the ", o.plain ? K19 : "#4A5878") : "") + t(own, c[0]) + (o.ap === 0 ? "" : t("\u2019s", c[1])) + (thg ? t(" " + thg, c[2]) : "") + "</text>";
  }
  function phw41(own, thg, o) { o = o || {}; return wd20((o.the ? "the " : "") + own + (o.ap === 0 ? "" : "'s") + (thg ? " " + thg : ""), o.fs || 36); }
  // the phrase on a card; o.w width
  function pcd41(own, thg, o) { o = o || {}; var fs = o.fs || 36, w = o.w || phw41(own, thg, o) + 34, h = fs * 1.6; return R30(-w / 2, -h / 2, w, h, 12, "#fff", o.plain ? "#5B6B86" : "#E08A00", 5) + phr41(own, thg, 0, fs * 0.34, o); }
  /* ---------- water, bubbles, prints ---------- */
  function bbl41(r) { return '<circle r="' + r + '" fill="#DDF4FF"' + s19("#5FB4DE", Math.max(3, r * 0.1)) + '/><path d="M' + -r * 0.55 + " " + -r * 0.2 + " Q" + -r * 0.5 + " " + -r * 0.62 + " " + -r * 0.08 + " " + -r * 0.62 + '" fill="none"' + s19("#fff", Math.max(3, r * 0.18)) + "/>"; }
  function foam41(L) { return L.map(function (b) { return gAt(b[0], b[1], 1, bbl41(b[2])); }).join(""); }
  // one wet print with three long toes (nobody of the three suspects has such a foot)
  function prt41(c) { return '<path d="M0 12 Q-9 8 -7 -2 L-19 -17 M0 12 V-22 M0 12 Q9 8 7 -2 L19 -17"' + ' fill="none"' + s19(c || "#4AA8D8", 7) + '/><ellipse cy="8" rx="9" ry="8" fill="' + (c || "#4AA8D8") + '"/>' + [[-19, -18], [0, -23], [19, -18]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5.500" fill="' + (c || "#4AA8D8") + '"/>'; }).join(""); }
  function pod41(o) { return R30(-150, -52, 100, 52, 5, "#C9D2E0", "#5B6B86", 5) + R30(50, -38, 100, 38, 5, "#D9A86A", "#8A5A2E", 5) + R30(-50, -84, 100, 84, 5, "#FFD84D", "#8A5A08", 5) + tt9("1", 0, -26, 48, "#8A5A08", 800) + tt9("2", -100, -12, 34, "#33425E", 800) + tt9("3", 100, -8, 28, "#5A3410", 800); }
  /* ---------- the pond ---------- */
  function pnd41(o) { o = o || {}; var n = o.night; return lwn39({ night: n }) + '<path d="M70 330 Q40 262 170 252 Q330 238 470 254 Q590 268 556 330Z" fill="' + (n ? "#2E5F9A" : "#6CC4EE") + '"' + s19(n ? "#1B3A6A" : "#2F86B8", 5) + '/><path d="M150 284 h46 M250 304 h60 M392 282 h52"' + s19(n ? "#5C8CC8" : "#C8ECFB", 5) + "/>" + [[62, 300], [566, 306], [40, 316], [584, 326]].map(function (q) { return '<path d="M' + q[0] + " " + q[1] + " V" + (q[1] - 66) + " M" + (q[0] + 9) + " " + q[1] + " V" + (q[1] - 48) + '"' + s19("#2E7A3A", 5) + '/><path d="M' + q[0] + " " + (q[1] - 66) + ' v-18"' + s19("#7A4A1E", 11) + "/>"; }).join(""); }
  /* ---------- the frog in the golden cup; o.sing, o.hid: only bubbles over the cup, no frog ---------- */
  function frc41(o) {
    o = o || {}; var F = '<svg x="-60" y="-262" width="120" height="116" viewBox="-60 -104 120 116">' + pic38("frog", { arm: o.arm || "up", face: o.sing ? "o" : "" }) + "</svg>";
    return (o.hid ? "" : F) + cup40(o.name || "", o) + foam41([[-46, -150, 15], [-24, -158, 18], [4, -152, 16], [28, -160, 17], [48, -150, 14]].concat(o.hid ? [[-34, -180, 20], [2, -186, 24], [36, -182, 19], [-14, -212, 18], [20, -214, 17]] : []));
  }
  // a real bathtub; o.who: picture in it, o.sign: name plate
  function tub41(o) { o = o || {}; return (o.who || "") + '<path d="M-70 -4 l-8 12 M70 -4 l8 12"' + s19("#8A5A08", 9) + '/><path d="M-96 -72 H96 Q94 0 56 0 H-56 Q-94 0 -96 -72Z" fill="#fff"' + s19("#5B6B86", 5) + '/><path d="M-104 -72 H104"' + s19("#5B6B86", 15) + '/><path d="M-104 -72 H104"' + s19("#EAF1FA", 6) + "/>" + (o.dry ? "" : foam41([[-66, -82, 17], [-38, -88, 20], [-6, -82, 16], [24, -88, 20], [54, -84, 17], [76, -80, 13]])) + (o.sign || ""); }
  function twl41(c) { return '<path d="M-34 -44 H34 V40 q-9 8 -17 0 t-17 0 t-17 0 t-17 0Z" fill="' + (c || "#5DB85A") + '"' + s19("#1F5A24", 4) + '/><path d="M-34 14 H34 M-34 24 H34"' + s19("#fff", 5) + "/>"; }
  /* ---------- things with an owner ---------- */
  function shu41(c, k) { c = c || "#FF7A9C"; k = k || "#A83E62"; return '<path d="M-30 -44 H-4 V-26 Q30 -24 34 -4 H-32Z" fill="' + c + '"' + s19(k, 4) + '/><path d="M-34 0 H36"' + s19(k, 10) + '/><path d="M-32 0 H34"' + s19("#fff", 4) + '/><path d="M-2 -32 l8 -7 M5 -26 l8 -7"' + s19("#fff", 4) + "/>"; }
  function bon41() { return '<path d="M-22 -8 H22" ' + s19("#8A7A5A", 20) + '/>' + [[-26, -15], [-26, 0], [26, -15], [26, 0]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9" fill="#FFF8E2"' + s19("#8A7A5A", 4) + "/>"; }).join("") + '<path d="M-24 -8 H24"' + s19("#FFF8E2", 13) + "/>"; }
  function grs41() { return [[-24, -30, -10], [-14, -42, -7], [-4, -36, -2], [6, -46, 2], [16, -38, 8], [24, -28, 12]].map(function (q) { return '<path d="M' + q[0] * 0.5 + " 0 Q" + q[0] * 0.6 + " " + q[1] * 0.6 + " " + (q[0] + q[2]) + " " + q[1] + '" fill="none"' + s19("#1F6A2A", 11) + '/><path d="M' + q[0] * 0.5 + " 0 Q" + q[0] * 0.6 + " " + q[1] * 0.6 + " " + (q[0] + q[2]) + " " + q[1] + '" fill="none"' + s19("#6CCB5A", 5) + "/>"; }).join(""); }
  function fsh41() { return '<path d="M20 -14 L40 -28 V0Z" fill="#6FA8DC"' + s19("#1D3F6A", 4) + '/><ellipse cx="-4" cy="-14" rx="30" ry="16" fill="#8CC4F2"' + s19("#1D3F6A", 4) + '/><circle cx="-20" cy="-18" r="4" fill="#1D3F6A"/>'; }
  // a plate with food: bone | grass | fish | ""
  function plt41(f) { return '<ellipse cy="0" rx="52" ry="12" fill="#fff"' + s19("#5B6B86", 4) + '/><ellipse cy="-2" rx="34" ry="6" fill="#E4ECF7"/>' + (f ? gAt(0, -3, 1, f === "bone" ? bon41() : f === "grass" ? grs41() : fsh41()) : ""); }
  /* ---------- tails: they start at (0, 0) and go up ---------- */
  var TL41 = {
    pig: function () { return '<path d="M0 0 C-22 -10 -22 -34 0 -32 C20 -30 16 -8 0 -14 C-14 -22 -4 -52 18 -50" fill="none"' + s19("#8A2F55", 15) + '/><path d="M0 0 C-22 -10 -22 -34 0 -32 C20 -30 16 -8 0 -14 C-14 -22 -4 -52 18 -50" fill="none"' + s19("#FF9DB8", 8) + "/>"; },
    cat: function () { return '<path d="M0 0 C34 -8 30 -44 8 -52 C-14 -60 -8 -92 16 -88" fill="none"' + s19("#8A4300", 19) + '/><path d="M0 0 C34 -8 30 -44 8 -52 C-14 -60 -8 -92 16 -88" fill="none"' + s19("#F5A03C", 11) + '/><path d="M20 -28 L30 -22 M14 -48 L22 -58 M-6 -66 L4 -72"' + s19("#8A4300", 6) + "/>"; },
    dog: function () { return '<path d="M0 0 Q30 -14 26 -58" fill="none"' + s19("#5A3410", 23) + '/><path d="M0 0 Q30 -14 26 -58" fill="none"' + s19("#FFF6E8", 14) + '/><path d="M28 -44 L26 -58"' + s19("#6B4423", 14) + "/>"; },
    cow: function () { return '<path d="M0 0 Q-10 -46 22 -52 Q46 -54 44 -24" fill="none"' + s19("#3B2A20", 12) + '/><path d="M0 0 Q-10 -46 22 -52 Q46 -54 44 -24" fill="none"' + s19("#fff", 5) + '/><path d="M44 -30 Q28 -12 44 8 Q62 -12 44 -30Z" fill="#3B2A20"' + s19("#3B2A20", 4) + "/>"; },
    duck: function () { return '<path d="M-20 2 Q-26 -26 -6 -36 Q-10 -24 2 -22 Q8 -38 22 -34 Q14 -22 20 2Z" fill="#FFD23C"' + s19("#8A5A08", 5) + "/>"; },
    peacock: function () { var h = "", i, a; for (i = 0; i < 9; i++) { a = (-80 + i * 20); h += '<g transform="rotate(' + a + ')"><path d="M0 0 Q-15 -62 0 -104 Q15 -62 0 0Z" fill="' + (i % 2 ? "#2FA36B" : "#23876A") + '"' + s19("#0E4A3A", 4) + '/><circle cy="-80" r="10" fill="#FFD84D"' + s19("#0E4A3A", 3) + '/><circle cy="-80" r="4.500" fill="#2F5FD6"/></g>'; } return h; }
  };
  function tal41(w) { return TL41[w](); }
  // an animal from behind, about 110 high, so that everybody sees the tail; t: whose tail it wears ("" = none)
  var BK41 = { pig: ["#FF9DB8", "#8A2F55"], cat: ["#F5A03C", "#8A4300"], dog: ["#FFF6E8", "#5A3410"], cow: ["#FFFFFF", "#3B2A20"], duck: ["#FFD23C", "#8A5A08"] };
  function bak41(w, t) {
    var c = BK41[w], k = c[1], ear = { pig: '<path d="M-28 -92 L-34 -116 L-10 -104Z M28 -92 L34 -116 L10 -104Z"', cat: '<path d="M-29 -88 L-32 -122 L-8 -106Z M29 -88 L32 -122 L8 -106Z"', dog: '<path d="M-26 -102 Q-52 -100 -44 -66 Q-30 -60 -24 -84Z M26 -102 Q52 -100 44 -66 Q30 -60 24 -84Z"', cow: '<path d="M-28 -90 Q-54 -100 -52 -82 Q-40 -74 -26 -80Z M28 -90 Q54 -100 52 -82 Q40 -74 26 -80Z"', duck: "" }[w];
    return (w === "cow" ? '<path d="M-18 -104 Q-30 -112 -26 -126 M18 -104 Q30 -112 26 -126" fill="none"' + s19(k, 10) + "/>" : "") + (ear ? ear + ' fill="' + (w === "dog" ? "#8A5A34" : c[0]) + '"' + s19(k, 4) + "/>" : "") + '<path d="M-20 -6 V0 M20 -6 V0"' + s19(w === "duck" ? "#E8902E" : k, 17) + '/><circle cy="-82" r="30" fill="' + c[0] + '"' + s19(k, 4) + '/><path d="M-36 -30 Q-38 -64 0 -64 Q38 -64 36 -30 Q36 -4 0 -4 Q-36 -4 -36 -30Z" fill="' + c[0] + '"' + s19(k, 4) + "/>" + (w === "cow" ? '<path d="M-34 -44 Q-18 -50 -16 -34 Q-20 -20 -35 -26Z M8 -110 Q28 -106 28 -88 Q14 -84 8 -110Z" fill="#3B2A20"/>' : "") + (w === "cat" ? '<path d="M-28 -84 h14 M28 -84 h-14 M-8 -110 v10 M8 -110 v10"' + s19(k, 5) + "/>" : "") + (t === "cat" ? '<g transform="translate(18 -20) rotate(46) scale(.94)">' + tal41(t) + "</g>" : t ? gAt(0, -26, 0.94, tal41(t)) : "");
  }
  // the three suspects on a photo; o.x: crossed out in green with "not me"
  var SU41 = ["duck", "dog", "pig"];
  function sus41(w, o) { o = o || {}; return R30(-60, -84, 120, 150, 12, o.on ? "#FFE98A" : "#fff", o.on ? "#E08A00" : "#5B6B86", 5) + R30(-50, -74, 100, 100, 6, "#CDEBFF") + '<svg x="-50" y="-74" width="100" height="100" viewBox="-62 -118 124 122">' + pic38(w, { face: o.o ? "o" : "" }) + "</svg>" + tt9(w, 0, 53, 27, K19, 800) + (o.x ? gAt(44, -66, 1, '<circle r="20" fill="#36A35A"' + s19("#14562B", 4) + '/><path d="M-9 0 L-2 8 L10 -7" fill="none"' + s19("#fff", 6) + "/>") : ""); }
  // the name the child gave the magpie at the end of level 2 (Pip, Dot or Zip)
  function nam41() { var n = ""; try { n = localStorage.getItem("g1magpie") || ""; } catch (e) {} return /^(Pip|Dot|Zip)$/.test(n) ? n : "Pip"; }
  // the name plate with 's that is hung on the cup: "Pip's cup"
  function plq41(own, thg, o) { return '<path d="M-30 -22 L0 -46 L30 -22" fill="none"' + s19("#5B6B86", 4) + "/>" + pcd41(own, thg, o); }
