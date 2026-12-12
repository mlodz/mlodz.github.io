/**
 * Game data for Improvise! — Beach scenario 02 ("Castaway on Coral Reef").
 *
 * This file holds everything that defines the puzzle itself: the scenario
 * narrative, the craftable items, the recipes, and the endings.
 * It must be loaded BEFORE the main page script, which reads these globals.
 * Styling and game logic live in daily-beach.html.
 *
 * ---------------------------------------------------------------------------
 * ITEM shape — every base item AND every recipe result is an "item":
 * {
 *   alias:   string   // REQUIRED, unique id. kebab-case words, dashes only,
 *                     //           never contains the "|" key delimiter.
 *   name:    string   // display name
 *   traits:  string   // short descriptive line
 *   tier:    number   // # of base ingredients represented (1 = base item)
 *   solved:  boolean  // true if using this item on the scene escapes
 *   chaos:   number   // 0-10 flavor meter
 *   verdict: string   // outcome text shown when the item is used on the scene
 *   endingId?:   string  // present only when solved && it unlocks an ending
 *   endingName?: string
 * }
 *
 * RECIPES — map of "<aliasA>|<aliasB>" -> result item.
 *   The two INPUT aliases are sorted alphabetically and joined with "|".
 *   PATH MATTERS: (A+B)+C and (A+C)+B are different keys and may differ.
 *   Every result's alias can be used as an input alias in a later recipe.
 * ---------------------------------------------------------------------------
 */

const SCENARIO = {
  title: "Scenario #02 — Castaway on Coral Reef",
  description:
    "You are stranded on a sun-bleached coral atoll. A <strong>fishing trawler</strong> " +
    "cruises past the outer reef while a hungry <strong>Tiger Shark</strong> " +
    "patrols the lagoon channel. Combine your salvaged gear and escape!",
};

// Base items the player starts with. Keyed by alias.
const BASE_ITEMS = {
  flare: {
    alias: "flare",
    name: "Wet Flare Gun",
    traits: "Single shot • Damp cartridge",
    tier: 1,
    solved: false,
    chaos: 3,
    verdict:
      "You aim skyward and pull the trigger. *Click.* The waterlogged primer gives a pathetic hiss and dribbles a drop of grey seawater onto your thumb.",
  },
  bottle: {
    alias: "bottle",
    name: "Glass Soda Bottle",
    traits: "Thick green glass • Hollow",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You wave the empty green bottle at the horizon and blow across the top. It makes a faint, airy whistle that gets swallowed instantly by the surf.",
  },
  mirror: {
    alias: "mirror",
    name: "Cracked Pocket Mirror",
    traits: "Reflective shards • Sharp edge",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You try angling the cracked pocket mirror toward the distant trawler, but the fractured shards scatter the sunlight into wild zigzags across the waves.",
  },
  line: {
    alias: "line",
    name: "Spool of Fishing Line",
    traits: "Long monofilament • Thin",
    tier: 1,
    solved: false,
    chaos: 1,
    verdict:
      "You unspool fifty feet of nearly invisible fishing line toward the channel. Neither the trawler captain nor the tiger shark is impressed by your air-guitar solo.",
  },
  coconut: {
    alias: "coconut",
    name: "Coconut Half-Shell",
    traits: "Buoyant bowl • Hard shell",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You toss the hollow coconut shell into the lagoon. It bobs along like a tiny wooden bowl until the shark nudges it aside with a bored flick of its snout.",
  },
  plank: {
    alias: "plank",
    name: "Driftwood Plank",
    traits: "Buoyant timber • Heavy",
    tier: 1,
    solved: false,
    chaos: 4,
    verdict:
      "You lay the plank in the shallows and try paddling out bare-handed. Two strokes in, the tiger shark's dorsal fin cuts sharply toward you and you scramble back onto the sand.",
  },
};

// Recipes. Key = the two input aliases, sorted alphabetically, joined by "|".
const RECIPES = {
  // --- TIER 2: base + base ---
  "bottle|mirror": {
    alias: "solar-concentrator",
    name: "Solar Concentrator",
    traits: "Focused sunbeam • High heat",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You align the mirror shards behind the curved glass bottle, focusing sunlight into a blinding pinpoint of heat on the sand—hot enough to dry wet gear, though too narrow to sweep the horizon.",
  },
  "bottle|coconut": {
    alias: "water-tuned-bottle-horn",
    name: "Water-Tuned Bottle Horn",
    traits: "Seawater-tuned • Booming foghorn",
    tier: 2,
    solved: true,
    endingId: "foghorn",
    endingName: "Glass-Bottle Foghorn",
    chaos: 7,
    verdict:
      "FUNNY ESCAPE! Using the coconut shell to scoop just the right amount of seawater into the bottle, you blow across the rim and unleash an ear-splitting, low-frequency foghorn blast! The trawler crew looks over in utter confusion, spots you waving on the reef, and steers in for a pickup.",
  },
  "coconut|line": {
    alias: "tethered-coconut-decoy",
    name: "Tethered Coconut Decoy",
    traits: "Floating bait • Long tow-line",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You tie the hollow coconut to the fishing line and cast it past the breakers, jerking the line so it splashes like struggling prey. The tiger shark takes the bait and circles the bobbing shell—now you just need a way off the reef!",
  },
  "mirror|plank": {
    alias: "signaling-paddle",
    name: "Signaling Paddle",
    traits: "Buoyant paddle • Mirror face",
    tier: 2,
    solved: false,
    chaos: 5,
    verdict:
      "You wedge the mirror onto the driftwood plank and paddle out while flashing sunlight toward the trawler. The crew spots your glint, but the tiger shark blocks the channel before you can make it past the reef.",
  },
  "coconut|mirror": {
    alias: "parabolic-sun-scoop",
    name: "Parabolic Sun Scoop",
    traits: "Reflective bowl • Solar heater",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You line the inside of the coconut shell with mirror shards to make a mini solar oven. It gets toasty warm in the midday sun, ready to bake moisture out of anything you put inside.",
  },
  "line|plank": {
    alias: "rigged-driftboard",
    name: "Rigged Driftboard",
    traits: "Lashed handholds • Tow-line",
    tier: 2,
    solved: false,
    chaos: 5,
    verdict:
      "You wrap the driftwood plank with fishing line for grip and paddle hard for open water. Without a shark distraction or a clear distress signal, you end up drifting nervously in open chop.",
  },
  "bottle|flare": {
    alias: "glass-cased-flare-gun",
    name: "Glass-Cased Flare Gun",
    traits: "Splash-proof • Trigger blocked",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You jam the wet flare gun into the wide bottle neck to keep sea spray off it. It is safe from waves, completely damp inside, and impossible to pull the trigger.",
  },
  "flare|line": {
    alias: "tripwire-flare-rig",
    name: "Tripwire Flare Rig",
    traits: "Remote pull-cord • Damp primer",
    tier: 2,
    solved: false,
    chaos: 5,
    verdict:
      "You tie the fishing line to the flare trigger and yank from behind a coral boulder. The hammer snaps cleanly, but the damp cartridge still refuses to light.",
  },

  // --- TIER 3: a tier-2 result + a base ---
  // Solar Concentrator (bottle+mirror) + flare → dry, fireable flare.
  "flare|solar-concentrator": {
    alias: "sun-dried-flare-gun",
    name: "Sun-Dried Flare Gun",
    traits: "Baked cartridge • Ready to fire",
    tier: 3,
    solved: true,
    endingId: "flare_hail_mary",
    endingName: "One-Shot Flare Hail Mary",
    chaos: 6,
    verdict:
      "LUCKY ESCAPE! Using the bottle-and-mirror solar concentrator, you bake every drop of seawater out of the flare cartridge. You aim into the clear sky and fire—the single red star bursts brilliantly above the reef just as the trawler's lookout turns his binoculars your way!",
  },
  // Parabolic Sun Scoop (coconut+mirror) + flare → sun-cured flare.
  "flare|parabolic-sun-scoop": {
    alias: "solar-kiln-flare-dryer",
    name: "Solar-Kiln Flare Dryer",
    traits: "Sun-cured shell • Live flare",
    tier: 3,
    solved: true,
    endingId: "flare_hail_mary",
    endingName: "One-Shot Flare Hail Mary",
    chaos: 6,
    verdict:
      "LUCKY ESCAPE! You nestle the damp flare gun inside your mirror-lined coconut solar kiln until the powder dries bone-dry. One pull of the trigger sends a blazing crimson flare soaring high enough to flag down the passing fishing trawler!",
  },
  // Tethered Coconut Decoy (coconut+line) + mirror → flashing shark lure.
  "mirror|tethered-coconut-decoy": {
    alias: "flash-baited-shark-lure",
    name: "Flash-Baited Shark Lure",
    traits: "Glinting decoy • Long tether",
    tier: 3,
    solved: false,
    chaos: 6,
    verdict:
      "You attach a spinning mirror shard to your tethered coconut decoy and cast it far down the lagoon. The strobe-like underwater flashes drive the tiger shark into a frenzy chasing the shiny coconut, leaving the main channel wide open.",
  },
  // Solar Concentrator (bottle+mirror) + plank → steady heliograph.
  "plank|solar-concentrator": {
    alias: "plank-mounted-heliograph",
    name: "Plank-Mounted Heliograph",
    traits: "Water-lens beacon • Steady aim",
    tier: 3,
    solved: false,
    chaos: 5,
    verdict:
      "You mount the water-filled bottle lens and mirror shards onto the steady driftwood plank, beaming crisp Morse-code SOS flashes straight at the trawler. They spot you—now you just need to get past the tiger shark!",
  },
  // Tethered Coconut Decoy (coconut+line) + plank → decoy-towing board.
  "plank|tethered-coconut-decoy": {
    alias: "decoy-towing-driftboard",
    name: "Decoy-Towing Driftboard",
    traits: "Buoyant board • Trailing shark bait",
    tier: 3,
    solved: false,
    chaos: 6,
    verdict:
      "You paddle out on the driftwood plank while trailing the tethered coconut decoy behind you. The shark peels off after the bobbing shell, giving you a clear lane, though the trawler still hasn't noticed you.",
  },
  // Water-Tuned Bottle Horn (bottle+coconut) + plank → paddle-horn.
  "plank|water-tuned-bottle-horn": {
    alias: "tuned-paddle-horn",
    name: "Tuned Paddle-Horn",
    traits: "Driftwood paddle • Foghorn blast",
    tier: 3,
    solved: true,
    endingId: "foghorn",
    endingName: "Glass-Bottle Foghorn",
    chaos: 7,
    verdict:
      "FUNNY ESCAPE! With a seawater-tuned bottle horn lashed to your driftwood paddle, you row out past the breakers blowing deep, resonant foghorn blasts until the trawler crew spots the lone castaway honking like a tugboat!",
  },

  // --- TIER 4: a tier-3 result + one more item ---
  // Flash-Baited Shark Lure (coconut+line+mirror) + plank → escape board.
  "flash-baited-shark-lure|plank": {
    alias: "decoy-and-flash-escape-board",
    name: "Decoy-and-Flash Escape Board",
    traits: "Shark decoy • Signal paddle",
    tier: 4,
    solved: true,
    endingId: "shameful_tide",
    endingName: "Sacrifice the Lunch, Ride the Tide",
    chaos: 8,
    verdict:
      "SHAMEFUL ESCAPE! You cast the tethered coconut decoy past the breakers to keep the tiger shark busy fighting a hollow fruit, then belly-flop onto the driftwood plank and paddle furiously toward the trawler while frantically flashing your cracked mirror. You arrive soaking wet, dignity gone, and completely alive!",
  },
  // Tethered Coconut Decoy (coconut+line) + Signaling Paddle (mirror+plank)
  // → a DIFFERENT path to the same ending (was a SPECIAL_RECIPE before).
  "signaling-paddle|tethered-coconut-decoy": {
    alias: "decoy-and-signal-paddle-combo",
    name: "Decoy & Signal Paddle Combo",
    traits: "Diverted shark • Flashing rescue board",
    tier: 4,
    solved: true,
    endingId: "shameful_tide",
    endingName: "Sacrifice the Lunch, Ride the Tide",
    chaos: 8,
    verdict:
      "SHAMEFUL ESCAPE! You toss your tethered coconut decoy out to keep the tiger shark occupied, then paddle out on your mirrored driftwood board flashing SOS signals until the trawler hauls you aboard!",
  },
  // Flash-Baited Shark Lure (coconut+line+mirror) + bottle → helio-decoy rig.
  "bottle|flash-baited-shark-lure": {
    alias: "tethered-helio-decoy-rig",
    name: "Tethered Helio-Decoy Rig",
    traits: "Water-lens SOS • Flash-baited decoy",
    tier: 4,
    solved: true,
    endingId: "solar_reef",
    endingName: "Solar Signal & Reef Distraction",
    chaos: 5,
    verdict:
      "BEST ESCAPE! From the safety of the beach, you cast the mirror-glinting coconut decoy down the reef to lure the tiger shark away from the channel, while aiming a razor-sharp water-lens sunbeam straight at the trawler's wheelhouse. Their rescue skiff glides through the shark-free channel to pick you up!",
  },

  // --- TIER 5 & 6: overkill ---
  // Tethered Helio-Decoy Rig (bottle+coconut+line+mirror) + flare.
  "flare|tethered-helio-decoy-rig": {
    alias: "shore-battery-flare-decoy-kit",
    name: "Shore-Battery Flare & Decoy Kit",
    traits: "Sun-dried flare • Tethered shark decoy",
    tier: 5,
    solved: true,
    endingId: "solar_reef",
    endingName: "Solar Signal & Reef Distraction",
    chaos: 7,
    verdict:
      "BEST ESCAPE! You lure the tiger shark away with your tethered coconut decoy, then fire your sun-dried flare cleanly into the sky. With the shark occupied and a bright red flare hanging overhead, the trawler sends a skiff straight to your beach!",
  },
  // Shore-Battery Flare & Decoy Kit (all but plank) + plank → all six items.
  "plank|shore-battery-flare-decoy-kit": {
    alias: "castaway-rube-goldberg-armada",
    name: "Castaway Rube-Goldberg Armada",
    traits: "Every item combined • Maximum absurdity",
    tier: 6,
    solved: true,
    endingId: "armada",
    endingName: "The Six-Item Rube-Goldberg Armada",
    chaos: 10,
    verdict:
      "LEGENDARY ESCAPE! You lash all six salvaged items into one floating contraption: a driftwood board towing a mirror-baited coconut decoy, topped with a seawater foghorn, a sun-lens heliograph, and a sun-cured flare gun. You honk, flash, launch a flare, and distract the shark all at once—earning a standing ovation from the trawler crew!",
  },
};

const ALL_ENDINGS = [
  { id: "solar_reef", label: "Solar Signal & Reef Distraction" },
  { id: "foghorn", label: "Glass-Bottle Foghorn" },
  { id: "flare_hail_mary", label: "One-Shot Flare Hail Mary" },
  { id: "shameful_tide", label: "Sacrifice the Lunch, Ride the Tide" },
  { id: "armada", label: "The Six-Item Rube-Goldberg Armada" },
];

// Fallback result when two items are combined but no recipe matches.
const USELESS_JUNK = {
  alias: "useless-junk",
  name: "Useless Junk",
  traits: "A pointless mash-up • Does nothing",
  tier: 2,
  solved: false,
  chaos: 1,
  verdict:
    "You jam the two things together and... nothing useful happens. You're now holding a sad, pointless lump of junk. Try a different combination — or deconstruct it to get your items back.",
};

// Starting items, referenced by base alias.
const INITIAL_ITEMS = ["flare", "bottle", "mirror", "line", "coconut", "plank"];
