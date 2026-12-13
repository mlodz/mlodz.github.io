/**
 * Improvise! scenario "skydiving". Format and writing rules: see README-DATA.md.
 * Check it with inspect.html?id=skydiving
 */
const SCENARIO = {
  title: "Blown Off Course While Skydiving",
  description:
    "You are skydiving, and a strong wind has blown you far off course. Your parachute is open, but you are drifting toward a busy <strong>county fair</strong>, with an open field on one side and a <strong>muddy creek</strong> on the other. Combine your items and land safely!",

  initialItems: ["sunglasses", "windbreaker", "water-bottle", "string", "granola-bar", "small-towel"],

  // Two item aliases, sorted and joined with "|" -> alias of the item they make.
  recipes: {
    "granola-bar|small-towel": "crumb-filled-towel",
    "granola-bar|string": "dangling-snack",
    "granola-bar|sunglasses": "sticky-shades",
    "granola-bar|water-bottle": "oat-slurry-bottle",
    "granola-bar|windbreaker": "pocket-trail-mix",
    "small-towel|string": "tethered-wind-flag",
    "small-towel|sunglasses": "clean-visor-kit",
    "small-towel|water-bottle": "damp-towel-wrap",
    "small-towel|windbreaker": "padded-jacket",
    "string|sunglasses": "secured-shades",
    "string|water-bottle": "plumb-line-bottle",
    "string|windbreaker": "rigged-air-brake",
    "sunglasses|water-bottle": "spray-and-shades",
    "sunglasses|windbreaker": "pro-jumper-look",
    "water-bottle|windbreaker": "ballasted-jacket",
    "secured-shades|windbreaker": "steady-flight-rig",
    "small-towel|steady-flight-rig": "precision-landing-kit",
    "tethered-wind-flag|water-bottle": "weighted-wind-sock",
    "rigged-air-brake|small-towel": "makeshift-drag-sail",
    "damp-towel-wrap|windbreaker": "splash-glide-cape",
    "pocket-trail-mix|water-bottle": "mid-air-snack-pack",
    "mid-air-snack-pack|sunglasses": "chill-sky-picnic",
    "oat-slurry-bottle|small-towel": "sticky-mess-bundle",
  },

  items: [
    // --- Starting items ---
    {
      alias: "sunglasses",
      name: "Sunglasses",
      traits: "Tinted • Wind-blocking",
      verdict: {
        solved: false,
        message:
          "You put on the sunglasses. The glare fades, letting you spot the fairground tents and open grass clearly, though you still need a plan to steer.",
        sharable: "Bad news: gravity is still winning.",
      },
    },
    {
      alias: "windbreaker",
      name: "Windbreaker",
      traits: "Light • Catches air",
      verdict: {
        solved: false,
        message:
          "You unzip your windbreaker and hold the sleeves out. It catches a bit of breeze, wobbling your descent without giving you real control.",
        sharable: "Wind: one, you: zero.",
      },
    },
    {
      alias: "water-bottle",
      name: "Water Bottle",
      traits: "Plastic • Half-full",
      verdict: {
        solved: false,
        message:
          "You take a quick sip of water. Refreshing, though sloshing half a liter around at two thousand feet does not change your flight path.",
        sharable: "You stayed calm, and that was the whole plan.",
      },
    },
    {
      alias: "string",
      name: "String",
      traits: "Thin • Tieable",
      verdict: {
        solved: false,
        message:
          "You unspool a length of string in the rushing air. It whips around wildly with nothing tied to the end.",
        sharable: "The ground is getting closer, and your ideas are not getting better.",
      },
    },
    {
      alias: "granola-bar",
      name: "Granola Bar",
      traits: "Crunchy • Sticky",
      verdict: {
        solved: false,
        message:
          "You unwrap the granola bar mid-fall. The wind immediately blasts oat crumbs across your jacket.",
        sharable: "Skydiving instructors everywhere just shook their heads.",
      },
    },
    {
      alias: "small-towel",
      name: "Towel",
      traits: "Soft • Flappy",
      verdict: {
        solved: false,
        message:
          "You hold the towel out into the slipstream. It snaps like a flag in a storm, tugging at your fingers.",
        sharable: "The county fair was not ready for you, and you weren't ready for it.",
      },
    },

    // --- Combined items ---
    {
      alias: "crumb-filled-towel",
      name: "Crumb-Filled Towel",
      traits: "Messy • Pigeon-bait",
      verdict: {
        solved: false,
        message:
          "You crush the granola bar inside the towel. When you shake it out, a cloud of oats trails behind you like skywriting for seagulls.",
        sharable: "It was beautiful, pointless, and very much not a landing.",
      },
    },
    {
      alias: "dangling-snack",
      name: "Dangling Snack",
      traits: "Pendulum • Tasty",
      verdict: {
        solved: false,
        message:
          "You tie the granola bar to the string and lower it below your boots. It swings in tight circles, showing the crosswind direction.",
        sharable: "You are still off course, but now with more confidence.",
      },
    },
    {
      alias: "sticky-shades",
      name: "Sticky Shades",
      traits: "Smudged • Sweet",
      verdict: {
        solved: false,
        message:
          "You hold your sunglasses and granola bar in the same hand. Honey smears across the lenses, turning the fairground into a warm blur.",
        sharable: "Somehow, you made falling from the sky harder.",
      },
    },
    {
      alias: "oat-slurry-bottle",
      name: "Oat Slurry Bottle",
      traits: "Heavy • Sloshy",
      verdict: {
        solved: false,
        message:
          "You crumble the granola bar into your water bottle and shake it up. You now own a warm, lumpy oat drink with decent heft.",
        sharable: "Nobody at the fair is going to believe this.",
      },
    },
    {
      alias: "pocket-trail-mix",
      name: "Pocket Trail Mix",
      traits: "Bulky • Rations",
      verdict: {
        solved: false,
        message:
          "You stuff the crushed granola bar into your windbreaker pocket so it stops flaking away in the wind.",
        sharable: "You prepared for everything except landing.",
      },
    },
    {
      alias: "tethered-wind-flag",
      name: "Towel Wind Flag",
      traits: "Fluttering • Clear",
      verdict: {
        solved: false,
        message:
          "You tie the towel to the string and let it stream out. Its angle shows the exact direction and strength of the crosswind.",
        sharable: "A clever start, and a very unclever finish.",
      },
    },
    {
      alias: "clean-visor-kit",
      name: "Clean Sunglasses",
      traits: "Crystal-clear • Focused",
      verdict: {
        solved: false,
        message:
          "You wipe the lenses spotless with the towel and slide the sunglasses on. Every fence, tent, and hay bale below snaps into sharp focus.",
        sharable: "You knew exactly what to do, and then you didn't do it.",
      },
    },
    {
      alias: "damp-towel-wrap",
      name: "Damp Towel Wrap",
      traits: "Wet • Weighted",
      verdict: {
        solved: false,
        message:
          "You pour water over the towel until it is soaked and heavy. It stops flapping wildly and holds its shape in the wind.",
        sharable: "A truly confusing use of your last few minutes in the air.",
      },
    },
    {
      alias: "padded-jacket",
      name: "Padded Jacket",
      traits: "Cushioned • Bulky",
      verdict: {
        solved: false,
        message:
          "You tuck the folded towel inside your zipped windbreaker as chest padding. You look boxy, but you are ready for a bumpy landing.",
        sharable: "You expected the worst, and you were right.",
      },
    },
    {
      alias: "secured-shades",
      name: "Secured Shades",
      traits: "Strapped • Windproof",
      verdict: {
        solved: false,
        message:
          "You tie the string to the arms of your sunglasses as a neck strap. Even in a sharp dive, they will not blow off your face.",
        sharable: "Safety first, landing never.",
      },
    },
    {
      alias: "plumb-line-bottle",
      name: "Bottle on a String",
      traits: "Weighted • Swinging",
      verdict: {
        solved: false,
        message:
          "You tie the water bottle to the string and hang it beneath you. As it trails backward in the breeze, you can judge your drift speed.",
        sharable: "You did the math, and the math said uh-oh.",
      },
    },
    {
      alias: "rigged-air-brake",
      name: "Rigged Air Brake",
      traits: "Tethered • Drag-chute",
      verdict: {
        solved: false,
        message:
          "You tie the windbreaker sleeves together with the string, turning your jacket into a sturdy scoop that catches air on command.",
        sharable: "For one moment, you almost looked like a professional.",
      },
    },
    {
      alias: "spray-and-shades",
      name: "Spray and Shades",
      traits: "Mist-cooled • Clear",
      verdict: {
        solved: false,
        message:
          "You rinse dust off your face, put on your sunglasses, and spot a quiet strip of green pasture just beyond the fairground fence.",
        sharable: "You looked for a way out and found more sky.",
      },
    },
    {
      alias: "pro-jumper-look",
      name: "Pro Jumper Look",
      traits: "Sleek • Confident",
      verdict: {
        solved: false,
        message:
          "Zipped up in your windbreaker with sunglasses on, you look like an action-movie stunt double—even if you are still off course.",
        sharable: "You have the confidence of an expert and the skills of a potato.",
      },
    },
    {
      alias: "ballasted-jacket",
      name: "Weighted Jacket",
      traits: "Weighted • Stable",
      verdict: {
        solved: false,
        message:
          "You zip the half-full water bottle inside your windbreaker pocket, shifting your center of gravity slightly forward.",
        sharable: "You changed almost nothing, and it showed.",
      },
    },
    {
      alias: "steady-flight-rig",
      name: "Steady Flight Rig",
      traits: "Focused • Balanced",
      verdict: {
        solved: false,
        message:
          "With your sunglasses strapped tight and your windbreaker zipped against the chill, you lean into the harness and line up your approach.",
        sharable: "So ready, so focused, so very off course.",
      },
    },
    {
      alias: "precision-landing-kit",
      name: "Precision Landing Kit",
      traits: "Dialed-in • Textbook",
      verdict: {
        solved: true,
        message:
          "BEST LANDING! You check the breeze with a quick flick of the towel, keep your sunglasses locked on the clearing, and flare smoothly onto the open grass beside the fairground without a scratch.",
        sharable: "A perfect landing, and yes, you may take a bow.",
      },
    },
    {
      alias: "weighted-wind-sock",
      name: "Weighted Wind Sock",
      traits: "Calibrated • Smart",
      verdict: {
        solved: true,
        message:
          "CLEVER LANDING! Using the water bottle as a counterweight on your tethered towel, you read the exact ground gust angle and steer neatly into a calm pocket behind the grandstand.",
        sharable: "You outsmarted the wind itself.",
      },
    },
    {
      alias: "makeshift-drag-sail",
      name: "Makeshift Drag Sail",
      traits: "Billowing • Off-beat",
      verdict: {
        solved: true,
        message:
          "LUCKY LANDING! Your rigged windbreaker and towel catch a sudden upward gust right over the fairground fence, slowing your drop just enough to plop you softly onto a towering stack of fresh hay bales.",
        sharable: "You landed safely, and nobody is more surprised than you.",
      },
    },
    {
      alias: "splash-glide-cape",
      name: "Splash-Glide Cape",
      traits: "Heavy-edged • Dramatic",
      verdict: {
        solved: true,
        message:
          "UNEXPECTED LANDING! The damp towel pulls your windbreaker into an accidental rudder, steering you straight onto the empty grass beside the kettle-corn stand—where the vendor hands you a free bag before you even unclip.",
        sharable: "That was not the plan, but it was a great landing.",
      },
    },
    {
      alias: "mid-air-snack-pack",
      name: "Mid-Air Snack Pack",
      traits: "Hydrated • Unbothered",
      verdict: {
        solved: false,
        message:
          "You casually snack on granola and sip water while dangling under your canopy, completely ignoring the panic on the ground.",
        sharable: "Zero worries, zero progress.",
      },
    },
    {
      alias: "chill-sky-picnic",
      name: "Chill Sky Picnic",
      traits: "Cool • Completely Unserious",
      verdict: {
        solved: true,
        message:
          "UNSERIOUS LANDING! Shades on, granola in one hand, water bottle in the other, you drift effortlessly onto a vacant picnic table right as the fair's brass band hits its final note.",
        sharable: "You treated a midair emergency like a day off, and it worked.",
      },
    },
    {
      alias: "sticky-mess-bundle",
      name: "Sticky Mess Bundle",
      traits: "Soggy • Embarrassing",
      verdict: {
        solved: true,
        message:
          "SHAMEFUL LANDING! Your oat-slurry bottle bursts onto your towel mid-flare, blinding you just long enough to belly-flop into the shallow muddy creek—walking out unharmed, covered in mud and soggy oats.",
        sharable: "You landed in one piece, but your reputation did not.",
      },
    },
  ],

  // The result of any two items that have no recipe.
  uselessJunk: {
    alias: "tangled-pocket-mess",
    name: "Tangled Pocket Mess",
    traits: "Knotted • Unhelpful",
    verdict: {
      solved: false,
      message:
        "You hold your tangled mess up to the wind and hope it steers you somewhere soft. It flaps in your face the whole way down, and you miss the open field completely.",
      sharable: "The sky is no place for arts and crafts.",
    },
  },
};
