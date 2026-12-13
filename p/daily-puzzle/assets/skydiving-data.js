// Skydiving Scenario Data File — Off-Target Wind Shift
const SCENARIO = {
  title: "Blown Off Course While Skydiving",
  description:
    "You are skydiving, and a strong wind has blown you far off course. Your parachute is " +
    "open, but you are drifting toward a busy <strong>county fair</strong>, with an open " +
    "field on one side and a <strong>muddy creek</strong> on the other. Combine your " +
    "items and land safely!",
};

const INITIAL_ITEMS = [
  "sunglasses",
  "windbreaker",
  "water-bottle",
  "string",
  "granola-bar",
  "small-towel"
];

const BASE_ITEMS = {
  "sunglasses": {
    "alias": "sunglasses",
    "name": "Sunglasses",
    "traits": "Tinted \u2022 Wind-blocking",
    "tier": 1,
    "solved": false,
    "chaos": 1,
    "verdict": "You put on the sunglasses. The glare fades, letting you spot the fairground tents and open grass clearly, though you still need a plan to steer."
  },
  "windbreaker": {
    "alias": "windbreaker",
    "name": "Windbreaker",
    "traits": "Light \u2022 Catches air",
    "tier": 1,
    "solved": false,
    "chaos": 2,
    "verdict": "You unzip your windbreaker and hold the sleeves out. It catches a bit of breeze, wobbling your descent without giving you real control."
  },
  "water-bottle": {
    "alias": "water-bottle",
    "name": "Water Bottle",
    "traits": "Plastic \u2022 Half-full",
    "tier": 1,
    "solved": false,
    "chaos": 2,
    "verdict": "You take a quick sip of water. Refreshing, though sloshing half a liter around at two thousand feet does not change your flight path."
  },
  "string": {
    "alias": "string",
    "name": "String",
    "traits": "Thin \u2022 Tieable",
    "tier": 1,
    "solved": false,
    "chaos": 2,
    "verdict": "You unspool a length of string in the rushing air. It whips around wildly with nothing tied to the end."
  },
  "granola-bar": {
    "alias": "granola-bar",
    "name": "Granola Bar",
    "traits": "Crunchy \u2022 Sticky",
    "tier": 1,
    "solved": false,
    "chaos": 3,
    "verdict": "You unwrap the granola bar mid-fall. The wind immediately blasts oat crumbs across your jacket."
  },
  "small-towel": {
    "alias": "small-towel",
    "name": "Towel",
    "traits": "Soft \u2022 Flappy",
    "tier": 1,
    "solved": false,
    "chaos": 2,
    "verdict": "You hold the towel out into the slipstream. It snaps like a flag in a storm, tugging at your fingers."
  }
};

const RECIPES = {
  "granola-bar|small-towel": {
    "alias": "crumb-filled-towel",
    "name": "Crumb-Filled Towel",
    "traits": "Messy \u2022 Pigeon-bait",
    "tier": 2,
    "solved": false,
    "chaos": 5,
    "verdict": "You crush the granola bar inside the towel. When you shake it out, a cloud of oats trails behind you like skywriting for seagulls."
  },
  "granola-bar|string": {
    "alias": "dangling-snack",
    "name": "Dangling Snack",
    "traits": "Pendulum \u2022 Tasty",
    "tier": 2,
    "solved": false,
    "chaos": 4,
    "verdict": "You tie the granola bar to the string and lower it below your boots. It swings in tight circles, showing the crosswind direction."
  },
  "granola-bar|sunglasses": {
    "alias": "sticky-shades",
    "name": "Sticky Shades",
    "traits": "Smudged \u2022 Sweet",
    "tier": 2,
    "solved": false,
    "chaos": 4,
    "verdict": "You hold your sunglasses and granola bar in the same hand. Honey smears across the lenses, turning the fairground into a warm blur."
  },
  "granola-bar|water-bottle": {
    "alias": "oat-slurry-bottle",
    "name": "Oat Slurry Bottle",
    "traits": "Heavy \u2022 Sloshy",
    "tier": 2,
    "solved": false,
    "chaos": 5,
    "verdict": "You crumble the granola bar into your water bottle and shake it up. You now own a warm, lumpy oat drink with decent heft."
  },
  "granola-bar|windbreaker": {
    "alias": "pocket-trail-mix",
    "name": "Pocket Trail Mix",
    "traits": "Bulky \u2022 Rations",
    "tier": 2,
    "solved": false,
    "chaos": 3,
    "verdict": "You stuff the crushed granola bar into your windbreaker pocket so it stops flaking away in the wind."
  },
  "small-towel|string": {
    "alias": "tethered-wind-flag",
    "name": "Towel Wind Flag",
    "traits": "Fluttering \u2022 Clear",
    "tier": 2,
    "solved": false,
    "chaos": 2,
    "verdict": "You tie the towel to the string and let it stream out. Its angle shows the exact direction and strength of the crosswind."
  },
  "small-towel|sunglasses": {
    "alias": "clean-visor-kit",
    "name": "Clean Sunglasses",
    "traits": "Crystal-clear \u2022 Focused",
    "tier": 2,
    "solved": false,
    "chaos": 1,
    "verdict": "You wipe the lenses spotless with the towel and slide the sunglasses on. Every fence, tent, and hay bale below snaps into sharp focus."
  },
  "small-towel|water-bottle": {
    "alias": "damp-towel-wrap",
    "name": "Damp Towel Wrap",
    "traits": "Wet \u2022 Weighted",
    "tier": 2,
    "solved": false,
    "chaos": 3,
    "verdict": "You pour water over the towel until it is soaked and heavy. It stops flapping wildly and holds its shape in the wind."
  },
  "small-towel|windbreaker": {
    "alias": "padded-jacket",
    "name": "Padded Jacket",
    "traits": "Cushioned \u2022 Bulky",
    "tier": 2,
    "solved": false,
    "chaos": 3,
    "verdict": "You tuck the folded towel inside your zipped windbreaker as chest padding. You look boxy, but you are ready for a bumpy landing."
  },
  "string|sunglasses": {
    "alias": "secured-shades",
    "name": "Secured Shades",
    "traits": "Strapped \u2022 Windproof",
    "tier": 2,
    "solved": false,
    "chaos": 1,
    "verdict": "You tie the string to the arms of your sunglasses as a neck strap. Even in a sharp dive, they will not blow off your face."
  },
  "string|water-bottle": {
    "alias": "plumb-line-bottle",
    "name": "Bottle on a String",
    "traits": "Weighted \u2022 Swinging",
    "tier": 2,
    "solved": false,
    "chaos": 3,
    "verdict": "You tie the water bottle to the string and hang it beneath you. As it trails backward in the breeze, you can judge your drift speed."
  },
  "string|windbreaker": {
    "alias": "rigged-air-brake",
    "name": "Rigged Air Brake",
    "traits": "Tethered \u2022 Drag-chute",
    "tier": 2,
    "solved": false,
    "chaos": 3,
    "verdict": "You tie the windbreaker sleeves together with the string, turning your jacket into a sturdy scoop that catches air on command."
  },
  "sunglasses|water-bottle": {
    "alias": "spray-and-shades",
    "name": "Spray and Shades",
    "traits": "Mist-cooled \u2022 Clear",
    "tier": 2,
    "solved": false,
    "chaos": 2,
    "verdict": "You rinse dust off your face, put on your sunglasses, and spot a quiet strip of green pasture just beyond the fairground fence."
  },
  "sunglasses|windbreaker": {
    "alias": "pro-jumper-look",
    "name": "Pro Jumper Look",
    "traits": "Sleek \u2022 Confident",
    "tier": 2,
    "solved": false,
    "chaos": 2,
    "verdict": "Zipped up in your windbreaker with sunglasses on, you look like an action-movie stunt double\u2014even if you are still off course."
  },
  "water-bottle|windbreaker": {
    "alias": "ballasted-jacket",
    "name": "Weighted Jacket",
    "traits": "Weighted \u2022 Stable",
    "tier": 2,
    "solved": false,
    "chaos": 3,
    "verdict": "You zip the half-full water bottle inside your windbreaker pocket, shifting your center of gravity slightly forward."
  },
  "secured-shades|windbreaker": {
    "alias": "steady-flight-rig",
    "name": "Steady Flight Rig",
    "traits": "Focused \u2022 Balanced",
    "tier": 3,
    "solved": false,
    "chaos": 1,
    "verdict": "With your sunglasses strapped tight and your windbreaker zipped against the chill, you lean into the harness and line up your approach."
  },
  "small-towel|steady-flight-rig": {
    "alias": "precision-landing-kit",
    "name": "Precision Landing Kit",
    "traits": "Dialed-in \u2022 Textbook",
    "tier": 4,
    "solved": true,
    "chaos": 1,
    "endingId": "best-landing",
    "endingName": "Textbook Pasture Touchdown",
    "verdict": "BEST LANDING! You check the breeze with a quick flick of the towel, keep your sunglasses locked on the clearing, and flare smoothly onto the open grass beside the fairground without a scratch."
  },
  "tethered-wind-flag|water-bottle": {
    "alias": "weighted-wind-sock",
    "name": "Weighted Wind Sock",
    "traits": "Calibrated \u2022 Smart",
    "tier": 3,
    "solved": true,
    "chaos": 2,
    "endingId": "clever-windsock",
    "endingName": "DIY Wind Sock",
    "verdict": "CLEVER LANDING! Using the water bottle as a counterweight on your tethered towel, you read the exact ground gust angle and steer neatly into a calm pocket behind the grandstand."
  },
  "rigged-air-brake|small-towel": {
    "alias": "makeshift-drag-sail",
    "name": "Makeshift Drag Sail",
    "traits": "Billowing \u2022 Off-beat",
    "tier": 3,
    "solved": true,
    "chaos": 4,
    "endingId": "lucky-haystack",
    "endingName": "Haystack Cushion Drop",
    "verdict": "LUCKY LANDING! Your rigged windbreaker and towel catch a sudden upward gust right over the fairground fence, slowing your drop just enough to plop you softly onto a towering stack of fresh hay bales."
  },
  "damp-towel-wrap|windbreaker": {
    "alias": "splash-glide-cape",
    "name": "Splash-Glide Cape",
    "traits": "Heavy-edged \u2022 Dramatic",
    "tier": 3,
    "solved": true,
    "chaos": 5,
    "endingId": "unexpected-kettle-corn",
    "endingName": "Kettle-Corn Stand Landing",
    "verdict": "UNEXPECTED LANDING! The damp towel pulls your windbreaker into an accidental rudder, steering you straight onto the empty grass beside the kettle-corn stand\u2014where the vendor hands you a free bag before you even unclip."
  },
  "pocket-trail-mix|water-bottle": {
    "alias": "mid-air-snack-pack",
    "name": "Mid-Air Snack Pack",
    "traits": "Hydrated \u2022 Unbothered",
    "tier": 3,
    "solved": false,
    "chaos": 4,
    "verdict": "You casually snack on granola and sip water while dangling under your canopy, completely ignoring the panic on the ground."
  },
  "mid-air-snack-pack|sunglasses": {
    "alias": "chill-sky-picnic",
    "name": "Chill Sky Picnic",
    "traits": "Cool \u2022 Completely Unserious",
    "tier": 4,
    "solved": true,
    "chaos": 6,
    "endingId": "unserious-picnic",
    "endingName": "Mid-Air Picnic",
    "verdict": "UNSERIOUS LANDING! Shades on, granola in one hand, water bottle in the other, you drift effortlessly onto a vacant picnic table right as the fair's brass band hits its final note."
  },
  "oat-slurry-bottle|small-towel": {
    "alias": "sticky-mess-bundle",
    "name": "Sticky Mess Bundle",
    "traits": "Soggy \u2022 Embarrassing",
    "tier": 3,
    "solved": true,
    "chaos": 8,
    "endingId": "shameful-creek",
    "endingName": "Muddy Creek Belly-Flop",
    "verdict": "SHAMEFUL LANDING! Your oat-slurry bottle bursts onto your towel mid-flare, blinding you just long enough to belly-flop into the shallow muddy creek\u2014walking out unharmed, covered in mud and soggy oats."
  }
};

const USELESS_JUNK = {
  "alias": "tangled-pocket-mess",
  "name": "Tangled Pocket Mess",
  "traits": "Knotted \u2022 Unhelpful",
  "tier": 2,
  "solved": false,
  "chaos": 5,
  "verdict": "You try to mash those items together in the rushing wind, ending up with a tangled bundle that does nothing to help your landing."
};

const ALL_ENDINGS = [
  {
    "id": "best-landing",
    "label": "Textbook Pasture Touchdown",
    "type": "Best",
    "description": "Spot the clearing clearly, check the breeze, and land cleanly on the open grass."
  },
  {
    "id": "clever-windsock",
    "label": "DIY Wind Sock",
    "type": "Clever",
    "description": "Rig a weighted wind indicator to read the gusts and slip behind the grandstand."
  },
  {
    "id": "lucky-haystack",
    "label": "Haystack Cushion Drop",
    "type": "Lucky",
    "description": "Catch a last-second gust into a towering stack of soft hay bales."
  },
  {
    "id": "unexpected-kettle-corn",
    "label": "Kettle-Corn Stand Landing",
    "type": "Unexpected",
    "description": "Touch down right beside the kettle-corn stand and score a free snack."
  },
  {
    "id": "unserious-picnic",
    "label": "Mid-Air Picnic",
    "type": "Unserious",
    "description": "Enjoy snacks and shades all the way down onto an empty picnic table."
  },
  {
    "id": "shameful-creek",
    "label": "Muddy Creek Belly-Flop",
    "type": "Shameful",
    "description": "Survive completely unharmed after sliding straight into the muddy creek."
  }
];
