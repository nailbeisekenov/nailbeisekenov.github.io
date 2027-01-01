// Short silent clips play by themselves while they are on the screen, a click stops and starts them.
// A play button shows when the browser refuses to start a clip, as an iPhone does in the power saving mode.
// The camera stands still in these clips, so they also play when less motion is asked for.
document.querySelectorAll(".clip").forEach(function (button) {
  var video = button.querySelector("video"),
    near = !window.IntersectionObserver,
    stopped = false;

  function showButton() {
    button.classList.add("off");
  }
  function play() {
    var started = video.play();
    if (started)
      started.catch(function (e) {
        // AbortError only means that the clip left the screen before it was loaded
        if (e.name !== "AbortError") showButton();
      });
  }
  function resume() {
    if (near && !stopped) play();
  }
  video.addEventListener("playing", function () {
    button.classList.remove("off");
  });
  video.addEventListener("pause", function () {
    if (near && !document.hidden) showButton();
  });
  button.addEventListener("click", function () {
    stopped = !button.classList.contains("off");
    if (stopped) {
      video.pause();
      showButton();
    } else play();
  });
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pageshow", resume);
  if (near) return resume();
  new IntersectionObserver(
    function (seen) {
      near = seen[seen.length - 1].isIntersecting;
      if (near) resume();
      else video.pause();
    },
    // start a little before the clip comes up
    { rootMargin: "200px 0px" }
  ).observe(button);
});
