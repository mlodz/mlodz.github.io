/**
 * Escapable scenario "talent-show". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=talent-show
 */
const SCENARIO = {
  emoji: "🎤",
  description:
    "The curtain opens in 2 minutes, and you're next at the school <strong>talent show</strong>! Your partner just ran off, your act is ruined, and the <strong>whole school</strong> is waiting in the dark. Combine your items and win over the crowd!",

  initialItems: ["chicken", "glitter", "bedsheet", "banana", "tambourine"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "chicken|glitter": "disco-chicken",
    "bedsheet|chicken": "ghost-chicken",
    "banana|chicken": "banana-duel",
    "chicken|tambourine": "chicken-beat",
    "bedsheet|glitter": "sparkle-cape",
    "banana|glitter": "golden-banana",
    "glitter|tambourine": "glitter-tambourine",
    "banana|bedsheet": "banana-ghost",
    "bedsheet|tambourine": "muffled-drum",
    "banana|tambourine": "banana-shaker",

    // Rubber Chicken, Glitter and Bedsheet: Magic Show (any order)
    "bedsheet|disco-chicken": "magic-show",
    "chicken|sparkle-cape": "magic-show",
    "ghost-chicken|glitter": "magic-show",

    // Rubber Chicken, Glitter and Banana: Sparkle Duel (any order)
    "banana|disco-chicken": "sparkle-duel",
    "chicken|golden-banana": "sparkle-duel",
    "banana-duel|glitter": "sparkle-duel",

    // Rubber Chicken, Glitter and Tambourine: Chicken Concert (any order)
    "chicken|glitter-tambourine": "chicken-concert",
    "chicken-beat|glitter": "chicken-concert",
    "disco-chicken|tambourine": "chicken-concert",

    // Rubber Chicken, Bedsheet and Banana: Puppet Mess (any order)
    "banana|ghost-chicken": "puppet-mess",
    "banana-duel|bedsheet": "puppet-mess",
    "banana-ghost|chicken": "puppet-mess",

    // Rubber Chicken, Bedsheet and Tambourine: Haunted Band (any order)
    "bedsheet|chicken-beat": "haunted-band",
    "chicken|muffled-drum": "haunted-band",
    "ghost-chicken|tambourine": "haunted-band",

    // Rubber Chicken, Banana and Tambourine: Comedy Song (any order)
    "banana|chicken-beat": "comedy-song",
    "banana-shaker|chicken": "comedy-song",
    "banana-duel|tambourine": "comedy-song",

    // Glitter, Bedsheet and Banana: Glitter Ghost (any order)
    "banana|sparkle-cape": "glitter-ghost",
    "bedsheet|golden-banana": "glitter-ghost",
    "banana-ghost|glitter": "glitter-ghost",

    // Glitter, Bedsheet and Tambourine: Pop Star (any order)
    "bedsheet|glitter-tambourine": "pop-star",
    "glitter|muffled-drum": "pop-star",
    "sparkle-cape|tambourine": "pop-star",

    // Glitter, Banana and Tambourine: Fruit Fireworks (any order)
    "banana|glitter-tambourine": "fruit-fireworks",
    "banana-shaker|glitter": "fruit-fireworks",
    "golden-banana|tambourine": "fruit-fireworks",

    // Bedsheet, Banana and Tambourine: Sleepy Parade (any order)
    "banana|muffled-drum": "sleepy-parade",
    "banana-shaker|bedsheet": "sleepy-parade",
    "banana-ghost|tambourine": "sleepy-parade",

    // Rubber Chicken, Glitter, Bedsheet and Tambourine: Grand Finale (any order)
    "bedsheet|chicken-concert": "grand-finale",
    "chicken|pop-star": "grand-finale",
    "glitter|haunted-band": "grand-finale",
    "magic-show|tambourine": "grand-finale",
    "ghost-chicken|glitter-tambourine": "grand-finale",
    "chicken-beat|sparkle-cape": "grand-finale",
    "disco-chicken|muffled-drum": "grand-finale",

    // Rubber Chicken, Glitter, Banana and Tambourine: Fruit Rock Band (any order)
    "banana|chicken-concert": "fruit-rock-band",
    "chicken|fruit-fireworks": "fruit-rock-band",
    "comedy-song|glitter": "fruit-rock-band",
    "sparkle-duel|tambourine": "fruit-rock-band",
    "banana-duel|glitter-tambourine": "fruit-rock-band",
    "chicken-beat|golden-banana": "fruit-rock-band",
    "banana-shaker|disco-chicken": "fruit-rock-band",

    // Rubber Chicken, Bedsheet, Banana and Tambourine: Ghost Comedy (any order)
    "banana|haunted-band": "ghost-comedy",
    "bedsheet|comedy-song": "ghost-comedy",
    "chicken|sleepy-parade": "ghost-comedy",
    "puppet-mess|tambourine": "ghost-comedy",
    "banana-ghost|chicken-beat": "ghost-comedy",
    "banana-duel|muffled-drum": "ghost-comedy",
    "banana-shaker|ghost-chicken": "ghost-comedy",
  },

  items: [
    // --- Starting items ---
    {
      alias: "chicken",
      name: "Rubber Chicken",
      traits: "Squeaky • Very floppy",
      verdict: {
        solved: false,
        adjective: "Awkward",
        message:
          "You walk out alone and squeeze the rubber chicken once. It squawks. The silence afterward lasts forever.",
        sharable: "One sound, and then the longest silence in school history.",
      },
    },
    {
      alias: "glitter",
      name: "Glitter",
      traits: "A whole jar • Gets everywhere",
      verdict: {
        solved: false,
        adjective: "Sweaty",
        message:
          "You throw a handful of glitter in the air. It sticks to your sweaty face, and the front row sneezes.",
        sharable: "Sweaty, nervous, and not a single clap.",
      },
    },
    {
      alias: "bedsheet",
      name: "Bedsheet",
      traits: "White • Slightly wrinkled",
      verdict: {
        solved: false,
        adjective: "Worrying",
        message:
          "You walk on stage under a bedsheet and say 'Boo.' A teacher asks if you're feeling okay.",
        sharable: "The crowd was worried about you, and not in a good way.",
      },
    },
    {
      alias: "banana",
      name: "Banana",
      traits: "Ripe • A little spotty",
      verdict: {
        solved: false,
        adjective: "Slow",
        message:
          "You eat a banana on stage, very slowly. Someone at the back starts to clap, then stops.",
        sharable: "That was a performance, technically.",
      },
    },
    {
      alias: "tambourine",
      name: "Tambourine",
      traits: "Jingly • Loud",
      verdict: {
        solved: false,
        adjective: "Endless",
        message:
          "You shake the tambourine with no song. It goes on for a while. Too long.",
        sharable: "The longest two minutes of everyone's life.",
      },
    },

    // --- Combined items ---
    {
      alias: "disco-chicken",
      name: "Disco Chicken",
      traits: "Covered in sparkles • Dances",
      verdict: {
        solved: true,
        adjective: "Sparkly",
        message:
          "SPARKLY ESCAPE! You roll the rubber chicken in glitter and make it dance under the spotlight. It sparkles, it squawks, and the whole school goes wild.",
        sharable: "The whole school went wild, and nobody knows why.",
      },
    },
    {
      alias: "ghost-chicken",
      name: "Ghost Chicken",
      traits: "A floating sheet that squawks • Spooky",
      verdict: {
        solved: false,
        adjective: "Spooky",
        message:
          "You drape the sheet over the chicken and make it float across the stage. The little kids in the front row burst into tears.",
        sharable: "You made the front row cry, and not from joy.",
      },
    },
    {
      alias: "banana-duel",
      name: "Banana Duel",
      traits: "A sword fight • Fruit versus bird",
      verdict: {
        solved: false,
        adjective: "Silly",
        message:
          "You stage a sword fight between a banana and a rubber chicken. The banana wins. Nobody laughs except you.",
        sharable: "You laughed at your own joke for a full minute.",
      },
    },
    {
      alias: "chicken-beat",
      name: "Chicken Beat",
      traits: "Squeaks in rhythm • Almost a song",
      verdict: {
        solved: false,
        adjective: "Rushed",
        message:
          "You squeak the chicken to the beat of the tambourine. It's almost a song. The principal says 'Thank you!' firmly before you're done.",
        sharable: "You got the polite clap. The worst clap.",
      },
    },
    {
      alias: "sparkle-cape",
      name: "Sparkle Cape",
      traits: "Glittery and long • Easy to trip on",
      verdict: {
        solved: false,
        adjective: "Dramatic",
        message:
          "You swoosh onstage in a glittery cape. You trip on it. Glitter goes everywhere, mostly up your nose.",
        sharable: "A dramatic entrance, and a more dramatic fall.",
      },
    },
    {
      alias: "golden-banana",
      name: "Golden Banana",
      traits: "Sparkly fruit • Looks like a trophy",
      verdict: {
        solved: false,
        adjective: "Confusing",
        message:
          "You hold up a glittery banana like a trophy. People squint at it. You squint back.",
        sharable: "Everyone was confused, including you.",
      },
    },
    {
      alias: "glitter-tambourine",
      name: "Glitter Tambourine",
      traits: "Puffs sparkles with every shake • Dazzling",
      verdict: {
        solved: true,
        adjective: "Dazzling",
        message:
          "DAZZLING ESCAPE! Every shake of the tambourine throws a puff of glitter into the spotlight. It's like a tiny fireworks show, and the crowd cheers for every beat.",
        sharable: "You lit up the stage, and the crowd lit up with you.",
      },
    },
    {
      alias: "banana-ghost",
      name: "Banana Ghost",
      traits: "A spooky costume with fruit • Hard to explain",
      verdict: {
        solved: false,
        adjective: "Baffling",
        message:
          "You play a ghost who is also a banana. You explain this to the audience. It does not help.",
        sharable: "You explained your act, which is never a good sign.",
      },
    },
    {
      alias: "muffled-drum",
      name: "Muffled Drum",
      traits: "Wrapped up tight • Makes no sound",
      verdict: {
        solved: false,
        adjective: "Silent",
        message:
          "You wrap the tambourine in the sheet so it sounds softer. Now it sounds like nothing. You shake nothing for two minutes.",
        sharable: "Two minutes of absolutely nothing.",
      },
    },
    {
      alias: "banana-shaker",
      name: "Banana Shaker",
      traits: "Squishy • Flies apart",
      verdict: {
        solved: false,
        adjective: "Squishy",
        message:
          "You shake the tambourine with a banana inside. The banana goes everywhere. The front row gets the worst of it.",
        sharable: "The front row will never forget it, sadly.",
      },
    },
    {
      alias: "magic-show",
      name: "Magic Show",
      traits: "A sheet, a cloud of sparkles and a vanishing act • Ta-da",
      verdict: {
        solved: true,
        adjective: "Magical",
        message:
          "MAGICAL ESCAPE! You hide the rubber chicken under the sheet, toss glitter, and whip the sheet away. Ta-da! The chicken has vanished (it's up your sleeve). The crowd gasps and cheers.",
        sharable: "A real magic trick, and the crowd fell for it.",
      },
    },
    {
      alias: "sparkle-duel",
      name: "Sparkle Duel",
      traits: "A glittery sword fight • Beautiful and confusing",
      verdict: {
        solved: false,
        adjective: "Puzzling",
        message:
          "You hold a glittery sword fight: chicken versus banana. It's beautiful and baffling. Nobody knows who to cheer for.",
        sharable: "Beautiful, confusing, and over too soon.",
      },
    },
    {
      alias: "chicken-concert",
      name: "Chicken Concert",
      traits: "Sparkles, rhythm and squawks • A rock show",
      verdict: {
        solved: true,
        adjective: "Rocking",
        message:
          "ROCKING ESCAPE! Glitter flies, the tambourine rattles, and the rubber chicken squawks the high notes. It's the weirdest rock concert ever, and the gym is on its feet.",
        sharable: "The gym was on its feet, screaming for more.",
      },
    },
    {
      alias: "puppet-mess",
      name: "Puppet Mess",
      traits: "A puppet show behind a sheet • Falls apart",
      verdict: {
        solved: false,
        adjective: "Messy",
        message:
          "You put on a puppet show behind the sheet with a banana and a chicken. The story makes no sense, and the sheet falls down halfway.",
        sharable: "The story made no sense, and then it fell apart.",
      },
    },
    {
      alias: "haunted-band",
      name: "Haunted Band",
      traits: "A ghost with a beat and a squawk • Terrifying",
      verdict: {
        solved: false,
        adjective: "Terrifying",
        message:
          "A ghost with a tambourine and a squawking chicken. The little kids run screaming, and the talent show takes a short break.",
        sharable: "The show took a short break because of you.",
      },
    },
    {
      alias: "comedy-song",
      name: "Comedy Song",
      traits: "A singing bird and a dancing fruit • Very silly",
      verdict: {
        solved: true,
        adjective: "Hilarious",
        message:
          "HILARIOUS ESCAPE! You perform a comedy song: the chicken sings, the banana dances, and you keep the beat. It's so silly that a teacher laughs until she snorts, and then everyone is laughing.",
        sharable: "You made a teacher snort-laugh, which is the highest honor.",
      },
    },
    {
      alias: "glitter-ghost",
      name: "Glitter Ghost",
      traits: "A sparkly fruit costume • Very pretty",
      verdict: {
        solved: false,
        adjective: "Pretty",
        message:
          "You become a glittery banana ghost. It's very pretty. Nobody knows what you are, so nobody claps.",
        sharable: "Pretty, strange and completely confusing.",
      },
    },
    {
      alias: "pop-star",
      name: "Pop Star",
      traits: "A sparkly cape and a beat • Ready for the spotlight",
      verdict: {
        solved: true,
        adjective: "Fabulous",
        message:
          "FABULOUS ESCAPE! You whirl around in a glittery cape, shaking the tambourine. Sparkles fly through the spotlight like a music video, and the crowd chants your name.",
        sharable: "The crowd chanted your name. Superstar.",
      },
    },
    {
      alias: "fruit-fireworks",
      name: "Fruit Fireworks",
      traits: "Sparkles and squished fruit • Sticky",
      verdict: {
        solved: false,
        adjective: "Sticky",
        message:
          "You shake the tambourine, the glitter and the banana all at once. A sticky, sparkly mess rains down on the judges.",
        sharable: "The judges will be cleaning up for weeks.",
      },
    },
    {
      alias: "sleepy-parade",
      name: "Sleepy Parade",
      traits: "A slow march under a sheet • Snack included",
      verdict: {
        solved: false,
        adjective: "Sleepy",
        message:
          "You march around under the sheet, tapping the tambourine and eating a banana. It looks like a very sleepy parade.",
        sharable: "Half the audience fell asleep, and the other half left.",
      },
    },
    {
      alias: "grand-finale",
      name: "Grand Finale",
      traits: "Magic, music and sparkles • The full show",
      verdict: {
        solved: true,
        adjective: "Best",
        message:
          "BEST ESCAPE! Glitter, a magic sheet, a tambourine and a squawking chicken, all at once. Your one-person show ends with the chicken vanishing in a cloud of sparkles. Standing ovation. You win the whole talent show.",
        sharable: "Standing ovation, first prize, and a school legend forever.",
      },
    },
    {
      alias: "fruit-rock-band",
      name: "Fruit Rock Band",
      traits: "A sparkly band of odd friends • Loud",
      verdict: {
        solved: true,
        adjective: "Legendary",
        message:
          "LEGENDARY ESCAPE! A sparkly banana on drums, a chicken on vocals and you on tambourine. It's the strangest band ever, and the whole school sings along to the last squawk.",
        sharable: "The strangest band ever, and the whole school sang along.",
      },
    },
    {
      alias: "ghost-comedy",
      name: "Ghost Comedy",
      traits: "A spooky start and a silly surprise • Big laughs",
      verdict: {
        solved: true,
        adjective: "Surprising",
        message:
          "SURPRISING ESCAPE! You start a spooky act, then whip off the sheet to reveal a banana and a chicken doing a comedy song. The surprise gets the biggest laugh of the night.",
        sharable: "The biggest laugh of the night, and nobody saw it coming.",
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
        "You walk out holding your lump of junk and present it to the crowd. A single person coughs.",
      sharable: "One cough. That was the whole reaction.",
    },
  },
};
