// Click-to-play for _includes/video.njk: swaps the poster link for a youtube-nocookie.com player.
document.querySelectorAll("a[data-video]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    e.preventDefault();
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.video + "?autoplay=1&rel=0";
    f.title = "Mailkin demo video";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.width = 1280;
    f.height = 720;
    a.replaceWith(f);
  });
});
