const SCENARIO = {
  title: "Stuck on the Ski Lift",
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
    "signal-chime|hand-warmer": "beacon-chime",
    "signal-chime|scarf": "flag-and-chime-rig",
    "warm-grip-poles|scarf": "insulated-descent-poles",
    "warm-granola|ski-poles": "melted-caramel-hooks",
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
        adjective: "Painful",
        message: "You shake the hand warmer and tuck it into your glove. Your fingers are cozy, even if the rest of you is stranded.",
        sharable: "Warm hands, zero altitude progress.",
      },
    },
    {
      alias: "metal-thermos",
      name: "Metal Thermos",
      traits: "Heavy • Hollow steel",
      verdict: {
        solved: false,
        adjective: "Legendary",
        message: "You unscrew the thermos and peer inside. Empty, solid, and definitely not a parachute.",
        sharable: "Brought an empty thermos to a high-altitude rescue.",
      },
    },
    {
      alias: "scarf",
      name: "Scarf",
      traits: "Long • Soft knit",
      verdict: {
        solved: false,
        adjective: "Creative",
        message: "You wave your scarf in the freezing wind. With the mountain closed after last call, only the pine trees watch.",
        sharable: "Waved a scarf at an empty mountain like a Victorian ghost.",
      },
    },
    {
      alias: "ski-poles",
      name: "Ski Poles",
      traits: "Long • Pointed tips",
      verdict: {
        solved: false,
        adjective: "Earnest",
        message: "You lean over the safety bar and reach down with your ski poles. They come up about thirty feet short of the snow.",
        sharable: "Turns out ski poles are shorter than a ski lift.",
      },
    },

    // --- Tier 2 combined items (10) ---
    {
      alias: "warm-granola",
      name: "Warm Granola",
      traits: "Melted • Gooey",
      verdict: {
        solved: false,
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
        adjective: "Embarrassing",
        message: "You tie the granola bar into the end of your scarf and whirl it around. It looks like a tiny medieval flail, which does nothing to lower the chair.",
        sharable: "Armed myself with a knitted granola flail.",
      },
    },
    {
      alias: "sticky-tip-poles",
      name: "Sticky-Tip Poles",
      traits: "Long • Tacky ends",
      verdict: {
        solved: false,
        adjective: "Unfortunate",
        message: "You mash granola onto the tips of your ski poles. Now your poles are sticky and still nowhere near the ground.",
        sharable: "Ruined a perfectly good snack on my ski poles.",
      },
    },
    {
      alias: "hot-thermos",
      name: "Hot Thermos",
      traits: "Warm • Heavy steel",
      verdict: {
        solved: false,
        adjective: "Sincere",
        message: "You drop the hand warmer inside the metal thermos and screw the lid shut. You have invented a warm metal cylinder with no way down.",
        sharable: "Built a very expensive hand-warming bottle.",
      },
    },
    {
      alias: "heated-scarf",
      name: "Heated Scarf",
      traits: "Cozy • Flexible wrap",
      verdict: {
        solved: false,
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
        adjective: "Doomed",
        message: "You tape the hand warmer against your pole grips. Your palms feel wonderful while you dangle high above the trail.",
        sharable: "Luxury heated ski poles, zero exit strategy.",
      },
    },
    {
      alias: "padded-thermos-anchor",
      name: "Padded Thermos Anchor",
      traits: "Heavy • Tied tether",
      verdict: {
        solved: true,
        adjective: "Lucky",
        message: "LUCKY ESCAPE! You tie the scarf tightly around the heavy metal thermos, hook the loop over the lift cable's haul groove, and ride a wild, sparking zip-slide down to the lower tower ladder!",
        sharable: "Turned a thermos and a scarf into an impromptu ski-lift zip line.",
      },
    },
    {
      alias: "signal-chime",
      name: "Signal Chime",
      traits: "Resonant • Metallic",
      verdict: {
        solved: false,
        adjective: "Ambitious",
        message: "You clang the ski poles against the hollow metal thermos like an alpine cowbell. The sound carries far, though nobody is nearby yet.",
        sharable: "Rang a metal thermos like a dinner bell on an empty mountain.",
      },
    },
    {
      alias: "fabric-brace-poles",
      name: "Fabric-Brace Poles",
      traits: "Lashed • Extended reach",
      verdict: {
        solved: true,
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
        solved: true,
        adjective: "Best",
        message: "BEST ESCAPE! Using the scarf-wrapped thermos as a smooth cable trolley and your lashed ski poles as a balance bar, you glide controlled along the lift line straight onto the maintenance platform!",
        sharable: "Pulled off a textbook stunt-double cable glide off a stalled ski lift.",
      },
    },
    {
      alias: "insulated-descent-poles",
      name: "Insulated Descent Poles",
      traits: "Warm grip • Lashed harness",
      verdict: {
        solved: true,
        adjective: "Best",
        message: "BEST ESCAPE! With warm hands and your ski poles securely lashed into a sturdy scarf sling, you lower yourself steadily onto a steep snowbank and ski-walk down the slope without a scratch!",
        sharable: "Engineered a heated harness and walked off the mountain like a pro.",
      },
    },
    {
      alias: "tacky-pole-bridge",
      name: "Tacky Pole Bridge",
      traits: "Sticky grip • Extended frame",
      verdict: {
        solved: false,
        adjective: "Baffling",
        message: "You smear granola over your scarf-lashed poles for extra friction. It grips the metal chair nicely, right up until you realize you still need more reach.",
        sharable: "Added oat-based grip tape to my ski poles.",
      },
    },
    {
      alias: "beacon-chime",
      name: "Beacon Chime",
      traits: "Warm • Loud metallic ping",
      verdict: {
        solved: false,
        adjective: "Epic",
        message: "You warm the thermos with the hand warmer and strike it with your poles. The crisp ringing echoes across the valley, though you still cannot climb down on sound alone.",
        sharable: "Tuned my thermos to concert pitch in sub-zero weather.",
      },
    },
    {
      alias: "flag-and-chime-rig",
      name: "Flag-and-Chime Rig",
      traits: "High visibility • Loud",
      verdict: {
        solved: true,
        adjective: "Funny",
        message: "FUNNY ESCAPE! You tie your bright scarf to the ski poles and bang the metal thermos nonstop until the night snowcat driver spots your frantic one-man parade and lowers the rescue ladder!",
        sharable: "Summoned a snowcat with a scarf flag and a thermos drum solo.",
      },
    },
    {
      alias: "melted-caramel-hooks",
      name: "Melted Caramel Hooks",
      traits: "Gooey • Rigid handles",
      verdict: {
        solved: false,
        adjective: "Valiant",
        message: "You coat the curved pole handles in warm, melted granola. In the freezing air it hardens like glue, though you still need a flexible tether to use it.",
        sharable: "Forged frozen granola glue at forty feet.",
      },
    },
    {
      alias: "tacky-belay-rig",
      name: "Tacky Belay Rig",
      traits: "Frozen adhesive • Scarf line",
      verdict: {
        solved: true,
        adjective: "Funny",
        message: "FUNNY ESCAPE! Frozen granola glues your scarf loop onto the hooked ski poles like industrial epoxy, letting you hook the lift tower strut and swing safely onto the service ladder!",
        sharable: "Trusted my life to flash-frozen granola glue—and it actually held.",
      },
    },
  ],

  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "A pointless mash-up • Does nothing",
    verdict: {
      solved: false,
      adjective: "Pointless",
      message:
        "You hold up your lump of junk and wait for it to save you. The wind whistles. The chair creaks. You are still stuck high above the snow, and now you look silly too.",
      sharable: "Built a masterpiece of useless junk forty feet above the snow.",
    },
  },
};
