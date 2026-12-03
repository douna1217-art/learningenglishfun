/* One language at a time, for the Grade 2 and Grade 3 games (the Grade 1 games do the same in g1kit.js): English or Chinese.
   The child picks it on the start screen (GL.pick()) or with the 中 / EN button at the top (GL.btn()); the choice is kept for
   every game (localStorage "lef_game_lang", the same key the Grade 1 games use) and the page opens again in it.
     Lg(en, zh)       the text in the language in use (also GL.T)
     GL.lang          "en" or "zh"
     GL.pick()        two big buttons for a start screen
     GL.btn()         the 中 / EN button for the top bar
     in the HTML      <span class="en">…</span><span class="zh">…</span>: only the one in the language in use shows
   A click on anything with data-lg="en" / "zh" sets the language. Load this before the game's own script. */
(function (root, d) {
  var L = "en";
  try { if (root.localStorage.getItem("lef_game_lang") === "zh") L = "zh"; } catch (e) {}
  root.__gameLang = L;
  d.documentElement.classList.add("L-" + L);
  d.documentElement.lang = L === "zh" ? "zh-CN" : "en";
  function Lg(en, zh) { return L === "zh" && zh != null ? zh : en; }
  function set(l) { if (l === L) return; try { root.localStorage.setItem("lef_game_lang", l); } catch (e) {} root.location.reload(); }
  var st = d.createElement("style");
  st.textContent = ".L-en .zh,.L-zh .en{display:none!important}" +
    ".lgpick{display:flex;gap:10px;justify-content:center;margin:8px 0 4px}.lgpick button{border:0;border-radius:16px;padding:10px 18px;font:900 1.1rem Nunito,sans-serif;background:rgba(255,255,255,.92);color:#2b2a3f;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2)}.lgpick button.on{background:#f5b301;color:#3b2a00;box-shadow:0 4px 0 #b88a00;transform:scale(1.06)}";
  (d.head || d.documentElement).appendChild(st);
  root.Lg = Lg;
  root.GL = {
    lang: L, T: Lg, set: set,
    pick: function () { return '<div class="lgpick"><button type="button" data-lg="en" class="' + (L === "en" ? "on" : "") + '">English</button><button type="button" data-lg="zh" class="' + (L === "zh" ? "on" : "") + '">中文</button></div>'; },
    btn: function (cls) { return '<button class="' + (cls || "tbtn") + '" type="button" id="langBtn" data-lg="' + (L === "zh" ? "en" : "zh") + '" aria-label="' + (L === "zh" ? "English" : "中文") + '">' + (L === "zh" ? "EN" : "中") + "</button>"; }
  };
  // the usual button names read out by screen readers, in Chinese too
  var ARIA = { "How to play": "怎么玩", "Sound": "声音", "Close": "关闭", "Back": "返回", "Home": "首页", "Left lane": "左边", "Middle lane": "中间", "Right lane": "右边" };
  if (L === "zh") d.addEventListener("DOMContentLoaded", function () { [].forEach.call(d.querySelectorAll("[aria-label]"), function (e) { var z = ARIA[e.getAttribute("aria-label")]; if (z) e.setAttribute("aria-label", z); }); });
  d.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("[data-lg]") : null; if (b) set(b.getAttribute("data-lg")); });
})(window, document);
