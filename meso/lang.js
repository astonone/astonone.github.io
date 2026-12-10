// Язык страницы: ?lang=ru|en, затем язык браузера; кнопки переключают без перезагрузки
(function () {
  var root = document.documentElement;
  var param = new URLSearchParams(location.search).get("lang");
  var lang = param === "ru" || param === "en" ? param
    : (navigator.language || "en").toLowerCase().indexOf("ru") === 0 ? "ru" : "en";

  function apply(next) {
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next);
    document.title = root.getAttribute("data-title-" + next) || document.title;
    document.querySelectorAll(".langs button").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === next));
    });
  }

  apply(lang);
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    document.querySelectorAll(".langs button").forEach(function (button) {
      button.addEventListener("click", function () { apply(button.dataset.lang); });
    });
  });
})();
