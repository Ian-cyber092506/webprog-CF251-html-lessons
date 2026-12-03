// Julian "Ian" Manguiat: personal profile
// External JavaScript using the HTML DOM (Wk05 Day 02)

(function () {
  "use strict";

  var root = document.documentElement;

  // ---------- 1. Theme toggle (light / dark) ----------
  var themeBtn = document.getElementById("themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0e1626" : "#e9eef6");
    themeBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  var savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("theme") || "light";
  } catch (e) {
    // Storage can be blocked; fall back to light theme.
  }
  applyTheme(savedTheme);

  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-anim");
    setTimeout(function () { root.classList.remove("theme-anim"); }, 500);
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // Ignore storage errors.
    }
  });

  // ---------- 2. Rotating role in the hero ----------
  var roleEl = document.getElementById("roleText");
  var roles = [
    "cyber forensics specialist",
    "software developer",
    "web builder",
    "lifelong learner"
  ];
  var roleIndex = 0;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    setInterval(function () {
      roleIndex = (roleIndex + 1) % roles.length;
      roleEl.textContent = roles[roleIndex];
    }, 2600);
  }

  // ---------- 3. Skill filter ----------
  var filterButtons = document.querySelectorAll(".chip-btn");
  var skills = document.querySelectorAll("#skillGrid .skill");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });

      skills.forEach(function (skill) {
        var show = filter === "all" || skill.getAttribute("data-type") === filter;
        skill.classList.toggle("is-hidden", !show);
      });
    });
  });

  // ---------- 5. Scroll progress, nav shadow, back-to-top ----------
  var bar = document.getElementById("scrollProgress");
  var nav = document.getElementById("mainNav");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + "%";
    nav.classList.toggle("scrolled", window.scrollY > 10);
    toTop.classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- 6. Skill count ----------
  var countEl = document.getElementById("filterCount");

  function updateCount() {
    var visible = document.querySelectorAll("#skillGrid .skill:not(.is-hidden)").length;
    countEl.textContent = "Showing " + visible + " of " + skills.length + " skills";
  }
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", updateCount);
  });
  updateCount();

  // ---------- 7. Gallery photo viewer ----------
  var photoModal = document.getElementById("photoModal");
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot-btn"));
  var bigImg = document.getElementById("photoModalImg");
  var current = 0;

  function showPhoto(i) {
    current = (i + shots.length) % shots.length;
    var btn = shots[current];
    bigImg.src = btn.getAttribute("data-full");
    bigImg.alt = btn.querySelector("img").alt;
    document.getElementById("photoModalCap").textContent = btn.getAttribute("data-caption");
    document.getElementById("photoModalCount").textContent = (current + 1) + " / " + shots.length;
  }

  photoModal.addEventListener("show.bs.modal", function (e) {
    showPhoto(shots.indexOf(e.relatedTarget));
  });
  document.getElementById("photoPrev").addEventListener("click", function () { showPhoto(current - 1); });
  document.getElementById("photoNext").addEventListener("click", function () { showPhoto(current + 1); });

  document.addEventListener("keydown", function (e) {
    if (!photoModal.classList.contains("show")) return;
    if (e.key === "ArrowLeft") showPhoto(current - 1);
    if (e.key === "ArrowRight") showPhoto(current + 1);
  });

  var touchX = null;
  photoModal.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  photoModal.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  // ---------- 8. Advanced effects: spotlight, hero tilt, scroll reveal ----------
  var canHover = window.matchMedia("(hover: hover)").matches;

  if (canHover && !reduceMotion) {
    var ticking = false;
    var photo = document.querySelector(".hero-photo");
    var hero = document.getElementById("home");

    document.addEventListener("mousemove", function (e) {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        root.style.setProperty("--mx", e.clientX + "px");
        root.style.setProperty("--my", e.clientY + "px");
        ticking = false;
      });
    });

    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      photo.style.transform = "perspective(900px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 8) + "deg)";
    });
    hero.addEventListener("mouseleave", function () {
      photo.style.transform = "";
    });
  }

  if (!reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("js");
    var targets = document.querySelectorAll(
      ".section h2, .section-note, .lead-text, .facts div, .skill, .steps li, .interest-grid article, .shot, .quote, .cta"
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("in");
        io.unobserve(el);
        setTimeout(function () { el.classList.remove("reveal", "in"); }, 1000);
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el, i) {
      el.style.setProperty("--d", ((i % 5) * 70) + "ms");
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // ---------- 4. Footer year ----------
  document.getElementById("year").textContent = new Date().getFullYear();
})();
