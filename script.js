document.addEventListener("DOMContentLoaded", () => {
  // 1. Typing Effect in Hero Section
  const roles = [
    "responsive websites.",
    "interactive web apps.",
    "clean user interfaces."
  ];
  const typedElement = document.getElementById("typed-role");
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typedElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  // 2. Dark / Light Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  setTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });

  function setTheme(theme) {
    htmlEl.setAttribute("data-bs-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }

  // 3. Project Category Filtering
  const filterBtns = document.querySelectorAll("#filterButtons button");
  const projectItems = document.querySelectorAll(".project-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button state
      filterBtns.forEach((b) => {
        b.classList.remove("btn-primary", "active");
        b.classList.add("btn-outline-primary");
      });
      btn.classList.remove("btn-outline-primary");
      btn.classList.add("btn-primary", "active");

      const filterValue = btn.getAttribute("data-filter");

      projectItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        if (filterValue === "all" || filterValue === category) {
          item.classList.remove("d-none");
        } else {
          item.classList.add("d-none");
        }
      });
    });
  });

  // 4. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      e.stopPropagation();
      contactForm.classList.add("was-validated");
      return;
    }

    // Simulate submission
    contactForm.classList.remove("was-validated");
    contactForm.reset();
    formSuccess.classList.remove("d-none");
    setTimeout(() => formSuccess.classList.add("d-none"), 4000);
  });
});