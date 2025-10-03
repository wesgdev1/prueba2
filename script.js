// Talento Tech Colombia - JavaScript

document.addEventListener("DOMContentLoaded", function () {
  // Mobile Navigation Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Toggle mobile menu
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");

      // Animate hamburger menu
      const bars = navToggle.querySelectorAll(".bar");
      bars.forEach((bar, index) => {
        if (navMenu.classList.contains("active")) {
          if (index === 0)
            bar.style.transform = "rotate(-45deg) translate(-5px, 6px)";
          if (index === 1) bar.style.opacity = "0";
          if (index === 2)
            bar.style.transform = "rotate(45deg) translate(-5px, -6px)";
        } else {
          bar.style.transform = "none";
          bar.style.opacity = "1";
        }
      });
    });
  }

  // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");

      // Reset hamburger menu
      const bars = navToggle.querySelectorAll(".bar");
      bars.forEach((bar) => {
        bar.style.transform = "none";
        bar.style.opacity = "1";
      });
    });
  });

  // Smooth scrolling for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Highlight active navigation link based on scroll position
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section[id]");
    const scrollPos = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      const correspondingLink = document.querySelector(
        `.nav-link[href="#${sectionId}"]`
      );

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        // Remove active class from all links
        navLinks.forEach((link) => link.classList.remove("active"));
        // Add active class to current link
        if (correspondingLink) {
          correspondingLink.classList.add("active");
        }
      }
    });
  });

  // Add scroll effect to header
  window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    if (window.scrollY > 100) {
      header.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
      header.style.backdropFilter = "blur(10px)";
    } else {
      header.style.backgroundColor = "#ffffff";
      header.style.backdropFilter = "none";
    }
  });

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(
    ".area-card, .benefit, .requirement-card, .timeline-item"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(el);
  });

  // Counter animation for hero stats
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    updateCounter();
  }

  // Animate stats when they come into view
  const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumber = entry.target.querySelector("h3");
        const targetValue = parseInt(
          statNumber.textContent.replace(/[^\d]/g, "")
        );

        if (targetValue) {
          animateCounter(statNumber, targetValue);
        }

        statsObserver.unobserve(entry.target);
      }
    });
  });

  const stats = document.querySelectorAll(".stat");
  stats.forEach((stat) => statsObserver.observe(stat));

  // Form validation and interaction (if needed for future forms)
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Basic form validation
      const inputs = form.querySelectorAll(
        "input[required], textarea[required]"
      );
      let isValid = true;

      inputs.forEach((input) => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add("error");
        } else {
          input.classList.remove("error");
        }
      });

      if (isValid) {
        // Here you would normally submit the form
        console.log("Form is valid and ready to submit");
      }
    });
  });

  // Chatbot loading indicator
  const chatbotIframe = document.querySelector("#chatbot iframe");
  if (chatbotIframe) {
    const loadingIndicator = document.createElement("div");
    loadingIndicator.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 200px; font-size: 1.2rem; color: var(--primary-blue);">
                <i class="fas fa-spinner fa-spin" style="margin-right: 10px;"></i>
                Cargando asistente virtual...
            </div>
        `;

    chatbotIframe.parentNode.insertBefore(loadingIndicator, chatbotIframe);

    chatbotIframe.addEventListener("load", function () {
      loadingIndicator.style.display = "none";
    });
  }

  // Keyboard navigation support
  document.addEventListener("keydown", function (e) {
    // Close mobile menu with Escape key
    if (e.key === "Escape" && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");

      // Reset hamburger menu
      const bars = navToggle.querySelectorAll(".bar");
      bars.forEach((bar) => {
        bar.style.transform = "none";
        bar.style.opacity = "1";
      });
    }
  });

  // Performance optimization: Debounce scroll events
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Apply debounce to scroll handlers
  const debouncedScrollHandler = debounce(function () {
    // Scroll handling code here if needed
  }, 16);

  window.addEventListener("scroll", debouncedScrollHandler);

  // Preload critical images (if any)
  function preloadImages() {
    const imageUrls = [
      // Add any critical image URLs here
    ];

    imageUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }

  preloadImages();

  // Console welcome message
  console.log(
    "%c¡Bienvenido a Talento Tech Colombia! 🚀",
    "color: #0038A8; font-size: 20px; font-weight: bold;"
  );
  console.log(
    "%cTransformando el futuro digital de Colombia",
    "color: #75AADB; font-size: 14px;"
  );
});

// Service Worker registration for better performance (optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    // Uncomment the following lines if you add a service worker
    // navigator.serviceWorker.register('/sw.js')
    //     .then(registration => console.log('SW registered: ', registration))
    //     .catch(registrationError => console.log('SW registration failed: ', registrationError));
  });
}

