const header = document.querySelector(".site-header");
const navLinks = document.querySelectorAll('.main-nav a[href^="#"], .btn[href^="#"], .floating-cta[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const headerHeight = header ? header.offsetHeight : 0;
    const targetY = target.getBoundingClientRect().top + window.scrollY - headerHeight + 6;

    window.scrollTo({ top: targetY, behavior: "smooth" });
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll("[data-anim]").forEach((element) => {
  observer.observe(element);
});
