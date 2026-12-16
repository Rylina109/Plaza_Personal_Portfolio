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

// Enlarge logos and certificates; certificates can be browsed in the lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

document.querySelectorAll(".zoom").forEach((img) => img.addEventListener("click", () => {
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
  lightbox.classList.add("show");
}));

const closeLightbox = () => lightbox.classList.remove("show");
closeButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("show")) return;
  if (event.key === "Escape") closeLightbox();
});