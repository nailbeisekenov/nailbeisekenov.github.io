(function () {
  var form = document.querySelector(".filters");
  if (!form) return;
  var items = [].slice.call(document.querySelectorAll(".pub")),
    years = [].slice.call(document.querySelectorAll(".year"));
  var out = document.getElementById("count"),
    reset = document.getElementById("reset"),
    fields = ["q", "topic", "year", "type", "role"];
  function plain(s) {
    return s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }
  items.forEach(function (li) {
    li._text = plain(
      li.querySelector("h3").textContent +
        " " +
        li.querySelector(".who").textContent +
        " " +
        li.querySelector(".where").textContent +
        " " +
        li.dataset.topic +
        " " +
        li.closest(".year").dataset.year
    );
  });
  function apply(write) {
    var v = {};
    fields.forEach(function (f) {
      v[f] = form.elements[f].value.trim();
    });
    var words = plain(v.q).split(/\s+/).filter(Boolean),
      n = 0;
    items.forEach(function (li) {
      var ok =
        words.every(function (w) {
          return li._text.indexOf(w) >= 0;
        }) &&
        (!v.topic || li.dataset.topic === v.topic) &&
        (!v.type || li.dataset.type === v.type) &&
        (!v.year || li.closest(".year").dataset.year === v.year) &&
        (!v.role || (" " + li.dataset.role + " ").indexOf(" " + v.role + " ") >= 0);
      li.hidden = !ok;
      if (ok) n++;
    });
    years.forEach(function (y) {
      y.hidden = !y.querySelector(".pub:not([hidden])");
    });
    out.textContent =
      n === items.length
        ? "All " + n + " publications"
        : n
        ? n + " of " + items.length + " publications"
        : "No publication matches these filters.";
    var active = fields.some(function (f) {
      return v[f];
    });
    reset.hidden = !active;
    if (write) {
      var p = new URLSearchParams();
      fields.forEach(function (f) {
        if (v[f]) p.set(f, v[f]);
      });
      var s = p.toString();
      history.replaceState(null, "", s ? "?" + s : location.pathname);
    }
  }
  var start = new URLSearchParams(location.search);
  fields.forEach(function (f) {
    if (start.get(f)) form.elements[f].value = start.get(f);
  });
  form.hidden = false;
  form.addEventListener("input", function () {
    apply(true);
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
  });
  reset.addEventListener("click", function () {
    form.reset();
    fields.forEach(function (f) {
      form.elements[f].value = "";
    });
    apply(true);
    form.elements.q.focus();
  });
  document.querySelectorAll(".copy").forEach(function (b) {
    b.hidden = false;
    b.addEventListener("click", function () {
      var li = b.closest(".pub"),
        text = [
          li.querySelector(".who").textContent + " (" + li.closest(".year").dataset.year + ").",
          li.querySelector("h3").textContent + ".",
          li.querySelector(".where").textContent,
          li.querySelector("h3 a").href,
        ]
          .join(" ")
          .replace(/\s+/g, " ");
      navigator.clipboard.writeText(text).then(
        function () {
          b.textContent = "Copied";
        },
        function () {
          b.textContent = "Could not copy";
        }
      );
      setTimeout(function () {
        b.textContent = "Copy citation";
      }, 1800);
    });
  });
  apply(false);
})();
