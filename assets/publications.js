(function () {
  var form = document.querySelector(".filters");
  if (!form) return;
  function all(selector, root) {
    return [].slice.call((root || document).querySelectorAll(selector));
  }
  var items = all(".pub"),
    years = all(".year");
  var out = document.getElementById("count"),
    reset = document.getElementById("reset"),
    books = document.getElementById("books"),
    fields = ["q", "type", "role", "free"];
  var picked = { tags: [], year: "" };

  function plain(s) {
    return s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }
  // the value of a field, empty for a box that is not ticked
  function value(f, set) {
    var e = form.elements[f],
      box = e.type === "checkbox";
    if (set !== undefined) {
      if (box) e.checked = set === e.value;
      else e.value = set;
    }
    return box && !e.checked ? "" : e.value.trim();
  }
  items.forEach(function (li) {
    li._tags = li.dataset.tags.split(", ");
    li._year = li.closest(".year").dataset.year;
    li._text = plain(
      ["h3", ".who", ".where", ".gist"]
        .map(function (s) {
          var e = li.querySelector(s);
          return e ? e.textContent : "";
        })
        .concat(li._tags, li._year)
        .join(" ")
    );
  });

  // Keywords, the most frequent first
  var total = {};
  items.forEach(function (li) {
    li._tags.forEach(function (t) {
      total[t] = (total[t] || 0) + 1;
    });
  });
  var tags = Object.keys(total)
    .sort(function (a, b) {
      return total[b] - total[a] || a.localeCompare(b);
    })
    .map(function (name) {
      var b = document.createElement("button");
      b.type = "button";
      b.append(name + " ", document.createElement("span"));
      b.addEventListener("click", function () {
        var i = picked.tags.indexOf(name);
        if (i < 0) picked.tags.push(name);
        else picked.tags.splice(i, 1);
        apply(true);
      });
      form.querySelector(".tags").append(b);
      return { name: name, button: b };
    });

  // One bar for each year
  var highest = 0;
  var bars = years
    .map(function (y) {
      var name = y.dataset.year,
        n = all(".pub", y).length;
      highest = Math.max(highest, n);
      return { name: name, total: n };
    })
    .reverse()
    .map(function (y) {
      var b = document.createElement("button");
      b.type = "button";
      b.innerHTML = '<span class="n"></span><span class="bar"><i></i></span><span></span>';
      b.lastChild.textContent = y.name;
      b.querySelector(".bar").style.height = (3.6 * y.total) / highest + "rem";
      b.addEventListener("click", function () {
        picked.year = picked.year === y.name ? "" : y.name;
        apply(true);
      });
      form.querySelector(".bars").append(b);
      y.button = b;
      return y;
    });

  function apply(write) {
    var v = {};
    fields.forEach(function (f) {
      v[f] = value(f);
    });
    var words = plain(v.q).split(/\s+/).filter(Boolean),
      n = 0,
      byTag = {},
      byYear = {};
    items.forEach(function (li) {
      var ok =
        words.every(function (w) {
          return li._text.indexOf(w) >= 0;
        }) &&
        picked.tags.every(function (t) {
          return li._tags.indexOf(t) >= 0;
        }) &&
        (!v.type || (v.type === "q1" ? "q1" in li.dataset : li.dataset.type === v.type)) &&
        (!v.free || "free" in li.dataset) &&
        (!v.role || (" " + li.dataset.role + " ").indexOf(" " + v.role + " ") >= 0);
      if (ok) byYear[li._year] = (byYear[li._year] || 0) + 1;
      ok = ok && (!picked.year || li._year === picked.year);
      li.hidden = !ok;
      if (!ok) return;
      n++;
      li._tags.forEach(function (t) {
        byTag[t] = (byTag[t] || 0) + 1;
      });
    });
    years.forEach(function (y) {
      y.hidden = !y.querySelector(".pub:not([hidden])");
    });
    tags.forEach(function (t) {
      var on = picked.tags.indexOf(t.name) >= 0;
      t.button.setAttribute("aria-pressed", on);
      t.button.disabled = !on && !byTag[t.name];
      t.button.lastChild.textContent = byTag[t.name] || 0;
    });
    bars.forEach(function (y) {
      var k = byYear[y.name] || 0,
        on = picked.year === y.name;
      y.button.setAttribute("aria-pressed", on);
      y.button.setAttribute("aria-label", y.name + ", " + k + (k === 1 ? " publication" : " publications"));
      y.button.disabled = !on && !k;
      y.button.firstChild.textContent = k;
      y.button.querySelector("i").style.height = (100 * k) / y.total + "%";
    });
    out.textContent = n
      ? "Showing " + n + " of " + items.length + " publications"
      : "No publications match these filters.";
    reset.hidden =
      !picked.year &&
      !picked.tags.length &&
      !fields.some(function (f) {
        return v[f];
      });
    // the filters are for papers, so the books show only in the full list
    books.hidden = !reset.hidden;
    if (write) {
      var p = new URLSearchParams();
      fields.forEach(function (f) {
        if (v[f]) p.set(f, v[f]);
      });
      if (picked.year) p.set("year", picked.year);
      picked.tags.forEach(function (t) {
        p.append("keyword", t);
      });
      var s = p.toString();
      history.replaceState(null, "", s ? "?" + s : location.pathname);
    }
  }

  var start = new URLSearchParams(location.search);
  fields.forEach(function (f) {
    if (start.get(f)) value(f, start.get(f));
  });
  picked.tags = start.getAll("keyword").filter(function (t) {
    return total[t];
  });
  bars.forEach(function (y) {
    if (start.get("year") === y.name) picked.year = y.name;
  });
  form.hidden = false;
  form.addEventListener("input", function () {
    apply(true);
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
  });
  reset.addEventListener("click", function () {
    fields.forEach(function (f) {
      value(f, "");
    });
    picked = { tags: [], year: "" };
    apply(true);
    form.elements.q.focus();
  });

  all(".copy").forEach(function (b) {
    b.hidden = false;
    b.addEventListener("click", function () {
      var li = b.closest(".pub"),
        text = [
          li.querySelector(".who").textContent + " (" + li._year + ").",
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

// Book covers open in a window; without a script the link opens the picture itself
(function () {
  var box = document.createElement("dialog"),
    button = document.createElement("button"),
    picture = new Image();
  if (!box.showModal) return;
  box.className = "zoomed";
  button.type = "button";
  button.textContent = "Close";
  box.append(button, picture);
  document.body.append(box);
  box.addEventListener("click", function () {
    box.close();
  });
  document.querySelectorAll(".zoom").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      picture.src = link.href;
      picture.alt = link.querySelector("img").alt.replace(" Opens in full size.", "");
      box.setAttribute("aria-label", picture.alt);
      box.showModal();
    });
  });
})();
