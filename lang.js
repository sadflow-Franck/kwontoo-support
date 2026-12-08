// 언어 고르기: 주소의 ?lang=ko|en|ja|zh → 브라우저 언어 → 영어.
(function () {
  var LANGS = ["ko", "en", "ja", "zh"];
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.indexOf(q) >= 0) return q;
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().slice(0, 2);
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return "en";
  }
  function apply(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.classList.toggle("on", el.getAttribute("data-lang") === lang);
    });
    document.querySelectorAll("nav.lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set") === lang ? "true" : "false");
    });
    var t = document.body.getAttribute("data-title-" + lang);
    if (t) document.title = t;
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("nav.lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        var lang = b.getAttribute("data-set");
        apply(lang);
        var url = new URL(location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      });
    });
    apply(pick());
  });
})();
