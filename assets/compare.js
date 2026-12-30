// Two photos of one place with a line to drag. Without this script they stand side by side.
document.querySelectorAll(".compare").forEach(function (figure) {
  var shots = figure.querySelector(".shots"),
    range = document.createElement("input"),
    touched = !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches,
    frame = 0;
  range.type = "range";
  range.step = 0.1;
  range.value = 50;
  range.setAttribute("aria-label", "Move the line between the two photos");

  function place(x) {
    shots.style.setProperty("--x", x + "%");
  }
  function stop() {
    touched = true;
    cancelAnimationFrame(frame);
  }
  range.addEventListener("input", function () {
    stop();
    place(range.value);
  });
  ["pointerdown", "keydown"].forEach(function (type) {
    range.addEventListener(type, stop);
  });
  shots.append(range, document.createElement("i"));
  figure.classList.add("live");
  if (touched) return;

  // Until someone takes the line, it moves a little left and right when the photos come into view.
  function sway() {
    var start = 0;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(function step(now) {
      start = start || now + 500;
      var t = Math.min(Math.max((now - start) / 3200, 0), 1),
        x = 50 - 15 * Math.sin(2 * Math.PI * t * t * (3 - 2 * t));
      range.value = x;
      place(x);
      if (t < 1) frame = requestAnimationFrame(step);
    });
  }
  new IntersectionObserver(
    function (seen) {
      if (touched || !seen[seen.length - 1].isIntersecting) return;
      Promise.all(
        [].map.call(shots.querySelectorAll("img"), function (img) {
          return img.decode();
        })
      ).then(function () {
        if (!touched) sway();
      }, stop);
    },
    { threshold: 0.4 }
  ).observe(shots);
});
