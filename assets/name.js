document.addEventListener("DOMContentLoaded", function () {
  var button = document.querySelector(".say");
  if (!button) return;
  var hint = document.getElementById("pronunciation");
  var timer;
  var audio = new Audio();
  audio.preload = "none";
  audio.src = button.dataset.src;
  function playing(on) {
    button.classList.toggle("playing", on);
  }
  function hide() {
    clearTimeout(timer);
    hint.hidden = true;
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
    hide();
    hint.hidden = false;
    timer = setTimeout(hide, 5000);
    audio.currentTime = 0;
    audio.play().catch(function () {
      playing(false);
    });
  });
  document.addEventListener("click", function (event) {
    if (!button.contains(event.target)) hide();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") hide();
  });
});
