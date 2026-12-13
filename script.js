// Dark and light mode
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");
const label = () => themeBtn.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  label();
});
label();

// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
const links = document.querySelectorAll(".nav-links a");
links.forEach((l) => l.addEventListener("click", () => setMenu(false)));

// Highlight the nav link of the section in view
window.addEventListener("scroll", () => {
  let current = "home";
  ["about", "skills", "projects", "certificate", "contact"].forEach((id) => {
    if (document.getElementById(id).getBoundingClientRect().top <= 120) current = id;
  });
  links.forEach((l) => l.classList.toggle("active", l.hash === "#" + current));
});

// Grow the skill bars when they scroll into view
const skills = document.getElementById("skills");
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  skills.classList.add("shown");
  observer.disconnect();
}, { threshold: 0.3 }).observe(skills);

// Project filters
const filters = document.querySelectorAll(".filter");
filters.forEach((btn) => btn.addEventListener("click", () => {
  filters.forEach((b) => b.classList.toggle("active", b === btn));
  document.querySelectorAll(".project").forEach((p) =>
    p.classList.toggle("hide", p.dataset.category !== btn.dataset.filter));
}));

// Click a logo or certificate to enlarge, click again to close
const lightbox = document.getElementById("lightbox");
document.querySelectorAll(".zoom").forEach((img) => img.addEventListener("click", () => {
  lightbox.querySelector("img").src = img.src;
  lightbox.classList.add("show");
}));
lightbox.addEventListener("click", () => lightbox.classList.remove("show"));