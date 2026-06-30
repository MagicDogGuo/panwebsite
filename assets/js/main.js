// Mobile nav toggle + dropdown handling
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var subToggles = document.querySelectorAll(".has-sub > .sub-toggle");
  subToggles.forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width: 768px)").matches) {
        e.preventDefault();
        var sub = el.parentElement.querySelector(".submenu");
        if (sub) sub.classList.toggle("open");
      }
    });
  });

  // Close mobile menu when clicking a link
  if (menu) {
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          menu.classList.remove("open");
          if (toggle) toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }
})();
