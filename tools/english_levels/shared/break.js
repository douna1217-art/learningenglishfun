  /* ===================== the break: one tap on "Go on" leads straight into the next scene; no second button, no detour over the start screen (the owner's rule) ===================== */
  saveAt = function () { try { localStorage.removeItem("lef-lesson-" + LEVEL_ID); } catch (e) {} }; savedAt = function () { return 0; };
  var rs46 = REST28; REST28 = function (key, en, zh, okEn, okZh) {
    var st = rs46(key, en, zh, okEn, okZh); st[4].after = function () { DONE21 = true; var my = run, b = document.getElementById("next"); (function go() { if (my !== run || window.__key !== key && window.__key !== key + "g") return; if (window.__key === key + "g" && getComputedStyle(b).visibility === "visible") b.click(); else later(go, 80); })(); return 100; }; return st;
  };
  /* a real tune under a scene that talks about music: note by note until the next step begins, so Pause stops it too; soft while the voice speaks (soft = ms), n = number of notes (none: no end) */
  var MUS46 = { party: [[523, 0, 659, 523, 784, 0, 659, 0, 587, 0, 698, 587, 880, 0, 698, 0, 784, 0, 659, 784, 1047, 0, 784, 0, 698, 659, 587, 494, 523, 0, 523, 0], [131, 98, 147, 110, 131, 98, 147, 131], 150, "square"],
    piano: [[262, 330, 392, 440, 466, 440, 392, 330, 349, 440, 523, 587, 622, 587, 523, 440, 392, 494, 587, 659, 587, 494, 392, 349, 330, 392, 523, 392, 330, 294, 262, 0], [131, 196, 175, 131, 196, 147, 131, 196], 165, "triangle"],
    march: [[392, 0, 392, 392, 523, 0, 523, 0, 587, 0, 587, 659, 523, 0, 0, 0, 659, 0, 659, 698, 784, 0, 659, 0, 587, 0, 494, 587, 523, 0, 0, 0], [131, 98, 147, 131, 131, 131, 98, 131], 160, "square"],
    la: [[392, 0, 0, 0, 440, 0, 0, 0, 523, 0, 0, 0, 0, 0, 440, 0, 392, 0, 0, 0, 330, 0, 0, 0, 392, 0, 0, 0, 0, 0, 0, 0], null, 130, "sine"] };
  function mus46(name, soft, n) { var M = MUS46[name], i = 0, t = TK33, t0 = vnow(), len = M[1] ? 0.16 : 0.42; (function go() { if (t !== TK33 || (n && i >= n)) return; var k = vnow() - t0 < soft ? 0.4 : 1, f = M[0][i % 32], B = M[1];
    if (f) { bz(f, 0, len, M[3], (M[3] === "square" ? 0.075 : 0.2) * k); bz(f * 2, 0, len * 0.6, "triangle", 0.07 * k); }
    if (B && i % 4 === 0) bz(B[(i / 4) % 8], 0, 0.2, "triangle", 0.3 * k); if (B && i % 4 === 2) { bz(2600, 0, 0.03, "square", 0.05 * k); bz(B[((i - 2) / 4) % 8] * 1.5, 0, 0.12, "triangle", 0.2 * k); } i++; later(go, Math.max(20, i * M[2] - (vnow() - t0))); })(); }
