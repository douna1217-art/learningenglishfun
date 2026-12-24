  /* ===================== Who Is Behind the Wall?: adjectives and adverbs ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function win17(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + " " + it.zh); }
  function listen17(en) { return '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(en || ""); }
  function hear17(can, f) { $("hear").addEventListener("click", function () { if (can()) f(); }); }
  SFX.hic = function () { beepX(260, 0, 0.12); beepX(620, 0.09, 0.14); };
  SFX.zap20 = function () { [880, 1174, 1568].forEach(function (f, i) { beepX(f, i * 0.07, 0.16, "triangle"); }); };
  SFX.boom19 = function () { beepX(90, 0, 0.35, "sawtooth"); beepX(60, 0.05, 0.5, "square"); };
  function hit20(w, h) { return '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" fill="#fff" fill-opacity="0"/>'; }
  // a sentence on a white card; P: [text, kind]: "" plain, kind / where / when coloured, "gap" a red ?, the middle at (x, y)
  var WX23 = null, WC23 = {};
  function wd20(t, fs) { if (WC23[t] === undefined) { try { WX23 = WX23 || document.createElement("canvas").getContext("2d"); WX23.font = "700 100px " + getComputedStyle(document.body).fontFamily; WC23[t] = Math.max(WX23.measureText(t).width / 100 * 1.03, t.length * 0.4); } catch (e) { WC23[t] = t.length * 0.535; } } return WC23[t] * fs; }
  function sent20(P, x, y, fs, max) {
    // plain words side by side are one piece; . and ! stand close to the word before
    P = P.reduce(function (a, p) { var z = a[a.length - 1]; if (z && !z[1] && !p[1]) a[a.length - 1] = [z[0] + (/^[.!]$/.test(p[0]) ? "" : " ") + p[0], ""]; else a.push(p); return a; }, []); function gp(i, f) { return i >= P.length - 1 ? 0 : /^[.!]$/.test(P[i + 1][0]) ? f * 0.02 : f * 0.3; }
    function ws(f) { return P.map(function (p) { return p[1] === "gap" ? f * 2 : wd20(p[0], f) + (p[1] ? f * 0.5 : 0); }); }
    function sum(f) { return ws(f).reduce(function (a, b, i) { return a + b + gp(i, f); }, 0) + 34; }
    while (sum(fs) > (max || 580)) fs *= 0.97; var W = ws(fs), w = Math.max(sum(fs), 120), h = fs * 1.75, X = -w / 2 + 17 + (w - sum(fs)) / 2, o = '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff"' + s19("#43208A", 4) + "/>";
    P.forEach(function (p, i) { var c = D20[p[1]], m = X + W[i] / 2; if (c) o += '<rect x="' + X + '" y="' + -fs * 0.68 + '" width="' + W[i] + '" height="' + fs * 1.36 + '" rx="9" fill="' + c[2] + '"' + s19(c[1], 3) + "/>"; if (p[1] === "gap") o += '<rect x="' + (X + 2) + '" y="' + -fs * 0.62 + '" width="' + (W[i] - 4) + '" height="' + fs * 1.24 + '" rx="9" fill="#FFF1F0"' + s19("#D6321E", 3) + "/>"; o += tt9(p[1] === "gap" ? "?" : p[0], m, fs * 0.35, fs, p[1] === "gap" ? "#D6321E" : c ? c[1] : "#1E2A4A", 700); X += W[i] + gp(i, fs); });
    return '<g transform="translate(' + x + " " + y + ')">' + o + "</g>";
  }
  function chip20(id, t, x, y, fs, w) { w = w || Math.max(84, wd20(t, fs) + 32); return '<g id="' + id + '" class="mv drag6" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -fs * 0.95 + '" width="' + w + '" height="' + fs * 1.9 + '" rx="14" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(t, 0, fs * 0.35, fs, "#1E2A4A", 700) + "</g>" + hit20(w + 8, Math.max(48, fs * 1.9)) + "</g>"; }
  function act20(f, v) {
    var m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    return v === "jump" || v === "hop" ? m("jmp19", f("up")) : v === "dance" ? note19(-50, -92, "#E5533D") + note19(48, -98, "#2F6FD6") + m("dnc19", f("up")) : v === "sing" ? m("sng19", f("out", "o")) + gAt(36, 2, 1, mic19()) + note19(-46, -96, "#8C5BD9") + note19(56, -96, "#E5533D") : v === "sleep" ? m("slp19", f("", "sleep")) + zz19(30, -98) : v === "wave" ? f("wave") : f("");
  }
  function mor20() { return scene20("garden").replace("#BFE8FF", "#FFD7A6").replace('cx="528" cy="58" r="28"', 'cx="300" cy="172" r="46"'); }
  function frame20(x, y, w, h, inn, bg, id) { return '<g transform="translate(' + x + " " + y + ')"' + (id ? ' id="' + id + '"' : "") + '><rect x="' + (-w / 2 - 7) + '" y="' + (-h / 2 - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="' + -w / 2 + " " + (-h + 14) + " " + w + " " + h + '"><rect x="-200" y="-300" width="400" height="400" fill="' + (bg || "#E4F6FF") + '"/><rect x="-200" y="-6" width="400" height="60" fill="' + (bg ? "#2F7A55" : "#9BDB7A") + '"/>' + inn + "</svg></g>"; }

