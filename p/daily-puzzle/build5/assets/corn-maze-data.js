const SCENARIO = {
  emoji: "🌽",
  description:
    "The sun is setting, and you are hopelessly lost in a giant <strong>corn maze</strong>. The farm closes in 10 minutes, and the farmer's very angry <strong>goose</strong> is guarding the exit. Combine your items and get out before the lights go off!",

  initialItems: ["caramel-apple", "kazoo", "map", "glow-stick", "straw-hat"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "caramel-apple|glow-stick": "glowing-apple",
    "caramel-apple|kazoo": "sticky-kazoo",
    "caramel-apple|map": "sticky-map",
    "caramel-apple|straw-hat": "apple-hat",
    "glow-stick|kazoo": "rave-kazoo",
    "glow-stick|map": "glowing-map",
    "glow-stick|straw-hat": "party-hat",
    "kazoo|map": "map-megaphone",
    "kazoo|straw-hat": "goose-call",
    "map|straw-hat": "map-hat",

    // Apple on a hat, plus a kazoo: the parade (either order)
    "apple-hat|kazoo": "apple-parade",
    "caramel-apple|goose-call": "apple-parade",

    // Glowing apple on a hat (any order)
    "apple-hat|glow-stick": "glowing-apple-hat",
    "caramel-apple|party-hat": "glowing-apple-hat",
    "glowing-apple|straw-hat": "glowing-apple-hat",

    // Apple, glow stick, hat and kazoo: the midnight parade (any order)
    "apple-parade|glow-stick": "midnight-parade",
    "caramel-apple|farm-rave": "midnight-parade",
    "glowing-apple-hat|kazoo": "midnight-parade",
    "glowing-apple|goose-call": "midnight-parade",

    // Glow stick, kazoo and hat: the rave
    "kazoo|party-hat": "farm-rave",
    "rave-kazoo|straw-hat": "farm-rave",

    // Glowing kazoo hat
    "glow-stick|goose-call": "glowing-goose",

    // Glow stick, kazoo and map: the night tour (any order)
    "glow-stick|map-megaphone": "night-tour",
    "glowing-map|kazoo": "night-tour",
    "kazoo|miner-hat": "night-tour",
    "map|rave-kazoo": "night-tour",

    // Kazoo, map and hat. Order matters: the megaphone (kazoo in the rolled
    // map) first, then the hat, makes the 3-star Farmer Voice. Hat first makes
    // decoys: Goose Call + map is Goose Detective, Map Hat + kazoo is the
    // Scarecrow Hat.
    "map-megaphone|straw-hat": "farmer-voice",
    "kazoo|map-hat": "scarecrow-hat",

    // Apple, kazoo and map (any order)
    "caramel-apple|map-megaphone": "sticky-megaphone",
    "kazoo|sticky-map": "sticky-megaphone",
    "map|sticky-kazoo": "sticky-megaphone",

    // Apple, glow stick and map (any order)
    "caramel-apple|glowing-map": "goose-blindfold",
    "glow-stick|sticky-map": "goose-blindfold",
    "glowing-apple|map": "goose-blindfold",

    // Glow stick, map and hat (any order)
    "glow-stick|map-hat": "miner-hat",
    "glowing-map|straw-hat": "miner-hat",
    "map|party-hat": "miner-hat",

    // Apple, map and hat (any order)
    "apple-hat|map": "picnic-hat",
    "caramel-apple|map-hat": "picnic-hat",
    "sticky-map|straw-hat": "picnic-hat",

    // Dead ends
    "glow-stick|sticky-kazoo": "glow-goo",
    "glowing-apple|kazoo": "snack-song",
    "goose-call|map": "goose-detective",
    "sticky-kazoo|straw-hat": "sticky-hat",
  },

  items: [
    // --- Starting items ---
    {
      alias: "caramel-apple",
      name: "Caramel Apple",
      traits: "Sticky • Sweet • On a stick",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Doomed",
        message:
          "You hold out the caramel apple as a peace offering. The goose snatches it, stick and all, and then comes back for your fingers.",
        sharable: "The goose remains undefeated, and so does the corn.",
      },
    },
    {
      alias: "kazoo",
      name: "Kazoo",
      traits: "Plastic • Buzzy • Surprisingly loud",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Ambitious",
        message:
          "You play a brave little tune on the kazoo. The goose hears it as a challenge, and the goose accepts.",
        sharable: "You started a fight with a goose and the goose won.",
      },
    },
    {
      alias: "map",
      name: "Paper Map",
      traits: "Folded wrong • Too dark to read",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Baffling",
        message:
          "You squint at the map in the dark. It could be the maze. It could be a pancake. You walk in a circle for the fourth time.",
        sharable: "You saw so much corn. So much of the same corn.",
      },
    },
    {
      alias: "glow-stick",
      name: "Glow Stick",
      traits: "Bright green • Snaps to light",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Epic",
        message:
          "You snap the glow stick and hold it high. Now the goose can see you perfectly, which it was very excited about.",
        sharable: "The goose thanks you for making this easier.",
      },
    },
    {
      alias: "straw-hat",
      name: "Straw Hat",
      traits: "Wide brim • Itchy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Valiant",
        message:
          "You pull the straw hat down over your eyes and hope the goose forgets you exist. It does not.",
        sharable: "If you can't see the goose, the goose can still see you.",
      },
    },

    // --- Combined items ---
    {
      alias: "glowing-apple",
      name: "Glowing Apple",
      traits: "Sticky • Glows green",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Clever",
        message:
          "CLEVER ESCAPE! You roll the glowing apple down a side path. The goose chases it into the dark like a tiny green comet, and you stroll out the exit.",
        sharable: "The goose never saw you leave. It was busy.",
      },
    },
    {
      alias: "sticky-kazoo",
      name: "Sticky Kazoo",
      traits: "Full of caramel • Plays one note",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Messy",
        message:
          "You blow into the caramel-filled kazoo. It makes one wet, sad gurgle. The goose tilts its head, then charges anyway.",
        sharable: "That was the saddest sound ever heard in a corn maze.",
      },
    },
    {
      alias: "sticky-map",
      name: "Sticky Map",
      traits: "Glued shut • Smells like candy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Questionable",
        message:
          "The caramel has glued the map into a sweet little brick. You can't open it, and you still can't see a thing.",
        sharable: "You had a plan once. It did not survive.",
      },
    },
    {
      alias: "apple-hat",
      name: "Apple Hat",
      traits: "A treat on top • Wobbly",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Clumsy",
        message:
          "You walk toward the exit with a caramel apple on your head. The goose spots the snack and lands on it, and on you.",
        sharable: "You briefly became the goose's favorite place to sit.",
      },
    },
    {
      alias: "rave-kazoo",
      name: "Rave Kazoo",
      traits: "Glows green • Buzzes loud",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Total",
        message:
          "You toot the glowing kazoo in the dark. It looks like a tiny alien is honking at the goose. The goose honks back louder.",
        sharable: "You and the goose had a disagreement. The goose was louder.",
      },
    },
    {
      alias: "glowing-map",
      name: "Glowing Map",
      traits: "Lit from below • Every path shows",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Obvious",
        message:
          "OBVIOUS ESCAPE! With the glow stick under the map, you can finally read it. It shows a second gate for the farm workers. You walk out the back way while the goose guards the front.",
        sharable: "You escaped by doing the obvious thing, which was a first for you.",
      },
    },
    {
      alias: "party-hat",
      name: "Party Hat",
      traits: "Straw • Glows green on top",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Impressive",
        message:
          "Your glowing hat bobs above the corn. The farmer sees it from the barn, yells about ghosts, and runs inside. The goose stays.",
        sharable: "You scared the wrong person off the farm.",
      },
    },
    {
      alias: "map-megaphone",
      name: "Map Megaphone",
      traits: "Rolled-up map • Kazoo on the end",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Awkward",
        message:
          "You honk through the map megaphone at full blast. Every goose for three miles hears it, and they all come to help their friend.",
        sharable: "You lost a fight against a goose. More than one, technically.",
      },
    },
    {
      alias: "goose-call",
      name: "Goose Call",
      traits: "Straw hat with a kazoo beak • Honks softly",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Unserious",
        message:
          "UNSERIOUS ESCAPE! You put on your kazoo-beaked hat and honk softly. The goose falls deeply in love and follows you out of the maze. It now lives with you.",
        sharable: "You escaped and gained a partner who honks at the mail carrier.",
      },
    },
    {
      alias: "map-hat",
      name: "Map Hat",
      traits: "Fancy paper brim • Very shady",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Classic",
        message:
          "You fold the map into a grand brim around your hat. You look amazing. You are also still lost, and now you have no map.",
        sharable: "You looked great while making every wrong turn.",
      },
    },
    {
      alias: "apple-parade",
      name: "Apple Parade",
      traits: "Apple hat • Kazoo music • Marching",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Brave",
        message:
          "You march toward the goose with the apple on your head, playing the kazoo. The goose marches too, straight at the apple, which is still on your head.",
        sharable: "You led a parade of one, and it ended badly.",
      },
    },
    {
      alias: "glowing-apple-hat",
      name: "Glowing Apple Hat",
      traits: "Bright snack on a hat • Seen from miles away",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Hopeful",
        message:
          "You put on a hat with a glowing treat on top. Now the goose can find your head in the dark, and it is very interested.",
        sharable: "You made yourself the brightest snack on the farm.",
      },
    },
    {
      alias: "midnight-parade",
      name: "Midnight Parade",
      traits: "Glowing apple hat • Kazoo band • Very festive",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Chaotic",
        message:
          "You march through the dark corn with a glowing apple on your head, honking the kazoo. Every lost visitor joins in behind you. So does the goose, at full speed, and the whole parade runs screaming in circles until the lights go off.",
        sharable: "You led everyone in the corn maze straight into a disaster.",
      },
    },
    {
      alias: "farm-rave",
      name: "Farm Rave",
      traits: "Glowing hat • Loud kazoo • Questionable dancing",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Weird",
        message:
          "You start a glowing kazoo dance party in the corn. It's a great party. Nobody leaves, including you, and then the lights go off.",
        sharable: "Best party of the year, worst way out of a maze.",
      },
    },
    {
      alias: "glowing-goose",
      name: "Glowing Goose",
      traits: "Kazoo beak • Glows in the dark • Spooky",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Spooky",
        message:
          "You honk from the dark with a glowing beak on your head. The goose takes you for a rival goose, spreads its wings and charges.",
        sharable: "The goose has a new enemy, and it's you.",
      },
    },
    {
      alias: "night-tour",
      name: "Night Tour",
      traits: "Glowing map • Kazoo whistle • Official-looking",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Popular",
        message:
          "You toot the kazoo and wave the glowing map like a tour guide. Every lost visitor follows you, right up to the exit, where the goose is waiting for all of you.",
        sharable: "You were lost, then you got everyone else in trouble too.",
      },
    },
    {
      alias: "farmer-voice",
      name: "Farmer Voice",
      traits: "Straw hat • Big booming megaphone",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST ESCAPE! You put on the straw hat and boom through the megaphone in your best farmer voice: back to the pen! The farmer's goose, very well trained, waddles off to bed, and you walk out the exit.",
        sharable: "You gave the goose orders, and it obeyed.",
      },
    },
    {
      alias: "sticky-megaphone",
      name: "Sticky Megaphone",
      traits: "Rolled map • Full of caramel • Wet sounds",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Shameful",
        message:
          "You sob for help through a megaphone full of caramel. You sound like a sad cow. A cow in the next field answers. Nobody else does.",
        sharable: "Only a cow heard your cry for help.",
      },
    },
    {
      alias: "goose-blindfold",
      name: "Goose Blindfold",
      traits: "Sticky • Glowing • Aimed badly",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You meant to throw the sticky, glowing map over the fence. It lands on the goose's face instead and sticks there. The goose wanders off in a glowing green daze.",
        sharable: "Your aim was terrible, and it worked out perfectly.",
      },
    },
    {
      alias: "miner-hat",
      name: "Miner Hat",
      traits: "Map brim • Light on top",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Memorable",
        message:
          "With a light on your hat and the map on the brim, you can see everything. You find the exit right away. The goose is standing in it.",
        sharable: "You found the exit. Finding it was not the problem.",
      },
    },
    {
      alias: "picnic-hat",
      name: "Picnic Hat",
      traits: "Map brim • Apple on top",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Mighty",
        message:
          "You wear a hat with a paper brim and an apple on top, like a tiny picnic. The goose accepts the invitation at once.",
        sharable: "The goose accepted an invitation you never meant to send.",
      },
    },
    {
      alias: "glow-goo",
      name: "Glow Goo",
      traits: "Caramel • Green • Everywhere",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Noble",
        message:
          "You squeeze the kazoo and glowing caramel goo sprays all over you. You now glow like a snack, and the goose has noticed.",
        sharable: "You became the goose's favorite thing in the whole maze.",
      },
    },
    {
      alias: "snack-song",
      name: "Snack Song",
      traits: "Glowing apple • Kazoo tune",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Glorious",
        message:
          "You play the goose a little song while waving the glowing apple. It eats the apple during the chorus and attacks during the second verse.",
        sharable: "The goose enjoyed the show and hated the performer.",
      },
    },
    {
      alias: "goose-detective",
      name: "Goose Detective",
      traits: "Kazoo-beak hat • Map • Serious face",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Brave",
        message:
          "You put on your goose hat and study the map very seriously. The goose studies you very seriously. Nobody solves anything.",
        sharable: "You and the goose stared each other down until closing time.",
      },
    },
    {
      alias: "sticky-hat",
      name: "Sticky Hat",
      traits: "Caramel brim • Kazoo stuck on",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Wobbly",
        message:
          "Your hat is glued to your head with caramel, and a kazoo sticks out of it. The goose doesn't know what you are, and it attacks to find out.",
        sharable: "You confused the goose, and the goose does not like being confused.",
      },
    },
    {
      alias: "scarecrow-hat",
      name: "Scarecrow Hat",
      traits: "Paper brim • Kazoo mouth",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Unconvincing",
        message:
          "You wear the map hat and toot the kazoo through the brim like a scarecrow. The goose has never been scared of a scarecrow in its life, and it isn't starting now.",
        sharable: "The goose remains completely unimpressed by you.",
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
        "You wave a lump of junk at the goose. The goose takes it, honks at it, and throws it back at you. The lights go off.",
      sharable: "You spent the whole night in the corn maze. The goose did not.",
    },
  },
};
