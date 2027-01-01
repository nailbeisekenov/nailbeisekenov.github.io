// Short silent clips play while they are on the screen, a click stops and starts them. Without this script the first picture stays.
document.querySelectorAll(".clip").forEach(function (button) {
  var video = button.querySelector("video"),
    stopped = !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches;

  function play() {
    // a phone in the power saving mode can refuse, then the picture stays
    video.play().catch(function () {});
  }
  button.addEventListener("click", function () {
    stopped = !video.paused;
    if (stopped) video.pause();
    else play();
  });
  if (!window.IntersectionObserver) return;
  new IntersectionObserver(
    function (seen) {
      if (!seen[seen.length - 1].isIntersecting) video.pause();
      else if (!stopped) play();
    },
    { threshold: 0.4 }
  ).observe(button);
});
