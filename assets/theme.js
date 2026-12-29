(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var t = localStorage.getItem("theme");
    if (t === "dark" || t === "light") root.dataset.theme = t;
  } catch (e) {}
  function icon(shape) {
    return (
      '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      shape +
      "</svg>"
    );
  }
  var moon = icon('<path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z"/>'),
    sun = icon(
      '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1"/>'
    );
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".theme");
    if (!b) return;
    var mq = matchMedia("(prefers-color-scheme: dark)");
    function dark() {
      return root.dataset.theme ? root.dataset.theme === "dark" : mq.matches;
    }
    function label() {
      b.innerHTML = dark() ? sun : moon;
      b.title = "Switch to the " + (dark() ? "light" : "dark") + " theme";
      b.setAttribute("aria-label", b.title);
    }
    b.hidden = false;
    label();
    mq.addEventListener("change", label);
    b.addEventListener("click", function () {
      var t = dark() ? "light" : "dark";
      root.dataset.theme = t;
      try {
        localStorage.setItem("theme", t);
      } catch (e) {}
      label();
    });
  });
})();
