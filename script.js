const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const header = document.querySelector(".header");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section");
const animatedItems = document.querySelectorAll(
  ".section-heading, .about-card, .project-card, .skill-badge, .certificate-card, .contact-card"
);

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open");
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

animatedItems.forEach((item) => item.classList.add("fade-in"));

const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

animatedItems.forEach((item) => revealOnScroll.observe(item));

const setActiveLink = () => {
  const currentPosition = window.scrollY + 130;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const currentLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

    if (
      currentPosition >= sectionTop &&
      currentPosition < sectionTop + sectionHeight &&
      currentLink
    ) {
      navItems.forEach((link) => link.classList.remove("active"));
      currentLink.classList.add("active");
    }
  });
};

const updateHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

window.addEventListener("scroll", () => {
  setActiveLink();
  updateHeaderState();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  }
});

window.addEventListener("load", () => {
  setActiveLink();
  updateHeaderState();
});
