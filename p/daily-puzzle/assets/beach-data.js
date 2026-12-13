/**
 * Improvise! scenario "beach". Format and writing rules: see README-DATA.md.
 * Check it with inspect.html?id=beach
 */
const SCENARIO = {
  title: "Stranded on a Tiny Island",
  description:
    "You are stranded on a tiny, empty island. A <strong>cargo ship</strong> is passing far away, and a huge <strong>great white shark</strong> is circling in the shallow water. Combine your items to signal the ship or scare off the shark!",

  initialItems: ["coconut", "glasses", "sunscreen", "trunks"],

  // Two item aliases, sorted and joined with "|" -> alias of the item they make.
  recipes: {
    "coconut|glasses": "solar-coconut-cooker",
    "coconut|sunscreen": "greased-cannonball",
    "coconut|trunks": "coconut-sling",
    "glasses|sunscreen": "molotov-torch",
    "glasses|trunks": "disco-reflector",
    "sunscreen|trunks": "slippery-neon-flag",
    "solar-coconut-cooker|sunscreen": "black-signal-brazier",
    "disco-reflector|sunscreen": "solar-heliograph",
    "molotov-torch|trunks": "flaming-distress-flare",
    "coconut-sling|sunscreen": "concussion-slingshot",
    "solar-coconut-cooker|trunks": "hot-air-underwear",
    "black-signal-brazier|trunks": "macgyver-signal-mortar",
  },

  items: [
    // --- Starting items ---
    {
      alias: "coconut",
      name: "Coconut",
      traits: "Hard shell • Fibrous husk",
      verdict: {
        solved: false,
        message:
          "You hurl the raw coconut into the ocean. It splashes harmlessly ten feet from the shark, which gently boops it with its nose like a beach ball. The cargo ship does not notice your fruit offering.",
        sharable: "The shark is now less afraid of you than ever.",
      },
    },
    {
      alias: "glasses",
      name: "Reading Glasses",
      traits: "Convex lenses • Snapped frame",
      verdict: {
        solved: false,
        message:
          "You put on the crooked glasses and squint hard at the horizon. Now you can see the cargo ship sailing away in crisp HD, and the shark's teeth look twice as sharp.",
        sharable: "You are still on the island, and now you feel worse about it.",
      },
    },
    {
      alias: "sunscreen",
      name: "Sunscreen",
      traits: "Flammable oil • Slippery SPF 50",
      verdict: {
        solved: false,
        message:
          "You squirt a stream of SPF 50 into the ocean to create an oil slick. The shark is now thoroughly protected against UV rays, and you are still stranded.",
        sharable: "Scientists will study this escape plan as a warning.",
      },
    },
    {
      alias: "trunks",
      name: "Swim Trunks",
      traits: "Fluorescent cloth • Elastic band",
      verdict: {
        solved: false,
        message:
          "You take off your trunks and wave them frantically above your head in your birthday suit. The cargo ship is three miles away and cannot see a pair of shorts the size of a postage stamp.",
        sharable: "Let's never speak of what you just tried.",
      },
    },

    // --- Combined items ---
    {
      alias: "solar-coconut-cooker",
      name: "Smoking Coconut",
      traits: "Smoldering husk • Focused beam",
      verdict: {
        solved: false,
        message:
          "You focus sunlight through the lens onto the dry coconut husk until it smolders nicely. Unfortunately, dry coconut hair only produces a tiny wisp of white smoke that vanishes six feet above your head.",
        sharable: "So close to brilliant, so far from rescued.",
      },
    },
    {
      alias: "greased-cannonball",
      name: "Greased Cannonball",
      traits: "Heavy • Extremely slippery",
      verdict: {
        solved: false,
        message:
          "You chuck the greased coconut at the shark. It bounces cleanly off its wet snout like a bar of soap, and the shark swims away looking mildly insulted rather than scared.",
        sharable: "The shark expected more from you.",
      },
    },
    {
      alias: "coconut-sling",
      name: "Coconut Sling",
      traits: "High velocity • Heavy ammo",
      verdict: {
        solved: false,
        message:
          "You whip the coconut from your swim-trunk sling across the water. It lands near the shark with a loud crack, startling it for three seconds before it circles right back.",
        sharable: "For three whole seconds, you were winning.",
      },
    },
    {
      alias: "molotov-torch",
      name: "Sunscreen Torch",
      traits: "Burning oil • Plastic bottle",
      verdict: {
        solved: false,
        message:
          "Focusing the sun onto the oily sunscreen ignites a sputtering flame! You wave the burning plastic bottle around, though the clear flame is barely visible in bright daylight before the plastic melts onto your fingers.",
        sharable: "Bold plan, terrible results, ten out of ten for confidence.",
      },
    },
    {
      alias: "disco-reflector",
      name: "Disco Reflector",
      traits: "Scratched lenses • Neon backing",
      verdict: {
        solved: false,
        message:
          "You stretch the neon fabric around the scratched lenses and try flashing sunlight at the ship. The salt-fogged glass scatters the light into a weak, blurry shimmer that never reaches the bridge.",
        sharable: "You had style, but you did not have a way home.",
      },
    },
    {
      alias: "slippery-neon-flag",
      name: "Slippery Neon Flag",
      traits: "Zinc-coated • Waterproof",
      verdict: {
        solved: false,
        message:
          "You smear white zinc sunscreen across your neon trunks and wave them like a semaphore flag. It looks like modern art, which the cargo ship crew completely ignores.",
        sharable: "The cargo ship kept going, and honestly, who can blame it?",
      },
    },
    {
      alias: "black-signal-brazier",
      name: "Black Smoke Coconut",
      traits: "Oily fuel • Roaring smoke plume",
      verdict: {
        solved: true,
        message:
          "OBVIOUS ESCAPE! You ignite the coconut husk with the glasses and pour oily sunscreen into the shell. It erupts into a towering pillar of pitch-black smoke! The cargo ship spots the plume immediately and lowers a rescue tender.",
        sharable: "Rescued! It was so obvious that even you figured it out.",
      },
    },
    {
      alias: "solar-heliograph",
      name: "Sun Signal Mirror",
      traits: "Mirror-buffed lens • Neon frame",
      verdict: {
        solved: true,
        message:
          "CLEVER ESCAPE! You use zinc sunscreen to buff the scratches out of the lenses, mount them in the bright neon trunks, and flash three short, three long, three short beams straight into the ship's bridge. They turn around to pick you up!",
        sharable: "Somebody give this genius a medal and a boat ride.",
      },
    },
    {
      alias: "flaming-distress-flare",
      name: "Flaming Distress Flare",
      traits: "Blinding torch • High-vis flame",
      verdict: {
        solved: true,
        message:
          "SHAMEFUL ESCAPE! You wrap your burning sunscreen torch in your only pair of swim trunks, creating a blinding distress flare! You wave it overhead like a maniac, wearing nothing but a smile, until the cargo ship blasts its horn and turns toward your island.",
        sharable: "You made it off the island, but your dignity did not.",
      },
    },
    {
      alias: "concussion-slingshot",
      name: "Shark Slingshot",
      traits: "Mach-1 coconut • Eye-stinging SPF",
      verdict: {
        solved: true,
        message:
          "SHOCKING ESCAPE! You whip the sunscreen-slicked coconut from your elastic sling at Mach 1 directly onto the shark's sensitive snout. Between the blunt impact and SPF 50 stinging its eyes, the shark flees into the abyss—clearing your swim to a passing lifeboat!",
        sharable: "You escaped, and nobody saw that coming, least of all you.",
      },
    },
    {
      alias: "hot-air-underwear",
      name: "Hot-Air Underwear",
      traits: "Trapped heat • Questionable lift",
      verdict: {
        solved: false,
        message:
          "You hold the smoldering coconut under your tied-up swim trunks. They inflate like a tiny neon hot-air balloon, float six feet into the sky, catch fire, and drop gently onto the shark's dorsal fin. The shark now wears a burning hat.",
        sharable: "You lost, but it was the funniest thing this ocean has ever seen.",
      },
    },
    {
      alias: "macgyver-signal-mortar",
      name: "Flaming Coconut Launcher",
      traits: "Flaming projectile • Maximum chaos",
      verdict: {
        solved: true,
        message:
          "LEGENDARY ESCAPE! You ignite the sunscreen-soaked coconut with the lenses and launch it skyward using your elastic swim-trunk slingshot. A blazing, smoking neon fireball arcs 200 feet into the air—scaring the shark into another zip code and alerting the entire cargo fleet!",
        sharable: "They will tell stories about this escape for generations.",
      },
    },
  ],

  // The result of any two items that have no recipe.
  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "A pointless mash-up • Does nothing",
    verdict: {
      solved: false,
      message:
        "You jam the two things together and... nothing useful happens. You're now holding a sad, pointless lump of junk. Try a different combination — or deconstruct it to get your items back.",
      sharable: "You had one island and zero good ideas.",
    },
  },
};
