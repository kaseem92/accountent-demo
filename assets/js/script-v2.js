(function ($) {
  "use strict";

  const palettes = {
    brown: ["#927066", "#6f5149"],
    emerald: ["#10b981", "#087f5b"],
    royal: ["#2563eb", "#1d4ed8"],
    navy: ["#0f3b66", "#082f49"],
    purple: ["#7c3aed", "#5b21b6"],
    gold: ["#f5a800", "#b7791f"],
    crimson: ["#dc2626", "#991b1b"],
    rose: ["#e11d48", "#9f1239"],
    coral: ["#f97316", "#c2410c"],
    amber: ["#d97706", "#92400e"],
    indigo: ["#4f46e5", "#3730a3"],
    cyan: ["#0891b2", "#155e75"],
    graphite: ["#334155", "#0f172a"],
    wine: ["#9f1239", "#701a35"]
  };

  function applyTheme(theme) {
    $("html").attr("data-theme", theme);
    localStorage.setItem("wb-v2-theme", theme);
    $(".theme-toggle i").attr("class", theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon");
  }

  function applyPalette(name) {
    const colors = palettes[name] || palettes.brown;
    $("html").attr("data-palette", name);
    document.documentElement.style.setProperty("--brown", colors[0]);
    document.documentElement.style.setProperty("--brown-dark", colors[1]);
    localStorage.setItem("wb-v2-palette", name);
    $(".palette-swatch").removeClass("active").filter(`[data-color="${name}"]`).addClass("active");
  }

  function renderPaletteOptions() {
    $(".palette-options").html(Object.entries(palettes).map(([name, colors]) => (
      `<button class="palette-swatch" data-color="${name}" style="--swatch:${colors[0]}" aria-label="${name}"></button>`
    )).join(""));
  }

  function getFormValue(form, selector) {
    return $.trim($(form).find(selector).val() || "");
  }

  $(function () {
    renderPaletteOptions();
    applyTheme(localStorage.getItem("wb-v2-theme") || "dark");
    applyPalette(localStorage.getItem("wb-v2-palette") || "brown");

    const $header = $("#siteHeader");
    const $backTop = $(".back-top");

    $(window).on("scroll", function () {
      $header.toggleClass("scrolled", window.scrollY > 36);
      $backTop.toggleClass("show", window.scrollY > 480);
    }).trigger("scroll");

    $backTop.on("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $(".theme-toggle").on("click", function () {
      applyTheme($("html").attr("data-theme") === "dark" ? "light" : "dark");
    });

    $(".color-toggle").on("click", function () {
      $(".color-panel").toggleClass("open");
    });

    $(document).on("click", ".palette-swatch", function () {
      applyPalette($(this).data("color"));
    });

    $(".consult-form").on("submit", function (event) {
      event.preventDefault();
      const whatsappNumber = "918726551145";
      const name = getFormValue(this, '[placeholder="Name"]');
      const email = getFormValue(this, '[placeholder="Email"]');
      const phone = getFormValue(this, '[placeholder="Phone Number"]');
      const service = getFormValue(this, "select");
      const message = getFormValue(this, "textarea");
      const whatsappMessage = [
        "New WebBlazes website demo request",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Message: ${message || "N/A"}`
      ].join("\n");
      const $button = $(this).find("button[type='submit']");
      const originalText = $button.text();
      $button.text("Request Sent");
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
      setTimeout(function () {
        $button.text(originalText);
      }, 1800);
      this.reset();
    });
  });
})(jQuery);
