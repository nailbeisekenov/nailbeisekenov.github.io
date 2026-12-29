(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var t = localStorage.getItem("theme");
    if (t === "dark" || t === "light") root.dataset.theme = t;
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".theme");
    if (!b) return;
    var mq = matchMedia("(prefers-color-scheme: dark)");
    function dark() {
      return root.dataset.theme ? root.dataset.theme === "dark" : mq.matches;
    }
    function label() {
      b.textContent = dark() ? "Light" : "Dark";
      b.setAttribute("aria-label", "Switch to the " + (dark() ? "light" : "dark") + " theme");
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
