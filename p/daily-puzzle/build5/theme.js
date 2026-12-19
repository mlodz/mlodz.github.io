// Applies the theme picked in the game's Debug panel (saved on this device as
// escapable-theme; "" means the original colours). With no pick, the page
// keeps the theme class written on its <body>. Load it as the first thing
// inside <body>, so the page is drawn in the right theme from the start.
(() => {
  try {
    const saved = localStorage.getItem("escapable-theme");
    if (saved === null) return;
    document.body.className = document.body.className
      .split(" ")
      .filter((c) => c && !c.startsWith("theme-"))
      .concat(saved ? [saved] : [])
      .join(" ");
  } catch (e) {}
})();
