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

  // Draw page lightbox
  var lightboxLinks = document.querySelectorAll("[data-lightbox]");
  if (lightboxLinks.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="關閉">×</button>' +
      '<img class="lightbox__img" alt="">';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector(".lightbox__img");
    var lbClose = lb.querySelector(".lightbox__close");

    function openLightbox(src) {
      lbImg.src = src;
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    function closeLightbox() {
      lb.hidden = true;
      lbImg.removeAttribute("src");
      document.body.style.overflow = "";
    }

    lightboxLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        openLightbox(link.getAttribute("href"));
      });
    });

    lbClose.addEventListener("click", function (e) {
      e.stopPropagation();
      closeLightbox();
    });

    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lb.hidden && e.key === "Escape") closeLightbox();
    });
  }
})();
