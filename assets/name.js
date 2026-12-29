document.addEventListener("DOMContentLoaded", function () {
  var button = document.querySelector(".say");
  if (!button) return;
  var audio = new Audio();
  audio.preload = "none";
  audio.src = button.dataset.src;
  function playing(on) {
    button.classList.toggle("playing", on);
  }
  audio.addEventListener("playing", function () {
    playing(true);
  });
  ["pause", "ended", "error"].forEach(function (name) {
    audio.addEventListener(name, function () {
      playing(false);
    });
  });
  button.hidden = false;
  button.addEventListener("click", function () {
    audio.currentTime = 0;
    audio.play().catch(function () {
      playing(false);
    });
  });
});
