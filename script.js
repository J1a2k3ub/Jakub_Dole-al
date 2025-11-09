// rok v patičce + mobilní slideover menu
document.addEventListener("DOMContentLoaded", function () {
  var rok = document.getElementById("rok");
  if (rok) rok.textContent = new Date().getFullYear();

  var tlacitko = document.querySelector(".hamburger");
  var overlay = document.getElementById("mobilni-menu");

  function zavrit() {
    document.body.classList.remove("menu-otevrene");
    if (tlacitko) tlacitko.setAttribute("aria-expanded", "false");
  }
  function otevrit() {
    document.body.classList.add("menu-otevrene");
    if (tlacitko) tlacitko.setAttribute("aria-expanded", "true");
  }

  if (tlacitko && overlay) {
    // toggle otevřít/zavřít
    tlacitko.addEventListener("click", function () {
      if (document.body.classList.contains("menu-otevrene")) zavrit();
      else otevrit();
    });

    // klik na odkaz v overlayi -> zavři
    overlay.addEventListener("click", function (e) {
      if (e.target.matches(".mobilni-odkaz")) zavrit();
    });

    // ESC zavře menu
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") zavrit();
    });
  }
});
