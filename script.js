const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const scrollTopBtn = document.getElementById("scrollTop");
const yearSpan = document.getElementById("year");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    navToggle.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.classList.remove("open");
    });
  });
}

const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;

  if (scrollTopBtn) {
    if (scrolled > 240) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  }

  if (header) {
    header.style.boxShadow = scrolled > 10 ? "0 10px 30px rgba(15, 23, 42, 0.85)" : "none";
  }
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");
const revealEls = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;

    if (scrollPos >= top && scrollPos < top + height) {
      const id = section.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight - 80;
    if (inView) {
      el.classList.add("visible");
    }
  });
});

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name");

    formStatus.textContent = `Thanks${name ? `, ${name}` : ""}! This demo form doesn't send yet, but your message was captured.`;

    contactForm.reset();

    setTimeout(() => {
      formStatus.textContent = "";
    }, 5000);
  });
}
