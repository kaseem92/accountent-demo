(function () {
  const header = document.getElementById("site-header");
  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = nav ? nav.querySelectorAll("a") : [];
  const faqItems = document.querySelectorAll(".faq-item");
  const counters = document.querySelectorAll(".counter");
  const revealItems = document.querySelectorAll("[data-reveal]");
  const form = document.getElementById("contact-form");
  const formResponse = document.getElementById("form-response");
  const sections = document.querySelectorAll("main section[id]");

  function setHeaderState() {
    if (!header) {
      return;
    }

    header.classList.toggle("scrolled", window.scrollY > 24);
  }

  function toggleNav(forceOpen) {
    if (!nav || !navToggle) {
      return;
    }

    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", shouldOpen);
    navToggle.classList.toggle("is-open", shouldOpen);
    navToggle.setAttribute("aria-expanded", String(shouldOpen));
  }

  function animateCounter(counter) {
    if (counter.dataset.animated === "true") {
      return;
    }

    counter.dataset.animated = "true";
    const target = Number(counter.dataset.counter || 0);
    const suffix = counter.dataset.suffix || "";
    const duration = 1500;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      counter.textContent = `${value}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  function setFaqState(item, isOpen) {
    const answer = item.querySelector(".faq-answer");
    const button = item.querySelector(".faq-question");

    item.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : "0px";
  }

  function markActiveLink(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  }

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  if (navToggle) {
    navToggle.addEventListener("click", () => toggleNav());
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => toggleNav(false));
  });

  document.addEventListener("click", (event) => {
    if (!nav || !navToggle || window.innerWidth > 980) {
      return;
    }

    if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
      toggleNav(false);
    }
  });

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    setFaqState(item, item.classList.contains("is-open"));

    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      faqItems.forEach((faqItem) => setFaqState(faqItem, false));
      setFaqState(item, willOpen);
    });
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.02 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    counters.forEach((counter) => animateCounter(counter));
  }

  if (form && formResponse) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = "Sending...";

      window.setTimeout(() => {
        formResponse.textContent = "Thanks for reaching out. TAXIGHT will contact you shortly to schedule your free consultation.";
        form.reset();
        button.disabled = false;
        button.textContent = "Get Free Consultation";
      }, 900);
    });
  }

  if (window.jQuery) {
    window.jQuery(function ($) {
      $(".testimonials-carousel").owlCarousel({
        loop: true,
        margin: 24,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5200,
        autoplayHoverPause: true,
        smartSpeed: 700,
        navText: [
          '<i class="fa-solid fa-arrow-left"></i>',
          '<i class="fa-solid fa-arrow-right"></i>'
        ],
        responsive: {
          0: {
            items: 1
          },
          768: {
            items: 2
          },
          1180: {
            items: 3
          }
        }
      });
    });
  }
})();
