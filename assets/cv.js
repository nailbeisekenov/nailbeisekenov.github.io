// phones do not show embedded PDFs, so open the text version there
(function () {
  var small = matchMedia("(max-width:820px),(pointer:coarse)"),
    text = document.getElementById("text"),
    frame = document.querySelector(".viewer");
  function set() {
    var none = navigator.pdfViewerEnabled === false;
    if (none) frame.hidden = true;
    if (none || small.matches) text.open = true;
  }
  set();
  small.addEventListener("change", set);
  function jump() {
    if (location.hash === "#text") text.open = true;
  }
  jump();
  addEventListener("hashchange", jump);
  document.querySelector('a[href="#text"]').addEventListener("click", function () {
    text.open = true;
  });
})();
