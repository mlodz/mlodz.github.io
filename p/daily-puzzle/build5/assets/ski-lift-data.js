const SCENARIO = {
  emoji: "🚡",
  description:
    "Maybe you shouldn't have snuck past that <strong>do-not-enter sign</strong> after last call. Your chairlift just stopped high above a snowy slope as freezing wind picks up, and nobody knows you're here. Combine your items to get down safely!",

  initialItems: [
    "granola-bar",
    "hand-warmer",
    "metal-thermos",
    "scarf",
    "ski-poles",
  ],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // All 10 pairs of starting items (alphabetical keys)
    "granola-bar|hand-warmer": "warm-granola",
    "granola-bar|metal-thermos": "trail-snack-shaker",
    "granola-bar|scarf": "snack-sling",
    "granola-bar|ski-poles": "sticky-tip-poles",
    "hand-warmer|metal-thermos": "hot-thermos",
    "hand-warmer|scarf": "heated-scarf",
    "hand-warmer|ski-poles": "warm-grip-poles",
    "metal-thermos|scarf": "padded-thermos-anchor",
    "metal-thermos|ski-poles": "signal-chime",
    "scarf|ski-poles": "fabric-brace-poles",

    // Tier 3 multi-step combinations
    "fabric-brace-poles|metal-thermos": "weighted-glider-rig",
    "fabric-brace-poles|hand-warmer": "insulated-descent-poles",
    "fabric-brace-poles|granola-bar": "tacky-pole-bridge",
    "heated-scarf|ski-poles": "insulated-descent-poles",
    "padded-thermos-anchor|ski-poles": "weighted-glider-rig",
    "hand-warmer|signal-chime": "beacon-chime",
    "scarf|signal-chime": "flag-and-chime-rig",
    "scarf|warm-grip-poles": "insulated-descent-poles",
    "ski-poles|warm-granola": "melted-caramel-hooks",
    "melted-caramel-hooks|scarf": "tacky-belay-rig",
  },

  items: [
    // --- Starting items (5) ---
    {
      alias: "granola-bar",
      name: "Granola Bar",
      traits: "Dense • Sticky oats",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Spectacular",
        message: "You eat half the granola bar on the swaying chairlift. Delicious, slightly chewy, and still forty feet in the air.",
        sharable: "At least I won't be hungry while frozen to a chairlift.",
      },
    },
    {
      alias: "hand-warmer",
      name: "Hand Warmer",
      traits: "Small • Warm packet",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Painful",
        message: "You shake the hand warmer and tuck it into your glove. Your fingers are cozy, even if the rest of you is stranded.",
        sharable: "Cozy, yes. Closer to the ground, no.",
      },
    },
    {
      alias: "metal-thermos",
      name: "Metal Thermos",
      traits: "Heavy • Hollow steel",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Legendary",
        message: "You unscrew the thermos and peer inside. Empty, solid, and definitely not a parachute.",
        sharable: "Brought nothing useful to a high-altitude rescue.",
      },
    },
    {
      alias: "scarf",
      name: "Scarf",
      traits: "Long • Soft knit",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Creative",
        message: "You wave your scarf in the freezing wind. With the mountain closed after last call, only the pine trees watch.",
        sharable: "Waved at an empty mountain like a Victorian ghost.",
      },
    },
    {
      alias: "ski-poles",
      name: "Ski Poles",
      traits: "Long • Pointed tips",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Earnest",
        message: "You lean over the safety bar and reach down with your ski poles. They come up about thirty feet short of the snow.",
        sharable: "Turns out the ground is further away than it looks.",
      },
    },

    // --- Tier 2 combined items (10) ---
    {
      alias: "warm-granola",
      name: "Warm Granola",
      traits: "Melted • Gooey",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Humbling",
        message: "You press the hand warmer against the granola bar until the honey and chocolate turn into warm goo. Great camping treat, terrible escape tool.",
        sharable: "Made s'mores on a stalled ski lift instead of escaping.",
      },
    },
    {
      alias: "trail-snack-shaker",
      name: "Trail Snack Shaker",
      traits: "Rattling • Loud",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Heroic",
        message: "You drop chunks of granola bar into the metal thermos and rattle it like a maraca. The mountain echoes back in total silence.",
        sharable: "Started a one-person percussion band above the slopes.",
      },
    },
    {
      alias: "snack-sling",
      name: "Snack Sling",
      traits: "Weighted • Soft tail",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Embarrassing",
        message: "You tie the granola bar into the end of your scarf and whirl it around. It looks like a tiny medieval flail, which does nothing to lower the chair.",
        sharable: "Armed myself with a medieval weapon made of snacks.",
      },
    },
    {
      alias: "sticky-tip-poles",
      name: "Sticky-Tip Poles",
      traits: "Long • Tacky ends",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Unfortunate",
        message: "You mash granola onto the tips of your ski poles. Now your poles are sticky and still nowhere near the ground.",
        sharable: "Ruined a perfectly good snack for nothing.",
      },
    },
    {
      alias: "hot-thermos",
      name: "Hot Thermos",
      traits: "Warm • Heavy steel",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Sincere",
        message: "You drop the hand warmer inside the metal thermos and screw the lid shut. You have invented a warm metal cylinder with no way down.",
        sharable: "Invented something cozy and completely useless.",
      },
    },
    {
      alias: "heated-scarf",
      name: "Heated Scarf",
      traits: "Cozy • Flexible wrap",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Tragic",
        message: "You wrap the hand warmer inside your scarf around your neck. You are now comfortable enough to nap through the night, which is not the goal.",
        sharable: "Got so cozy on the ski lift I almost forgot I was stuck.",
      },
    },
    {
      alias: "warm-grip-poles",
      name: "Warm-Grip Poles",
      traits: "Heated handles • Long",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Doomed",
        message: "You tape the hand warmer against your pole grips. Your palms feel wonderful while you dangle high above the trail.",
        sharable: "Luxury comfort, zero exit strategy.",
      },
    },
    {
      alias: "padded-thermos-anchor",
      name: "Padded Thermos Anchor",
      traits: "Heavy • Tied tether",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message: "LUCKY ESCAPE! You tie the scarf tightly around the heavy metal thermos, hook the loop over the lift cable's haul groove, and ride a wild, sparking zip-slide down to the lower tower ladder!",
        sharable: "Left the chairlift the fast way, with sparks.",
      },
    },
    {
      alias: "signal-chime",
      name: "Signal Chime",
      traits: "Resonant • Metallic",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Ambitious",
        message: "You clang the ski poles against the hollow metal thermos like an alpine cowbell. The sound carries far, though nobody is nearby yet.",
        sharable: "Rang a dinner bell on an empty mountain.",
      },
    },
    {
      alias: "fabric-brace-poles",
      name: "Fabric-Brace Poles",
      traits: "Lashed • Extended reach",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Shameful",
        message: "SHAMEFUL ESCAPE! You lash your ski poles together with the scarf, hook the wrist straps over the chair frame to lower yourself six feet, and belly-flop straight into a massive powder drift below!",
        sharable: "Escaped the ski lift with dignity intact—until the belly-flop.",
      },
    },

    // --- Tier 3 combined items (7) ---
    {
      alias: "weighted-glider-rig",
      name: "Weighted Glider Rig",
      traits: "Balanced • Heavy trolley",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Runaway",
        message: "You hang the scarf-wrapped thermos on the cable as a trolley and grab your poles for balance. You zip down the lift line much faster than planned, sail past the platform, and stop dangling from the next tower, even higher than before.",
        sharable: "Got off the chairlift and somehow ended up higher.",
      },
    },
    {
      alias: "insulated-descent-poles",
      name: "Insulated Descent Poles",
      traits: "Warm grip • Lashed harness",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Steady",
        message: "STEADY ESCAPE! With warm hands and your ski poles securely lashed into a sturdy scarf sling, you lower yourself steadily onto a steep snowbank and ski-walk down the slope without a scratch!",
        sharable: "Engineered a heated harness and walked off the mountain like a pro.",
      },
    },
    {
      alias: "tacky-pole-bridge",
      name: "Tacky Pole Bridge",
      traits: "Sticky grip • Extended frame",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Baffling",
        message: "You smear granola over your scarf-lashed poles for extra friction. It grips the metal chair nicely, right up until you realize you still need more reach.",
        sharable: "Added oat-based grip to a very bad plan.",
      },
    },
    {
      alias: "beacon-chime",
      name: "Beacon Chime",
      traits: "Warm • Loud metallic ping",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Epic",
        message: "You warm the thermos with the hand warmer and strike it with your poles. The crisp ringing echoes across the valley, though you still cannot climb down on sound alone.",
        sharable: "Gave a concert in sub-zero weather to no one.",
      },
    },
    {
      alias: "flag-and-chime-rig",
      name: "Flag-and-Chime Rig",
      traits: "Bright flag • Loud",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message: "BEST ESCAPE! You tie your bright scarf to the ski poles as a flag and bang the metal thermos nonstop. The night snowcat driver hears the ringing, spots the flag in his headlights, and sends the lift crew to bring you down.",
        sharable: "Summoned a rescue with a one-person parade.",
      },
    },
    {
      alias: "melted-caramel-hooks",
      name: "Melted Caramel Hooks",
      traits: "Gooey • Rigid handles",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Valiant",
        message: "You coat the curved pole handles in warm, melted granola. In the freezing air it hardens like glue, though you still need a flexible tether to use it.",
        sharable: "Invented a new kind of glue at forty feet.",
      },
    },
    {
      alias: "tacky-belay-rig",
      name: "Tacky Belay Rig",
      traits: "Frozen adhesive • Scarf line",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Crumbly",
        message: "Frozen granola glues your scarf loop onto the ski poles. You hook the lift tower and start to swing, and the granola glue lets go halfway. You land back in the chair, covered in oats.",
        sharable: "Trusted my life to a snack. It did not hold.",
      },
    },
  ],

  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "A pointless mash-up • Does nothing",
    verdict: {
      solved: false,
      score: 1,
      adjective: "Pointless",
      message:
        "You hold up your lump of junk and wait for it to save you. The wind whistles. The chair creaks. You are still stuck high above the snow, and now you look silly too.",
      sharable: "Built a masterpiece of useless junk forty feet above the snow.",
    },
  },
};
