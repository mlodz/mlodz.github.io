// Pressed look for buttons and links, on every page (styled in themes.css).
//
// Touching or clicking a button or link adds the class "is-pressed" straight
// away (iPhones are slow to show :active, and don't always show it at all),
// and lifting off takes it away again. Something that opens another page, or
// reloads this one, keeps the look until the new page appears, so you can
// see your tap worked while it loads:
//   - a link that opens in this tab (not target="_blank")
//   - a button with data-navigates, such as "Play again"
// Coming back with the Back button can show the old page as it was, so the
// look is cleared then too.
(() => {
  const PRESSABLE = "a[href], button:not(:disabled)";
  let pressed = null;

  const release = () => {
    if (pressed && !pressed.dataset.leaving) pressed.classList.remove("is-pressed");
    pressed = null;
  };

  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest(PRESSABLE);
    if (!el) return;
    release();
    pressed = el;
    el.classList.add("is-pressed");
  });
  document.addEventListener("pointerup", release);
  document.addEventListener("pointercancel", release); // e.g. the page scrolled

  document.addEventListener("click", (e) => {
    const el = e.target.closest(PRESSABLE);
    if (!el) return;
    const leavesPage =
      el.hasAttribute("data-navigates") ||
      (el.matches("a[href]") &&
        el.target !== "_blank" &&
        !el.getAttribute("href").startsWith("#"));
    if (leavesPage && !e.defaultPrevented) {
      el.dataset.leaving = "1";
      el.classList.add("is-pressed");
    }
  });

  window.addEventListener("pageshow", () => {
    document.querySelectorAll(".is-pressed").forEach((el) => {
      el.classList.remove("is-pressed");
      delete el.dataset.leaving;
    });
  });
})();
