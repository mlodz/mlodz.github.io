/**
 * Game data for Improvise! — Beach scenario ("Stranded on a Desert Island").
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
  title: "Stranded on a Desert Island",
  description:
    "You are stranded on a sunny desert island. A <strong>fishing boat</strong> is " +
    "passing by, but a hungry <strong>shark</strong> is swimming between you and " +
    "the boat. Combine your items to get off the island!",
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
    name: "Glass Bottle",
    traits: "Thick green glass • Hollow",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You wave the empty green bottle at the horizon and blow across the top. It makes a faint, airy whistle that gets swallowed instantly by the surf.",
  },
  mirror: {
    alias: "mirror",
    name: "Broken Mirror",
    traits: "Shiny pieces • Sharp edge",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You try angling the broken mirror toward the distant fishing boat, but the cracked pieces scatter the sunlight into wild zigzags across the waves.",
  },
  line: {
    alias: "line",
    name: "Fishing Line",
    traits: "Long monofilament • Thin",
    tier: 1,
    solved: false,
    chaos: 1,
    verdict:
      "You unspool fifty feet of nearly invisible fishing line into the water. Neither the boat captain nor the shark is impressed by your air-guitar solo.",
  },
  coconut: {
    alias: "coconut",
    name: "Coconut Shell",
    traits: "Buoyant bowl • Hard shell",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You toss the hollow coconut shell into the water. It bobs along like a tiny wooden bowl until the shark nudges it aside with a bored flick of its snout.",
  },
  plank: {
    alias: "plank",
    name: "Wooden Board",
    traits: "Buoyant timber • Heavy",
    tier: 1,
    solved: false,
    chaos: 4,
    verdict:
      "You lay the board in the shallow water and try paddling out bare-handed. Two strokes in, the shark's fin cuts sharply toward you and you scramble back onto the sand.",
  },
};

// Recipes. Key = the two input aliases, sorted alphabetically, joined by "|".
const RECIPES = {
  // --- TIER 2: base + base ---
  "bottle|mirror": {
    alias: "solar-concentrator",
    name: "Sunbeam Maker",
    traits: "Focused sunbeam • High heat",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You line up the mirror pieces behind the curved glass bottle, focusing sunlight into a blinding dot of heat on the sand. It is hot enough to dry wet gear, but too narrow for the fishing boat to notice.",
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
      "FUNNY ESCAPE! Using the coconut shell to scoop just the right amount of seawater into the bottle, you blow across the rim and unleash an ear-splitting foghorn blast! The fishing boat crew looks over in utter confusion, spots you waving on the beach, and steers in to pick you up.",
  },
  "coconut|line": {
    alias: "tethered-coconut-decoy",
    name: "Tethered Coconut Decoy",
    traits: "Floating bait • Long tow-line",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You tie the hollow coconut to the fishing line and cast it past the waves, jerking the line so it splashes like struggling prey. The shark takes the bait and circles the bobbing shell. Now you just need a way off the island!",
  },
  "mirror|plank": {
    alias: "signaling-paddle",
    name: "Signaling Paddle",
    traits: "Buoyant paddle • Mirror face",
    tier: 2,
    solved: false,
    chaos: 5,
    verdict:
      "You wedge the mirror onto the wooden board and paddle out while flashing sunlight toward the fishing boat. The crew spots your glint, but the shark blocks your way before you can get any closer.",
  },
  "coconut|mirror": {
    alias: "parabolic-sun-scoop",
    name: "Coconut Sun Oven",
    traits: "Reflective bowl • Solar heater",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You line the inside of the coconut shell with mirror pieces to make a mini sun oven. It gets toasty warm in the midday sun, ready to dry out anything you put inside.",
  },
  "line|plank": {
    alias: "rigged-driftboard",
    name: "Rigged Driftboard",
    traits: "Lashed handholds • Tow-line",
    tier: 2,
    solved: false,
    chaos: 5,
    verdict:
      "You wrap the wooden board with fishing line for grip and paddle hard for open water. With nothing to distract the shark or signal the boat, you drift around nervously and then turn back.",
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
      "You tie the fishing line to the flare trigger and yank it from behind a big rock. The hammer snaps cleanly, but the damp cartridge still refuses to light.",
  },
  "flare|mirror": {
    alias: "shiny-flare-gun",
    name: "Shiny Flare Gun",
    traits: "Dazzling • Still damp",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You stick the mirror pieces all over the flare gun. It looks fantastic. You strike a heroic pose, pull the trigger, and hear a soggy little *click.*",
  },
  "coconut|flare": {
    alias: "flare-in-a-bowl",
    name: "Flare in a Bowl",
    traits: "Floating • Still damp",
    tier: 2,
    solved: false,
    chaos: 2,
    verdict:
      "You set the flare gun inside the coconut shell and float it in the shallow water. It bobs along nicely, but the flare is still too wet to fire.",
  },
  "flare|plank": {
    alias: "flare-gun-stand",
    name: "Flare Gun Stand",
    traits: "Steady aim • Damp cartridge",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You prop the flare gun against the wooden board and line up the perfect shot. Your aim is flawless. The wet flare just goes *click.*",
  },
  "bottle|line": {
    alias: "bottle-on-a-string",
    name: "Bottle on a String",
    traits: "Castable • Good for seaweed",
    tier: 2,
    solved: false,
    chaos: 2,
    verdict:
      "You tie the fishing line to the bottle and cast it toward the boat. It lands far too short, and you reel in a bottle full of seaweed.",
  },
  "bottle|plank": {
    alias: "bottle-boat",
    name: "Bottle Boat",
    traits: "Tiny ship • No room for you",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You stand the bottle on the wooden board like a little mast and push it into the water. It sails off beautifully without you, until a wave brings it back.",
  },
  "line|mirror": {
    alias: "spinning-mirror",
    name: "Spinning Mirror",
    traits: "Twirling • Flashes everywhere",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You hang the broken mirror from the fishing line and give it a spin. It flashes at the sand, the sky, and your own eyes, but never at the fishing boat.",
  },
  "coconut|plank": {
    alias: "coconut-drum",
    name: "Coconut Drum",
    traits: "Loud knock • Good beat",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You bang the coconut shell on the wooden board and find a pretty good beat. The fishing boat is too far away to hear it, but the shark seems to enjoy it.",
  },

  // --- TIER 3: a tier-2 result + a base ---
  // Sunbeam Maker (bottle+mirror) + flare → dry, fireable flare.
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
      "LUCKY ESCAPE! Using your bottle-and-mirror sunbeam maker, you bake every drop of seawater out of the flare cartridge. You aim into the clear sky and fire. The single red star bursts brilliantly above the island just as the fishing boat's lookout turns your way!",
  },
  // Coconut Sun Oven (coconut+mirror) + flare → sun-cured flare.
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
      "LUCKY ESCAPE! You nestle the damp flare gun inside your mirror-lined coconut sun oven until the powder is bone-dry. One pull of the trigger sends a blazing red flare soaring high enough to flag down the passing fishing boat!",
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
      "You attach a spinning piece of mirror to your tethered coconut decoy and cast it far down the beach. The underwater flashes drive the shark into a frenzy chasing the shiny coconut, leaving the way to the boat wide open.",
  },
  // Sunbeam Maker (bottle+mirror) + plank → steady heliograph.
  "plank|solar-concentrator": {
    alias: "plank-mounted-heliograph",
    name: "Sun Signal Board",
    traits: "Water-lens beacon • Steady aim",
    tier: 3,
    solved: false,
    chaos: 5,
    verdict:
      "You mount the water-filled bottle and mirror pieces onto the steady wooden board, beaming crisp SOS flashes straight at the fishing boat. They spot you. Now you just need to get past the shark!",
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
      "You paddle out on the wooden board while trailing the tethered coconut decoy behind you. The shark peels off after the bobbing shell, giving you a clear path, though the fishing boat still hasn't noticed you.",
  },
  // Water-Tuned Bottle Horn (bottle+coconut) + plank → paddle-horn.
  "plank|water-tuned-bottle-horn": {
    alias: "tuned-paddle-horn",
    name: "Tuned Paddle-Horn",
    traits: "Wooden paddle • Foghorn blast",
    tier: 3,
    solved: true,
    endingId: "foghorn",
    endingName: "Glass-Bottle Foghorn",
    chaos: 7,
    verdict:
      "FUNNY ESCAPE! With your bottle horn lashed to the wooden board, you paddle out past the waves blowing deep foghorn blasts until the fishing boat crew spots a lone castaway honking like a tugboat!",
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
      "SHAMEFUL ESCAPE! You cast the tethered coconut decoy past the waves to keep the shark busy fighting a hollow fruit, then belly-flop onto the wooden board and paddle furiously toward the fishing boat while frantically flashing your broken mirror. You arrive soaking wet, dignity gone, and completely alive!",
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
      "SHAMEFUL ESCAPE! You toss your tethered coconut decoy out to keep the shark occupied, then paddle out on your mirrored wooden board flashing SOS signals until the fishing boat crew hauls you aboard!",
  },
  // Flash-Baited Shark Lure (coconut+line+mirror) + bottle → helio-decoy rig.
  "bottle|flash-baited-shark-lure": {
    alias: "tethered-helio-decoy-rig",
    name: "Sunbeam and Shark Lure",
    traits: "Water-lens SOS • Flash-baited decoy",
    tier: 4,
    solved: true,
    endingId: "solar_reef",
    endingName: "Sunbeam Signal & Shark Distraction",
    chaos: 5,
    verdict:
      "BEST ESCAPE! From the safety of the beach, you cast the glinting coconut decoy far down the shore to lure the shark away, while aiming a razor-sharp sunbeam straight at the fishing boat. Its rescue raft glides through the shark-free water to pick you up!",
  },

  // --- TIER 5 & 6: overkill ---
  // Sunbeam and Shark Lure (bottle+coconut+line+mirror) + flare.
  "flare|tethered-helio-decoy-rig": {
    alias: "shore-battery-flare-decoy-kit",
    name: "Shore-Battery Flare & Decoy Kit",
    traits: "Sun-dried flare • Tethered shark decoy",
    tier: 5,
    solved: true,
    endingId: "solar_reef",
    endingName: "Sunbeam Signal & Shark Distraction",
    chaos: 7,
    verdict:
      "BEST ESCAPE! You lure the shark away with your tethered coconut decoy, then fire your sun-dried flare cleanly into the sky. With the shark occupied and a bright red flare hanging overhead, the fishing boat sends a raft straight to your beach!",
  },
  // Shore-Battery Flare & Decoy Kit (all but plank) + plank → all six items.
  "plank|shore-battery-flare-decoy-kit": {
    alias: "castaway-rube-goldberg-armada",
    name: "The Everything Raft",
    traits: "Every item combined • Maximum absurdity",
    tier: 6,
    solved: true,
    endingId: "armada",
    endingName: "The Everything Raft",
    chaos: 10,
    verdict:
      "LEGENDARY ESCAPE! You lash all six items into one floating contraption: a wooden board towing a mirror-baited coconut decoy, topped with a bottle foghorn, a sunbeam signal, and a sun-dried flare gun. You honk, flash, launch a flare, and distract the shark all at once, earning a standing ovation from the fishing boat crew!",
  },
};

const ALL_ENDINGS = [
  { id: "solar_reef", label: "Sunbeam Signal & Shark Distraction", type: "Best" },
  { id: "foghorn", label: "Glass-Bottle Foghorn", type: "Funny" },
  { id: "flare_hail_mary", label: "One-Shot Flare Hail Mary", type: "Lucky" },
  { id: "shameful_tide", label: "Sacrifice the Lunch, Ride the Tide", type: "Shameful" },
  { id: "armada", label: "The Everything Raft", type: "Legendary" },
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
