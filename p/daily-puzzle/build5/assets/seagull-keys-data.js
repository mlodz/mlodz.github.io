/**
 * Escapable scenario "seagull-keys". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=seagull-keys
 */
const SCENARIO = {
  emoji: "🐦",
  description:
    "A giant <strong>seagull</strong> just snatched your car keys off the pier bench, and now it sits on top of a tall lamp post with them clamped in its beak. Down the road, a <strong>tow truck</strong> is backing up toward your car. Combine your items and get your keys back!",

  initialItems: ["fries", "kite", "flip-flop", "water-bottle", "sunglasses"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "fries|kite": "fry-kite",
    "flip-flop|fries": "fry-tray",
    "fries|sunglasses": "cool-fries",
    "fries|water-bottle": "soggy-fries",
    "flip-flop|kite": "heavy-kite",
    "kite|sunglasses": "bird-mask",
    "kite|water-bottle": "rain-kite",
    "flip-flop|sunglasses": "tourist-look",
    "flip-flop|water-bottle": "squirt-slipper",
    "sunglasses|water-bottle": "sparkle-bottle",

    // Kite, shades and flip-flop: the seagull costume (any order)
    "bird-mask|flip-flop": "seagull-costume",
    "kite|tourist-look": "seagull-costume",
    "heavy-kite|sunglasses": "seagull-costume",

    // Kite, fries and shades. Order matters: fries tied on first, then the
    // shades, makes the 3-star Snack Kite. Shades before fries (either way)
    // makes the Fancy Kite decoy, whose shades slide off.
    "fry-kite|sunglasses": "trade-kite",
    "cool-fries|kite": "fancy-kite",
    "bird-mask|fries": "fancy-kite",

    // Kite, fries and water (any order)
    "kite|soggy-fries": "fry-rain",
    "fries|rain-kite": "fry-rain",
    "fry-kite|water-bottle": "fry-rain",

    // Kite, flip-flop and water (any order)
    "flip-flop|rain-kite": "splash-kite",
    "heavy-kite|water-bottle": "splash-kite",
    "kite|squirt-slipper": "splash-kite",

    // Kite, shades and water (any order)
    "kite|sparkle-bottle": "shiny-kite",
    "rain-kite|sunglasses": "shiny-kite",
    "bird-mask|water-bottle": "shiny-kite",

    // Fries, flip-flop and shades: lunch for the tow truck driver (any order)
    "fry-tray|sunglasses": "fancy-lunch",
    "cool-fries|flip-flop": "fancy-lunch",
    "fries|tourist-look": "fancy-lunch",

    // Fries, flip-flop and water (any order)
    "fry-tray|water-bottle": "fry-boat",
    "flip-flop|soggy-fries": "fry-boat",
    "fries|squirt-slipper": "fry-boat",

    // Fries, kite and flip-flop (any order)
    "fries|heavy-kite": "picnic-kite",
    "flip-flop|fry-kite": "picnic-kite",
    "fry-tray|kite": "picnic-kite",

    // Fries, shades and water (any order)
    "soggy-fries|sunglasses": "sad-fries",
    "cool-fries|water-bottle": "sad-fries",
    "fries|sparkle-bottle": "sad-fries",

    // Flip-flop, shades and water (any order)
    "tourist-look|water-bottle": "lifeguard-look",
    "squirt-slipper|sunglasses": "lifeguard-look",
    "flip-flop|sparkle-bottle": "lifeguard-look",

    // The costume plus fries: the king of the pier (any order)
    "fries|seagull-costume": "seagull-king",
    "flip-flop|trade-kite": "seagull-king",
    "fancy-lunch|kite": "seagull-king",

    // Kite, fries, shades and water: the best deal (any order)
    "trade-kite|water-bottle": "treasure-kite",
    "fries|shiny-kite": "treasure-kite",
    "fry-rain|sunglasses": "treasure-kite",
    "fry-kite|sparkle-bottle": "treasure-kite",

    // Dead ends
    "seagull-costume|water-bottle": "wet-costume",
    "flip-flop|fry-rain": "fry-storm",
    "fry-boat|kite": "fry-storm",
    "kite|lifeguard-look": "wet-costume",
  },

  items: [
    // --- Starting items ---
    {
      alias: "fries",
      name: "French Fries",
      traits: "Hot • Salty • Extra large",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Doomed",
        message:
          "You wave the fries to lure the seagull down. Forty more seagulls show up instead, and the first one is still holding your keys.",
        sharable: "Every bird on the pier showed up, and none of them helped.",
      },
    },
    {
      alias: "kite",
      name: "Kite",
      traits: "Bright red • Long string",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Breezy",
        message:
          "You fly the kite up toward the lamp post. The seagull watches it drift by, unimpressed, and keeps a tight grip on your keys.",
        sharable: "The seagull gave your plan one star.",
      },
    },
    {
      alias: "flip-flop",
      name: "Flip-Flop",
      traits: "Rubber • A little sandy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Tragic",
        message:
          "You throw the flip-flop at the seagull. It lands on top of the lamp post. Now the seagull has your keys and a shoe.",
        sharable: "The seagull is now winning by two.",
      },
    },
    {
      alias: "water-bottle",
      name: "Water Bottle",
      traits: "Half full • Squeezy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Thirsty",
        message:
          "You hold up the bottle and shout threats at the seagull. It does not understand threats. You take a nervous sip.",
        sharable: "You stood on a pier and yelled at a bird for a while.",
      },
    },
    {
      alias: "sunglasses",
      name: "Sunglasses",
      traits: "Very dark • Very cool",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Cool",
        message:
          "You put on the sunglasses and stare the seagull down. It stares right back. The tow truck hooks up your car while you two are busy.",
        sharable: "You looked amazing while everything went wrong.",
      },
    },

    // --- Combined items ---
    {
      alias: "fry-kite",
      name: "Fry Kite",
      traits: "Fries tied to the tail • Smells great",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Generous",
        message:
          "You fly the fries up past the lamp post. The seagull eats every single one off the kite, keeps the keys, and looks at you for more.",
        sharable: "You helped the enemy, and it said thank you.",
      },
    },
    {
      alias: "fry-tray",
      name: "Fry Tray",
      traits: "Fries served in a shoe • Gross",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Gross",
        message:
          "You hold up a flip-flop full of fries. Even the seagull thinks this is disgusting. It turns around so it doesn't have to look.",
        sharable: "You did something so gross that a seagull looked away.",
      },
    },
    {
      alias: "cool-fries",
      name: "Cool Fries",
      traits: "Fries wearing shades • Very stylish",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Stylish",
        message:
          "You prop the sunglasses on the fries and hold them up. They look great. The seagull wants them too, but not enough to let go of your keys.",
        sharable: "So stylish, and still stranded on the pier.",
      },
    },
    {
      alias: "soggy-fries",
      name: "Soggy Fries",
      traits: "Wet • Limp • Sad",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Soggy",
        message:
          "You offer the seagull your soggy fries. It looks at them, then at you, with deep disappointment.",
        sharable: "Even a seagull has standards, and you didn't meet them.",
      },
    },
    {
      alias: "heavy-kite",
      name: "Flip-Flop Kite",
      traits: "Wobbly • Too heavy to fly",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Grounded",
        message:
          "You tie the flip-flop to the kite. It drags along the pier behind you like a sad dog on a leash.",
        sharable: "Your plan never got off the ground. Literally.",
      },
    },
    {
      alias: "bird-mask",
      name: "Bird Mask",
      traits: "Kite wings • Dark bird eyes",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Almost",
        message:
          "You hold the kite over your head like wings and wear the shades as bird eyes. You look like a very big, very silly bird. The seagull is not fooled. Yet.",
        sharable: "You were almost a bird. Almost.",
      },
    },
    {
      alias: "rain-kite",
      name: "Rain Kite",
      traits: "A bottle on a string • Drips",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Drenched",
        message:
          "You fly the kite with the bottle tied on. It tips over right above your own head.",
        sharable: "Your plan backfired, right onto your own head.",
      },
    },
    {
      alias: "tourist-look",
      name: "Tourist Look",
      traits: "Shades and one shoe • Very relaxed",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Relaxed",
        message:
          "You put on the shades and the flip-flop and lounge on the bench like a tourist. The tow truck drives off with your car. Vacation is over.",
        sharable: "Your car left without you, but you looked relaxed about it.",
      },
    },
    {
      alias: "squirt-slipper",
      name: "Squirt Slipper",
      traits: "A soaked shoe • Throws wild",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You soak the flip-flop and fling it as hard as you can. It splashes the seagull right in the face. It squawks, drops your keys, and they land with a clink at your feet.",
        sharable: "Not skill. Pure luck. But the keys are back.",
      },
    },
    {
      alias: "sparkle-bottle",
      name: "Sparkle Bottle",
      traits: "Flashes in the sun • Very bright",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Unexpected",
        message:
          "UNEXPECTED ESCAPE! You flash sunlight off the bottle at the tow truck. The driver stops, climbs out, and turns out to be seven feet tall. He reaches up, plucks your keys from the seagull, and hands them back.",
        sharable: "Sometimes help arrives in a very surprising size.",
      },
    },
    {
      alias: "seagull-costume",
      name: "Seagull Costume",
      traits: "Wings, shades and a webbed foot • Squawks",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Weird",
        message:
          "WEIRD ESCAPE! In your full seagull costume, you flap and squawk at the lamp post. The seagull decides you are its boss, flies down, and politely hands over your keys.",
        sharable: "The seagull met its match, and its match was you.",
      },
    },
    {
      alias: "trade-kite",
      name: "Snack Kite",
      traits: "Fries on the tail • Shades up front",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST ESCAPE! You tie the fries tight to the kite's tail and the shades on its front, then fly it up past the lamp post. The shades flash in the sun, the seagull spots the fries, and it has to open its beak to grab them. Your keys drop straight into your hand.",
        sharable: "You out-bargained a seagull and you'll never stop talking about it.",
      },
    },
    {
      alias: "fry-rain",
      name: "Fry Rain",
      traits: "Wet fries on a kite • Falls everywhere",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Messy",
        message:
          "The kite tips, and soggy fries rain down all over the pier. Every seagull for a mile dives in for lunch. The one with your keys flies higher to keep them safe from the crowd.",
        sharable: "It was messy, it was loud, and it made everything worse.",
      },
    },
    {
      alias: "splash-kite",
      name: "Splash Kite",
      traits: "A soaked shoe on a string • Swings hard",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Splashy",
        message:
          "SPLASHY ESCAPE! You swing the dripping flip-flop up on the kite string. It slaps the seagull with a wet smack, and the keys drop straight into your hands.",
        sharable: "Direct hit. The seagull did not see that coming.",
      },
    },
    {
      alias: "shiny-kite",
      name: "Shiny Kite",
      traits: "A sparkling bottle on a string • Irresistible",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Greedy",
        message:
          "You fly the shiny bottle up to the seagull. It grabs the bottle with one foot and keeps your keys in its beak. Now it has two treasures.",
        sharable: "The seagull is having the best day of its life.",
      },
    },
    {
      alias: "fancy-lunch",
      name: "Fancy Lunch",
      traits: "Fries in a shoe, with shades • Somehow classy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Tasty",
        message:
          "You serve the tow truck driver a fancy lunch on the bench. He loves it. The seagull watches the whole meal from the lamp post, your keys still in its beak.",
        sharable: "A lovely lunch was had by everyone except you.",
      },
    },
    {
      alias: "fry-boat",
      name: "Fry Boat",
      traits: "Fries floating in a shoe • Wet",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Sunk",
        message:
          "You float a flip-flop full of fries out on the water. The seagull swoops down for them and drops your keys, which sink straight to the bottom of the sea.",
        sharable: "You got so close, and then the ocean got involved.",
      },
    },
    {
      alias: "picnic-kite",
      name: "Picnic Kite",
      traits: "Snacks and a shoe on a string • Crashes",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Crashed",
        message:
          "The kite, the shoe and the fries all crash onto the tow truck's windshield. The driver eats the fries and keeps working.",
        sharable: "Your plan crashed, and somebody else had a lovely afternoon.",
      },
    },
    {
      alias: "sad-fries",
      name: "Sad Fries",
      traits: "Wet fries in shades • Having a bad week",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Gloomy",
        message:
          "You hold up soggy fries wearing sunglasses. They look like they've had a terrible week. So have you.",
        sharable: "Your morning went from bad to much, much worse.",
      },
    },
    {
      alias: "lifeguard-look",
      name: "Lifeguard Look",
      traits: "Shades, a shoe and a water bottle • Very official",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Official",
        message:
          "You look so much like a lifeguard that a family asks you to watch their kids. By the time they come back, your car is gone.",
        sharable: "You were very helpful to everyone except yourself.",
      },
    },
    {
      alias: "seagull-king",
      name: "Seagull King",
      traits: "A seagull costume with snacks • Bow down",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Royal",
        message:
          "You arrive in your seagull costume with fries for everyone. Every gull on the pier mobs you for the fries. The thief joins in, keys still in its beak, and takes your shades as well.",
        sharable: "You were the most popular bird on the pier for about ten seconds.",
      },
    },
    {
      alias: "treasure-kite",
      name: "Treasure Kite",
      traits: "Fries, shades and a shiny bottle on a string",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Catastrophic",
        message:
          "You fly up fries, shades and a sparkling bottle all at once. The seagull grabs the whole kite, keys and all, and flies off over the sea with everything you brought.",
        sharable: "You lost everything, and a seagull got the deal of a lifetime.",
      },
    },
    {
      alias: "wet-costume",
      name: "Wet Costume",
      traits: "Soaked feathers • Droopy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Bedraggled",
        message:
          "You get your bird costume soaking wet. Now you look like a seagull that fell in the sea. The real seagull laughs at you, in seagull.",
        sharable: "Even the birds were laughing at you.",
      },
    },
    {
      alias: "fry-storm",
      name: "Fry Storm",
      traits: "Wet fries and a shoe in the air • Chaos",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Chaotic",
        message:
          "Soggy fries and a flying shoe rain down on the tow truck. The driver turns on his wipers and keeps going.",
        sharable: "You caused a small storm and lost anyway.",
      },
    },
    {
      alias: "fancy-kite",
      name: "Fancy Kite",
      traits: "Fries and shades on a string • Shiny",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Close",
        message:
          "You fly up the fries with the shades balanced on top. The shades slide off on the way up and drop into the sea. The seagull hooks one fry with its foot and keeps your keys in its beak.",
        sharable: "So close, and yet still standing on the pier with no keys.",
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
        "You wave your lump of junk at the seagull. It looks at it, looks at you, and gets a better grip on your keys.",
      sharable: "The pier has never seen anything so pointless.",
    },
  },
};
