const SCENARIO = {
  title: "Bear Surprise",
  emoji: "🐻",
  description:
    "You are camping alone, and a <strong>huge bear</strong> is sniffing around outside your tent. Your car is just across the clearing, but the bear is standing in the way. Now it has found your zipper. Combine your items and get to your car!",

  initialItems: [
    "marshmallows",
    "flashlight",
    "sleeping-bag",
    "cooking-pot",
    "bug-spray",
  ],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items (10)
    "bug-spray|cooking-pot": "stink-pot",
    "bug-spray|flashlight": "foggy-flashlight",
    "bug-spray|marshmallows": "minty-marshmallows",
    "bug-spray|sleeping-bag": "stinky-sleeping-bag",
    "cooking-pot|flashlight": "disco-pot",
    "cooking-pot|marshmallows": "marshmallow-goo",
    "cooking-pot|sleeping-bag": "turtle-suit",
    "flashlight|marshmallows": "glowing-marshmallow",
    "flashlight|sleeping-bag": "glow-worm",
    "marshmallows|sleeping-bag": "bear-bed",

    // Three items
    "bug-spray|marshmallow-goo": "minty-goo-bomb",
    "marshmallows|stink-pot": "minty-goo-bomb",
    "cooking-pot|minty-marshmallows": "minty-goo-bomb",
    "cooking-pot|glow-worm": "bigger-bear",
    "disco-pot|sleeping-bag": "disco-tent",
    "flashlight|turtle-suit": "turtle-lamp",
    "bear-bed|flashlight": "night-light-bed",
    "glowing-marshmallow|sleeping-bag": "night-light-bed",
    "glow-worm|marshmallows": "giant-smore",
    "bear-bed|cooking-pot": "breakfast-in-bed",
    "marshmallow-goo|sleeping-bag": "sticky-bear-trap",
    "marshmallows|turtle-suit": "marshmallow-turtle",
    "bear-bed|bug-spray": "grumpy-bear-bed",
    "minty-marshmallows|sleeping-bag": "minty-pillow",
    "marshmallows|stinky-sleeping-bag": "minty-pillow",
    "flashlight|marshmallow-goo": "glowing-goo",
    "cooking-pot|glowing-marshmallow": "glowing-goo",
    "disco-pot|marshmallows": "disco-snack-bar",
    "foggy-flashlight|marshmallows": "marshmallow-ghost",
    "bug-spray|glowing-marshmallow": "marshmallow-ghost",
    "flashlight|minty-marshmallows": "minty-launcher",
    "foggy-flashlight|sleeping-bag": "sleeping-bag-ghost",
    "bug-spray|glow-worm": "toxic-slug",
    "flashlight|stinky-sleeping-bag": "toxic-slug",
    "bug-spray|disco-pot": "fog-disco",
    "cooking-pot|foggy-flashlight": "witchs-cauldron",
    "flashlight|stink-pot": "witchs-cauldron",
    "sleeping-bag|stink-pot": "stink-tent",
    "bug-spray|turtle-suit": "stinky-turtle",
    "cooking-pot|stinky-sleeping-bag": "stinky-turtle",

    // Four items
    "bigger-bear|marshmallows": "bear-date",
    "minty-goo-bomb|sleeping-bag": "goo-slingshot",
    "glowing-goo|sleeping-bag": "the-blob",
    "glow-worm|marshmallow-goo": "the-blob",
    "flashlight|sticky-bear-trap": "the-blob",
    "disco-snack-bar|sleeping-bag": "bear-party",
    "disco-tent|marshmallows": "bear-party",
    "bear-bed|disco-pot": "bear-party",
    "fog-disco|marshmallows": "bear-party",
    "breakfast-in-bed|flashlight": "bear-hotel",
    "cooking-pot|night-light-bed": "bear-hotel",
    "sleeping-bag|witchs-cauldron": "camp-witch",
    "cooking-pot|sleeping-bag-ghost": "camp-witch",

    // All five items
    "bear-hotel|bug-spray": "bear-spa",
    "bear-bed|witchs-cauldron": "bear-spa",
    "bug-spray|the-blob": "swamp-monster",
    "glow-worm|minty-goo-bomb": "swamp-monster",
    "marshmallow-goo|toxic-slug": "swamp-monster",
  },

  items: [
    // --- Starting items (5) ---
    {
      alias: "marshmallows",
      name: "Marshmallows",
      traits: "Soft • Sweet",
      verdict: {
        solved: false,
        adjective: "Brave",
        message: "You offer the bear a marshmallow. It eats the marshmallow, then the bag, then licks its lips and looks at you like you're the next course.",
        sharable: "You and the bear had very different plans for dinner.",
      },
    },
    {
      alias: "flashlight",
      name: "Flashlight",
      traits: "Bright • Handy",
      verdict: {
        solved: false,
        adjective: "Wobbly",
        message: "You shine the flashlight at the bear. Now it can see the zipper much better. It nods thanks.",
        sharable: "You were no help to anyone, except the bear.",
      },
    },
    {
      alias: "sleeping-bag",
      name: "Sleeping Bag",
      traits: "Warm • Stretchy",
      verdict: {
        solved: false,
        adjective: "Brief",
        message: "You hide in your sleeping bag and hold very still. To the bear, you are a burrito.",
        sharable: "Nature called, and you did not pick up.",
      },
    },
    {
      alias: "cooking-pot",
      name: "Cooking Pot",
      traits: "Metal • Loud",
      verdict: {
        solved: false,
        adjective: "Bold",
        message: "You bang on the cooking pot. The bear hears a dinner bell and sits down politely to wait for dinner.",
        sharable: "The bear would like to thank you for the invitation.",
      },
    },
    {
      alias: "bug-spray",
      name: "Bug Spray",
      traits: "Minty • Strong smell",
      verdict: {
        solved: false,
        adjective: "Dramatic",
        message: "You spray yourself from head to toe. Not one mosquito bothers you while the bear does.",
        sharable: "Next time, just book a hotel.",
      },
    },

    // --- Two items (10) ---
    {
      alias: "stink-pot",
      name: "Stink Pot",
      traits: "Smelly • Sloshing",
      verdict: {
        solved: false,
        adjective: "Honest",
        message: "You push the stink pot out of the tent. The bear wrinkles its nose, kicks the pot over, and comes in the other side.",
        sharable: "You made camping even worse, which takes talent.",
      },
    },
    {
      alias: "foggy-flashlight",
      name: "Foggy Flashlight",
      traits: "Misty • Spooky",
      verdict: {
        solved: false,
        adjective: "Confident",
        message: "You light up a cloud of mist and run for the car. You can't see a thing, and you hug the bear by mistake.",
        sharable: "You ran bravely in exactly the wrong direction.",
      },
    },
    {
      alias: "minty-marshmallows",
      name: "Minty Marshmallows",
      traits: "Sweet • Awful",
      verdict: {
        solved: false,
        adjective: "Chaotic",
        message: "The bear eats one, gags, and wipes its tongue on your tent. Now it's hungry and offended.",
        sharable: "You got one star from a bear.",
      },
    },
    {
      alias: "stinky-sleeping-bag",
      name: "Stinky Sleeping Bag",
      traits: "Warm • Eye-watering",
      verdict: {
        solved: false,
        adjective: "Spectacular",
        message: "You hide inside the stinky sleeping bag. The bear won't come near it, but after ten seconds you can't stay in it either.",
        sharable: "You were your own worst enemy, and there was a bear.",
      },
    },
    {
      alias: "disco-pot",
      name: "Disco Pot",
      traits: "Shiny • Dazzling",
      verdict: {
        solved: false,
        adjective: "Painful",
        message: "Spots of light spin around the trees. The bear stops to watch, then comes into the tent to find the dance floor.",
        sharable: "You really know how to draw a crowd.",
      },
    },
    {
      alias: "marshmallow-goo",
      name: "Marshmallow Goo",
      traits: "Sticky • Stretchy",
      verdict: {
        solved: false,
        adjective: "Legendary",
        message: "You pour goo across the doorway to stop the bear. It licks the doorway clean and keeps licking until it reaches you.",
        sharable: "The bear says you have a lovely home.",
      },
    },
    {
      alias: "turtle-suit",
      name: "Turtle Suit",
      traits: "Padded • Slow",
      verdict: {
        solved: false,
        adjective: "Creative",
        message: "With the bag on your back and the pot on your head, you crawl for the car. The bear flips you over, and you can't get up.",
        sharable: "Slow and steady did not win this race.",
      },
    },
    {
      alias: "glowing-marshmallow",
      name: "Glowing Marshmallow",
      traits: "Cute • Bright",
      verdict: {
        solved: false,
        adjective: "Earnest",
        message: "You hold out a tiny glowing marshmallow. The bear is enchanted. It eats the light, and now you're alone in the dark with a glowing bear.",
        sharable: "At least the bear had a magical evening.",
      },
    },
    {
      alias: "glow-worm",
      name: "Glow Worm",
      traits: "Wiggly • Glowing",
      verdict: {
        solved: false,
        adjective: "Humbling",
        message: "You zip yourself in with the light on and wiggle toward the car. The bear has never seen such a big worm, and it loves worms.",
        sharable: "You were the most beautiful snack in the forest.",
      },
    },
    {
      alias: "bear-bed",
      name: "Bear Bed",
      traits: "Cozy • Full of snacks",
      verdict: {
        solved: true,
        adjective: "Friendly",
        message: "FRIENDLY ESCAPE! The bear climbs into your sleeping bag, eats every marshmallow, and starts to snore. You tiptoe to your car in your socks.",
        sharable: "You and the bear parted as friends.",
      },
    },

    // --- Three items ---
    {
      alias: "minty-goo-bomb",
      name: "Minty Goo Bomb",
      traits: "Sticky • Terrible smell",
      verdict: {
        solved: true,
        adjective: "Best",
        message: "BEST ESCAPE! You throw the pot, and minty goo goes everywhere. The bear takes one sniff and runs for the hills. You stroll to your car like a champion.",
        sharable: "The forest has a new boss, and it's you.",
      },
    },
    {
      alias: "bigger-bear",
      name: "Bigger Bear",
      traits: "Huge • Growly",
      verdict: {
        solved: true,
        adjective: "Weird",
        message: "WEIRD ESCAPE! The light throws your giant shadow on the trees while you growl into the pot. The bear sees a much bigger bear, says sorry in bear, and backs away from your car.",
        sharable: "The bear picked the wrong tent tonight.",
      },
    },
    {
      alias: "disco-tent",
      name: "Disco Tent",
      traits: "Sparkly • Crowded",
      verdict: {
        solved: false,
        adjective: "Heroic",
        message: "Your tent becomes the best club in the woods. The bear steps inside, blocks the only door, and will not stop dancing.",
        sharable: "You had a great night, right up until the end.",
      },
    },
    {
      alias: "turtle-lamp",
      name: "Turtle Lamp",
      traits: "Bright • Wobbly",
      verdict: {
        solved: false,
        adjective: "Embarrassing",
        message: "You crawl out with a light on your pot hat. The bear follows close behind you, happy to have someone lighting the way.",
        sharable: "You are a natural leader, unfortunately.",
      },
    },
    {
      alias: "night-light-bed",
      name: "Night-Light Bed",
      traits: "Cozy • Softly glowing",
      verdict: {
        solved: false,
        adjective: "Unfortunate",
        message: "The bear snuggles in under the soft light. Then it pats the ground and waits for a bedtime story. You are on chapter nine, and it's wide awake.",
        sharable: "You are still out there, and the bear has opinions.",
      },
    },
    {
      alias: "giant-smore",
      name: "Giant S'more",
      traits: "Warm • Squishy",
      verdict: {
        solved: false,
        adjective: "Sincere",
        message: "You are now wrapped up, glowing and covered in marshmallow. The bear wipes away a happy tear.",
        sharable: "The bear will be talking about you for years.",
      },
    },
    {
      alias: "breakfast-in-bed",
      name: "Breakfast in Bed",
      traits: "Warm • Fancy",
      verdict: {
        solved: false,
        adjective: "Tragic",
        message: "The bear sits up in bed and enjoys a hot pot of marshmallows. It loves the service, so it won't let you leave.",
        sharable: "You got a new job, and you can't quit.",
      },
    },
    {
      alias: "sticky-bear-trap",
      name: "Sticky Bear Trap",
      traits: "Gooey • Clingy",
      verdict: {
        solved: true,
        adjective: "Clever",
        message: "CLEVER ESCAPE! The bear steps into the gooey sleeping bag and can't get it off. It hops away like it's in a sack race, and you walk to your car.",
        sharable: "You're smarter than the average camper.",
      },
    },
    {
      alias: "marshmallow-turtle",
      name: "Marshmallow Turtle",
      traits: "Soft shell • Tasty",
      verdict: {
        solved: false,
        adjective: "Doomed",
        message: "You fill your shell with marshmallows for extra padding. The bear cracks you open like a piñata.",
        sharable: "It was the bear's birthday, and you were the party.",
      },
    },
    {
      alias: "grumpy-bear-bed",
      name: "Grumpy Bear Bed",
      traits: "Cozy • Smelly",
      verdict: {
        solved: false,
        adjective: "Ambitious",
        message: "The bear lies down, takes a deep breath, and sits straight back up. Nobody has ever made a bear this grumpy.",
        sharable: "You had one job, and the bear is furious.",
      },
    },
    {
      alias: "minty-pillow",
      name: "Minty Pillow",
      traits: "Fluffy • Fresh",
      verdict: {
        solved: false,
        adjective: "Baffling",
        message: "You hit the bear with the minty pillow. It thinks this is a pillow fight, and it's very good at pillow fights.",
        sharable: "The bear had fun, and that's what matters.",
      },
    },
    {
      alias: "glowing-goo",
      name: "Glowing Goo",
      traits: "Sticky • Bright",
      verdict: {
        solved: false,
        adjective: "Epic",
        message: "The goo lights up the whole clearing. The bear sticks its face in, and now a glowing face is coming toward you.",
        sharable: "Somehow, you made the bear scarier.",
      },
    },
    {
      alias: "disco-snack-bar",
      name: "Disco Snack Bar",
      traits: "Sparkly • Open late",
      verdict: {
        solved: false,
        adjective: "Valiant",
        message: "You serve marshmallows under the spinning lights. The bear tells its friends. Now there are four bears.",
        sharable: "You started the night with one bear.",
      },
    },
    {
      alias: "marshmallow-ghost",
      name: "Marshmallow Ghost",
      traits: "Tiny • Spooky",
      verdict: {
        solved: false,
        adjective: "Messy",
        message: "A tiny white face floats in the mist. The bear gasps. Then the wind blows, and the bear smells dessert.",
        sharable: "You scared the bear for almost two seconds.",
      },
    },
    {
      alias: "minty-launcher",
      name: "Minty Launcher",
      traits: "Fast • Fresh",
      verdict: {
        solved: false,
        adjective: "Questionable",
        message: "You empty out the flashlight and fire minty marshmallows through it. The bear catches every one in its mouth and spits them back.",
        sharable: "You lost a fight that you started.",
      },
    },
    {
      alias: "sleeping-bag-ghost",
      name: "Sleeping Bag Ghost",
      traits: "Pale • Floaty",
      verdict: {
        solved: true,
        adjective: "Spooky",
        message: "SPOOKY ESCAPE! You rise out of the glowing mist with the sleeping bag over your head and moan. The bear screams, climbs a tree, and stays there while you float to your car.",
        sharable: "The bear will never go camping again.",
      },
    },
    {
      alias: "toxic-slug",
      name: "Toxic Slug",
      traits: "Glowing • Reeking",
      verdict: {
        solved: false,
        adjective: "Clumsy",
        message: "You wriggle out, glowing and stinking. The bear backs away, but a park ranger puts a bucket over you and calls for help.",
        sharable: "You survived the bear and became the bigger problem.",
      },
    },
    {
      alias: "fog-disco",
      name: "Fog Disco",
      traits: "Misty • Groovy",
      verdict: {
        solved: false,
        adjective: "Total",
        message: "Lights spin through the mist, and the bear starts to sway. It takes your hand. You don't know how to say no.",
        sharable: "You made memories tonight, and none of them are good.",
      },
    },
    {
      alias: "witchs-cauldron",
      name: "Witch's Cauldron",
      traits: "Glowing • Misty",
      verdict: {
        solved: false,
        adjective: "Impressive",
        message: "Green mist pours out of your glowing pot. The bear creeps closer, dips in a paw, and adds a little salt.",
        sharable: "The bear had some notes for you.",
      },
    },
    {
      alias: "stink-tent",
      name: "Stink Tent",
      traits: "Sealed • Smelly",
      verdict: {
        solved: false,
        adjective: "Awkward",
        message: "You block the tent door with the sleeping bag to keep the bear out. Sadly, the stink pot is in here with you. You run outside and into the bear.",
        sharable: "You were perfectly safe, and you ruined it.",
      },
    },
    {
      alias: "stinky-turtle",
      name: "Stinky Turtle",
      traits: "Armored • Smelly",
      verdict: {
        solved: true,
        adjective: "Gross",
        message: "GROSS ESCAPE! You crawl across the clearing in your stinky shell. The bear leans in for a bite, gags, and holds the car door open for you.",
        sharable: "You made it home, but your dignity is still out there.",
      },
    },

    // --- Four items ---
    {
      alias: "bear-date",
      name: "Bear Date",
      traits: "Romantic • Awkward",
      verdict: {
        solved: true,
        adjective: "Romantic",
        message: "ROMANTIC ESCAPE! Your giant bear shadow offers marshmallows, and the bear falls in love. While it picks you some flowers, you drive away. You do feel bad about it.",
        sharable: "You got away, but you should feel a little bad about it.",
      },
    },
    {
      alias: "goo-slingshot",
      name: "Goo Slingshot",
      traits: "Stretchy • Powerful",
      verdict: {
        solved: true,
        adjective: "Spectacular",
        message: "EXPLOSIVE ESCAPE! You stretch the sleeping bag between two trees and fire the minty goo bomb. It knocks the bear into the lake, and you drive home with the windows down.",
        sharable: "You went a little too far, and it was amazing.",
      },
    },
    {
      alias: "the-blob",
      name: "The Blob",
      traits: "Glowing • Unstoppable",
      verdict: {
        solved: true,
        adjective: "Wild",
        message: "MONSTER ESCAPE! You ooze across the clearing in a bag of glowing goo. The bear has seen this movie, and it knows how it ends. It runs, and you stick to your car seat forever.",
        sharable: "You won, but please never do that again.",
      },
    },
    {
      alias: "bear-party",
      name: "Bear Party",
      traits: "Loud • Full of bears",
      verdict: {
        solved: true,
        adjective: "Unserious",
        message: "UNSERIOUS ESCAPE! The lights spin, the snacks come out, and every bear in the forest shows up. The party is so good that nobody sees you leave.",
        sharable: "You left without saying goodbye to anyone.",
      },
    },
    {
      alias: "bear-hotel",
      name: "Bear Hotel",
      traits: "Comfy • Five stars",
      verdict: {
        solved: true,
        adjective: "Five-Star",
        message: "FIVE-STAR ESCAPE! The bear gets a warm bed, a night-light and room service. It hangs up a \"do not disturb\" sign, and you check out early.",
        sharable: "You handled that bear like a professional.",
      },
    },
    {
      alias: "camp-witch",
      name: "Camp Witch",
      traits: "Hooded • Cackling",
      verdict: {
        solved: true,
        adjective: "Magical",
        message: "MAGICAL ESCAPE! You stand over the misty, glowing pot in a sleeping bag cloak and cackle. The bear doesn't want to be a frog, so it bows and lets you pass.",
        sharable: "The bear still has no idea what just happened.",
      },
    },

    // --- All five items ---
    {
      alias: "bear-spa",
      name: "Bear Spa",
      traits: "Steamy • Relaxing",
      verdict: {
        solved: true,
        adjective: "Legendary",
        message: "LEGENDARY ESCAPE! The bear gets a minty foot bath, soft lights, sweet treats and a nap. It's so relaxed that it hands you your own car keys.",
        sharable: "They will tell stories about you around campfires.",
      },
    },
    {
      alias: "swamp-monster",
      name: "Swamp Monster",
      traits: "Glowing • Dripping • Reeking",
      verdict: {
        solved: false,
        adjective: "Classic",
        message: "You are glowing, gooey and horribly smelly. The bear faints. Sadly, you are so slippery that you can't open your car door.",
        sharable: "You beat the bear and still lost, which is impressive.",
      },
    },
  ],

  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "Lumpy • Pointless",
    verdict: {
      solved: false,
      adjective: "Pointless",
      message: "You hold up your junk and shout. The bear looks at it, looks at you, and gently puts it in the trash before carrying on.",
      sharable: "Even the bear expected more from you.",
    },
  },
};
