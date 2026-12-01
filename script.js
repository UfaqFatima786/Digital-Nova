AOS.init({ duration: 750, once: true, offset: 70 });
document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const nav = document.querySelector(".navbar-collapse");
    if (nav.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link[href^='#']");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => observer.observe(section));
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const name = document.getElementById("name").value.trim();
  formMessage.textContent = `Thanks, ${name}! This demo form is working on the front end. Connect a backend or form service to receive messages.`;
  contactForm.reset();
});
