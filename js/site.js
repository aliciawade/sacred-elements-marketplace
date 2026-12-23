(function () {
  function store() {
    return window.SACRED_ELEMENTS_STORE || null;
  }

  function productRecord(slug) {
    var config = store();
    return config && config.products ? config.products[slug] : null;
  }

  function isBuyable(product) {
    return Boolean(
      product &&
        product.status === "available" &&
        typeof product.stripePaymentLink === "string" &&
        product.stripePaymentLink.trim() !== ""
    );
  }

  function applyBuyButtons() {
    document.querySelectorAll("[data-buy-product]").forEach(function (slot) {
      var slug = slot.getAttribute("data-buy-product");
      var product = productRecord(slug);
      slot.innerHTML = "";
      if (!isBuyable(product)) {
        slot.hidden = true;
        return;
      }
      slot.hidden = false;
      var link = document.createElement("a");
      link.className = "button";
      link.href = product.stripePaymentLink;
      link.rel = "noopener noreferrer";
      link.textContent = "Buy with Stripe";
      slot.appendChild(link);
    });
  }

  function applyLearnLinks() {
    var config = store();
    if (!config) {
      return;
    }
    document.querySelectorAll("[data-learn-hub]").forEach(function (link) {
      if (config.learnHub) {
        link.setAttribute("href", config.learnHub);
      }
    });
    document.querySelectorAll("[data-whop-store]").forEach(function (link) {
      if (config.whopStore) {
        link.setAttribute("href", config.whopStore);
      }
    });
  }

  function bindNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) {
      return;
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function ready() {
    applyBuyButtons();
    applyLearnLinks();
    bindNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
  } else {
    ready();
  }
})();
