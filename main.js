// Theme toggle: flips between light and dark and remembers the choice.
// Until the visitor clicks, the page follows the system setting.
const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const currentTheme = () => root.dataset.theme || (systemDark.matches ? "dark" : "light");

const updateLabel = () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  toggle.setAttribute("aria-label", `Switch to ${next} theme`);
};

toggle.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // Storage can be unavailable (private mode); the toggle still works for this visit.
  }
  updateLabel();
});

systemDark.addEventListener("change", updateLabel);
updateLabel();
