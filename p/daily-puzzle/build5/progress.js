// ---------- Progress ----------
// The best score for each game played on this device, kept in localStorage
// under the game's id: { island: { stars: 3, chaos: 1 }, ... }. Stars are the
// most a win scored (1–3) and chaos the most bursts (💥) a loss scored (1–3);
// 0 means none yet. Only the highest ever is kept. game.html saves it on the
// result screen and catalog.html shows it on each picture.
// localStorage can be blocked (private mode, some file:// pages), so this
// falls back to remembering nothing.
const PROGRESS_KEY = "escapable-progress";

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY));
    return saved && typeof saved === "object" ? saved : {};
  } catch (e) {
    return {};
  }
}

// Records one result: a win's stars or a loss's chaos, if it beats the best.
function recordResult(id, won, score) {
  const progress = loadProgress();
  const best = { stars: 0, chaos: 0, ...progress[id] };
  const field = won ? "stars" : "chaos";
  if (!(score > best[field])) return;
  best[field] = score;
  progress[id] = best;
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {}
}
