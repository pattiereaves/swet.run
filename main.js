(function () {
  var container = document.getElementById("hero-video");
  var button = document.getElementById("play-button");
  var id = container.dataset.videoId;
  var wide = window.matchMedia("(min-width: 900px)");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var poster = container.querySelector(".hero-poster");
  var frame = null;
  var isBackground = false;
  var isArmed = false;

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

  function arm() {
    unload();
    frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?enablejsapi=1&playsinline=1&rel=0";
    frame.title = "Southwest Endurance Training video";
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    container.insertBefore(frame, container.firstChild);
    isArmed = true;
  }

  function play() {
    if (!isArmed) {
      load(false);
      return;
    }
    frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
    poster.hidden = true;
    button.hidden = true;
  }

  function unload() {
    if (frame) {
      frame.remove();
      frame = null;
    }
    isBackground = false;
    isArmed = false;
    poster.hidden = false;
    button.hidden = false;
  }

  function sync() {
    var wantBackground = wide.matches && !reduced.matches;
    if (wantBackground && !isBackground) {
      load(true);
    } else if (!wantBackground && !isArmed) {
      arm();
    }
  }

  button.addEventListener("click", function () { play(); });
  wide.addEventListener("change", sync);
  reduced.addEventListener("change", sync);
  sync();
})();
