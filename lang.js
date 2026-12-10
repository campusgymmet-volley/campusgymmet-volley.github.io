(function () {
  var lang = "sv";
  try { lang = localStorage.getItem("lang") || "sv"; } catch (e) {}
  var root = document.documentElement;
  root.classList.toggle("lang-en", lang === "en");

  function apply() {
    var en = lang === "en";
    root.classList.toggle("lang-en", en);
    root.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.dataset.sv) el.dataset.sv = el.textContent;
      el.textContent = en ? el.dataset.en : el.dataset.sv;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply();
    document.querySelectorAll(".flag").forEach(function (button) {
      button.addEventListener("click", function () {
        lang = button.dataset.lang;
        try { localStorage.setItem("lang", lang); } catch (e) {}
        apply();
      });
    });
  });
})();
