(function () {
  var home = document.getElementById("home");
  if (!home) return;
  var s = document.createElement("section");
  s.id = "dday";
  s.style.cssText = "padding:48px 0 8px";
  s.innerHTML = '<div class="wrap"><div class="upbox" style="min-height:0;text-align:center;gap:10px">' +
    '<div id="dd-t" style="color:#8fb2ff;font-weight:800;letter-spacing:.06em"></div>' +
    '<div id="dd-n" style="font:700 clamp(56px,12vw,120px)/1 var(--disp)"></div>' +
    '<div id="dd-c" style="font:500 clamp(18px,3vw,26px)/1.4 var(--disp);font-variant-numeric:tabular-nums"></div>' +
    '<div id="dd-d" style="color:#c9d6ee"></div></div></div>';
  home.insertBefore(s, home.firstElementChild);

  var DAY = 86400000, KST = 9 * 3600000;
  var target = Date.parse(RELEASE_DATE + "T00:00:00+09:00");
  function $(id) { return document.getElementById(id); }
  function p(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var ko = document.documentElement.lang !== "en", now = Date.now();
    var days = Math.round((target + KST) / DAY) - Math.floor((now + KST) / DAY);
    var left = Math.max(0, Math.floor((target - now) / 1000));
    $("dd-t").textContent = ko ? "VANTOR 첫 FPS 게임 출시" : "VANTOR's first FPS game";
    $("dd-n").textContent = days > 0 ? "D-" + days : days === 0 ? "D-DAY" : (ko ? "출시!" : "OUT NOW!");
    $("dd-c").textContent = left ? Math.floor(left / 86400) + (ko ? "일 " : "d ") +
      p(Math.floor(left / 3600) % 24) + ":" + p(Math.floor(left / 60) % 60) + ":" + p(left % 60) : "";
    $("dd-d").textContent = RELEASE_DATE.replace(/-/g, ".") + " (KST)";
  }
  tick();
  setInterval(tick, 1000);
  new MutationObserver(tick).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
