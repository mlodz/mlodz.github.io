/**
 * Escapable scenario "snow-globe". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=snow-globe
 */
const SCENARIO = {
  emoji: "🐈",
  description:
    "You shook a strange old <strong>snow globe</strong> and got shrunk right inside it! Every bump sets off a blizzard, and the family <strong>cat</strong> is batting the globe toward the edge of the shelf. Combine your items and break free!",

  initialItems: ["pencil", "rubber-band", "gummy-bears", "bell", "mirror"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "pencil|rubber-band": "pencil-drill",
    "gummy-bears|pencil": "gummy-spear",
    "bell|pencil": "bell-hammer",
    "mirror|pencil": "periscope",
    "gummy-bears|rubber-band": "gummy-slingshot",
    "bell|rubber-band": "bell-bracelet",
    "mirror|rubber-band": "mirror-sling",
    "bell|gummy-bears": "gummy-bell",
    "gummy-bears|mirror": "snack-mirror",
    "bell|mirror": "shiny-bell",

    // Pencil, Rubber Band and Jingle Bell: Bell Alarm (any order)
    "bell|pencil-drill": "bell-alarm",
    "bell-bracelet|pencil": "bell-alarm",
    "bell-hammer|rubber-band": "bell-alarm",

    // Pencil, Rubber Band and Pocket Mirror: Sun Pointer (any order)
    "mirror|pencil-drill": "sun-pointer",
    "mirror-sling|pencil": "sun-pointer",
    "periscope|rubber-band": "sun-pointer",

    // Pencil, Gummy Bears and Pocket Mirror: Sticky Periscope (any order)
    "gummy-bears|periscope": "sticky-periscope",
    "gummy-spear|mirror": "sticky-periscope",
    "pencil|snack-mirror": "sticky-periscope",

    // Pencil, Gummy Bears and Jingle Bell: Candy Wand (any order)
    "bell|gummy-spear": "candy-wand",
    "bell-hammer|gummy-bears": "candy-wand",
    "gummy-bell|pencil": "candy-wand",

    // Pencil, Rubber Band and Gummy Bears: Sticky Drill (any order)
    "gummy-bears|pencil-drill": "sticky-drill",
    "gummy-slingshot|pencil": "sticky-drill",
    "gummy-spear|rubber-band": "sticky-drill",

    // Rubber Band, Gummy Bears and Jingle Bell: Candy Cannon (any order)
    "bell|gummy-slingshot": "candy-cannon",
    "bell-bracelet|gummy-bears": "candy-cannon",
    "gummy-bell|rubber-band": "candy-cannon",

    // Rubber Band, Gummy Bears and Pocket Mirror: Dancing Gummies (any order)
    "gummy-bears|mirror-sling": "dancing-gummies",
    "gummy-slingshot|mirror": "dancing-gummies",
    "rubber-band|snack-mirror": "dancing-gummies",

    // Rubber Band, Jingle Bell and Pocket Mirror: Cat Toy (any order)
    "bell|mirror-sling": "cat-toy",
    "bell-bracelet|mirror": "cat-toy",
    "rubber-band|shiny-bell": "cat-toy",

    // Gummy Bears, Jingle Bell and Pocket Mirror: Candy Display (any order)
    "bell|snack-mirror": "candy-display",
    "gummy-bears|shiny-bell": "candy-display",
    "gummy-bell|mirror": "candy-display",

    // Pencil, Jingle Bell and Pocket Mirror: Help Sign (any order)
    "bell|periscope": "help-sign",
    "bell-hammer|mirror": "help-sign",
    "pencil|shiny-bell": "help-sign",

    // Pencil, Rubber Band, Jingle Bell and Pocket Mirror: Rescue Signal (any order)
    "bell|sun-pointer": "rescue-signal",
    "bell-alarm|mirror": "rescue-signal",
    "cat-toy|pencil": "rescue-signal",
    "help-sign|rubber-band": "rescue-signal",
    "pencil-drill|shiny-bell": "rescue-signal",
    "bell-hammer|mirror-sling": "rescue-signal",
    "bell-bracelet|periscope": "rescue-signal",

    // Pencil, Rubber Band, Gummy Bears and Jingle Bell: Jingle Rocket (any order)
    "bell|sticky-drill": "jingle-rocket",
    "bell-alarm|gummy-bears": "jingle-rocket",
    "candy-cannon|pencil": "jingle-rocket",
    "candy-wand|rubber-band": "jingle-rocket",
    "gummy-bell|pencil-drill": "jingle-rocket",
    "bell-hammer|gummy-slingshot": "jingle-rocket",
    "bell-bracelet|gummy-spear": "jingle-rocket",

    // Rubber Band, Gummy Bears, Jingle Bell and Pocket Mirror: Cat Party (any order)
    "bell|dancing-gummies": "cat-party",
    "cat-toy|gummy-bears": "cat-party",
    "candy-cannon|mirror": "cat-party",
    "candy-display|rubber-band": "cat-party",
    "gummy-bell|mirror-sling": "cat-party",
    "gummy-slingshot|shiny-bell": "cat-party",
    "bell-bracelet|snack-mirror": "cat-party",
  },

  items: [
    // --- Starting items ---
    {
      alias: "pencil",
      name: "Pencil",
      traits: "Sharp • Freshly sharpened",
      verdict: {
        solved: false,
        adjective: "Tappy",
        message:
          "You tap on the glass with the pencil. Tap, tap. The cat hears it and taps back, much harder.",
        sharable: "You knocked politely, and the answer was a giant paw.",
      },
    },
    {
      alias: "rubber-band",
      name: "Rubber Band",
      traits: "Stretchy • Snaps hard",
      verdict: {
        solved: false,
        adjective: "Snappy",
        message:
          "You snap the rubber band at the glass. It bounces straight back and snaps you on the nose.",
        sharable: "You attacked the glass and lost, painfully.",
      },
    },
    {
      alias: "gummy-bears",
      name: "Gummy Bears",
      traits: "A whole bag • Very chewy",
      verdict: {
        solved: false,
        adjective: "Chewy",
        message:
          "You eat gummy bears while you think. A bump sets off a blizzard, and you end up buried in fake snow with a tummy ache.",
        sharable: "Buried in fake snow, and not feeling great about it.",
      },
    },
    {
      alias: "bell",
      name: "Jingle Bell",
      traits: "Shiny • Rings loud",
      verdict: {
        solved: false,
        adjective: "Jingly",
        message:
          "You ring the jingle bell for help. The cat thinks it's a toy and bats the globe even harder.",
        sharable: "You called for help, and the cat answered.",
      },
    },
    {
      alias: "mirror",
      name: "Pocket Mirror",
      traits: "Small • Catches the light",
      verdict: {
        solved: false,
        adjective: "Worried",
        message:
          "You look in the pocket mirror. A tiny, worried person looks back. That's not a plan.",
        sharable: "You looked your problem right in the eye. It was you.",
      },
    },

    // --- Combined items ---
    {
      alias: "pencil-drill",
      name: "Pencil Drill",
      traits: "Spins fast • Bores holes",
      verdict: {
        solved: true,
        adjective: "Clever",
        message:
          "CLEVER ESCAPE! You loop the rubber band around the pencil and spin it like a tiny drill. It bores a hole straight through the base of the globe, and you wriggle out onto the shelf.",
        sharable: "You found the way out that nobody else saw.",
      },
    },
    {
      alias: "gummy-spear",
      name: "Gummy Spear",
      traits: "Candy on the tip • Bouncy",
      verdict: {
        solved: false,
        adjective: "Bouncy",
        message:
          "You jab the gummy-tipped pencil at the glass. It boings right back and smacks you in the forehead.",
        sharable: "You fought the glass, and the glass won easily.",
      },
    },
    {
      alias: "bell-hammer",
      name: "Bell Hammer",
      traits: "A bell on a stick • Rings loud",
      verdict: {
        solved: false,
        adjective: "Ringing",
        message:
          "You whack the glass with the bell on a stick. DING! The cat's ears shoot up, and it bats the globe even harder, delighted with its new musical toy.",
        sharable: "The cat has never had this much fun.",
      },
    },
    {
      alias: "periscope",
      name: "Periscope",
      traits: "A mirror on a stick • Sees over things",
      verdict: {
        solved: false,
        adjective: "Nosy",
        message:
          "You hold up the mirror on the pencil to see what's going on outside. You get a perfect view of the cat's giant eye, staring right back.",
        sharable: "You saw everything, and everything saw you.",
      },
    },
    {
      alias: "gummy-slingshot",
      name: "Gummy Slingshot",
      traits: "Fires candy • Not very accurate",
      verdict: {
        solved: true,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You fire a gummy bear wildly. It sticks to the cat's nose, the cat leaps in shock, and the globe tumbles off the shelf into a basket of laundry. It cracks open gently, and you stroll out.",
        sharable: "A soft landing and total luck.",
      },
    },
    {
      alias: "bell-bracelet",
      name: "Bell Bracelet",
      traits: "Jingles when you move • Very festive",
      verdict: {
        solved: false,
        adjective: "Showy",
        message:
          "You wear the bell on the band and dance to get someone's attention. The cat watches, hypnotized, and bats the globe along to the beat.",
        sharable: "You put on a show, and only the cat came.",
      },
    },
    {
      alias: "mirror-sling",
      name: "Mirror Sling",
      traits: "Swings and flashes • Very pretty",
      verdict: {
        solved: false,
        adjective: "Dazzled",
        message:
          "You twang the mirror back and forth on the band. It flashes sunlight all over the room. Very pretty. Very useless.",
        sharable: "A beautiful show that changed nothing.",
      },
    },
    {
      alias: "gummy-bell",
      name: "Gummy Bell",
      traits: "Stuffed with candy • Won't ring",
      verdict: {
        solved: false,
        adjective: "Muffled",
        message:
          "You stuff the bell full of gummy bears. Now it goes 'thunk' instead of 'jingle'. Nobody comes.",
        sharable: "You made things quieter, which did not help.",
      },
    },
    {
      alias: "snack-mirror",
      name: "Snack Mirror",
      traits: "Candy and a reflection • Very tempting",
      verdict: {
        solved: false,
        adjective: "Hungry",
        message:
          "You show the cat its reflection with a gummy bear on top. The cat decides you're a snack bar and paws the globe closer to the edge.",
        sharable: "The cat thinks you're a buffet now.",
      },
    },
    {
      alias: "shiny-bell",
      name: "Shiny Bell",
      traits: "Sparkles and jingles • Hard to ignore",
      verdict: {
        solved: false,
        adjective: "Shiny",
        message:
          "You flash and jingle the shiny bell. The cat is enchanted. It wants this toy very much, and the toy is inside your globe.",
        sharable: "You made yourself the most interesting toy in the house.",
      },
    },
    {
      alias: "bell-alarm",
      name: "Bell Alarm",
      traits: "A spinning, ringing bell • Loud and fast",
      verdict: {
        solved: true,
        adjective: "Noisy",
        message:
          "NOISY ESCAPE! You spin the bell around on the pencil with the rubber band. It rings like a fire alarm. The kid of the house runs in, spots you inside the globe, and unscrews the bottom to let you out.",
        sharable: "You made a racket, and it worked.",
      },
    },
    {
      alias: "sun-pointer",
      name: "Sun Pointer",
      traits: "A mirror propped on a stick • Throws a bright dot",
      verdict: {
        solved: true,
        adjective: "Bright",
        message:
          "BRIGHT ESCAPE! You prop the mirror on the pencil with the rubber band and beam a dot of light across the room. The cat chases it straight into the kid's bedroom and wakes them up. The kid follows the cat back, spots you, and pops the globe open.",
        sharable: "One great idea, and the whole house came to help.",
      },
    },
    {
      alias: "sticky-periscope",
      name: "Sticky Periscope",
      traits: "A candy-covered lookout • Smells sweet",
      verdict: {
        solved: false,
        adjective: "Gross",
        message:
          "You peek out with your candy-covered periscope. The cat licks the glass right in front of it. You stop peeking.",
        sharable: "You saw far too much cat tongue.",
      },
    },
    {
      alias: "candy-wand",
      name: "Candy Wand",
      traits: "A jingly stick with candy • Looks magic",
      verdict: {
        solved: false,
        adjective: "Magical",
        message:
          "You wave the pencil with the bell and gummy bears like a magic wand and say a spell. Nothing happens, except a small blizzard.",
        sharable: "The spell didn't work, and the snow got everywhere.",
      },
    },
    {
      alias: "sticky-drill",
      name: "Sticky Drill",
      traits: "Gummed up • Won't spin",
      verdict: {
        solved: false,
        adjective: "Jammed",
        message:
          "You try to drill through the base, but the gummy bears gum up the pencil. It spins once and gets stuck for good.",
        sharable: "Your great plan got stuck halfway.",
      },
    },
    {
      alias: "candy-cannon",
      name: "Candy Cannon",
      traits: "A bell full of candy on a band • Fires badly",
      verdict: {
        solved: false,
        adjective: "Ouch",
        message:
          "You fire a bell full of gummy bears with the band. It bounces off the glass and lands on your foot.",
        sharable: "It hurt, and it didn't help.",
      },
    },
    {
      alias: "dancing-gummies",
      name: "Dancing Gummies",
      traits: "Candy that dances in the light • Mesmerizing",
      verdict: {
        solved: false,
        adjective: "Groovy",
        message:
          "You flash the mirror and twang the band to make the gummy bears dance. They look great. The cat claps along with its paws, right on the globe.",
        sharable: "The show was great, and you're still stuck.",
      },
    },
    {
      alias: "cat-toy",
      name: "Cat Toy",
      traits: "Shiny, jingly and bouncy • Irresistible",
      verdict: {
        solved: true,
        adjective: "Playful",
        message:
          "PLAYFUL ESCAPE! You flick a shiny, jingly toy against the glass. The cat plays so wildly that it rolls the globe off the shelf onto a couch cushion. The base pops off softly, and you walk out.",
        sharable: "The cat had the best day ever, and so did you.",
      },
    },
    {
      alias: "candy-display",
      name: "Candy Display",
      traits: "Shiny, jingly and sweet • Smells amazing",
      verdict: {
        solved: false,
        adjective: "Slobbery",
        message:
          "You build a shiny, jingly candy display. The family dog wanders in, licks the whole globe, and wanders out again.",
        sharable: "Even the dog got involved, and it didn't help.",
      },
    },
    {
      alias: "help-sign",
      name: "Help Sign",
      traits: "A message, a flash and a ring • Hard to miss",
      verdict: {
        solved: true,
        adjective: "Smart",
        message:
          "SMART ESCAPE! You write HELP backward on the foggy glass with the pencil, then flash the mirror and ring the bell. The kid of the house comes running, reads it, and gently unscrews the base.",
        sharable: "You sent the perfect message, and someone got it.",
      },
    },
    {
      alias: "rescue-signal",
      name: "Rescue Signal",
      traits: "Light, sound and a decoy • Everything at once",
      verdict: {
        solved: true,
        adjective: "Best",
        message:
          "BEST ESCAPE! A ringing bell, a flashing light and a bright dot that leads the cat away. The kid runs in, shoos the cat, unscrews the base and lets you out, and you pop back to full size right there on the shelf.",
        sharable: "A perfect rescue, and back to normal size.",
      },
    },
    {
      alias: "jingle-rocket",
      name: "Jingle Rocket",
      traits: "A jingling pencil launcher • Unpredictable",
      verdict: {
        solved: true,
        adjective: "Weird",
        message:
          "WEIRD ESCAPE! You launch the pencil with the band, trailing gummy bears and the jingling bell. It hits the little snowman in the globe, which turns out to be a magic button. Poof! You're full size, sitting on the shelf.",
        sharable: "Nobody understands how that worked, including you.",
      },
    },
    {
      alias: "cat-party",
      name: "Cat Party",
      traits: "Candy, sparkle and jingles • A party for one cat",
      verdict: {
        solved: true,
        adjective: "Festive",
        message:
          "FESTIVE ESCAPE! Dancing candy, a jingling bell and a flashing mirror: you throw the cat a party. It rolls the globe off the shelf in pure joy, and it lands on a pillow and pops open. You sneak out while the cat is still dancing.",
        sharable: "You threw a party, and it set you free.",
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
        "You wave your lump of junk at the glass. The cat looks at it, yawns, and gives the globe another shove.",
      sharable: "Even the cat was bored by that.",
    },
  },
};
