/**
 * Escapable scenario "haunted-sleepover". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=haunted-sleepover
 */
const SCENARIO = {
  emoji: "👻",
  description:
    "Your friends dared you to sleep over in the old <strong>haunted house</strong>, and now they've gone home! It's midnight, the stairs creak by themselves, and a grumpy <strong>ghost</strong> wants you out of its bedroom. Combine your items and make it to morning!",

  initialItems: ["sleeping-bag", "marshmallows", "board-game", "teddy-bear", "hair-dryer"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "marshmallows|sleeping-bag": "snack-bed",
    "board-game|sleeping-bag": "bedtime-game",
    "sleeping-bag|teddy-bear": "teddy-guard",
    "hair-dryer|sleeping-bag": "warm-bed",
    "board-game|marshmallows": "snack-pieces",
    "marshmallows|teddy-bear": "sticky-teddy",
    "hair-dryer|marshmallows": "toasty-treats",
    "board-game|teddy-bear": "teddy-turn",
    "board-game|hair-dryer": "flying-pieces",
    "hair-dryer|teddy-bear": "fluffy-teddy",

    // Sleeping Bag, Marshmallows and Board Game: Slumber Party (any order)
    "board-game|snack-bed": "slumber-party",
    "bedtime-game|marshmallows": "slumber-party",
    "sleeping-bag|snack-pieces": "slumber-party",

    // Sleeping Bag, Marshmallows and Teddy Bear: Teddy Picnic (any order)
    "marshmallows|teddy-guard": "teddy-picnic",
    "sleeping-bag|sticky-teddy": "teddy-picnic",
    "snack-bed|teddy-bear": "teddy-picnic",

    // Sleeping Bag, Marshmallows and Hair Dryer: Campfire Night (any order)
    "hair-dryer|snack-bed": "campfire-night",
    "marshmallows|warm-bed": "campfire-night",
    "sleeping-bag|toasty-treats": "campfire-night",

    // Sleeping Bag, Board Game and Teddy Bear: Blanket Fort (any order)
    "board-game|teddy-guard": "blanket-fort",
    "sleeping-bag|teddy-turn": "blanket-fort",
    "bedtime-game|teddy-bear": "blanket-fort",

    // Sleeping Bag, Board Game and Hair Dryer: Lost Pieces (any order)
    "board-game|warm-bed": "lost-pieces",
    "bedtime-game|hair-dryer": "lost-pieces",
    "flying-pieces|sleeping-bag": "lost-pieces",

    // Sleeping Bag, Teddy Bear and Hair Dryer: Ghost Bedtime (any order)
    "hair-dryer|teddy-guard": "ghost-bedtime",
    "fluffy-teddy|sleeping-bag": "ghost-bedtime",
    "teddy-bear|warm-bed": "ghost-bedtime",

    // Marshmallows, Board Game and Teddy Bear: Teddy Tournament (any order)
    "board-game|sticky-teddy": "teddy-tournament",
    "marshmallows|teddy-turn": "teddy-tournament",
    "snack-pieces|teddy-bear": "teddy-tournament",

    // Marshmallows, Board Game and Hair Dryer: Toasty Game Night (any order)
    "board-game|toasty-treats": "toasty-game-night",
    "hair-dryer|snack-pieces": "toasty-game-night",
    "flying-pieces|marshmallows": "toasty-game-night",

    // Marshmallows, Teddy Bear and Hair Dryer: Toasted Teddy (any order)
    "hair-dryer|sticky-teddy": "toasted-teddy",
    "fluffy-teddy|marshmallows": "toasted-teddy",
    "teddy-bear|toasty-treats": "toasted-teddy",

    // Board Game, Teddy Bear and Hair Dryer: Spinning Bear (any order)
    "board-game|fluffy-teddy": "spinning-bear",
    "hair-dryer|teddy-turn": "spinning-bear",
    "flying-pieces|teddy-bear": "spinning-bear",

    // Sleeping Bag, Marshmallows, Board Game and Hair Dryer: Best Sleepover Ever (any order)
    "board-game|campfire-night": "best-sleepover",
    "hair-dryer|slumber-party": "best-sleepover",
    "lost-pieces|marshmallows": "best-sleepover",
    "sleeping-bag|toasty-game-night": "best-sleepover",
    "flying-pieces|snack-bed": "best-sleepover",
    "snack-pieces|warm-bed": "best-sleepover",
    "bedtime-game|toasty-treats": "best-sleepover",

    // Sleeping Bag, Marshmallows, Board Game and Teddy Bear: Slumber Party Deluxe (any order)
    "board-game|teddy-picnic": "slumber-party-deluxe",
    "blanket-fort|marshmallows": "slumber-party-deluxe",
    "sleeping-bag|teddy-tournament": "slumber-party-deluxe",
    "slumber-party|teddy-bear": "slumber-party-deluxe",
    "snack-pieces|teddy-guard": "slumber-party-deluxe",
    "bedtime-game|sticky-teddy": "slumber-party-deluxe",
    "snack-bed|teddy-turn": "slumber-party-deluxe",

    // Sleeping Bag, Marshmallows, Teddy Bear and Hair Dryer: Tuck-In Night (any order)
    "hair-dryer|teddy-picnic": "tuck-in-night",
    "ghost-bedtime|marshmallows": "tuck-in-night",
    "sleeping-bag|toasted-teddy": "tuck-in-night",
    "campfire-night|teddy-bear": "tuck-in-night",
    "teddy-guard|toasty-treats": "tuck-in-night",
    "sticky-teddy|warm-bed": "tuck-in-night",
    "fluffy-teddy|snack-bed": "tuck-in-night",
  },

  items: [
    // --- Starting items ---
    {
      alias: "sleeping-bag",
      name: "Sleeping Bag",
      traits: "Puffy • Zips up tight",
      verdict: {
        solved: false,
        adjective: "Zippy",
        message:
          "You zip yourself all the way into the sleeping bag. The ghost unzips it. You zip it. It unzips it. All night long.",
        sharable: "A very long night of the same thing, over and over.",
      },
    },
    {
      alias: "marshmallows",
      name: "Marshmallows",
      traits: "A big bag • Very squishy",
      verdict: {
        solved: false,
        adjective: "Generous",
        message:
          "You offer the ghost a marshmallow. It falls straight through its see-through mouth and lands on the floor.",
        sharable: "Your peace offering fell straight through the ghost.",
      },
    },
    {
      alias: "board-game",
      name: "Board Game",
      traits: "Lots of pieces • Missing one die",
      verdict: {
        solved: false,
        adjective: "Lonely",
        message:
          "You set up the board game for one. The ghost knocks the pieces over, one at a time, very slowly.",
        sharable: "The ghost won, and it wasn't even playing.",
      },
    },
    {
      alias: "teddy-bear",
      name: "Teddy Bear",
      traits: "Soft • A bit worn out",
      verdict: {
        solved: false,
        adjective: "Scared",
        message:
          "You hug the teddy bear and hide. The ghost hides the teddy bear. You never see it again.",
        sharable: "You lost your only friend in the house.",
      },
    },
    {
      alias: "hair-dryer",
      name: "Hair Dryer",
      traits: "Very hot • Very loud",
      verdict: {
        solved: false,
        adjective: "Fluffy",
        message:
          "You blast the ghost with the hair dryer. Its hair looks amazing now. It's still furious.",
        sharable: "The ghost looks fabulous now, and it's still mad.",
      },
    },

    // --- Combined items ---
    {
      alias: "snack-bed",
      name: "Snack Bed",
      traits: "A sleeping bag full of treats • Cozy for a minute",
      verdict: {
        solved: false,
        adjective: "Cold",
        message:
          "You snuggle into the sleeping bag with your marshmallows. The ghost sits on your feet all night. It's freezing.",
        sharable: "Cozy for a minute, then very, very cold.",
      },
    },
    {
      alias: "bedtime-game",
      name: "Bedtime Game",
      traits: "A board on a bed • Very sleepy",
      verdict: {
        solved: false,
        adjective: "Sleepy",
        message:
          "You set up the board game on your sleeping bag and fall asleep before your first turn. The ghost takes all your turns, badly.",
        sharable: "You fell asleep, and the ghost cheated terribly.",
      },
    },
    {
      alias: "teddy-guard",
      name: "Teddy Guard",
      traits: "A guard at the foot of the bed • Fluffy",
      verdict: {
        solved: false,
        adjective: "Stared",
        message:
          "You tuck the teddy bear at the end of your sleeping bag as a guard. The ghost turns it around to stare at you. All night.",
        sharable: "Something stared at you all night, and it wasn't the ghost.",
      },
    },
    {
      alias: "warm-bed",
      name: "Warm Bed",
      traits: "Toasty inside • The warmest spot in the house",
      verdict: {
        solved: true,
        adjective: "Toasty",
        message:
          "TOASTY ESCAPE! You warm the sleeping bag with the hair dryer. The ghost, who has been cold for two hundred years, curls up at the foot of it and falls fast asleep. So do you.",
        sharable: "You slept like a baby in a haunted house.",
      },
    },
    {
      alias: "snack-pieces",
      name: "Snack Pieces",
      traits: "Sweet treats as game pieces • Very tempting",
      verdict: {
        solved: true,
        adjective: "Friendly",
        message:
          "FRIENDLY ESCAPE! You use marshmallows as game pieces and invite the ghost to play. It hasn't had a game night in two hundred years. You play until sunrise, and it lets you win.",
        sharable: "You made a friend in the spookiest house in town.",
      },
    },
    {
      alias: "sticky-teddy",
      name: "Sticky Teddy",
      traits: "Stuffed with treats • Smells sweet",
      verdict: {
        solved: false,
        adjective: "Puzzled",
        message:
          "You hide marshmallows inside the teddy bear. The ghost finds them and is very confused about where they came from.",
        sharable: "The ghost was confused, and you were still scared.",
      },
    },
    {
      alias: "toasty-treats",
      name: "Toasty Treats",
      traits: "Warm and gooey • Smell amazing",
      verdict: {
        solved: false,
        adjective: "Jealous",
        message:
          "You toast marshmallows with the hair dryer. They smell amazing. The ghost can't eat them and gets even grumpier.",
        sharable: "You made the ghost jealous, which made it grumpier.",
      },
    },
    {
      alias: "teddy-turn",
      name: "Teddy's Turn",
      traits: "Playing with a stuffed friend • Lonely",
      verdict: {
        solved: false,
        adjective: "Left-Out",
        message:
          "You play the board game with your teddy bear. The ghost watches, feels left out, and flips the board.",
        sharable: "The ghost felt left out and flipped the table.",
      },
    },
    {
      alias: "flying-pieces",
      name: "Flying Pieces",
      traits: "Pieces blown everywhere • Chaos",
      verdict: {
        solved: false,
        adjective: "Windy",
        message:
          "You blow the board game pieces across the room with the hair dryer. The ghost thinks you're cheating.",
        sharable: "Accused of cheating by a ghost.",
      },
    },
    {
      alias: "fluffy-teddy",
      name: "Fluffy Teddy",
      traits: "Blow-dried to the max • The fluffiest ever",
      verdict: {
        solved: false,
        adjective: "Robbed",
        message:
          "You fluff up the teddy bear with the hair dryer. It's the fluffiest bear ever. The ghost steals it.",
        sharable: "The ghost stole your favorite thing in the house.",
      },
    },
    {
      alias: "slumber-party",
      name: "Slumber Party",
      traits: "Beds, snacks and a board game • A real party",
      verdict: {
        solved: true,
        adjective: "Fun",
        message:
          "FUN ESCAPE! Sleeping bag, snacks and a board game: you throw a real slumber party and invite the ghost. It laughs so hard it turns pink. By morning, it's your best friend.",
        sharable: "You threw the best sleepover the house has ever seen.",
      },
    },
    {
      alias: "teddy-picnic",
      name: "Teddy Picnic",
      traits: "A picnic in bed for a stuffed friend • Sweet",
      verdict: {
        solved: false,
        adjective: "Swindled",
        message:
          "You set up a picnic for your teddy bear in your sleeping bag. The ghost eats nothing, but it steals the bear.",
        sharable: "Robbed by a ghost, in your own pajamas.",
      },
    },
    {
      alias: "campfire-night",
      name: "Campfire Night",
      traits: "A warm bed and toasted treats • Like camping",
      verdict: {
        solved: true,
        adjective: "Snug",
        message:
          "SNUG ESCAPE! You warm the sleeping bag and toast marshmallows. The cold old ghost cuddles up for the heat and the smell. You both drift off until sunrise.",
        sharable: "Snug as a bug, next to a ghost.",
      },
    },
    {
      alias: "blanket-fort",
      name: "Blanket Fort",
      traits: "A fort with a fluffy guard • Not ghost-proof",
      verdict: {
        solved: false,
        adjective: "Exposed",
        message:
          "You build a fort out of the sleeping bag and the board game box, with your teddy bear on guard. The ghost walks straight through the wall.",
        sharable: "Your fort was no match for a ghost.",
      },
    },
    {
      alias: "lost-pieces",
      name: "Lost Pieces",
      traits: "Pieces blown into a sleeping bag • Gone forever",
      verdict: {
        solved: false,
        adjective: "Scattered",
        message:
          "You blow the board game pieces into your sleeping bag with the hair dryer. Now they're all lost, and the ghost thinks it's hilarious.",
        sharable: "You lost everything, and the ghost laughed at you.",
      },
    },
    {
      alias: "ghost-bedtime",
      name: "Ghost Bedtime",
      traits: "A warm bed and a fluffy friend • Very snuggly",
      verdict: {
        solved: true,
        adjective: "Snuggly",
        message:
          "SNUGGLY ESCAPE! You warm up the sleeping bag and the teddy bear and give them both to the shivering ghost. It's asleep in seconds, snoring softly in the corner.",
        sharable: "The ghost is snoring, and you're safe.",
      },
    },
    {
      alias: "teddy-tournament",
      name: "Teddy Tournament",
      traits: "A sweet tournament for two • Teddy wins",
      verdict: {
        solved: false,
        adjective: "Beaten",
        message:
          "You hold a marshmallow tournament against your teddy bear. Teddy wins. The ghost is a sore loser about it.",
        sharable: "Beaten fair and square, and it still went badly.",
      },
    },
    {
      alias: "toasty-game-night",
      name: "Toasty Game Night",
      traits: "Toasted pieces on a warm board • A treat",
      verdict: {
        solved: true,
        adjective: "Sweet",
        message:
          "SWEET ESCAPE! You toast marshmallows for game pieces and blow the dust off the board. The ghost hasn't had a warm, sweet game night in centuries. It cries happy ghost tears and lets you stay.",
        sharable: "You made a ghost cry happy tears.",
      },
    },
    {
      alias: "toasted-teddy",
      name: "Toasted Teddy",
      traits: "Warm, sticky and sweet • Melty",
      verdict: {
        solved: false,
        adjective: "Melted",
        message:
          "You toast marshmallows right next to the teddy bear. Now the bear is warm and sticky, and the ghost wants nothing to do with either of you.",
        sharable: "Ignored by a ghost, which is somehow worse.",
      },
    },
    {
      alias: "spinning-bear",
      name: "Spinning Bear",
      traits: "A blown-around stuffed friend • Out of control",
      verdict: {
        solved: false,
        adjective: "Reckless",
        message:
          "You blow the teddy bear around the board like a game piece. It flies into the fireplace. The ghost gasps.",
        sharable: "Even the ghost gasped at that.",
      },
    },
    {
      alias: "best-sleepover",
      name: "Best Sleepover Ever",
      traits: "Warm beds, toasted treats and a board game • Perfect",
      verdict: {
        solved: true,
        adjective: "Best",
        message:
          "BEST ESCAPE! A warm sleeping bag, toasted marshmallows and a board game. The ghost has the best night of its afterlife and wakes you at sunrise with breakfast. Your friends can't believe you made it.",
        sharable: "You made it to morning and won the dare.",
      },
    },
    {
      alias: "slumber-party-deluxe",
      name: "Slumber Party Deluxe",
      traits: "The full sleepover, with a fluffy guest • Cuddly",
      verdict: {
        solved: true,
        adjective: "Cuddly",
        message:
          "CUDDLY ESCAPE! You set up the whole slumber party, teddy bear included. The ghost hugs the bear and falls asleep halfway through the board game. You sleep soundly until morning.",
        sharable: "Everyone fell asleep happy, even the ghost.",
      },
    },
    {
      alias: "tuck-in-night",
      name: "Tuck-In Night",
      traits: "A warm bed, treats and a fluffy friend • Dreamy",
      verdict: {
        solved: true,
        adjective: "Dreamy",
        message:
          "DREAMY ESCAPE! A warm sleeping bag, toasty marshmallows and a fluffy teddy bear: you tuck in the ghost like a little kid. It whispers thank you and floats off to bed. You sleep until noon.",
        sharable: "You slept until noon in a haunted house.",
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
        "You wave your lump of junk at the ghost. It floats right through it and keeps glaring at you.",
      sharable: "Even the ghost thought that was pointless.",
    },
  },
};
