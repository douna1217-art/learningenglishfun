  /* ===================== the break: one tap on "Go on" leads straight into the next scene; no second button, no detour over the start screen (the owner's rule) ===================== */
  saveAt = function () { try { localStorage.removeItem("lef-lesson-" + LEVEL_ID); } catch (e) {} }; savedAt = function () { return 0; };
  var rs46 = REST28; REST28 = function (key, en, zh, okEn, okZh) {
    var st = rs46(key, en, zh, okEn, okZh); st[4].after = function () { DONE21 = true; var my = run, b = document.getElementById("next"); (function go() { if (my !== run || window.__key !== key && window.__key !== key + "g") return; if (window.__key === key + "g" && getComputedStyle(b).visibility === "visible") b.click(); else later(go, 80); })(); return 100; }; return st;
  };
