// Every scenario, in display order. Used by catalog.html, how-to-play.html,
// inspect.html and game.html (the Previous and Next links, and the menu's
// "Community Favorites" cards). Each id has matching files in assets/.
// See GAME-LIST-DEFINITION.md.
// number: the game's number, unique, starting at 1 and going up by one in list order.
// releaseDate: "YYYY-MM-DD". The game is published from that day on (the
//   player's own date); before it, or with no date, it is hidden everywhere
//   and can't be played.
// favorite: true puts a game in "Community Favorites". Leave it out otherwise.
const SCENARIOS = [
  {
    number: 1,
    id: "island",
    title: "Stranded on a Tiny Island",
    releaseDate: "2026-12-08",
  },
  {
    number: 2,
    id: "ring",
    title: "The Best Man's Nightmare",
    releaseDate: "2026-12-09",
    favorite: true,
  },
  {
    number: 3,
    id: "ski-lift",
    title: "Stuck on the Ski Lift",
    releaseDate: "2026-12-10",
  },
  {
    number: 4,
    id: "toaster",
    title: "Toaster Time Machine",
    releaseDate: "2026-12-11",
    favorite: true,
  },
  {
    number: 5,
    id: "bear",
    title: "Bear Surprise",
    releaseDate: "2026-12-12",
    favorite: true,
  },
  {
    number: 6,
    id: "dog-cake",
    title: "The Dog Ate the Cake",
    releaseDate: "2026-12-13",
  },
  {
    number: 7,
    id: "corn-maze",
    title: "Lost in the Corn Maze",
    releaseDate: "2026-12-14",
  },
  {
    number: 8,
    id: "seagull-keys",
    title: "A Seagull Took My Keys",
    releaseDate: "2026-12-20",
  },
  {
    number: 9,
    id: "elevator",
    title: "Stuck in the Elevator",
    releaseDate: "2026-12-25",
  },
  {
    number: 10,
    id: "moon",
    title: "Locked Out on the Moon",
    releaseDate: "2026-12-29",
  },
  {
    number: 11,
    id: "pajamas",
    title: "Stuck Outside in Pajamas",
    releaseDate: "2027-01-01",
  },
  {
    number: 12,
    id: "pyramid",
    title: "Trapped in the Pyramid",
    releaseDate: "2027-01-04",
  },
  {
    number: 13,
    id: "snow-globe",
    title: "Trapped in a Snow Globe",
    releaseDate: "2027-01-07",
  },
  {
    number: 14,
    id: "talent-show",
    title: "Talent Show Stage Fright",
    releaseDate: "2027-01-10",
  },
  {
    number: 15,
    id: "bee-car",
    title: "Bees in the Car",
    releaseDate: "2027-01-14",
  },
  {
    number: 16,
    id: "plank",
    title: "Walking the Plank",
    releaseDate: "2027-01-17",
  },
  {
    number: 17,
    id: "haunted-sleepover",
    title: "The Haunted Sleepover",
    releaseDate: "2027-01-20",
  },
];

// Today on this device, as "YYYY-MM-DD", so it compares with releaseDate as text.
function todayDate() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Published: has a releaseDate, and it is today or earlier.
function isPublished(scenario) {
  return (
    typeof scenario.releaseDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(scenario.releaseDate) &&
    scenario.releaseDate <= todayDate()
  );
}

// The games players can see, in list order. Pages use this, not SCENARIOS.
const PUBLISHED_SCENARIOS = SCENARIOS.filter(isPublished);

// When the next unpublished game comes out: a Date at local midnight of the
// earliest releaseDate after today, or null if none is scheduled.
function nextReleaseTime() {
  const today = todayDate();
  const next = SCENARIOS.map((s) => s.releaseDate)
    .filter(
      (d) =>
        typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && d > today,
    )
    .sort()[0];
  if (!next) return null;
  const [y, m, d] = next.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// The newest published game: the one with the latest releaseDate that is
// today or earlier (the later one in the list if two share a date). game.html
// opens it when no game is named. Falls back to the first game if none is out.
function latestPublishedScenario() {
  let latest = null;
  for (const s of PUBLISHED_SCENARIOS) {
    if (!latest || s.releaseDate >= latest.releaseDate) latest = s;
  }
  return latest || SCENARIOS[0];
}
