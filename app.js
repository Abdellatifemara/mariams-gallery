/* ======================================================================
   Mariam's Gallery — shared site behaviour (vanilla JS, no deps)
   - mobile menu  · lightbox · gentle reveal-on-scroll
   ====================================================================== */
(function () {
  "use strict";

  /* ---------- mobile menu ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");

  if (menuBtn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menuBtn.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"));
    });
    // close when a nav link is tapped
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    // close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = document.getElementById("lbImg");
    var lbCap = document.getElementById("lbCap");
    var closeBtn = lightbox.querySelector(".lightbox__close");
    var lastFocus = null;

    var openLightbox = function (src, alt, caption) {
      if (lbImg) {
        lbImg.src = src;
        lbImg.alt = alt || "";
      }
      if (lbCap) lbCap.textContent = caption || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    };
    var closeLightbox = function () {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lbImg) lbImg.src = "";
      if (lastFocus) lastFocus.focus();
    };

    // open from any gallery card
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("click", function () {
        var img = card.querySelector("img");
        var titleEl = card.querySelector(".card__title");
        if (!img) return;
        lastFocus = card;
        openLightbox(
          img.currentSrc || img.src,
          img.alt,
          titleEl ? titleEl.textContent : img.alt
        );
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    // close on backdrop (anything that isn't the image/caption)
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  /* ---------- gentle reveal on scroll ---------- */
  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var targets = document.querySelectorAll(
    ".page-head, .card, .feature, .contact"
  );

  if (!prefersReduced && "IntersectionObserver" in window) {
    targets.forEach(function (el) {
      el.classList.add("reveal");
    });
    var io = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    targets.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    var note = document.getElementById("formNote");
    form.addEventListener("submit", function (e) {
      // Until Mariam's real email is set in the form's action, don't break —
      // show a friendly confirmation instead of hitting the placeholder endpoint.
      if (form.getAttribute("action").indexOf("REPLACE-WITH") !== -1) {
        e.preventDefault();
        if (note) note.hidden = false;
        form.querySelector("button[type=submit]").textContent = "Sent ✓";
      }
    });
  }
})();
