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
})();
