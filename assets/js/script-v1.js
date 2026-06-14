(function ($) {
  "use strict";

  const palettes = {
    emerald: "#10b981",
    royal: "#2563eb",
    navy: "#0f3b66",
    purple: "#7c3aed",
    teal: "#0d9488",
    gold: "#f5a800",
    crimson: "#dc2626",
    rose: "#e11d48",
    coral: "#f97316",
    amber: "#d97706",
    indigo: "#4f46e5",
    cyan: "#0891b2",
    graphite: "#334155",
    wine: "#9f1239"
  };

  const services = [
    ["fa-file-invoice-dollar", "Income Tax Return Filing", "Accurate ITR preparation for individuals, professionals, firms and companies."],
    ["fa-id-card", "GST Registration", "Fast GST registration support with document checklist and application guidance."],
    ["fa-receipt", "GST Return Filing", "Monthly and quarterly GST filings, reconciliations and compliance tracking."],
    ["fa-chart-line", "Tax Planning", "Practical tax planning to improve cash flow and reduce avoidable liabilities."],
    ["fa-magnifying-glass-chart", "Tax Audit", "Audit-ready reporting, documentation and professional tax audit assistance."],
    ["fa-clipboard-check", "Internal Audit", "Internal controls and process reviews for stronger business governance."],
    ["fa-scale-balanced", "Statutory Audit", "Statutory audit support for companies and regulated entities."],
    ["fa-book", "Bookkeeping", "Clean books, organized ledgers and monthly account maintenance."],
    ["fa-calculator", "Accounting Services", "End-to-end accounting services for SMEs, startups and growing teams."],
    ["fa-users-gear", "Payroll Management", "Payroll processing, payslips, deductions and compliance coordination."],
    ["fa-file-signature", "TDS Return Filing", "TDS computation, challans, quarterly returns and certificate support."],
    ["fa-building", "Company Registration", "Private limited company incorporation with complete documentation."],
    ["fa-handshake", "LLP Registration", "LLP setup support for founders, professionals and family businesses."],
    ["fa-people-group", "Partnership Registration", "Partnership deed and registration guidance for traditional firms."],
    ["fa-rocket", "Startup Registration", "Startup incorporation, registrations and early compliance support."],
    ["fa-landmark", "ROC Compliance", "Annual filings, board records and Registrar of Companies compliance."],
    ["fa-certificate", "Trademark Registration", "Trademark filing assistance to protect business identity."],
    ["fa-coins", "Financial Consulting", "Forecasting, budgeting and financial decision support."],
    ["fa-briefcase", "Business Advisory", "Commercial advice for owners, directors and leadership teams."]
  ];

  const industries = [
    ["fa-industry", "Manufacturing"], ["fa-store", "Retail"], ["fa-heart-pulse", "Healthcare"],
    ["fa-graduation-cap", "Education"], ["fa-laptop-code", "IT Companies"], ["fa-rocket", "Startups"],
    ["fa-cart-shopping", "E-Commerce"], ["fa-helmet-safety", "Construction"], ["fa-hotel", "Hospitality"]
  ];

  function applyTheme(theme) {
    $("html").attr("data-theme", theme);
    localStorage.setItem("wb-v1-theme", theme);
    $(".theme-toggle i").attr("class", theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon");
  }

  function applyPalette(name) {
    const color = palettes[name] || palettes.gold;
    $("html").attr("data-palette", name);
    document.documentElement.style.setProperty("--accent", color);
    localStorage.setItem("wb-v1-palette", name);
    $(".palette-swatch").removeClass("active").filter(`[data-color="${name}"]`).addClass("active");
  }

  function renderCards() {
    $(".service-grid").html(services.map((item, index) => `
      <div class="col-md-6 col-xl-4" data-aos="fade-up" data-aos-delay="${(index % 3) * 45}">
        <article class="service-card h-100">
          <i class="fa-solid ${item[0]}"></i>
          <h3>${item[1]}</h3>
          <p>${item[2]}</p>
        </article>
      </div>`).join(""));

    $(".industry-grid").html(industries.map((item) => `
      <div class="col-6 col-lg-4" data-aos="zoom-in">
        <article class="industry-card"><i class="fa-solid ${item[0]}"></i><span>${item[1]}</span></article>
      </div>`).join(""));

    $(".palette-options").html(Object.entries(palettes).map(([name, color]) => `
      <button class="palette-swatch" data-color="${name}" style="--swatch:${color}" aria-label="${name}"></button>`).join(""));
  }

  function getFormValue(form, selector) {
    return $.trim($(form).find(selector).val() || "");
  }

  $(function () {
    renderCards();
    AOS.init({ duration: 760, once: true, offset: 80 });

    new Swiper(".heroImageSwiper", {
      loop: true,
      effect: "fade",
      speed: 850,
      autoplay: { delay: 4200, disableOnInteraction: false },
      pagination: { el: ".heroImageSwiper .swiper-pagination", clickable: true }
    });

    applyTheme(localStorage.getItem("wb-v1-theme") || "light");
    applyPalette(localStorage.getItem("wb-v1-palette") || "gold");

    $(window).on("scroll", function () {
      $("#siteHeader").toggleClass("scrolled", window.scrollY > 40);
      $(".back-top").toggleClass("show", window.scrollY > 500);
    }).trigger("scroll");

    $(".theme-toggle").on("click", () => applyTheme($("html").attr("data-theme") === "dark" ? "light" : "dark"));
    $(".color-toggle").on("click", () => $(".color-panel").toggleClass("open"));
    $(document).on("click", ".palette-swatch", function () { applyPalette($(this).data("color")); });
    $(".back-top").on("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    $(".lead-form").on("submit", function (event) {
      event.preventDefault();
      const whatsappNumber = "918726551145";
      const name = getFormValue(this, '[placeholder="Name"]');
      const phone = getFormValue(this, '[placeholder="Phone"]');
      const email = getFormValue(this, '[placeholder="Email"]');
      const service = getFormValue(this, "select");
      const message = getFormValue(this, "textarea");
      const whatsappMessage = [
        "New CA website enquiry",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Message: ${message || "N/A"}`
      ].join("\n");
      const button = $(this).find("button");
      const original = button.html();
      button.html('Enquiry Sent <i class="fa-solid fa-check"></i>');
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
      setTimeout(() => button.html(original), 1800);
      this.reset();
    });
  });
})(jQuery);
