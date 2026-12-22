const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

const projectShell = document.querySelector(".project-shell");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (projectShell && !reducedMotion && "IntersectionObserver" in window) {
  projectShell.querySelectorAll(":scope > * > *").forEach((card, index) => {
    card.style.setProperty("--i", index);
  });
  projectShell.classList.add("is-waiting");

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    projectShell.classList.replace("is-waiting", "is-revealed");
    observer.disconnect();
  }, { threshold: 0.15 });
  observer.observe(projectShell);
}

// Soft light that follows the pointer across a project photo.
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
});
