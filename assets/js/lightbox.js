/* Лайтбокс для видеогалереи: открытие по клику на карточку,
   закрытие — крестик, клик по фону, Esc. Видео не грузится
   до открытия (iframe/video создаются динамически). */
(function () {
  var lightbox = document.getElementById("video-lightbox");
  if (!lightbox) return;
  var media = lightbox.querySelector(".lightbox-media");
  var lastFocus = null;

  function open(item) {
    lastFocus = document.activeElement;
    media.innerHTML = "";
    if (item.dataset.embed) {
      var iframe = document.createElement("iframe");
      iframe.src = item.dataset.embed;
      iframe.setAttribute("allow", "autoplay; encrypted-media; fullscreen; picture-in-picture");
      iframe.setAttribute("allowfullscreen", "");
      iframe.title = item.getAttribute("aria-label") || "Видео";
      media.appendChild(iframe);
    } else if (item.dataset.video) {
      var video = document.createElement("video");
      video.src = item.dataset.video;
      if (item.dataset.poster) video.poster = item.dataset.poster;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      media.appendChild(video);
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function close() {
    lightbox.hidden = true;
    media.innerHTML = ""; // останавливаем воспроизведение
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll(".video-item[data-embed], .video-item[data-video]").forEach(function (item) {
    item.addEventListener("click", function () { open(item); });
  });

  lightbox.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lightbox.hidden) close();
  });
})();
