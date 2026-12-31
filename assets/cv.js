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
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (!target || !text.contains(target)) return;
    var closed = !text.open;
    text.open = true;
    if (closed && target !== text) target.scrollIntoView();
  }
  jump();
  addEventListener("hashchange", jump);
  document.querySelector('a[href="#text"]').addEventListener("click", function () {
    text.open = true;
  });
})();
