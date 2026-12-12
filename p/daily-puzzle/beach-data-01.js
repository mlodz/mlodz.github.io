/**
 * Game data for Improvise! — Beach scenario 01 ("Stranded on a Tiny Sandbar").
 *
 * This file holds everything that defines the puzzle itself: the scenario
 * narrative, the craftable items, the special recipes, and the endings.
 * It must be loaded BEFORE the main page script, which reads these globals.
 * Styling and game logic live in daily-beach.html.
 */

const SCENARIO = {
  title: "Scenario #01 — Stranded on a Tiny Sandbar",
  description:
    "You are marooned on a barren sandbar. A <strong>cargo ship</strong> " +
    "cruises along the distant horizon while a massive " +
    "<strong>Great White Shark</strong> circles the shallow reef. " +
    "Combine your items and escape!",
};

const ITEM_DB = {
  // --- BASE ITEMS (4) ---
  coconut: {
    name: "Heavy Coconut",
    emoji: "🥥",
    traits: "Hard shell • Fibrous husk",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You hurl the raw coconut into the ocean. It splashes harmlessly ten feet from the shark, which gently boops it with its nose like a beach ball. The cargo ship does not notice your fruit offering.",
  },
  glasses: {
    name: "Reading Glasses",
    emoji: "👓",
    traits: "Convex lenses • Snapped frame",
    tier: 1,
    solved: false,
    chaos: 1,
    verdict:
      "You put on the crooked glasses and squint hard at the horizon. Now you can see the cargo ship sailing away in crisp HD, and the shark's teeth look twice as sharp.",
  },
  sunscreen: {
    name: "Sunscreen Bottle",
    emoji: "🧴",
    traits: "Flammable oil • Slippery SPF 50",
    tier: 1,
    solved: false,
    chaos: 3,
    verdict:
      "You squirt a stream of SPF 50 into the ocean to create an oil slick. The shark is now thoroughly protected against UV rays, and you are still stranded.",
  },
  trunks: {
    name: "Neon Swim Trunks",
    emoji: "🩳",
    traits: "Fluorescent cloth • Elastic band",
    tier: 1,
    solved: false,
    chaos: 4,
    verdict:
      "You take off your trunks and wave them frantically above your head in your birthday suit. The cargo ship is three miles away and cannot see a pair of shorts the size of a postage stamp.",
  },

  // --- TIER 2: PAIRS (6) ---
  "coconut|glasses": {
    name: "Solar Coconut Cooker",
    emoji: "🔍",
    traits: "Smoldering husk • Focused beam",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You focus sunlight through the lens onto the dry coconut husk until it smolders nicely. Unfortunately, dry coconut hair only produces a tiny wisp of white smoke that vanishes six feet above your head.",
  },
  "coconut|sunscreen": {
    name: "Greased Cannonball",
    emoji: "🎳",
    traits: "Heavy • Extremely slippery",
    tier: 2,
    solved: false,
    chaos: 5,
    verdict:
      "You chuck the greased coconut at the shark. It bounces cleanly off its wet snout like a bar of soap, and the shark swims away looking mildly insulted rather than scared.",
  },
  "coconut|trunks": {
    name: "Coconut Sling",
    emoji: "🪃",
    traits: "High velocity • Heavy ammo",
    tier: 2,
    solved: false,
    chaos: 6,
    verdict:
      "You whip the coconut from your swim-trunk sling across the reef. It smacks the water near the shark with a loud crack, startling it for three seconds before it circles right back.",
  },
  "glasses|sunscreen": {
    name: "Molotov Torch",
    emoji: "🔥",
    traits: "Burning oil • Plastic bottle",
    tier: 2,
    solved: false,
    chaos: 7,
    verdict:
      "Focusing the sun onto the oily sunscreen ignites a sputtering flame! You wave the burning plastic bottle around, though the clear flame is barely visible in bright daylight before the plastic melts onto your fingers.",
  },
  "glasses|trunks": {
    name: "Disco Reflector",
    emoji: "✨",
    traits: "Scratched lenses • Neon backing",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You stretch the neon fabric around the scratched lenses and try flashing sunlight at the ship. The salt-fogged glass scatters the light into a weak, blurry shimmer that never reaches the bridge.",
  },
  "sunscreen|trunks": {
    name: "Slippery Neon Flag",
    emoji: "🏳️",
    traits: "Zinc-coated • Waterproof",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You smear white zinc sunscreen across your neon trunks and wave them like a semaphore flag. It looks like modern art, which the cargo ship crew completely ignores.",
  },

  // --- TIER 3: TRIPLES ---
  "coconut|glasses|sunscreen": {
    name: "Black Signal Brazier",
    emoji: "💨",
    traits: "Oily fuel • Roaring smoke plume",
    tier: 3,
    solved: true,
    endingId: "smoke",
    endingName: "💨 SOS Smoke Signal",
    chaos: 6,
    verdict:
      "ESCAPED! You ignite the coconut husk with the glasses and pour oily sunscreen into the shell. It erupts into a towering pillar of pitch-black smoke! The cargo ship spots the plume immediately and lowers a rescue tender.",
  },
  "glasses|sunscreen|trunks": {
    name: "Solar Heliograph",
    emoji: "🔦",
    traits: "Mirror-buffed lens • Neon frame",
    tier: 3,
    solved: true,
    endingId: "heliograph",
    endingName: "🔦 Blinding SOS Mirror",
    chaos: 5,
    verdict:
      "ESCAPED! You use zinc sunscreen to buff the scratches out of the lenses, mount them in the bright neon trunks, and flash three short, three long, three short beams straight into the ship's bridge. They turn around to pick you up!",
  },
  "coconut|sunscreen|trunks": {
    name: "Concussion Slingshot",
    emoji: "💣",
    traits: "Mach-1 coconut • Eye-stinging SPF",
    tier: 3,
    solved: true,
    endingId: "slingshot",
    endingName: "💣 Shark-Buster Sling",
    chaos: 8,
    verdict:
      "ESCAPED! You whip the sunscreen-slicked coconut from your elastic sling at Mach 1 directly onto the shark's sensitive snout. Between the blunt impact and SPF 50 stinging its eyes, the shark flees into the abyss—clearing your swim to a passing lifeboat!",
  },
  "coconut|glasses|trunks": {
    name: "Hot-Air Underwear",
    emoji: "🎈",
    traits: "Trapped heat • Questionable lift",
    tier: 3,
    solved: false,
    chaos: 8,
    verdict:
      "You hold the smoldering coconut under your tied-up swim trunks. They inflate like a tiny neon hot-air balloon, float six feet into the sky, catch fire, and drop gently onto the shark's dorsal fin. The shark now wears a burning hat.",
  },

  // --- TIER 4: FULL INVENTORY ---
  "coconut|glasses|sunscreen|trunks": {
    name: "MacGyver Signal Mortar",
    emoji: "🚀",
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

const SPECIAL_RECIPES = {
  "glasses|sunscreen+trunks": {
    name: "Flaming Distress Flare",
    emoji: "☄️",
    traits: "Blinding torch • High-vis flame",
    tier: 3,
    solved: true,
    endingId: "flare",
    endingName: "☄️ Flaming Neon Flare",
    chaos: 9,
    verdict:
      "ESCAPED! Wrapping your burning sunscreen torch in fluorescent swim trunks creates a blinding, high-visibility distress flare! You wave it overhead like a maniac until the cargo ship blasts its horn and alters course toward your sandbar.",
  },
};

const ALL_ENDINGS = [
  { id: "smoke", label: "💨 SOS Smoke Signal" },
  { id: "heliograph", label: "🔦 Blinding SOS Mirror" },
  { id: "flare", label: "☄️ Flaming Neon Flare" },
  { id: "slingshot", label: "💣 Shark-Buster Sling" },
  { id: "mortar", label: "🚀 Flaming Coconut Mortar" },
];

// Fallback result when two items are combined but no recipe matches.
const USELESS_JUNK = {
  name: "Useless Junk",
  emoji: "🗑️",
  traits: "A pointless mash-up • Does nothing",
  tier: 2,
  solved: false,
  chaos: 1,
  verdict:
    "You jam the two things together and... nothing useful happens. You're now holding a sad, pointless lump of junk. Try a different combination — or deconstruct it to get your items back.",
};

const INITIAL_ITEMS = ["coconut", "glasses", "sunscreen", "trunks"];
