// Shows a game's picture in an <img>, or the fallback picture if the game
// doesn't have one yet: assets/<id>-hero.jpeg (or .png), else
// assets/_fallback-hero.jpeg. Used by game.html, catalog.html and inspect.html.
//
// format: the data file's heroFormat, when the page has loaded it. Pages
// that only have scenarios.js don't know it, so they try .jpeg, then .png.
// onFallback: optional, called if the fallback is used.
const FALLBACK_HERO = "assets/_fallback-hero.jpeg";

function setHeroImage(img, id, format, onFallback) {
  const tries = (format ? [format] : ["jpeg", "png"]).map((ext) => `assets/${id}-hero.${ext}`);
  tries.push(FALLBACK_HERO);
  let next = 0;
  img.onerror = () => {
    if (next >= tries.length) {
      // Even the fallback is missing: leave the picture empty, not broken.
      img.onerror = null;
      img.removeAttribute("src");
      return;
    }
    if (tries[next] === FALLBACK_HERO && onFallback) onFallback();
    img.src = tries[next++];
  };
  img.src = tries[next++];
}
