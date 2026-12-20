/**
 * Escapable scenario "moon". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=moon
 */
const SCENARIO = {
  emoji: "🚀",
  description:
    "You stepped outside your <strong>rocket</strong> to look at the stars, and the door locked behind you! The only open button is way up high, the rocket blasts off in 10 minutes, and a curious <strong>moon alien</strong> is watching you. Combine your items and get back inside!",

  initialItems: ["duck", "tape", "yo-yo", "peanut-butter", "flashlight"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "duck|tape": "duck-backpack",
    "duck|yo-yo": "duck-yo-yo",
    "duck|peanut-butter": "snack-duck",
    "duck|flashlight": "glowing-duck",
    "tape|yo-yo": "long-yo-yo",
    "peanut-butter|tape": "sticky-tape",
    "flashlight|tape": "headlamp",
    "peanut-butter|yo-yo": "sticky-yo-yo",
    "flashlight|peanut-butter": "glowing-snack",
    "flashlight|yo-yo": "light-up-yo-yo",

    // Peanut butter, tape and yo-yo: the grabber (any order)
    "long-yo-yo|peanut-butter": "sticky-grabber",
    "sticky-yo-yo|tape": "sticky-lasso",
    "sticky-tape|yo-yo": "sticky-lasso",

    // Duck, light and yo-yo: a toy for the alien (any order)
    "glowing-duck|yo-yo": "alien-toy",
    "duck-yo-yo|flashlight": "alien-toy",
    "duck|light-up-yo-yo": "alien-toy",

    // Duck, light and tape: a beacon (any order)
    "glowing-duck|tape": "duck-beacon",
    "duck-backpack|flashlight": "duck-beacon",
    "duck|headlamp": "duck-beacon",

    // Duck, peanut butter and yo-yo: bait (any order)
    "snack-duck|yo-yo": "duck-bait",
    "duck-yo-yo|peanut-butter": "duck-bait",
    "duck|sticky-yo-yo": "duck-bait",

    // Duck, peanut butter and tape (any order)
    "duck-backpack|peanut-butter": "duck-sandwich",
    "snack-duck|tape": "duck-sandwich",
    "duck|sticky-tape": "duck-sandwich",

    // Light, tape and yo-yo (any order)
    "light-up-yo-yo|tape": "light-lasso",
    "headlamp|yo-yo": "light-lasso",
    "flashlight|long-yo-yo": "light-lasso",

    // Light, peanut butter and yo-yo (any order)
    "glowing-snack|yo-yo": "snack-chase",
    "light-up-yo-yo|peanut-butter": "snack-chase",
    "flashlight|sticky-yo-yo": "snack-chase",

    // Duck, tape and yo-yo (any order)
    "duck-backpack|yo-yo": "duck-comet",
    "duck-yo-yo|tape": "duck-comet",
    "duck|long-yo-yo": "duck-comet",

    // Light, peanut butter and tape (any order)
    "flashlight|sticky-tape": "smeary-headlamp",
    "headlamp|peanut-butter": "smeary-headlamp",
    "glowing-snack|tape": "smeary-headlamp",

    // Duck, light and peanut butter (any order)
    "glowing-duck|peanut-butter": "glowing-tummy",
    "flashlight|snack-duck": "glowing-tummy",
    "duck|glowing-snack": "glowing-tummy",

    // Duck, light, yo-yo and peanut butter: a gift for a friend (any order)
    "alien-toy|peanut-butter": "best-friend-gift",
    "duck-bait|flashlight": "best-friend-gift",
    "glowing-duck|sticky-yo-yo": "best-friend-gift",
    "duck|snack-chase": "best-friend-gift",

    // Peanut butter, tape, yo-yo and light: the perfect throw (any order)
    "headlamp|sticky-yo-yo": "night-grabber",
    "flashlight|sticky-grabber": "night-grabber",
    "light-lasso|peanut-butter": "night-grabber",
    "snack-chase|tape": "night-grabber",
  },

  items: [
    // --- Starting items ---
    {
      alias: "duck",
      name: "Rubber Duck",
      traits: "Squeaky • Bright yellow",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Squeaky",
        message:
          "You squeak the rubber duck at the alien. The alien squeaks back, delighted, and the two of you chat until the rocket blasts off without you.",
        sharable: "You made a new friend and missed your ride home.",
      },
    },
    {
      alias: "tape",
      name: "Duct Tape",
      traits: "Silver • Sticks to anything",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Backward",
        message:
          "You tape a big X on the rocket door so someone will notice. Nobody is inside to see it, and now the door is taped shut as well as locked.",
        sharable: "You found a way to be even more locked out.",
      },
    },
    {
      alias: "yo-yo",
      name: "Yo-Yo",
      traits: "Wooden • Long string",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Floaty",
        message:
          "You throw the yo-yo at the open button. In the low moon gravity it floats up slowly, misses, and drifts back down a very long time later.",
        sharable: "Space is big, and your aim is not.",
      },
    },
    {
      alias: "peanut-butter",
      name: "Peanut Butter",
      traits: "Crunchy • A whole jar",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Snacky",
        message:
          "You open the jar of peanut butter. The alien smells it, takes the whole jar, and eats it in one slurp.",
        sharable: "The alien had a great time. You did not.",
      },
    },
    {
      alias: "flashlight",
      name: "Flashlight",
      traits: "Very bright • Fresh batteries",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Lonely",
        message:
          "You flash the light at the rocket windows for help. The rocket is empty. You signal to nobody for a while.",
        sharable: "Lots of signals, nobody listening.",
      },
    },

    // --- Combined items ---
    {
      alias: "duck-backpack",
      name: "Duck Backpack",
      traits: "A duck taped to your back • Squeaks when you jump",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Hopeful",
        message:
          "You tape the duck to your back and squeeze it, hoping for a little rocket boost. It squeaks. You do not move.",
        sharable: "Science said no, and science was right.",
      },
    },
    {
      alias: "duck-yo-yo",
      name: "Duck Yo-Yo",
      traits: "A duck on a string • Bobs up and down",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Cute",
        message:
          "You bounce the duck up and down on the string. The alien thinks it's a pet and wants to keep it. It doesn't open any doors.",
        sharable: "Very cute, very useless.",
      },
    },
    {
      alias: "snack-duck",
      name: "Snack Duck",
      traits: "Covered in peanut butter • Smells great",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Delicious",
        message:
          "You offer the alien a peanut-butter duck. It eats the duck, the peanut butter and almost your glove.",
        sharable: "The alien enjoyed your plan very much.",
      },
    },
    {
      alias: "glowing-duck",
      name: "Glowing Duck",
      traits: "Lit up from inside • Looks magical",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Weird",
        message:
          "WEIRD ESCAPE! The alien sees the glowing duck and drops to its knees. It thinks the duck is a moon god. It flies you home in its saucer, with the duck in the seat of honor.",
        sharable: "You got home in the strangest ride in the galaxy.",
      },
    },
    {
      alias: "long-yo-yo",
      name: "Long Yo-Yo",
      traits: "Taped to extra length • Reaches far",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Close",
        message:
          "You throw the extra-long yo-yo. It bonks the open button right in the middle, then bounces off. Not hard enough.",
        sharable: "So close, and yet a whole moon away.",
      },
    },
    {
      alias: "sticky-tape",
      name: "Sticky Tape",
      traits: "Peanut butter on both sides • Very messy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Messy",
        message:
          "You smear peanut butter on the tape for extra stick. Now it's stuck to your gloves, your helmet and your feelings.",
        sharable: "You made a mess on the moon, which is a first.",
      },
    },
    {
      alias: "headlamp",
      name: "Headlamp",
      traits: "A light taped to your helmet • Hands free",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Prepared",
        message:
          "You tape the light to your helmet. Now you can see the open button really clearly. It's still way up high.",
        sharable: "You saw the problem perfectly and solved none of it.",
      },
    },
    {
      alias: "sticky-yo-yo",
      name: "Sticky Yo-Yo",
      traits: "Peanut butter on the end • Grabs things",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You throw the sticky yo-yo wildly. It smacks into the open button and sticks, and when you yank the string, the button clicks. The door swings open.",
        sharable: "Pure luck, and you're going home anyway.",
      },
    },
    {
      alias: "glowing-snack",
      name: "Glowing Snack",
      traits: "Peanut butter in the spotlight • Very tempting",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Generous",
        message:
          "You shine the light on the peanut butter to tempt the alien. It eats every bit and starts glowing too. Lovely, but you're still locked out.",
        sharable: "You made the alien glow, and you're still outside.",
      },
    },
    {
      alias: "light-up-yo-yo",
      name: "Light-Up Yo-Yo",
      traits: "Spins and glows • Hypnotic",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Mesmerized",
        message:
          "You spin the glowing yo-yo. The alien is hypnotized. So are you. You both watch it until the rocket leaves.",
        sharable: "Hypnotized on the moon while your ride left without you.",
      },
    },
    {
      alias: "sticky-grabber",
      name: "Sticky Grabber",
      traits: "Long, sticky and strong • Smells like peanuts",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST ESCAPE! You throw the extra-long yo-yo, with peanut butter on the end, up to the open button. It sticks tight, and you yank. The door hisses open, and you hop inside with minutes to spare.",
        sharable: "A clever trick, and you made it look easy.",
      },
    },
    {
      alias: "alien-toy",
      name: "Alien Toy",
      traits: "A glowing duck on a string • Bobs and glows",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Friendly",
        message:
          "FRIENDLY ESCAPE! You dangle the glowing duck in front of the alien. It's the best toy it has ever seen. You hang it on the open button, and the alien stretches up its long arms to grab it, pushing the button for you.",
        sharable: "You made friends with the locals, and they helped you home.",
      },
    },
    {
      alias: "duck-beacon",
      name: "Duck Beacon",
      traits: "A glowing duck taped up high • Very bright",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Bright",
        message:
          "BRIGHT ESCAPE! You tape the glowing duck to the top of the rocket. Back on Earth, mission control spots a giant glowing duck on the moon. They're so confused that they open the door from home to check on you.",
        sharable: "Mission control is still confused, but you made it home.",
      },
    },
    {
      alias: "duck-bait",
      name: "Duck Bait",
      traits: "A tasty duck on a string • Swings high",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Swiped",
        message:
          "You swing a peanut-butter duck up toward the open button. The alien leaps for the snack, grabs it in midair, and lands right back where it started, chewing.",
        sharable: "The alien jumped higher than your hopes.",
      },
    },
    {
      alias: "duck-sandwich",
      name: "Duck Sandwich",
      traits: "A duck taped in peanut butter • Very sticky",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Sticky",
        message:
          "You tape the peanut-butter duck to your helmet. The alien licks your helmet. It's a long ten minutes.",
        sharable: "The alien licked your helmet, and that's all that happened.",
      },
    },
    {
      alias: "light-lasso",
      name: "Light Lasso",
      traits: "A long glowing string • Spins wildly",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Dizzy",
        message:
          "You spin the long, glowing yo-yo over your head like a lasso. It wraps around you three times. Now you're a glowing, tied-up astronaut.",
        sharable: "You tied yourself in knots on the moon.",
      },
    },
    {
      alias: "snack-chase",
      name: "Snack Chase",
      traits: "A glowing snack on a string • Fun for aliens",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Distracted",
        message:
          "You dangle glowing peanut butter on the yo-yo. The alien chases it in happy circles. It's very fun. It's not getting you inside.",
        sharable: "Great fun for the alien, bad news for you.",
      },
    },
    {
      alias: "duck-comet",
      name: "Duck Comet",
      traits: "A duck on a long string • Flies far",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Lost",
        message:
          "You fling the duck on the long string. It snaps free and floats off into space. Somewhere out there, forever, a duck is drifting.",
        sharable: "Somewhere in space, something is drifting forever because of you.",
      },
    },
    {
      alias: "smeary-headlamp",
      name: "Smeary Headlamp",
      traits: "Peanut butter on the light • Brown and blurry",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Smeary",
        message:
          "You get peanut butter all over the light on your helmet. Now everything looks brown and blurry, and it smells delicious.",
        sharable: "You can't see a thing, and it's all your own fault.",
      },
    },
    {
      alias: "glowing-tummy",
      name: "Glowing Tummy",
      traits: "A glowing snack the alien can't resist • Gone in one bite",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Hungry",
        message:
          "The alien eats the glowing peanut-butter duck in one bite. Now its tummy glows, and it's very happy. You're still locked out.",
        sharable: "The alien's tummy is glowing, and you're still outside.",
      },
    },
    {
      alias: "best-friend-gift",
      name: "Best Friend Gift",
      traits: "A glowing toy and a tasty treat • Squeaks",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Smothered",
        message:
          "You give the alien a glowing duck toy AND a tasty treat. It hugs you, and it won't let go. It holds you in a happy hug while the rocket blasts off without you.",
        sharable: "You made a best friend on the moon, and now you live there.",
      },
    },
    {
      alias: "night-grabber",
      name: "Night Grabber",
      traits: "Sticky, long and lit up • Glows",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Snatched",
        message:
          "With the light on your helmet, you aim the sticky yo-yo at the button. The alien sees peanut butter shining in your headlamp, jumps, and catches the yo-yo in its mouth. It does not give it back.",
        sharable: "The locals intercepted your plan, and enjoyed it.",
      },
    },
    {
      alias: "sticky-lasso",
      name: "Sticky Lasso",
      traits: "A long, sticky string • Taped together",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Tangled",
        message:
          "You tape more string onto the yo-yo, but the tape grabs the peanut butter too. On the first throw, the whole thing rolls itself up into one sticky ball that won't unwind.",
        sharable: "So much string, and none of it went anywhere.",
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
        "You hold up the lump of junk. The alien takes it, looks at it, and throws it into a crater.",
      sharable: "Even the alien thought that was pointless.",
    },
  },
};
