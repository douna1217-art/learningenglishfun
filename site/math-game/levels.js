/* The level picker of the Grade 2 practice games: a row of level buttons on the start and end screens. Every level the child has
   opened can be played again (an easier one to warm up, or the newest one); the crowns won on a level show under its number.
   LevelPick.html(game, max, cur) -> html     LevelPick.wire(onPick)   (onPick(level) when a button is tapped)
   Levels are kept by the games as "day1", "day2"... in GameProgress (the names they always had), shown as Level 1, Level 2...
   Written for old Android WebViews: no optional chaining, no spread, no Object.assign. */
(function (root) {
  "use strict";
  var CSS = ".lvlab{font-weight:900;font-size:.85rem;opacity:.92;margin-top:10px}" +
    ".lvpick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px auto 2px;max-width:420px}" +
    ".lvpick button{border:0;border-radius:12px;min-width:46px;padding:6px 8px 4px;font-family:Fredoka,sans-serif;font-weight:700;font-size:1.1rem;line-height:1.1;" +
    "background:rgba(255,255,255,.92);color:#2b2a3f;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.2);transition:transform .15s}" +
    ".lvpick button.on{background:#f5b301;color:#3b2a00;box-shadow:0 3px 0 #b88a00;transform:scale(1.12)}" +
    ".lvpick button small{display:block;font-size:.6rem;min-height:.8rem;letter-spacing:-1px}";
  function css() {
    if (!root.document || root.document.getElementById("lvCss")) return;
    var s = root.document.createElement("style"); s.id = "lvCss"; s.textContent = CSS; root.document.head.appendChild(s);
  }
  function crowns(game, n) {
    try { return root.GameProgress ? root.GameProgress.crowns(game, "day" + n) : 0; } catch (e) { return 0; }
  }
  // in the preview made for testing (tools/build_preview.py sets LEVEL_TEST) every level of every game can be picked
  var TOP = { "obstacle-course": 5, "toy-lab": 4, "block-town": 5, "number-arcade": 5, "bunny-run": 5, "shape-ninja": 5, "hungry-monsters": 5, "critter-catch": 5, "island": 5, "shapes1": 5, "pets": 5, "cookies": 5, "rescue": 5, "beads": 5, "eggs": 5, "ten-frame": 5, "story": 5, "duck-pond": 5, "shapes2": 5, "clock": 5, "data": 5, "number-line": 5, "length": 6, "equal-groups": 5, "place-value": 5, "shop-day": 4, "factors": 5, "fraction-bakery": 5, "fraction-station": 5, "number-tower": 5, "math-park": 5, "number-farm": 5, "angle-harbor": 5, "kite-festival": 5, "balloon-tour": 5, "fair-day": 5, "rocket-base": 5, "bridge-builders": 5, "frog-jump": 5, "block-city": 5, "town-day": 5, "veggie-garden": 5, "cube-warehouse": 5, "chocolate-factory": 5, "potion-shop": 5, "rocket-cargo": 5, "decimal-sports": 5, "decimal-town": 5, "camp-adventure": 5, "treasure-island": 5, "magic-kitchen": 5, "gift-workshop": 5, "ratio-carnival": 5, "night-market": 5, "forest-camp": 5, "crazy-harbor": 5, "crazy-lab": 5, "ice-fire-island": 5, "animal-games": 5, "circus-parade": 5, "slime-adventure": 5, "alien-trip": 5, "monster-canteen": 5, "pirate-ship": 5, "dragon-party": 5, "zoo-express": 5, "dino-park": 5,
  "tornado-vacuum": 5, "review-express": 5 };
  function testing() { try { return !!(root.LEVEL_TEST || (root.parent && root.parent !== root && root.parent.LEVEL_TEST)); } catch (e) { return !!root.LEVEL_TEST; } }
  function html(game, max, cur) {
    css();
    var test = testing(), opened = max;
    if (test) max = Math.max(max, TOP[game] || 6);
    if (max <= 1) return "";
    var lg = root.__gameLang, lab = lg === "zh" ? "选关" : lg === "en" ? "Choose a level" : "Choose a level 选关";
    var h = '<div class="lvlab">' + lab + (test ? ' · 🧪 ' + (lg === "zh" ? "测试版：每关都能选" : lg === "en" ? "test: all levels open" : "test: all levels open 测试版：每关都能选") : '') + '</div><div class="lvpick" id="lvpick">';
    for (var n = 1; n <= max; n++) {
      var c = crowns(game, n), cr = "";
      for (var i = 0; i < c; i++) cr += "👑";
      h += '<button type="button" data-l="' + n + '"' + (n === cur ? ' class="on"' : "") + ">" + n + "<small>" + (cr || (n === opened ? (lg === "zh" ? "新" : "new") : "")) + "</small></button>";
    }
    return h + "</div>";
  }
  function wire(onPick) {
    var box = root.document.getElementById("lvpick");
    if (!box) return;
    [].forEach.call(box.querySelectorAll("button"), function (b) {
      b.onclick = function () {
        [].forEach.call(box.querySelectorAll("button"), function (x) { x.className = ""; });
        b.className = "on";
        onPick(+b.getAttribute("data-l"));
      };
    });
  }
  root.LevelPick = { html: html, wire: wire };
})(window);
