(function () {
  var container = document.getElementById("hero-video");
  var button = document.getElementById("play-button");
  var id = container.dataset.videoId;
  var wide = window.matchMedia("(min-width: 900px)");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var frame = null;
  var isBackground = false;

  function load(background) {
    unload();
    var params = background
      ? "autoplay=1&mute=1&loop=1&playlist=" + id + "&playsinline=1&controls=0&rel=0&modestbranding=1"
      : "autoplay=1&playsinline=1&rel=0";
    frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?" + params;
    frame.title = "Southwest Endurance Training video";
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = !background;
    if (background) frame.setAttribute("aria-hidden", "true");
    container.appendChild(frame);
    isBackground = background;
    button.hidden = true;
  }

  function unload() {
    if (frame) {
      frame.remove();
      frame = null;
    }
    isBackground = false;
    button.hidden = false;
  }

  function sync() {
    var wantBackground = wide.matches && !reduced.matches;
    if (wantBackground && !isBackground) {
      load(true);
    } else if (!wantBackground && isBackground) {
      unload();
    }
  }

  button.addEventListener("click", function () { load(false); });
  wide.addEventListener("change", sync);
  reduced.addEventListener("change", sync);
  sync();
})();
