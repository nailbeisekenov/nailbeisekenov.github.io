// Each topic opens in its own window. Without this script the topics follow the cards as plain text.
(function () {
  // Some topics moved to their own pages, old links to their windows still work
  var moved = {
    tide: "tide/",
    site: "tide/#site",
    lost: "tide/#lost",
    forecasts: "tide/#forecasts",
    "hynes-bay": "hynes-bay/",
    "sentinel-2": "sentinel-2/",
  }[location.hash.slice(1)];
  if (moved) return location.replace("/research/" + moved);
  var topics = [].slice.call(document.querySelectorAll(".topic"));
  if (!topics.length || !topics[0].showModal) return;
  var current = null;

  function show() {
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1)),
      topic = target && target.closest(".topic");
    if (current && current !== topic) current.close();
    if (!topic) return;
    if (current !== topic) {
      current = topic;
      // load the picture at once, a window opened from a direct link can miss the lazy loading
      topic.querySelectorAll("img").forEach(function (img) {
        img.loading = "eager";
      });
      topic.showModal();
      topic.lastElementChild.focus({ preventScroll: true });
    }
    if (target !== topic) target.scrollIntoView();
    else topic.lastElementChild.scrollTop = 0;
  }

  topics.forEach(function (topic) {
    var button = topic.querySelector(".close");
    topic.removeAttribute("open");
    topic.lastElementChild.tabIndex = -1;
    button.hidden = false;
    button.addEventListener("click", function () {
      topic.close();
    });
    // a click next to the window closes it too
    topic.addEventListener("click", function (e) {
      if (e.target !== topic) return;
      var r = topic.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) topic.close();
    });
    topic.addEventListener("close", function () {
      if (current !== topic) return;
      current = null;
      var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (target && topic.contains(target)) history.pushState(null, "", location.pathname + location.search);
    });
  });
  addEventListener("hashchange", show);
  addEventListener("popstate", show);
  show();
})();
