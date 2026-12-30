// GoatCounter site code, empty = off
var GOATCOUNTER_CODE = "beisekenovnail";

(function () {
  if (!GOATCOUNTER_CODE) return;
  if (/^(localhost|127\.0\.0\.1|\[::1\])$|\.localhost$/.test(location.hostname) || location.protocol === "file:")
    return;
  document.querySelectorAll("a[href]").forEach(function (a) {
    var name = "";
    if (/_CV(_short)?\.pdf$/.test(a.pathname)) name = /_short/.test(a.pathname) ? "cv-short" : "cv-open";
    else if (a.hostname === "tidal-tipping.com") name = "tide" + a.pathname;
    else if (a.hostname === "doi.org") name = "doi" + a.pathname;
    if (name) {
      a.dataset.goatcounterClick = name;
      a.dataset.goatcounterTitle = a.textContent.trim().slice(0, 120);
    }
  });
  var s = document.createElement("script");
  s.async = true;
  s.src = "/assets/vendor/goatcounter/count.js";
  s.dataset.goatcounter = "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count";
  document.head.appendChild(s);
})();
