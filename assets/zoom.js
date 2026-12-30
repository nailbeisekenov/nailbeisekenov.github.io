// Photos open in a window; without a script the link opens the picture itself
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
