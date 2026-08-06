const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
    navToggle.textContent = siteNav.classList.contains("open") ? "×" : "☰";
  });
}

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".site-header", {
    y: -22,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out"
  });

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.from(element, {
      y: 34,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%"
      }
    });
  });

  gsap.utils.toArray(".service-card, .package-card, .price-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, { y: -8, duration: 0.25, ease: "power2.out" });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { y: 0, duration: 0.25, ease: "power2.out" });
    });
  });
}

const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");

if (bookingForm && formStatus) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(bookingForm);
    const fields = Array.from(bookingForm.elements)
      .filter((field) => field.name || field.tagName !== "BUTTON")
      .map((field) => field.value)
      .filter(Boolean);

    const message = encodeURIComponent(
      `Hello Lumina Beauty Lounge, I want to book an appointment. Details: ${fields.join(", ")}`
    );

    formStatus.textContent = "WhatsApp request ready. Opening chat...";
    window.open(`https://wa.me/919999999999?text=${message}`, "_blank");
  });
}