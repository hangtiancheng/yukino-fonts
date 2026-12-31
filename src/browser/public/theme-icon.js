// @ts-check
(() => {
  "use strict";

  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const currentScript = /** @type {HTMLScriptElement} */ (
    document.currentScript
  );
  const storageKey = /** @type {string} */ (currentScript.dataset.themeKey);
  const icons = /** @type {NodeListOf<HTMLLinkElement>} */ (
    document.querySelectorAll("link[data-light-href][data-dark-href]")
  );
  const themeColor = /** @type {HTMLMetaElement} */ (
    document.querySelector('meta[name="theme-color"]')
  );

  /** @returns {void} */
  function setInitialPreference() {
    try {
      const preference = JSON.parse(
        /** @type {string} */ (window.localStorage.getItem(storageKey)),
      );
      if (preference === "light" || preference === "dark") {
        root.dataset.themePreference = preference;
        return;
      }
    } catch {
      // The system preference also works when storage is unavailable.
    }
    root.dataset.themePreference = "system";
  }

  /** @returns {void} */
  function applyTheme() {
    const preference = root.dataset.themePreference;
    const dark =
      preference === "dark" || (preference !== "light" && media.matches);
    const theme = dark ? "dark" : "light";

    root.dataset.theme = theme;
    themeColor.content = /** @type {string} */ (themeColor.dataset[theme]);
    for (const icon of icons) {
      const href = dark ? icon.dataset.darkHref : icon.dataset.lightHref;
      if (icon.getAttribute("href") !== href) {
        icon.setAttribute("href", /** @type {string} */ (href));
      }
    }
  }

  setInitialPreference();
  applyTheme();

  new MutationObserver(applyTheme).observe(root, {
    attributes: true,
    attributeFilter: ["data-theme-preference"],
  });
  media.addEventListener("change", applyTheme);
})();
