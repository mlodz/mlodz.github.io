/**
 * Escapable scenario "bee-car". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=bee-car
 */
const SCENARIO = {
  emoji: "🐝",
  description:
    "You're in the back seat on the way to Grandma's birthday party when a <strong>swarm of bees</strong> flies in! The car is on the highway, the windows only open a crack, and the <strong>bees</strong> are buzzing toward you. Combine your items and get those bees out!",

  initialItems: ["flowers", "cake", "balloon", "comic", "air-freshener"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "cake|flowers": "bee-buffet",
    "balloon|flowers": "flower-balloon",
    "comic|flowers": "flower-tube",
    "air-freshener|flowers": "mixed-bouquet",
    "balloon|cake": "frosting-balloon",
    "cake|comic": "cake-swatter",
    "air-freshener|cake": "pine-cake",
    "balloon|comic": "balloon-bat",
    "air-freshener|balloon": "pine-balloon",
    "air-freshener|comic": "scent-fan",

    // Bunch of Flowers, Birthday Cake and Comic Book: Bee Trail (any order)
    "cake|flower-tube": "bee-trail",
    "bee-buffet|comic": "bee-trail",
    "cake-swatter|flowers": "bee-trail",

    // Bunch of Flowers, Party Balloon and Comic Book: Flower Parade (any order)
    "balloon|flower-tube": "flower-parade",
    "comic|flower-balloon": "flower-parade",
    "balloon-bat|flowers": "flower-parade",

    // Bunch of Flowers, Comic Book and Air Freshener: Bee Door (any order)
    "air-freshener|flower-tube": "bee-door",
    "comic|mixed-bouquet": "forest-tube",
    "flowers|scent-fan": "forest-tube",

    // Bunch of Flowers, Birthday Cake and Party Balloon: Party Bouquet (any order)
    "balloon|bee-buffet": "party-bouquet",
    "cake|flower-balloon": "party-bouquet",
    "flowers|frosting-balloon": "party-bouquet",

    // Birthday Cake, Party Balloon and Comic Book: Frosting Splatter (any order)
    "balloon|cake-swatter": "frosting-splatter",
    "balloon-bat|cake": "frosting-splatter",
    "comic|frosting-balloon": "frosting-splatter",

    // Bunch of Flowers, Birthday Cake and Air Freshener: Bee Spa (any order)
    "air-freshener|bee-buffet": "bee-spa",
    "cake|mixed-bouquet": "bee-spa",
    "flowers|pine-cake": "bee-spa",

    // Bunch of Flowers, Party Balloon and Air Freshener: Garden Balloon (any order)
    "air-freshener|flower-balloon": "garden-balloon",
    "balloon|mixed-bouquet": "garden-balloon",
    "flowers|pine-balloon": "garden-balloon",

    // Birthday Cake, Comic Book and Air Freshener: Pine Frosting (any order)
    "air-freshener|cake-swatter": "pine-frosting",
    "cake|scent-fan": "pine-frosting",
    "comic|pine-cake": "pine-frosting",

    // Birthday Cake, Party Balloon and Air Freshener: Ceiling Cake (any order)
    "air-freshener|frosting-balloon": "ceiling-cake",
    "balloon|pine-cake": "ceiling-cake",
    "cake|pine-balloon": "ceiling-cake",

    // Party Balloon, Comic Book and Air Freshener: Pine Bat (any order)
    "air-freshener|balloon-bat": "pine-bat",
    "balloon|scent-fan": "pine-bat",
    "comic|pine-balloon": "pine-bat",

    // Bunch of Flowers, Birthday Cake, Comic Book and Air Freshener: Bee Exit Plan (any order)
    "air-freshener|bee-trail": "bee-exit-plan",
    "bee-door|cake": "bee-exit-plan",
    "bee-spa|comic": "bee-exit-plan",
    "flowers|pine-frosting": "bee-exit-plan",
    "flower-tube|pine-cake": "bee-exit-plan",
    "bee-buffet|scent-fan": "bee-exit-plan",
    "cake-swatter|mixed-bouquet": "bee-exit-plan",

    // Bunch of Flowers, Birthday Cake, Party Balloon and Comic Book: Party Float (any order)
    "balloon|bee-trail": "party-float",
    "cake|flower-parade": "party-float",
    "comic|party-bouquet": "party-float",
    "flowers|frosting-splatter": "party-float",
    "flower-tube|frosting-balloon": "party-float",
    "balloon-bat|bee-buffet": "party-float",
    "cake-swatter|flower-balloon": "party-float",

    // Bunch of Flowers, Party Balloon, Comic Book and Air Freshener: Forest Express (any order)
    "air-freshener|flower-parade": "forest-express",
    "balloon|bee-door": "forest-express",
    "comic|garden-balloon": "forest-express",
    "flowers|pine-bat": "forest-express",
    "flower-tube|pine-balloon": "forest-express",
    "flower-balloon|scent-fan": "forest-express",
    "balloon-bat|mixed-bouquet": "forest-express",
  },

  items: [
    // --- Starting items ---
    {
      alias: "flowers",
      name: "Bunch of Flowers",
      traits: "For Grandma • Smells sweet",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Popular",
        message:
          "You hold up the flowers. Every bee in the car lands on them, and on your hand, and on your face.",
        sharable: "You became the most popular thing in the car, sadly.",
      },
    },
    {
      alias: "cake",
      name: "Birthday Cake",
      traits: "Chocolate • Lots of frosting",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Sticky",
        message:
          "You open the cake box to check on it. The bees dive in face first. Grandma's cake is now a beehive.",
        sharable: "Grandma's party is off to a terrible start.",
      },
    },
    {
      alias: "balloon",
      name: "Party Balloon",
      traits: "Bright red • Full of air",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Popped",
        message:
          "You swat at the bees with the balloon. A bee lands on it. POP! Everyone screams, including the driver.",
        sharable: "Everyone screamed, including the driver.",
      },
    },
    {
      alias: "comic",
      name: "Comic Book",
      traits: "Rolled up • Your favorite",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Brave",
        message:
          "You swat at the bees with your rolled-up comic. You miss every single one and swat yourself twice.",
        sharable: "You lost a fight to something the size of a raisin.",
      },
    },
    {
      alias: "air-freshener",
      name: "Air Freshener",
      traits: "Pine scent • Very strong",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Fresh",
        message:
          "You wave the pine air freshener at the bees. They don't mind at all. The car now smells like a forest full of bees.",
        sharable: "The car is still full of angry buzzing, but you tried.",
      },
    },

    // --- Combined items ---
    {
      alias: "bee-buffet",
      name: "Bee Buffet",
      traits: "Sweets and blooms • Very inviting",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Generous",
        message:
          "You put the flowers on the cake. The bees throw a party right there on your lap.",
        sharable: "The buzzing guests had a better party than Grandma will.",
      },
    },
    {
      alias: "flower-balloon",
      name: "Flower Balloon",
      traits: "Blooms tied to a balloon • Bobs around",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Bonked",
        message:
          "You tie the flowers to the balloon. It bobs around the car with a cloud of bees following it, bonking everyone on the head.",
        sharable: "Everyone in the car got bonked, including the driver.",
      },
    },
    {
      alias: "flower-tube",
      name: "Flower Tube",
      traits: "Blooms in a paper tube • Fits through a crack",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Clever",
        message:
          "CLEVER ESCAPE! You roll the comic into a tube, stuff the flowers in the end and poke it out through the crack in the window. Every bee follows the sweet smell outside, and you snap the window shut.",
        sharable: "Not one buzz left in the car. Brilliant.",
      },
    },
    {
      alias: "mixed-bouquet",
      name: "Mixed Bouquet",
      traits: "Flowers that smell like pine • Confusing",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Confused",
        message:
          "You tuck the pine air freshener into the flowers. The bees can't decide if it's a forest or a garden, so they stay put to think about it.",
        sharable: "Even the bees were confused, and they stayed to think.",
      },
    },
    {
      alias: "frosting-balloon",
      name: "Frosting Balloon",
      traits: "A balloon covered in frosting • Sticky",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You smear frosting on the balloon, and the bees pile onto it. You squish it against the window crack, it pops, and the rush of wind sucks every bee outside.",
        sharable: "One loud surprise, and the problem blew away. Lucky!",
      },
    },
    {
      alias: "cake-swatter",
      name: "Cake Swatter",
      traits: "Covered in frosting • Swings wild",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Messy",
        message:
          "You swat at the bees with a frosting-covered comic. You don't hit a single bee, but you do hit the driver.",
        sharable: "The driver would like a word with you.",
      },
    },
    {
      alias: "pine-cake",
      name: "Pine Cake",
      traits: "Smells like a forest • Tastes worse",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Disgusting",
        message:
          "You stick the air freshener in the cake to hide the sweet smell. Now the cake smells like a pine tree, and the bees are still here.",
        sharable: "You ruined something for Grandma, and the bees stayed anyway.",
      },
    },
    {
      alias: "balloon-bat",
      name: "Balloon Bat",
      traits: "A balloon on a stick • Bops things",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Swingy",
        message:
          "You tie the balloon to the comic and swing it like a bat. It bops one bee. The bee gets mad and tells its friends.",
        sharable: "One bee got mad, and then all the bees got mad.",
      },
    },
    {
      alias: "pine-balloon",
      name: "Pine Balloon",
      traits: "A floating forest smell • Bobs around",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Bobbing",
        message:
          "You tie the air freshener to the balloon and let it float around the car. Everything smells like a forest. The bees love their new forest.",
        sharable: "The bees love their new home, and it's your car.",
      },
    },
    {
      alias: "scent-fan",
      name: "Scent Fan",
      traits: "Fans a strong smell • Very breezy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Breezy",
        message:
          "You fan pine scent at the bees with the comic. It blows them right back at you.",
        sharable: "You fanned the problem straight back at yourself.",
      },
    },
    {
      alias: "bee-trail",
      name: "Bee Trail",
      traits: "A sweet path to the window • Sticky",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Tasty",
        message:
          "TASTY ESCAPE! You spread a trail of frosting along the rolled comic and out through the crack, with the flowers waiting at the end outside. The bees follow it like a buffet line, right out of the car.",
        sharable: "The bees left happy, and so did you.",
      },
    },
    {
      alias: "flower-parade",
      name: "Flower Parade",
      traits: "A float on a stick • Goes in circles",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Dizzy",
        message:
          "You march the flower balloon around the car on the comic like a parade float. The bees follow it in circles. So does your head.",
        sharable: "You led a buzzing parade in circles for an hour.",
      },
    },
    {
      alias: "bee-door",
      name: "Bee Door",
      traits: "Flowers in a tube, pine at the near end • Two smells",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST ESCAPE! You poke the flower tube out through the crack, and every bee follows the sweet smell outside. Then you hang the pine freshener by the crack so they never want to come back in. You arrive at Grandma's party bee-free.",
        sharable: "You got them out and kept them out. Very smart.",
      },
    },
    {
      alias: "party-bouquet",
      name: "Party Bouquet",
      traits: "Cake, flowers and a balloon • A celebration",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Festive",
        message:
          "You hold up the cake, the flowers and the balloon like a party. The bees accept your invitation.",
        sharable: "The bees came to your party, and they brought friends.",
      },
    },
    {
      alias: "frosting-splatter",
      name: "Frosting Splatter",
      traits: "A frosted balloon and a bat • Messy",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Splattered",
        message:
          "You whack the frosted balloon with the comic. It pops and splatters frosting all over the car. The bees are thrilled.",
        sharable: "Everyone in the car needs a bath now. Everyone.",
      },
    },
    {
      alias: "bee-spa",
      name: "Bee Spa",
      traits: "Sweet treats and a forest smell • Relaxing",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Relaxing",
        message:
          "You set out the cake, the flowers and a pine scent on the back seat. It's a lovely spa day for the bees.",
        sharable: "The bees had a lovely spa day in your car.",
      },
    },
    {
      alias: "garden-balloon",
      name: "Garden Balloon",
      traits: "A floating forest garden • Very strange",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Puzzled",
        message:
          "You float the flower-and-pine balloon up to the window crack. The bees, puzzled by a flying forest garden, buzz around it in circles, then settle on the driver's head.",
        sharable: "The bees are confused, and so is the driver.",
      },
    },
    {
      alias: "pine-frosting",
      name: "Pine Frosting",
      traits: "Frosting that smells like trees • Nobody wants it",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Gross",
        message:
          "You spread pine-scented frosting on your comic. Nobody wants that, not even the bees, but they're not leaving either.",
        sharable: "Nobody wanted that, not even the bees.",
      },
    },
    {
      alias: "ceiling-cake",
      name: "Ceiling Cake",
      traits: "A sticky, scented balloon • Clings to the roof",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Stuck",
        message:
          "You float a frosted, pine-scented balloon. It sticks to the ceiling. So do the bees.",
        sharable: "Now the ceiling is buzzing too.",
      },
    },
    {
      alias: "pine-bat",
      name: "Pine Bat",
      traits: "A scented balloon on a stick • Swings wild",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Wild",
        message:
          "You swing a pine-scented balloon bat. The car smells great, the bees are dizzy, and you knock the driver's hat off.",
        sharable: "You knocked the driver's hat off and won nothing.",
      },
    },
    {
      alias: "bee-exit-plan",
      name: "Bee Exit Plan",
      traits: "A sweet trail and a strong pine smell • Very sticky",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Gooey",
        message:
          "You spread frosting along the comic to the crack and hang up the pine scent. The frosting drips all over the seats, and the bees follow it everywhere except out. By Grandma's, every seat is sticky and buzzing.",
        sharable: "You arrived at Grandma's party with uninvited guests.",
      },
    },
    {
      alias: "party-float",
      name: "Party Float",
      traits: "Cake, flowers and a balloon on a stick • A parade",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Crowded",
        message:
          "You push a party float of cake, flowers and a balloon up to the window crack. It's far too big to fit through, so it jams there, and the bees throw a party on it right next to your face.",
        sharable: "The bees' party was a big success, at your expense.",
      },
    },
    {
      alias: "forest-express",
      name: "Forest Express",
      traits: "A floating garden steered on a stick • Calm",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Snoozy",
        message:
          "You steer the pine-and-flower balloon up to the crack with the comic. The bees settle on it calmly and take a nap. They're very relaxed. They're still in the car.",
        sharable: "Everyone calmed down, and nobody left.",
      },
    },
    {
      alias: "forest-tube",
      name: "Forest Tube",
      traits: "Flowers and pine in a paper tube • Fits through a crack",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Snubbed",
        message:
          "You poke the tube out through the crack, but now the flowers smell like a pine forest. The bees sniff once, lose interest, and stay right where they are, buzzing at you.",
        sharable: "The bees turned down your invitation to leave.",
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
        "You wave the junk at the bees. They land on it, decide it isn't worth it, and come straight back to you.",
      sharable: "The bees took one look at your plan and buzzed louder.",
    },
  },
};
