(function () {
  "use strict";
  var site = window.SITE || { hours: {}, social: {} };

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  function setNav(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setNav(false); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
  }

  // Business hours from site-config.js
  document.querySelectorAll("[data-hours]").forEach(function (body) {
    Object.keys(site.hours).forEach(function (day) {
      var row = body.querySelector('[data-day="' + day + '"] td');
      if (row) row.textContent = site.hours[day];
    });
  });

  // Social links: only real web addresses become links
  document.querySelectorAll("[data-social]").forEach(function (item) {
    var name = item.getAttribute("data-social");
    var url = site.social[name];
    if (url && /^https:\/\//.test(url)) {
      var a = document.createElement("a");
      a.href = url; a.textContent = name; a.rel = "noopener";
      item.textContent = ""; item.classList.remove("pending"); item.appendChild(a);
    }
  });

  // Highlight the menu category in view
  var tabs = document.querySelectorAll(".menu-tabs a");
  if (tabs.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tabs.forEach(function (t) {
          var on = t.hash === "#" + entry.target.id;
          t.classList.toggle("active", on);
          if (on) {
            var list = t.closest("ul");
            list.scrollTo({ left: t.offsetLeft - list.clientWidth / 2 + t.offsetWidth / 2 });
          }
        });
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    document.querySelectorAll(".menu-section").forEach(function (s) { spy.observe(s); });
  }

  // Gallery filters
  var filters = document.querySelectorAll(".filters button");
  var figures = Array.prototype.slice.call(document.querySelectorAll(".gallery figure"));
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var pick = button.dataset.filter;
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
      figures.forEach(function (f) { f.hidden = pick !== "all" && f.dataset.category !== pick; });
    });
  });

  // Gallery lightbox (without JavaScript each picture opens as a plain file)
  var box = document.querySelector(".lightbox");
  if (box && typeof box.showModal === "function") {
    var img = box.querySelector("img"), caption = box.querySelector("p"), current;
    var visible = function () { return figures.filter(function (f) { return !f.hidden; }); };
    var show = function (figure) {
      current = figure;
      var source = figure.querySelector("img");
      img.src = figure.querySelector("a").href; img.alt = source.alt;
      caption.textContent = figure.querySelector("figcaption").textContent;
    };
    var step = function (n) {
      var list = visible();
      show(list[(list.indexOf(current) + n + list.length) % list.length]);
    };
    figures.forEach(function (figure) {
      figure.querySelector("a").addEventListener("click", function (e) {
        e.preventDefault(); show(figure); box.showModal();
      });
    });
    box.querySelector("[data-prev]").addEventListener("click", function () { step(-1); });
    box.querySelector("[data-next]").addEventListener("click", function () { step(1); });
    box.querySelector("[data-close]").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }
})();
