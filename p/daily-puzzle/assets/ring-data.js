/**
 * Game data for Improvise! — Scenario "ring" ("The Best Man's Nightmare").
 *
 * Authored for the game.html / Improvise! data engine following README-DATA.md.
 * Load this file BEFORE the main game script.
 */

const SCENARIO = {
  title: "The Best Man's Nightmare",
  description:
    "The outdoor wedding starts in 10 minutes, and you just dropped the " +
    "<strong>platinum diamond ring</strong> straight through the iron bars of a " +
    "street storm drain! It rests on damp leaves three feet down while the " +
    "bride's mother walks toward you. Combine your items and save the wedding!",
};

const BASE_ITEMS = {
  cider: {
    alias: "cider",
    name: "Sparkling Cider",
    traits: "Pressurized fizz • Sticky sweet",
    tier: 1,
    solved: false,
    chaos: 4,
    verdict:
      "You pour sparkling cider down the storm drain hoping to flush the leaves away. Instead, the rush of liquid washes the ring straight down the city pipe.",
  },
  flashlight: {
    alias: "flashlight",
    name: "Flashlight",
    traits: "Bright LED beam • Steel split-ring",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You shine the tiny LED beam into the drain. You can see the diamond sparkling clearly three feet down, but light beams cannot lift platinum.",
  },
  gum: {
    alias: "gum",
    name: "Chewing Gum",
    traits: "Sticky when chewed • Minty",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You chew two pieces of mint gum and drop the wad down the grate hoping it bounces back with the ring. It just sticks to a wet leaf.",
  },
  magnet: {
    alias: "magnet",
    name: "Fridge Magnet",
    traits: "Small magnet • Sticks to steel",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You lower the fridge magnet through the grate. Platinum and diamonds are non-magnetic, so the magnet clanks uselessly against the iron bars.",
  },
  silk: {
    alias: "silk",
    name: "Silk Handkerchief",
    traits: "12-inch smooth cloth • Strong weave",
    tier: 1,
    solved: false,
    chaos: 2,
    verdict:
      "You lower a corner of your silk handkerchief into the drain like a tiny rope. It brushes softly over the leaves and comes back up empty.",
  },
  stick: {
    alias: "stick",
    name: "Selfie Stick",
    traits: "3ft telescoping rod • Phone clamp",
    tier: 1,
    solved: false,
    chaos: 3,
    verdict:
      "You extend the selfie stick between the iron bars and poke at the ring like a putter. You only nudge it deeper into the damp leaves.",
  },
};

const RECIPES = {
  "cider|flashlight": {
    alias: "glowing-cider",
    name: "Glowing Cider",
    traits: "Bubbly • Softly lit",
    tier: 2,
    solved: false,
    chaos: 2,
    verdict:
      "You shine the flashlight through the cider bottle and it glows like a golden lamp. It is a lovely centerpiece, but the ring is still three feet down.",
  },
  "cider|magnet": {
    alias: "magnet-bottle",
    name: "Magnet Bottle",
    traits: "Heavy • Magnetic cap",
    tier: 2,
    solved: false,
    chaos: 2,
    verdict:
      "The magnet snaps onto the metal cap of the cider bottle and stays there. You have rescued a bottle cap. The ring is not impressed.",
  },
  "flashlight|silk": {
    alias: "soft-lantern",
    name: "Soft Lantern",
    traits: "Warm glow • Romantic",
    tier: 2,
    solved: false,
    chaos: 2,
    verdict:
      "You drape the silk handkerchief over the flashlight and get a soft, romantic glow. It is perfect lighting for telling the groom that the ring is gone.",
  },
  "magnet|silk": {
    alias: "magnet-on-a-cloth",
    name: "Magnet on a Cloth",
    traits: "Dangling • Too short",
    tier: 2,
    solved: false,
    chaos: 2,
    verdict:
      "You tie the magnet into a corner of the silk handkerchief and dangle it through the bars. It is too short to reach, and the ring isn't magnetic anyway.",
  },
  // --- TIER 2: PAIRS (sorted keys) ---
  "gum|stick": {
    alias: "sticky-telescoping-grabber",
    name: "Sticky Telescoping Grabber",
    traits: "3ft reach • Chewed gum tip",
    tier: 2,
    solved: true,
    endingId: "funny-grabber",
    endingName: "Sticky Grabber Rescue",
    chaos: 6,
    verdict:
      "FUNNY ESCAPE! You mash chewed mint gum onto the selfie stick clamp, squint into the dark drain, and stab blindly at the leaves. Against all odds, the gum catches the ring and you haul it up!",
  },
  "flashlight|stick": {
    alias: "illuminated-periscope-probe",
    name: "Flashlight on a Stick",
    traits: "3ft reach • Spotlight tip",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You clamp the flashlight onto the selfie stick and lower a lit inspection rod into the drain. You have a clear view of the ring, but nothing to grab it with.",
  },
  "magnet|stick": {
    alias: "telescoping-taco-wand",
    name: "Long Magnet Wand",
    traits: "3ft reach • Non-platinum magnet",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You extend the magnet wand down to the ring. Platinum still ignores the magnet, though you do pull up a rusty bottle cap.",
  },
  "cider|stick": {
    alias: "cider-battering-ram",
    name: "Cider Battering Ram",
    traits: "Heavy bottle • Flimsy reach",
    tier: 2,
    solved: false,
    chaos: 7,
    verdict:
      "You clamp the heavy cider bottle onto the thin selfie stick and lower it in. The rod buckles and drops the bottle onto the leaves, burying the ring in mud.",
  },
  "silk|stick": {
    alias: "miniature-surrender-flag",
    name: "Miniature Surrender Flag",
    traits: "3ft pole • Smooth silk",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You tie your silk handkerchief to the selfie stick and wave it at the bride's mother. She does not find the gesture reassuring.",
  },
  "gum|magnet": {
    alias: "sticky-taco-magnet",
    name: "Sticky Magnet",
    traits: "Chewed gum • Ceramic magnet",
    tier: 2,
    solved: false,
    chaos: 3,
    verdict:
      "You coat the fridge magnet in chewed gum. It looks like a strange craft project, but it still cannot reach three feet down to the bottom of the drain.",
  },
  "flashlight|gum": {
    alias: "glowing-gum-blob",
    name: "Glowing Gum Blob",
    traits: "Lit adhesive • No reach",
    tier: 2,
    solved: false,
    chaos: 4,
    verdict:
      "You press chewed gum onto the flashlight lens. It glows like a minty lantern in your hand while the ring stays out of reach below.",
  },
  "cider|gum": {
    alias: "mint-cider-foam-bomb",
    name: "Mint-Cider Foam Bomb",
    traits: "Pressurized fizz • Sticky spray",
    tier: 2,
    solved: false,
    chaos: 8,
    verdict:
      "You drop mint gum into the sparkling cider and shake it. The bottle erupts with sticky foam all over your suit while washing the ring deeper into the drain.",
  },
  "gum|silk": {
    alias: "sticky-yo-yo-snare",
    name: "Sticky Yo-Yo Snare",
    traits: "Silk tether • Gum weight",
    tier: 2,
    solved: true,
    endingId: "lucky-snare",
    endingName: "Lucky Pendulum Snare",
    chaos: 6,
    verdict:
      "LUCKY ESCAPE! You knead the gum into a heavy ball tied to your silk handkerchief and swing it like a pendulum. On the third swing, the gum sticks squarely to the ring and lifts it free!",
  },
  "flashlight|magnet": {
    alias: "magnetic-steel-ring-pair",
    name: "Magnetic Steel-Ring Pair",
    traits: "Steel split-ring • Bright LED",
    tier: 2,
    solved: false,
    chaos: 2,
    verdict:
      "The fridge magnet snaps onto the flashlight's steel keychain ring. You confirmed steel is magnetic, though you still need a way to reach the ring.",
  },
  "cider|silk": {
    alias: "cider-lubricated-sleeve",
    name: "Cider-Lubricated Sleeve",
    traits: "Slippery sugar glaze • Silk wrap",
    tier: 2,
    solved: true,
    endingId: "shameful-reach",
    endingName: "Shameful Gutter Reach",
    chaos: 8,
    verdict:
      "SHAMEFUL ESCAPE! You slick your forearm with cider, wrap your wrist in silk to avoid scrapes, and reach shoulder-deep through the grate. You pull out a sludge-coated ring just as the wedding starts!",
  },

  // --- TIER 3: TRIPLES (path-dependent combinations) ---
  "gum|illuminated-periscope-probe": {
    alias: "illuminated-precision-gum-probe",
    name: "Lighted Gum Grabber",
    traits: "Spotlight • 3ft reach • Sticky tip",
    tier: 3,
    solved: true,
    endingId: "best-precision",
    endingName: "Best Precision Rescue",
    chaos: 5,
    verdict:
      "BEST ESCAPE! Guided by the flashlight beam on your selfie stick, you press the gum tip cleanly onto the diamond ring and lift it out spotless with minutes to spare!",
  },
  "illuminated-periscope-probe|magnet": {
    alias: "telescoping-steel-tab-spatula",
    name: "Long Magnet Scoop",
    traits: "Lit 3ft rod • Magnetic steel loop",
    tier: 3,
    solved: true,
    endingId: "funny-grabber",
    endingName: "Sticky Grabber Rescue",
    chaos: 6,
    verdict:
      "FUNNY ESCAPE! Using the flashlight beam, you spot a steel soda tab tucked beneath the non-magnetic ring. You snap the magnet onto the tab and lift the ring out on top of it!",
  },
  "gum|miniature-surrender-flag": {
    alias: "extended-sticky-lasso",
    name: "Extended Sticky Lasso",
    traits: "4ft reach • Gum adhesive tip",
    tier: 3,
    solved: true,
    endingId: "best-precision",
    endingName: "Best Precision Rescue",
    chaos: 5,
    verdict:
      "BEST ESCAPE! Tying the gum-tipped silk handkerchief to the end of your extended selfie stick gives you smooth reach to the bottom of the drain and lifts the ring out cleanly!",
  },
  "cider|sticky-yo-yo-snare": {
    alias: "pressurized-foam-geyser-net",
    name: "Cider Geyser Net",
    traits: "Mint-cider jet • Silk catch-net",
    tier: 3,
    solved: true,
    endingId: "lucky-snare",
    endingName: "Lucky Pendulum Snare",
    chaos: 7,
    verdict:
      "LUCKY ESCAPE! Fizzing cider washes the ring upward in the drain basin right into your outstretched silk-and-gum snare!",
  },
  "cider|miniature-surrender-flag": {
    alias: "long-reach-cider-mop",
    name: "Long-Reach Cider Mop",
    traits: "3ft rod • Cider-soaked cloth",
    tier: 3,
    solved: true,
    endingId: "shameful-reach",
    endingName: "Shameful Gutter Reach",
    chaos: 8,
    verdict:
      "SHAMEFUL ESCAPE! Soaking the silk-wrapped stick tip in sticky cider creates enough tacky syrup to snag the ring and haul it up out of the drain.",
  },
  "illuminated-periscope-probe|silk": {
    alias: "illuminated-silk-grappler",
    name: "Illuminated Silk Grappler",
    traits: "Lit 3ft rod • Cloth loop",
    tier: 3,
    solved: false,
    chaos: 3,
    verdict:
      "You can see the ring clearly through the silk loop on your lit selfie stick, but smooth silk slips right off without anything sticky to grip it.",
  },
};

const USELESS_JUNK = {
  alias: "useless-junk",
  name: "Useless Junk",
  traits: "Pointless mash-up • Does nothing",
  tier: 2,
  solved: false,
  chaos: 1,
  verdict:
    "You jam the two items together and get... useless junk. Try another combination or deconstruct it.",
};

const ALL_ENDINGS = [
  { id: "best-precision", label: "Best Precision Rescue", type: "Best" },
  { id: "funny-grabber", label: "Sticky Grabber Rescue", type: "Funny" },
  { id: "lucky-snare", label: "Lucky Pendulum Snare", type: "Lucky" },
  { id: "shameful-reach", label: "Shameful Gutter Reach", type: "Shameful" },
];

const INITIAL_ITEMS = ["cider", "flashlight", "gum", "magnet", "silk", "stick"];