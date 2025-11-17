// Simple hamburger toggle for small screens
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when a nav link is clicked (mobile)
  primaryNav.addEventListener("click", (event) => {
    if (event.target.matches("a") && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Optional: highlight active bottom-tab link as you click
const bottomLinks = document.querySelectorAll(".bottom-nav__link");
bottomLinks.forEach((link) => {
  link.addEventListener("click", () => {
    bottomLinks.forEach((l) => l.classList.remove("bottom-nav__link--active"));
    link.classList.add("bottom-nav__link--active");
  });
});
