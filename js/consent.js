/**
 * Cookie / local-storage consent.
 * Choice is stored in localStorage under "sacred-elements-consent".
 * Future analytics or third-party embeds must load only after Accept,
 * through SacredElementsConsent.loadIfAccepted().
 */
(function () {
  var STORAGE_KEY = "sacred-elements-consent";
  var pendingLoaders = [];

  function readChoice() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function writeChoice(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (err) {
      /* Private mode or blocked storage: treat as no stored choice. */
    }
  }

  function hasAccepted() {
    return readChoice() === "accepted";
  }

  function runPending() {
    if (!hasAccepted()) {
      return;
    }
    while (pendingLoaders.length) {
      var loader = pendingLoaders.shift();
      try {
        loader();
      } catch (err) {
        /* Keep the rest of the page working if a future embed fails. */
      }
    }
  }

  function setBannerVisible(visible) {
    var banner = document.getElementById("cookie-banner");
    if (!banner) {
      return;
    }
    if (visible) {
      banner.hidden = false;
      document.body.classList.add("has-cookie-banner");
    } else {
      banner.hidden = true;
      document.body.classList.remove("has-cookie-banner");
    }
  }

  function applyChoice(choice) {
    writeChoice(choice);
    setBannerVisible(false);
    document.documentElement.setAttribute("data-consent", choice);
    if (choice === "accepted") {
      runPending();
    } else {
      pendingLoaders = [];
    }
    var status = document.getElementById("consent-status");
    if (status) {
      status.textContent =
        choice === "accepted"
          ? "You accepted optional cookies and embeds. This site still loads none today."
          : "You declined optional cookies and embeds. Only essential page functions run.";
    }
  }

  window.SacredElementsConsent = {
    storageKey: STORAGE_KEY,
    getChoice: readChoice,
    hasAccepted: hasAccepted,
    loadIfAccepted: function (loader) {
      if (typeof loader !== "function") {
        return;
      }
      if (hasAccepted()) {
        loader();
      } else {
        pendingLoaders.push(loader);
      }
    },
    reset: function () {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (err) {
        /* ignore */
      }
      document.documentElement.removeAttribute("data-consent");
      pendingLoaders = [];
      setBannerVisible(true);
      var accept = document.getElementById("cookie-accept");
      if (accept) {
        accept.focus();
      }
    }
  };

  function bindBanner() {
    var banner = document.getElementById("cookie-banner");
    var accept = document.getElementById("cookie-accept");
    var decline = document.getElementById("cookie-decline");
    var resetButtons = document.querySelectorAll("[data-reset-consent]");

    if (accept) {
      accept.addEventListener("click", function () {
        applyChoice("accepted");
      });
    }
    if (decline) {
      decline.addEventListener("click", function () {
        applyChoice("declined");
      });
    }
    resetButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        window.SacredElementsConsent.reset();
      });
    });

    var existing = readChoice();
    if (existing === "accepted" || existing === "declined") {
      document.documentElement.setAttribute("data-consent", existing);
      setBannerVisible(false);
      if (existing === "accepted") {
        runPending();
      }
    } else if (banner) {
      setBannerVisible(true);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindBanner);
  } else {
    bindBanner();
  }
})();
