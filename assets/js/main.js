const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
let scrollTicking = false;

const updateScrollUI = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (progressBar) progressBar.style.transform = "scaleX(" + progress + ")";
  if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 520);
  scrollTicking = false;
};

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollUI();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealSelectors = [
  ".hero-copy", ".hero-art", ".intro-section .section-heading", ".intro-content",
  ".founder-portrait-column", ".founder-copy", ".courses-heading", ".featured-course",
  ".course-card", ".promise-heading", ".promise-item", ".resource-inner > div", ".contact-section > *"
];
const revealTargets = revealSelectors.flatMap((selector) => Array.from(document.querySelectorAll(selector)));

if (!reduceMotion && "IntersectionObserver" in window) {
  revealTargets.forEach((element) => {
    element.classList.add("reveal-on-scroll");
    if (element.matches(".course-card")) {
      const index = Array.from(element.parentElement.children).indexOf(element);
      element.style.setProperty("--reveal-delay", (index * 95) + "ms");
    } else if (element.matches(".promise-item")) {
      const index = Array.from(element.parentElement.children).indexOf(element);
      element.style.setProperty("--reveal-delay", (index * 90) + "ms");
    }
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

  revealTargets.forEach((element) => revealObserver.observe(element));

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + entry.target.id;
        link.classList.toggle("active", active);
      });
    });
  }, { rootMargin: "-32% 0px -58% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

const heroArt = document.querySelector(".hero-art");
if (heroArt && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty("--pointer-x", (x * 18) + "px");
    heroArt.style.setProperty("--pointer-y", (y * 18) + "px");
  });
  heroArt.addEventListener("pointerleave", () => {
    heroArt.style.setProperty("--pointer-x", "0px");
    heroArt.style.setProperty("--pointer-y", "0px");
  });
}
