// 1. Typing effect in the hero
const phrases = ["Marketing student.", "Management student.", "team player.", "problem solver."];
const typedEl = document.querySelector(".typed");
let p = 0, c = 0, deleting = false;
function type() {
  const word = phrases[p];
  typedEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
  else { deleting = false; p = (p + 1) % phrases.length; }
  setTimeout(type, deleting ? 50 : 90);
}
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typedEl.textContent = phrases[0];
} else {
  type();
}

// 2. Dark mode toggle (remembers your choice)
const themeBtn = document.querySelector(".theme-toggle");
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || "light");
themeBtn.addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// 3. Mobile hamburger menu
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

// 4. Fade sections in as you scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 5. Auto-update footer year
document.getElementById("year").textContent = new Date().getFullYear();
