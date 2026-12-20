const SCENARIO = {
  emoji: "🎂",
  description:
    "Your niece's birthday party starts in five minutes, and your <strong>dog</strong> just ate the whole cake. All that's left is an empty plate and some crumbs. Twelve hungry kids are coming up the driveway, already singing. Combine your items and save the party!",

  //heroFormat: "png",

  initialItems: ["bread", "whipped-cream", "candles", "balloons", "party-hat"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items (10)
    "balloons|bread": "flying-sandwich",
    "balloons|candles": "bang-machine",
    "balloons|party-hat": "balloon-clown",
    "balloons|whipped-cream": "cream-balloon",
    "bread|candles": "birthday-toast",
    "bread|party-hat": "party-loaf",
    "bread|whipped-cream": "sad-cake",
    "candles|party-hat": "volcano-hat",
    "candles|whipped-cream": "snowy-candles",
    "party-hat|whipped-cream": "pie-face",

    // Three items
    "candles|sad-cake": "emergency-cake",
    "birthday-toast|whipped-cream": "candle-loaf",
    "bread|snowy-candles": "candle-loaf",
    "cream-balloon|party-hat": "cream-cannon",
    "balloons|pie-face": "pie-clown",
    "balloon-clown|whipped-cream": "pie-clown",
    "balloons|sad-cake": "flying-cake",
    "flying-sandwich|whipped-cream": "flying-cake",
    "bread|cream-balloon": "exploding-sandwich",
    "candles|cream-balloon": "snow-day",
    "balloons|snowy-candles": "snow-day",
    "bang-machine|whipped-cream": "snow-day",
    "candles|pie-face": "human-cake",
    "volcano-hat|whipped-cream": "human-cake",
    "party-hat|snowy-candles": "human-cake",
    "bread|pie-face": "face-sandwich",
    "party-hat|sad-cake": "hat-cake",
    "party-loaf|whipped-cream": "hat-cake",
    "candles|party-loaf": "birthday-loaf",
    "birthday-toast|party-hat": "birthday-loaf",
    "bread|volcano-hat": "hat-toaster",
    "flying-sandwich|party-hat": "captain-sandwich",
    "balloons|party-loaf": "captain-sandwich",
    "balloon-clown|bread": "clown-cafe",
    "balloons|birthday-toast": "toast-airship",
    "candles|flying-sandwich": "toast-airship",
    "balloon-clown|candles": "fire-clown",
    "balloons|volcano-hat": "hot-air-hat",
    "bang-machine|party-hat": "pop-show",

    // Four items
    "emergency-cake|party-hat": "castle-cake",
    "candles|hat-cake": "castle-cake",
    "birthday-loaf|whipped-cream": "castle-cake",
    "sad-cake|volcano-hat": "castle-cake",
    "balloons|emergency-cake": "ufo-cake",
    "candles|flying-cake": "ufo-cake",
    "toast-airship|whipped-cream": "ufo-cake",
    "flying-cake|party-hat": "captain-cake",
    "captain-sandwich|whipped-cream": "captain-cake",
    "balloons|hat-cake": "captain-cake",
    "bread|cream-cannon": "sandwich-cannon",
    "exploding-sandwich|party-hat": "sandwich-cannon",
    "bread|fire-clown": "fire-juggler",
    "candles|clown-cafe": "fire-juggler",
    "balloon-clown|birthday-toast": "fire-juggler",
    "candles|cream-cannon": "cream-fireworks",
    "pop-show|whipped-cream": "cream-fireworks",
    "bang-machine|pie-face": "cream-fireworks",
    "balloons|human-cake": "floating-human-cake",
    "hot-air-hat|whipped-cream": "floating-human-cake",

    // All five items
    "balloons|castle-cake": "floating-castle",
    "party-hat|ufo-cake": "floating-castle",
    "balloon-clown|emergency-cake": "birthday-circus",
    "fire-juggler|whipped-cream": "birthday-circus",
    "bread|cream-fireworks": "birthday-circus",
    "candles|sandwich-cannon": "cake-cannon",
    "birthday-toast|cream-cannon": "cake-cannon",
  },

  items: [
    // --- Starting items (5) ---
    {
      alias: "bread",
      name: "Bread",
      traits: "Soft • Plain",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Spectacular",
        message:
          "You serve twelve kids plain bread. One of them asks to speak to your manager.",
        sharable: "The kids will be leaving a review.",
      },
    },
    {
      alias: "whipped-cream",
      name: "Whipped Cream",
      traits: "Fluffy • Sweet",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Painful",
        message:
          "You spray whipped cream onto the empty plate. The dog eats it before you can put the can down.",
        sharable: "You and the dog are no longer a team.",
      },
    },
    {
      alias: "candles",
      name: "Candles",
      traits: "Waxy • Bright",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Legendary",
        message:
          "You stand lit candles on the empty plate, and everyone sings to it. It feels like a funeral.",
        sharable: "That was the quietest birthday party ever held.",
      },
    },
    {
      alias: "balloons",
      name: "Balloons",
      traits: "Bouncy • Full of helium",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Creative",
        message:
          "You hand out balloons at the door. The kids say thank you, let go of them, and ask where the cake is.",
        sharable: "You bought yourself about nine seconds.",
      },
    },
    {
      alias: "party-hat",
      name: "Party Hat",
      traits: "Pointy • Cheerful",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Earnest",
        message:
          "You put on the party hat and smile as wide as you can. Nobody has ever looked more guilty.",
        sharable: "The kids knew the second they saw your face.",
      },
    },

    // --- Two items (10) ---
    {
      alias: "flying-sandwich",
      name: "Flying Sandwich",
      traits: "Light • Hard to catch",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Humbling",
        message:
          "The sandwich floats up to the ceiling. Twelve kids look at it, then at you, then at the ceiling again.",
        sharable: "You gave the kids a problem instead of a snack.",
      },
    },
    {
      alias: "bang-machine",
      name: "Bang Machine",
      traits: "Loud • Sudden",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Heroic",
        message:
          "The candles pop the balloons one by one. The kids drop to the floor, and the dog hides in the bath.",
        sharable: "The neighbors called to ask if everything was okay.",
      },
    },
    {
      alias: "balloon-clown",
      name: "Balloon Clown",
      traits: "Squeaky • Smiling",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Embarrassing",
        message:
          "You twist yourself a balloon nose and balloon shoes. Three kids start crying, and one of them is your niece.",
        sharable: "You will be in somebody's bad dreams tonight.",
      },
    },
    {
      alias: "cream-balloon",
      name: "Cream Balloon",
      traits: "Heavy • Wobbly",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Unfortunate",
        message:
          "You offer your niece a balloon full of whipped cream. She squeezes it. You both need a towel.",
        sharable: "Your niece has stopped calling you her favorite.",
      },
    },
    {
      alias: "birthday-toast",
      name: "Birthday Toast",
      traits: "Crunchy • On fire",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Sincere",
        message:
          "You carry out a slice of bread with candles in it. By the end of the song, it's charcoal.",
        sharable: "You tried your best, and that's the sad part.",
      },
    },
    {
      alias: "party-loaf",
      name: "Party Loaf",
      traits: "Friendly • Quiet",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Tragic",
        message:
          "You put the hat on the loaf and tell everyone it's a guest. The kids ask what it does for work. You panic.",
        sharable: "You told one small lie, and it got away from you.",
      },
    },
    {
      alias: "sad-cake",
      name: "Sad Cake",
      traits: "Soft • Leaning",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Doomed",
        message:
          "You stack the bread and cover it in cream. It slides slowly off the plate while the kids watch in silence.",
        sharable: "The dog looked at your work and felt better about itself.",
      },
    },
    {
      alias: "volcano-hat",
      name: "Volcano Hat",
      traits: "Pointy • Smoking",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Ambitious",
        message:
          "You walk in with candles burning on your hat. The smoke alarm sings louder than the kids do.",
        sharable: "Your niece has asked for a different family next year.",
      },
    },
    {
      alias: "snowy-candles",
      name: "Snowy Candles",
      traits: "Pretty • Melting",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Baffling",
        message:
          "The candles sit on a lovely hill of whipped cream. The hill melts, the candles drown, and the wish doesn't count.",
        sharable: "Your niece wished for a different host.",
      },
    },
    {
      alias: "pie-face",
      name: "Pie Face",
      traits: "Sticky • Humbling",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Shameful",
        message:
          "SHAMEFUL VICTORY! You fill the hat with whipped cream and smash it into your own face. The kids scream with laughter and make you do it eleven more times. Nobody asks about the cake.",
        sharable: "You saved the party and lost all respect.",
      },
    },

    // --- Three items ---
    {
      alias: "emergency-cake",
      name: "Emergency Cake",
      traits: "Fluffy • Glowing",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST VICTORY! You stack the bread, frost it with whipped cream and light the candles just as the door opens. Your niece says it's the best cake she's ever had. The dog says nothing.",
        sharable: "You work well under pressure, and nobody will ever know.",
      },
    },
    {
      alias: "cream-cannon",
      name: "Cream Cannon",
      traits: "Powerful • Messy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Misfired",
        message:
          "You aim the hat, squeeze the balloon, and hit the birthday girl right in the face. Everyone goes silent. She bursts into tears, and twelve kids turn to glare at you.",
        sharable: "You made the birthday girl cry at her own party.",
      },
    },
    {
      alias: "pie-clown",
      name: "Pie Clown",
      traits: "Squeaky • Covered in cream",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Slapstick",
        message:
          "You slip on a balloon and land face first in the whipped cream. The kids clap politely, then ask where the cake is.",
        sharable: "Great pratfall, still no cake.",
      },
    },
    {
      alias: "flying-cake",
      name: "Flying Cake",
      traits: "Creamy • Escaping",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Outrun",
        message:
          "The cake floats out of the door and down the street. Twelve kids chase it, and so does the dog, which gets there first.",
        sharable: "The dog won again, and everyone saw it.",
      },
    },
    {
      alias: "exploding-sandwich",
      name: "Exploding Sandwich",
      traits: "Soft • Dangerous",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Epic",
        message:
          "You serve a sandwich with a balloon full of cream inside. The first bite goes off like a bomb, and now everyone checks their food.",
        sharable: "The kids have trust issues now.",
      },
    },
    {
      alias: "snow-day",
      name: "Snow Day",
      traits: "White • Everywhere",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Magical",
        message:
          "MAGICAL VICTORY! The candles pop the cream balloons, and white fluff drifts down over the kitchen. The kids think it's snowing indoors and run around catching it on their tongues.",
        sharable: "For one moment, you were the coolest adult alive.",
      },
    },
    {
      alias: "human-cake",
      name: "Human Cake",
      traits: "Creamy • Alive",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Weird",
        message:
          'WEIRD VICTORY! You cover yourself in whipped cream, put the candles on your head and crouch on the table. The kids sing, your niece blows you out, and you say "happy birthday" without moving.',
        sharable: "You won, but you can never explain this to your family.",
      },
    },
    {
      alias: "face-sandwich",
      name: "Face Sandwich",
      traits: "Soft • Confusing",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Valiant",
        message:
          "You press your creamy face between two slices of bread and wait for a laugh. The dog takes a bite.",
        sharable: "The dog won twice today.",
      },
    },
    {
      alias: "hat-cake",
      name: "Hat Cake",
      traits: "Pointy • Lumpy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Messy",
        message:
          "You pack bread and cream into the hat and tip it out onto a plate. It looks like a garden gnome who has had a hard year.",
        sharable: "The kids were polite about it, which hurt more.",
      },
    },
    {
      alias: "birthday-loaf",
      name: "Birthday Loaf",
      traits: "Glowing • Proud",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Questionable",
        message:
          "You bring out a loaf in a hat with candles on top. The kids sing happy birthday to the loaf. Your niece leaves the room.",
        sharable: "You upstaged a child at her own party.",
      },
    },
    {
      alias: "hat-toaster",
      name: "Hat Toaster",
      traits: "Pointy • Crispy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Clumsy",
        message:
          "You make toast on top of your own head. It's good toast, but your eyebrows are gone.",
        sharable: "You look surprised in all of the photos.",
      },
    },
    {
      alias: "captain-sandwich",
      name: "Captain Sandwich",
      traits: "Brave • Floating",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Total",
        message:
          "A sandwich in a pointy hat hovers into the party. The kids cheer until it drifts into the ceiling fan.",
        sharable: "You got their hopes up, and that was your mistake.",
      },
    },
    {
      alias: "clown-cafe",
      name: "Clown Cafe",
      traits: "Squeaky • Slow service",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Impressive",
        message:
          "A clown with a balloon nose serves plain sandwiches. The kids eat in total silence and keep one eye on you.",
        sharable: "Nobody blinked for a whole hour.",
      },
    },
    {
      alias: "toast-airship",
      name: "Toast Airship",
      traits: "Burning • Drifting",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Awkward",
        message:
          "The toast sails across the room, trailing smoke. It's beautiful until it reaches the curtains.",
        sharable: "On the bright side, nobody is talking about the cake.",
      },
    },
    {
      alias: "fire-clown",
      name: "Fire Clown",
      traits: "Squeaky • Alarming",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Classic",
        message:
          "You leap out with a balloon nose and a candle in each hand. The kids run back down the driveway, still singing, but faster.",
        sharable: "You cleared that party in four seconds.",
      },
    },
    {
      alias: "hot-air-hat",
      name: "Hot Air Hat",
      traits: "Toasty • Rising",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Hopeful",
        message:
          "The balloons lift the burning hat off your head. Everyone watches it float over the fence and land in the neighbor's hot tub.",
        sharable: "You have a birthday to fix and a neighbor to avoid.",
      },
    },
    {
      alias: "pop-show",
      name: "Pop Show",
      traits: "Loud • Short",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Memorable",
        message:
          'You wave the pointy hat like a magic wand while the candles pop the balloons. It lasts three seconds. "Is that it?" asks your niece.',
        sharable: "You peaked early, and it wasn't much of a peak.",
      },
    },

    // --- Four items ---
    {
      alias: "castle-cake",
      name: "Castle Cake",
      traits: "Tall • Royal",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Toppled",
        message:
          "You build bread walls and a pointy hat tower on top of the cake. The tower is too heavy. The whole castle sinks into the cream, the candles topple over, and the smoke alarm starts singing.",
        sharable: "Your masterpiece collapsed in front of a live audience.",
      },
    },
    {
      alias: "ufo-cake",
      name: "UFO Cake",
      traits: "Glowing • Unidentified",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Mighty",
        message:
          "The glowing cake floats out of the window and up into the clouds. The kids wave goodbye. By dinner time, it's on the news.",
        sharable: "Scientists would like to ask you some questions.",
      },
    },
    {
      alias: "captain-cake",
      name: "Captain Cake",
      traits: "Floating • Creamy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Stranded",
        message:
          "A flying cake in a pointy hat drifts over the party, up and up, and settles on the roof. The kids stare up at it, hungry.",
        sharable: "The kids could see their dessert, but they couldn't reach it.",
      },
    },
    {
      alias: "sandwich-cannon",
      name: "Sandwich Cannon",
      traits: "Fast • Filling",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Speedy",
        message:
          "FAST FOOD VICTORY! You fire creamy bites of bread across the yard, and the kids catch them in their mouths like seals. Everyone is full in under a minute.",
        sharable: "Twelve kids arrived hungry, and you handled it.",
      },
    },
    {
      alias: "fire-juggler",
      name: "Fire Juggler",
      traits: "Flaming • Sweaty",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Flaming",
        message:
          "With your balloon nose on, you juggle three slices of burning toast. You have never juggled before. The first slice lands on the tablecloth, and the party moves out to the lawn to watch the fire truck.",
        sharable: "The fire truck was the best part of the party.",
      },
    },
    {
      alias: "cream-fireworks",
      name: "Cream Fireworks",
      traits: "Bright • Splattery",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Splattered",
        message:
          "Bang after bang, whipped cream splatters over the yard, the kids, the presents and the neighbor's car. The neighbor comes over to talk.",
        sharable: "The whole street heard that party, and they want a word.",
      },
    },
    {
      alias: "floating-human-cake",
      name: "Floating Human Cake",
      traits: "Creamy • Airborne",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Noble",
        message:
          "Covered in cream and candles, you slowly lift off the table. The kids sing as you drift out of the window. Nobody comes to get you.",
        sharable: "You left your own party early, and nobody stopped you.",
      },
    },

    // --- All five items ---
    {
      alias: "floating-castle",
      name: "Floating Castle",
      traits: "Royal • Sky-high",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Departed",
        message:
          "A castle made of cake drifts up into the sky with its candles glowing. The kids wave goodbye to it. Your niece asks if that was her cake.",
        sharable: "The cake left the party before the guests did.",
      },
    },
    {
      alias: "birthday-circus",
      name: "Birthday Circus",
      traits: "Loud • Delicious",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Chaotic",
        message:
          "Clowns, flames, flying cream and a real cake at the end. The flames reach the balloons, the balloons reach the cake, and the dog reaches the cake first, again.",
        sharable: "The circus came to the party, and the dog came out ahead.",
      },
    },
    {
      alias: "cake-cannon",
      name: "Cake Cannon",
      traits: "Mighty • Badly aimed",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Glorious",
        message:
          "You load a whole birthday cake into the cannon, light it and fire. It's a perfect cake and a perfect shot, right into the dog's open mouth.",
        sharable: "History repeated itself, and you helped.",
      },
    },
    {
      alias: "candle-loaf",
      name: "Candle Loaf",
      traits: "Bread, candles and whipped cream • Glowing",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Soggy",
        message:
          "You frost the bread with the candles already burning in it. The cream melts over the flames, the candles go out with a hiss, and the whole thing slides into a puddle just as the kids walk in.",
        sharable: "The kids walked in on a sad, glowing puddle.",
      },
    },
  ],

  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "Lumpy • Pointless",
    verdict: {
      solved: false,
      score: 1,
      adjective: "Pointless",
      message:
        'You put your junk on the cake plate and shout "surprise!" The kids are surprised, but not in a good way. Even the dog won\'t touch it.',
      sharable:
        "The dog ate an entire cake and still had a better day than you.",
    },
  },
};
