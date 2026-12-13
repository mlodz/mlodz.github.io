/**
 * Game data for Improvise! — Beach scenario ("Stranded on a Tiny Island").
 *
 * This file holds everything that defines the puzzle itself: the scenario
 * narrative, the craftable items, the recipes, and the endings.
 * It must be loaded BEFORE the main page script, which reads these globals.
 * Styling and game logic live in game.html.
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
  title: "Stranded on a Tiny Island",
  description:
    "You are stranded on a tiny, empty island. A <strong>cargo ship</strong> is passing " +
    "far away, and a huge <strong>great white shark</strong> is circling in the shallow " +
    "water. Combine your items to signal the ship or scare off the shark!",
};

// Base items the player starts with. Keyed by alias.
const BASE_ITEMS = {
  coconut: {
    alias: "coconut",
    name: "Coconut",
    traits: "Hard shell • Fibrous husk",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You hurl the raw coconut into the ocean. It splashes harmlessly ten feet from the shark, which gently boops it with its nose like a beach ball. The cargo ship does not notice your fruit offering.",
  },
  glasses: {
    alias: "glasses",
    name: "Reading Glasses",
    traits: "Convex lenses • Snapped frame",
    tier: 1,
    solved: false,
    chaos: 1,
    verdict:
      "You put on the crooked glasses and squint hard at the horizon. Now you can see the cargo ship sailing away in crisp HD, and the shark's teeth look twice as sharp.",
  },
  sunscreen: {
    alias: "sunscreen",
    name: "Sunscreen",
    traits: "Flammable oil • Slippery SPF 50",
    tier: 1,
    solved: false,
    chaos: 3,
    verdict:
      "You squirt a stream of SPF 50 into the ocean to create an oil slick. The shark is now thoroughly protected against UV rays, and you are still stranded.",
  },
  trunks: {
    alias: "trunks",
    name: "Swim Trunks",
    traits: "Fluorescent cloth • Elastic band",
    tier: 1,
    solved: false,
    chaos: 4,
    verdict:
      "You take off your trunks and wave them frantically above your head in your birthday suit. The cargo ship is three miles away and cannot see a pair of shorts the size of a postage stamp.",
  },
};

// Recipes. Key = the two input aliases, sorted alphabetically, joined by "|".
const RECIPES = {
  // --- TIER 2: base + base ---
  "coconut|glasses": {
    alias: "solar-coconut-cooker",
    name: "Smoking Coconut",
    traits: "Smoldering husk • Focused beam",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You focus sunlight through the lens onto the dry coconut husk until it smolders nicely. Unfortunately, dry coconut hair only produces a tiny wisp of white smoke that vanishes six feet above your head.",
  },
  "coconut|sunscreen": {
    alias: "greased-cannonball",
    name: "Greased Cannonball",
    traits: "Heavy • Extremely slippery",
    tier: 2,
    solved: false,
    chaos: 5,
    verdict:
      "You chuck the greased coconut at the shark. It bounces cleanly off its wet snout like a bar of soap, and the shark swims away looking mildly insulted rather than scared.",
  },
  "coconut|trunks": {
    alias: "coconut-sling",
    name: "Coconut Sling",
    traits: "High velocity • Heavy ammo",
    tier: 2,
    solved: false,
    chaos: 6,
    verdict:
      "You whip the coconut from your swim-trunk sling across the water. It lands near the shark with a loud crack, startling it for three seconds before it circles right back.",
  },
  "glasses|sunscreen": {
    alias: "molotov-torch",
    name: "Sunscreen Torch",
    traits: "Burning oil • Plastic bottle",
    tier: 2,
    solved: false,
    chaos: 7,
    verdict:
      "Focusing the sun onto the oily sunscreen ignites a sputtering flame! You wave the burning plastic bottle around, though the clear flame is barely visible in bright daylight before the plastic melts onto your fingers.",
  },
  "glasses|trunks": {
    alias: "disco-reflector",
    name: "Disco Reflector",
    traits: "Scratched lenses • Neon backing",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You stretch the neon fabric around the scratched lenses and try flashing sunlight at the ship. The salt-fogged glass scatters the light into a weak, blurry shimmer that never reaches the bridge.",
  },
  "sunscreen|trunks": {
    alias: "slippery-neon-flag",
    name: "Slippery Neon Flag",
    traits: "Zinc-coated • Waterproof",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You smear white zinc sunscreen across your neon trunks and wave them like a semaphore flag. It looks like modern art, which the cargo ship crew completely ignores.",
  },

  // --- TIER 3: a tier-2 result + a base ---
  // Smoking Coconut (coconut+glasses) + sunscreen → smoke signal.
  "solar-coconut-cooker|sunscreen": {
    alias: "black-signal-brazier",
    name: "Black Smoke Coconut",
    traits: "Oily fuel • Roaring smoke plume",
    tier: 3,
    solved: true,
    endingId: "smoke",
    endingName: "💨 SOS Smoke Signal",
    chaos: 6,
    verdict:
      "OBVIOUS ESCAPE! You ignite the coconut husk with the glasses and pour oily sunscreen into the shell. It erupts into a towering pillar of pitch-black smoke! The cargo ship spots the plume immediately and lowers a rescue tender.",
  },
  // Disco Reflector (glasses+trunks) + sunscreen → buffed signal mirror.
  "disco-reflector|sunscreen": {
    alias: "solar-heliograph",
    name: "Sun Signal Mirror",
    traits: "Mirror-buffed lens • Neon frame",
    tier: 3,
    solved: true,
    endingId: "heliograph",
    endingName: "🔦 Blinding SOS Mirror",
    chaos: 5,
    verdict:
      "CLEVER ESCAPE! You use zinc sunscreen to buff the scratches out of the lenses, mount them in the bright neon trunks, and flash three short, three long, three short beams straight into the ship's bridge. They turn around to pick you up!",
  },
  // Sunscreen Torch (glasses+sunscreen) + trunks → wrapped distress flare.
  "molotov-torch|trunks": {
    alias: "flaming-distress-flare",
    name: "Flaming Distress Flare",
    traits: "Blinding torch • High-vis flame",
    tier: 3,
    solved: true,
    endingId: "flare",
    endingName: "☄️ Flaming Neon Flare",
    chaos: 9,
    verdict:
      "SHAMEFUL ESCAPE! You wrap your burning sunscreen torch in your only pair of swim trunks, creating a blinding distress flare! You wave it overhead like a maniac, wearing nothing but a smile, until the cargo ship blasts its horn and turns toward your island.",
  },
  // Coconut Sling (coconut+trunks) + sunscreen → shark-buster sling.
  "coconut-sling|sunscreen": {
    alias: "concussion-slingshot",
    name: "Shark Slingshot",
    traits: "Mach-1 coconut • Eye-stinging SPF",
    tier: 3,
    solved: true,
    endingId: "slingshot",
    endingName: "💣 Shark-Buster Sling",
    chaos: 8,
    verdict:
      "SHOCKING ESCAPE! You whip the sunscreen-slicked coconut from your elastic sling at Mach 1 directly onto the shark's sensitive snout. Between the blunt impact and SPF 50 stinging its eyes, the shark flees into the abyss—clearing your swim to a passing lifeboat!",
  },
  // Smoking Coconut (coconut+glasses) + trunks → a dead-end balloon.
  "solar-coconut-cooker|trunks": {
    alias: "hot-air-underwear",
    name: "Hot-Air Underwear",
    traits: "Trapped heat • Questionable lift",
    tier: 3,
    solved: false,
    chaos: 8,
    verdict:
      "You hold the smoldering coconut under your tied-up swim trunks. They inflate like a tiny neon hot-air balloon, float six feet into the sky, catch fire, and drop gently onto the shark's dorsal fin. The shark now wears a burning hat.",
  },

  // --- TIER 4: tier-3 result + the last base ---
  // Black Smoke Coconut (coconut+glasses+sunscreen) + trunks → the mortar.
  "black-signal-brazier|trunks": {
    alias: "macgyver-signal-mortar",
    name: "Flaming Coconut Launcher",
    traits: "Flaming projectile • Maximum chaos",
    tier: 4,
    solved: true,
    endingId: "mortar",
    endingName: "🚀 Flaming Coconut Mortar",
    chaos: 10,
    verdict:
      "LEGENDARY ESCAPE! You ignite the sunscreen-soaked coconut with the lenses and launch it skyward using your elastic swim-trunk slingshot. A blazing, smoking neon fireball arcs 200 feet into the air—scaring the shark into another zip code and alerting the entire cargo fleet!",
  },
};

const ALL_ENDINGS = [
  { id: "smoke", label: "💨 SOS Smoke Signal", type: "Obvious" },
  { id: "heliograph", label: "🔦 Blinding SOS Mirror", type: "Clever" },
  { id: "flare", label: "☄️ Flaming Neon Flare", type: "Shameful" },
  { id: "slingshot", label: "💣 Shark-Buster Sling", type: "Shocking" },
  { id: "mortar", label: "🚀 Flaming Coconut Mortar", type: "Legendary" },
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
const INITIAL_ITEMS = ["coconut", "glasses", "sunscreen", "trunks"];
