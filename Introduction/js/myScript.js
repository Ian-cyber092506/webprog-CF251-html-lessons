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

  // ---------- 4. Footer year ----------
  document.getElementById("year").textContent = new Date().getFullYear();
})();