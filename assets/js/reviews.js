/* Отзывы: обрезка длинных текстов с кнопкой «Читать полностью».
   Кнопка появляется только если текст реально не помещается. */
(function () {
  document.querySelectorAll(".review-text").forEach(function (bq) {
    var btn = bq.nextElementSibling;
    if (!btn || !btn.classList.contains("review-more")) return;

    bq.classList.add("is-clamped");
    // показываем кнопку, только если текст обрезан
    if (bq.scrollHeight > bq.clientHeight + 4) {
      btn.hidden = false;
    } else {
      bq.classList.remove("is-clamped");
    }

    btn.addEventListener("click", function () {
      var expanded = bq.classList.toggle("is-expanded");
      btn.textContent = expanded ? "Свернуть" : "Читать полностью";
    });
  });

  // стрелки прокрутки ленты отзывов
  document.querySelectorAll(".reviews-slider").forEach(function (slider) {
    var track = slider.querySelector(".reviews-grid");
    var prev = slider.querySelector(".reviews-arrow--prev");
    var next = slider.querySelector(".reviews-arrow--next");
    if (!track || !prev || !next) return;

    function step() {
      var card = track.querySelector(".review");
      return card ? card.offsetWidth + 20 : track.clientWidth;
    }

    function update() {
      prev.disabled = track.scrollLeft <= 0;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    }

    prev.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });
    next.addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: "smooth" });
    });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
})();
