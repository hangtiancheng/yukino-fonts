(() => {
  "use strict";

  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = document.currentScript.dataset.themeKey;
  const icons = document.querySelectorAll(
    "link[data-light-href][data-dark-href]",
  );
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function setInitialPreference() {
    try {
      const preference = JSON.parse(window.localStorage.getItem(storageKey));
      if (preference === "light" || preference === "dark") {
        root.dataset.themePreference = preference;
        return;
      }
    } catch {
      // The system preference also works when storage is unavailable.
    }
    root.dataset.themePreference = "system";
  }

  function applyTheme() {
    const preference = root.dataset.themePreference;
    const dark =
      preference === "dark" || (preference !== "light" && media.matches);
    const theme = dark ? "dark" : "light";

    root.dataset.theme = theme;
    themeColor.content = themeColor.dataset[theme];
    for (const icon of icons) {
      const href = dark ? icon.dataset.darkHref : icon.dataset.lightHref;
      if (icon.getAttribute("href") !== href) icon.setAttribute("href", href);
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
