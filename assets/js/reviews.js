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
      btn.textContent = expanded ? "Свернуть" : "Отзыв полностью";
    });
  });

  // показ отзывов порциями по 3 с кнопкой «Смотреть ещё»
  document.querySelectorAll(".reviews-grid").forEach(function (grid) {
    var wrap = grid.nextElementSibling;
    var btn = wrap && wrap.classList.contains("reviews-toggle-wrap")
      ? wrap.querySelector(".reviews-toggle")
      : null;
    if (!btn) return;

    var PAGE = 3;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".review"));
    var shown = PAGE;
    var more = grid.parentElement.querySelector(".reviews-more");

    function render() {
      cards.forEach(function (card, i) {
        card.classList.toggle("is-hidden", i >= shown);
      });
      var allShown = shown >= cards.length;
      btn.hidden = allShown;
      // строку «Больше отзывов… в VK» показываем, когда отзывы закончились
      if (more) more.hidden = !allShown;
    }

    btn.addEventListener("click", function () {
      shown += PAGE;
      render();
    });

    render();
  });
})();
