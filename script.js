// Metro Interior & Exterior - website interactions
// IMPORTANT: Replace the placeholder WhatsApp number below with your number.
// Use country code + number only. Example for India: 919876543210 (no +, spaces or dashes).
const WHATSAPP_NUMBER = "918072539442";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll(".nav-link, .nav-cta").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the current section in the navigation.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Project gallery filters.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Contact form: prepare an enquiry message and open WhatsApp.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (WHATSAPP_NUMBER.includes("X")) {
    formNote.textContent = "Please add your WhatsApp number in script.js before using this form.";
    return;
  }

  const formData = new FormData(contactForm);
  const message = [
    "Hello Metro Interior & Exterior,",
    "",
    `Name: ${formData.get("name")}`,
    `Phone: ${formData.get("phone")}`,
    `Service: ${formData.get("service")}`,
    `Project details: ${formData.get("message") || "Not provided"}`
  ].join("\n");

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank", "noopener");
});

document.getElementById("whatsappFloat").addEventListener("click", event => {
  if (WHATSAPP_NUMBER.includes("X")) {
    event.preventDefault();
    alert("Please add your WhatsApp number in script.js first.");
  } else {
    event.currentTarget.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
