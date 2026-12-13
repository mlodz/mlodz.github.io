/**
 * Improvise! scenario "ring". Format and writing rules: see README-DATA.md.
 * Check it with inspect.html?id=ring
 */
const SCENARIO = {
  title: "The Best Man's Nightmare",
  description:
    "The outdoor wedding starts in 10 minutes, and you just dropped the <strong>platinum diamond ring</strong> straight through the iron bars of a street storm drain! It rests on damp leaves three feet down while the bride's mother walks toward you. Combine your items and save the wedding!",

  initialItems: ["cider", "flashlight", "gum", "magnet", "silk", "stick"],

  // Two item aliases, sorted and joined with "|" -> alias of the item they make.
  recipes: {
    "cider|flashlight": "glowing-cider",
    "cider|magnet": "magnet-bottle",
    "flashlight|silk": "soft-lantern",
    "magnet|silk": "magnet-on-a-cloth",
    "gum|stick": "sticky-telescoping-grabber",
    "flashlight|stick": "illuminated-periscope-probe",
    "magnet|stick": "telescoping-taco-wand",
    "cider|stick": "cider-battering-ram",
    "silk|stick": "miniature-surrender-flag",
    "gum|magnet": "sticky-taco-magnet",
    "flashlight|gum": "glowing-gum-blob",
    "cider|gum": "mint-cider-foam-bomb",
    "gum|silk": "sticky-yo-yo-snare",
    "flashlight|magnet": "magnetic-steel-ring-pair",
    "cider|silk": "cider-lubricated-sleeve",
    "gum|illuminated-periscope-probe": "illuminated-precision-gum-probe",
    "illuminated-periscope-probe|magnet": "telescoping-steel-tab-spatula",
    "gum|miniature-surrender-flag": "extended-sticky-lasso",
    "cider|sticky-yo-yo-snare": "pressurized-foam-geyser-net",
    "cider|miniature-surrender-flag": "long-reach-cider-mop",
    "illuminated-periscope-probe|silk": "illuminated-silk-grappler",
  },

  items: [
    // --- Starting items ---
    {
      alias: "cider",
      name: "Sparkling Cider",
      traits: "Pressurized fizz • Sticky sweet",
      verdict: {
        solved: false,
        message:
          "You pour sparkling cider down the storm drain hoping to flush the leaves away. Instead, the rush of liquid washes the ring straight down the city pipe.",
        sharable:
          "The wedding is in 10 minutes, and you somehow made it worse.",
      },
    },
    {
      alias: "flashlight",
      name: "Flashlight",
      traits: "Bright LED beam • Steel split-ring",
      verdict: {
        solved: false,
        message:
          "You shine the tiny LED beam into the drain. You can see the diamond sparkling clearly three feet down, but light beams cannot lift platinum.",
        sharable: "You now know exactly how much trouble you are in.",
      },
    },
    {
      alias: "gum",
      name: "Chewing Gum",
      traits: "Sticky when chewed • Minty",
      verdict: {
        solved: false,
        message:
          "You chew two pieces of mint gum and drop the wad down the grate hoping it bounces back with the ring. It just sticks to a wet leaf.",
        sharable: "The groom should have picked a different best man.",
      },
    },
    {
      alias: "magnet",
      name: "Fridge Magnet",
      traits: "Small magnet • Sticks to steel",
      verdict: {
        solved: false,
        message:
          "You lower the fridge magnet through the grate. Platinum and diamonds are non-magnetic, so the magnet clanks uselessly against the iron bars.",
        sharable: "The bride's mother saw the whole thing.",
      },
    },
    {
      alias: "silk",
      name: "Silk Handkerchief",
      traits: "12-inch smooth cloth • Strong weave",
      verdict: {
        solved: false,
        message:
          "You lower a corner of your silk handkerchief into the drain like a tiny rope. It brushes softly over the leaves and comes back up empty.",
        sharable: "Quick, start practicing your apology speech.",
      },
    },
    {
      alias: "stick",
      name: "Selfie Stick",
      traits: "3ft telescoping rod • Phone clamp",
      verdict: {
        solved: false,
        message:
          "You extend the selfie stick between the iron bars and poke at the ring like a putter. You only nudge it deeper into the damp leaves.",
        sharable: "The ring was in trouble before, and then you made it worse.",
      },
    },

    // --- Combined items ---
    {
      alias: "glowing-cider",
      name: "Glowing Cider",
      traits: "Bubbly • Softly lit",
      verdict: {
        solved: false,
        message:
          "You shine the flashlight through the cider bottle and it glows like a golden lamp. It is a lovely centerpiece, but the ring is still three feet down.",
        sharable: "Wonderful effort, but there is still no ring.",
      },
    },
    {
      alias: "magnet-bottle",
      name: "Magnet Bottle",
      traits: "Heavy • Magnetic cap",
      verdict: {
        solved: false,
        message:
          "The magnet snaps onto the metal cap of the cider bottle and stays there. You have rescued a bottle cap. The ring is not impressed.",
        sharable: "The ring is not impressed, and neither is the groom.",
      },
    },
    {
      alias: "soft-lantern",
      name: "Soft Lantern",
      traits: "Warm glow • Romantic",
      verdict: {
        solved: false,
        message:
          "You drape the silk handkerchief over the flashlight and get a soft, romantic glow. It is perfect lighting for telling the groom that the ring is gone.",
        sharable: "Ten minutes to go, and you chose this.",
      },
    },
    {
      alias: "magnet-on-a-cloth",
      name: "Magnet on a Cloth",
      traits: "Dangling • Too short",
      verdict: {
        solved: false,
        message:
          "You tie the magnet into a corner of the silk handkerchief and dangle it through the bars. It is too short to reach, and the ring isn't magnetic anyway.",
        sharable: "That was never going to work, but thank you for trying.",
      },
    },
    {
      alias: "sticky-telescoping-grabber",
      name: "Sticky Telescoping Grabber",
      traits: "3ft reach • Chewed gum tip",
      verdict: {
        solved: true,
        message:
          "FUNNY ESCAPE! You mash chewed mint gum onto the selfie stick clamp, squint into the dark drain, and stab blindly at the leaves. Against all odds, the gum catches the ring and you haul it up!",
        sharable: "Nobody needs to know how you got that ring back.",
      },
    },
    {
      alias: "illuminated-periscope-probe",
      name: "Flashlight on a Stick",
      traits: "3ft reach • Spotlight tip",
      verdict: {
        solved: false,
        message:
          "You clamp the flashlight onto the selfie stick and lower a lit inspection rod into the drain. You have a clear view of the ring, but nothing to grab it with.",
        sharable: "You were one small step away from being a hero.",
      },
    },
    {
      alias: "telescoping-taco-wand",
      name: "Long Magnet Wand",
      traits: "3ft reach • Non-platinum magnet",
      verdict: {
        solved: false,
        message:
          "You extend the magnet wand down to the ring. Platinum still ignores the magnet, though you do pull up a rusty bottle cap.",
        sharable: "This wedding may need a new plan and a new best man.",
      },
    },
    {
      alias: "cider-battering-ram",
      name: "Cider Battering Ram",
      traits: "Heavy bottle • Flimsy reach",
      verdict: {
        solved: false,
        message:
          "You clamp the heavy cider bottle onto the thin selfie stick and lower it in. The rod buckles and drops the bottle onto the leaves, burying the ring in mud.",
        sharable: "Some people solve problems, and some people are you.",
      },
    },
    {
      alias: "miniature-surrender-flag",
      name: "Miniature Surrender Flag",
      traits: "3ft pole • Smooth silk",
      verdict: {
        solved: false,
        message:
          "You tie your silk handkerchief to the selfie stick and wave it at the bride's mother. She does not find the gesture reassuring.",
        sharable: "The bride's mother has several questions.",
      },
    },
    {
      alias: "sticky-taco-magnet",
      name: "Sticky Magnet",
      traits: "Chewed gum • Ceramic magnet",
      verdict: {
        solved: false,
        message:
          "You coat the fridge magnet in chewed gum. It looks like a strange craft project, but it still cannot reach three feet down to the bottom of the drain.",
        sharable: "Let's call this one a practice attempt.",
      },
    },
    {
      alias: "glowing-gum-blob",
      name: "Glowing Gum Blob",
      traits: "Lit adhesive • No reach",
      verdict: {
        solved: false,
        message:
          "You press chewed gum onto the flashlight lens. It glows like a minty lantern in your hand while the ring stays out of reach below.",
        sharable: "You made something strange and saved absolutely nothing.",
      },
    },
    {
      alias: "mint-cider-foam-bomb",
      name: "Mint-Cider Foam Bomb",
      traits: "Pressurized fizz • Sticky spray",
      verdict: {
        solved: false,
        message:
          "You drop mint gum into the sparkling cider and shake it. The bottle erupts with sticky foam all over your suit while washing the ring deeper into the drain.",
        sharable: "This is why nobody trusts you with the important stuff.",
      },
    },
    {
      alias: "sticky-yo-yo-snare",
      name: "Sticky Yo-Yo Snare",
      traits: "Silk tether • Gum weight",
      verdict: {
        solved: true,
        message:
          "LUCKY ESCAPE! You knead the gum into a heavy ball tied to your silk handkerchief and swing it like a pendulum. On the third swing, the gum sticks squarely to the ring and lifts it free!",
        sharable: "You saved the wedding by pure dumb luck.",
      },
    },
    {
      alias: "magnetic-steel-ring-pair",
      name: "Magnetic Steel-Ring Pair",
      traits: "Steel split-ring • Bright LED",
      verdict: {
        solved: false,
        message:
          "The fridge magnet snaps onto the flashlight's steel keychain ring. You confirmed steel is magnetic, though you still need a way to reach the ring.",
        sharable: "You learned something today, but the ring is still gone.",
      },
    },
    {
      alias: "cider-lubricated-sleeve",
      name: "Cider-Lubricated Sleeve",
      traits: "Slippery sugar glaze • Silk wrap",
      verdict: {
        solved: true,
        message:
          "SHAMEFUL ESCAPE! You slick your forearm with cider, wrap your wrist in silk to avoid scrapes, and reach shoulder-deep through the grate. You pull out a sludge-coated ring just as the wedding starts!",
        sharable:
          "The wedding is saved, but you may never be proud of yourself again.",
      },
    },
    {
      alias: "illuminated-precision-gum-probe",
      name: "Lighted Gum Grabber",
      traits: "Spotlight • 3ft reach • Sticky tip",
      verdict: {
        solved: true,
        message:
          "BEST ESCAPE! Guided by the flashlight beam on your selfie stick, you press the gum tip cleanly onto the diamond ring and lift it out spotless with minutes to spare!",
        sharable: "Best man? More like best human alive.",
      },
    },
    {
      alias: "telescoping-steel-tab-spatula",
      name: "Long Magnet Scoop",
      traits: "Lit 3ft rod • Magnetic steel loop",
      verdict: {
        solved: true,
        message:
          "FUNNY ESCAPE! Using the flashlight beam, you spot a steel soda tab tucked beneath the non-magnetic ring. You snap the magnet onto the tab and lift the ring out on top of it!",
        sharable: "You saved the day, and it looked absolutely ridiculous.",
      },
    },
    {
      alias: "extended-sticky-lasso",
      name: "Extended Sticky Lasso",
      traits: "4ft reach • Gum adhesive tip",
      verdict: {
        solved: true,
        message:
          "BEST ESCAPE! Tying the gum-tipped silk handkerchief to the end of your extended selfie stick gives you smooth reach to the bottom of the drain and lifts the ring out cleanly!",
        sharable: "Cool, calm, and right on time for the wedding.",
      },
    },
    {
      alias: "pressurized-foam-geyser-net",
      name: "Cider Geyser Net",
      traits: "Mint-cider jet • Silk catch-net",
      verdict: {
        solved: true,
        message:
          "LUCKY ESCAPE! Fizzing cider washes the ring upward in the drain basin right into your outstretched silk-and-gum snare!",
        sharable: "Lady Luck is officially your plus-one.",
      },
    },
    {
      alias: "long-reach-cider-mop",
      name: "Long-Reach Cider Mop",
      traits: "3ft rod • Cider-soaked cloth",
      verdict: {
        solved: true,
        message:
          "SHAMEFUL ESCAPE! Soaking the silk-wrapped stick tip in sticky cider creates enough tacky syrup to snag the ring and haul it up out of the drain.",
        sharable: "You got the ring back, and you lost everyone's respect.",
      },
    },
    {
      alias: "illuminated-silk-grappler",
      name: "Illuminated Silk Grappler",
      traits: "Lit 3ft rod • Cloth loop",
      verdict: {
        solved: false,
        message:
          "You can see the ring clearly through the silk loop on your lit selfie stick, but smooth silk slips right off without anything sticky to grip it.",
        sharable: "You could almost taste victory, and then it was gone.",
      },
    },
  ],

  // The result of any two items that have no recipe.
  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "Pointless mash-up • Does nothing",
    verdict: {
      solved: false,
      message:
        "You jam the two items together and get... useless junk. Try another combination or deconstruct it.",
      sharable: "Somewhere, a wedding planner just started crying.",
    },
  },
};
