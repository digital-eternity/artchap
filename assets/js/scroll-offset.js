/* Отступ при переходе по якорям: липкая шапка не должна
   перекрывать заголовок раздела. Высота шапки на мобильном
   плавает (меню переносится), поэтому считаем её по факту. */
(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;

  function update() {
    document.documentElement.style.scrollPaddingTop = header.offsetHeight + 16 + "px";
  }

  update();
  window.addEventListener("resize", update);
})();
