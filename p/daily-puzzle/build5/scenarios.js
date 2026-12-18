// Every playable scenario, in display order. Used by catalog.html, inspect.html and
// game.html (the Previous and Next links, and the menu's "Community Favorites"
// cards). Each id has matching files in assets/.
// number: the game's number, unique, starting at 1 and going up by one in list order.
// favorite: true puts a game in "Community Favorites". Leave it out otherwise.
const SCENARIOS = [
  { number: 1, id: "island", title: "Stranded on a Tiny Island" },
  { number: 2, id: "ring", title: "The Best Man's Nightmare", favorite: true },
  { number: 3, id: "ski-lift", title: "Stuck on a ski lift" },
  { number: 4, id: "toaster", title: "Toaster Time Machine", favorite: true },
  { number: 5, id: "bear", title: "Bear Surprise", favorite: true },
  { number: 6, id: "dog-cake", title: "The Dog Ate the Cake" },
  { number: 7, id: "corn-maze", title: "Lost in the Corn Maze" },
];
