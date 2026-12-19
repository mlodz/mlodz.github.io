/**
 * Escapable scenario "pajamas". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=pajamas
 */
const SCENARIO = {
  emoji: "🏡",
  description:
    "You stepped outside in your <strong>pajamas</strong> to grab the newspaper, and the door locked behind you! Your <strong>cinnamon rolls</strong> are about to burn, your dog is watching from the window, and the only open window is upstairs. Combine your items and get back inside!",

  initialItems: ["newspaper", "hose", "slipper", "dog-treats", "toothbrush"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "hose|newspaper": "soggy-newspaper",
    "dog-treats|newspaper": "treat-chute",
    "newspaper|slipper": "smoke-fan",
    "newspaper|toothbrush": "paper-poker",
    "hose|slipper": "slipper-anchor",
    "dog-treats|hose": "treat-sprayer",
    "hose|toothbrush": "hose-scrubber",
    "dog-treats|slipper": "treat-slipper",
    "slipper|toothbrush": "fuzzy-brush",
    "dog-treats|toothbrush": "minty-treats",

    // Hose, slipper and toothbrush: up to the open window (any order)
    "slipper-anchor|toothbrush": "grappling-hook",
    "fuzzy-brush|hose": "grappling-hook",
    "hose-scrubber|slipper": "grappling-hook",

    // Newspaper, treats and slipper: a game of fetch (any order)
    "newspaper|treat-slipper": "fetch-game",
    "slipper|treat-chute": "fetch-game",
    "dog-treats|smoke-fan": "fetch-game",

    // Newspaper, slipper and toothbrush: reach the handle (any order)
    "paper-poker|slipper": "handle-pusher",
    "fuzzy-brush|newspaper": "handle-pusher",
    "smoke-fan|toothbrush": "handle-pusher",

    // Treats, slipper and toothbrush (any order)
    "minty-treats|slipper": "bunny-spa",
    "dog-treats|fuzzy-brush": "bunny-spa",
    "toothbrush|treat-slipper": "bunny-spa",

    // Hose, newspaper and treats (any order)
    "newspaper|treat-sprayer": "mushy-treats",
    "dog-treats|soggy-newspaper": "mushy-treats",
    "hose|treat-chute": "mushy-treats",

    // Hose, newspaper and slipper (any order)
    "slipper|soggy-newspaper": "drippy-fan",
    "hose|smoke-fan": "drippy-fan",
    "newspaper|slipper-anchor": "drippy-fan",

    // Hose, treats and slipper (any order)
    "slipper|treat-sprayer": "treat-launcher",
    "hose|treat-slipper": "treat-launcher",
    "dog-treats|slipper-anchor": "treat-launcher",

    // Hose, treats and toothbrush (any order)
    "hose|minty-treats": "dog-wash",
    "toothbrush|treat-sprayer": "dog-wash",
    "dog-treats|hose-scrubber": "dog-wash",

    // Hose, newspaper and toothbrush (any order)
    "hose|paper-poker": "mush-stick",
    "soggy-newspaper|toothbrush": "mush-stick",
    "hose-scrubber|newspaper": "mush-stick",

    // Newspaper, treats and toothbrush (any order)
    "minty-treats|newspaper": "minty-delivery",
    "dog-treats|paper-poker": "minty-delivery",
    "toothbrush|treat-chute": "minty-delivery",

    // Newspaper, treats, slipper and toothbrush: the dog does everything (any order)
    "fetch-game|toothbrush": "doggy-butler",
    "dog-treats|handle-pusher": "doggy-butler",
    "bunny-spa|newspaper": "doggy-butler",
    "fuzzy-brush|treat-chute": "doggy-butler",

    // Hose, slipper, toothbrush and treats: up the wall with a helper (any order)
    "dog-treats|grappling-hook": "rooftop-rescue",
    "bunny-spa|hose": "rooftop-rescue",
    "hose-scrubber|treat-slipper": "rooftop-rescue",
    "minty-treats|slipper-anchor": "rooftop-rescue",
  },

  items: [
    // --- Starting items ---
    {
      alias: "newspaper",
      name: "Newspaper",
      traits: "Rolled up • Today's news",
      verdict: {
        solved: false,
        adjective: "Informed",
        message:
          "You read the newspaper on the doorstep while the smoke alarm starts beeping inside. At least you know the weather.",
        sharable: "You caught up on the news while your breakfast burned.",
      },
    },
    {
      alias: "hose",
      name: "Garden Hose",
      traits: "Very long • Still turned on",
      verdict: {
        solved: false,
        adjective: "Drenched",
        message:
          "You aim the hose at a fire that's inside the house. All you manage to do is soak yourself and your pajamas.",
        sharable: "Locked out, and somehow worse off than before.",
      },
    },
    {
      alias: "slipper",
      name: "Bunny Slipper",
      traits: "Fuzzy • Floppy ears",
      verdict: {
        solved: false,
        adjective: "Fluffy",
        message:
          "You throw the bunny slipper at the upstairs window. It bounces off and lands in the neighbor's birdbath.",
        sharable: "You lost a battle with your own house.",
      },
    },
    {
      alias: "dog-treats",
      name: "Dog Treats",
      traits: "Bacon flavor • In your pocket",
      verdict: {
        solved: false,
        adjective: "Tempting",
        message:
          "You wave the treats at the window. Your dog goes wild, barking and spinning in circles, but it can't reach the door.",
        sharable: "Your dog cheered you on, but it couldn't help.",
      },
    },
    {
      alias: "toothbrush",
      name: "Toothbrush",
      traits: "Still minty • In your other pocket",
      verdict: {
        solved: false,
        adjective: "Fresh",
        message:
          "You brush your teeth on the front step while you think of a plan. You don't think of one.",
        sharable: "Calm, collected, and still locked out.",
      },
    },

    // --- Combined items ---
    {
      alias: "soggy-newspaper",
      name: "Soggy Newspaper",
      traits: "Dripping • Falling apart",
      verdict: {
        solved: false,
        adjective: "Soggy",
        message:
          "You soak the newspaper. Now it's mush, and you have nothing to read while your rolls burn.",
        sharable: "Your morning fell apart, along with the news.",
      },
    },
    {
      alias: "treat-chute",
      name: "Treat Chute",
      traits: "A paper tube for the mail slot • Treats slide right in",
      verdict: {
        solved: true,
        adjective: "Pawsome",
        message:
          "PAWSOME ESCAPE! You roll the newspaper into a tube and slide treats through the mail slot. Your dog races to the door, jumps up for them, and lands right on the handle. The door pops open.",
        sharable: "Your dog saved the day, and it knows it.",
      },
    },
    {
      alias: "smoke-fan",
      name: "Smoke Fan",
      traits: "A newspaper fan with a slipper handle • Moves lots of air",
      verdict: {
        solved: true,
        adjective: "Shameful",
        message:
          "SHAMEFUL ESCAPE! You fan the smoke from the kitchen vent out toward the street. A neighbor calls the fire department. The firefighters let you back in while the whole street watches you in your pajamas.",
        sharable: "You got back inside, and the whole street got a show.",
      },
    },
    {
      alias: "paper-poker",
      name: "Paper Poker",
      traits: "Rolled paper on a stick • Floppy",
      verdict: {
        solved: false,
        adjective: "Floppy",
        message:
          "You poke the paper wand through the mail slot to reach the handle. It flops over sadly long before it gets there.",
        sharable: "Your plan flopped. Literally.",
      },
    },
    {
      alias: "slipper-anchor",
      name: "Slipper Anchor",
      traits: "A slipper tied to a hose • Throws far",
      verdict: {
        solved: false,
        adjective: "Close",
        message:
          "You tie the slipper to the hose and throw it up at the open window. It catches for a second, then slides right back down onto your head.",
        sharable: "Up, up, up, and then right back down on your head.",
      },
    },
    {
      alias: "treat-sprayer",
      name: "Treat Sprayer",
      traits: "Shoots treats with water • Messy",
      verdict: {
        solved: false,
        adjective: "Splattered",
        message:
          "You blast treats with the hose toward the window. They splatter against the glass. Your dog licks the inside of the window, very sadly.",
        sharable: "Your dog had a very confusing morning.",
      },
    },
    {
      alias: "hose-scrubber",
      name: "Hose Scrubber",
      traits: "Scrubs anything • Very wet",
      verdict: {
        solved: false,
        adjective: "Tidy",
        message:
          "You scrub the front step with the hose and the toothbrush. It's the cleanest step on the street. Inside, the smoke alarm starts to beep.",
        sharable: "The best-looking doorstep in town, and you're still on it.",
      },
    },
    {
      alias: "treat-slipper",
      name: "Treat Slipper",
      traits: "Stuffed with treats • Smells like bacon",
      verdict: {
        solved: false,
        adjective: "Teasing",
        message:
          "You toss the treat-stuffed slipper against the window. Your dog sees it, howls, and gets so excited that it knocks over a lamp.",
        sharable: "Your dog is very upset, and so is the lamp.",
      },
    },
    {
      alias: "fuzzy-brush",
      name: "Fuzzy Brush",
      traits: "A slipper on a stick • Very soft",
      verdict: {
        solved: false,
        adjective: "Gentle",
        message:
          "You knock on the door with the fuzzy brush. Nothing happens, very softly.",
        sharable: "You were very gentle about failing.",
      },
    },
    {
      alias: "minty-treats",
      name: "Minty Treats",
      traits: "Fresh breath for dogs • Smells like mint",
      verdict: {
        solved: false,
        adjective: "Betrayed",
        message:
          "You brush the treats until they're minty fresh. Your dog smells them through the window and looks at you, deeply betrayed.",
        sharable: "Your dog looked at you like you'd broken its heart.",
      },
    },
    {
      alias: "grappling-hook",
      name: "Grappling Hook",
      traits: "A hook on a long hose • Catches on anything",
      verdict: {
        solved: true,
        adjective: "Daring",
        message:
          "DARING ESCAPE! You jam the toothbrush into the slipper to make a hook, tie it to the hose, and throw it up. It catches the upstairs window frame. You climb the hose in your pajamas and tumble inside just in time to save the rolls.",
        sharable: "A superhero in pajamas, and breakfast is saved.",
      },
    },
    {
      alias: "fetch-game",
      name: "Fetch Game",
      traits: "A tasty slipper through the mail slot • Your dog's favorite game",
      verdict: {
        solved: true,
        adjective: "Playful",
        message:
          "PLAYFUL ESCAPE! You slide a treat-filled slipper through the mail slot. Your dog grabs it and leaps at the door to bring it back to you, bumping the handle on the way. The door swings open.",
        sharable: "A good game, a good dog, and an open door.",
      },
    },
    {
      alias: "handle-pusher",
      name: "Handle Pusher",
      traits: "Stiff paper with a soft end • Reaches far",
      verdict: {
        solved: true,
        adjective: "Clever",
        message:
          "CLEVER ESCAPE! You roll the newspaper tight around the toothbrush, stuff the slipper on the end, and push it through the mail slot. It reaches the handle and presses it down. Click.",
        sharable: "A clever trick, and nobody on the street even noticed.",
      },
    },
    {
      alias: "bunny-spa",
      name: "Bunny Spa",
      traits: "A slipper getting its teeth brushed • Strangely relaxing",
      verdict: {
        solved: true,
        adjective: "Weird",
        message:
          "WEIRD ESCAPE! You give your bunny slipper a treat and brush its teeth, right in front of the window. Your dog is so jealous that it shoves the door open to get in on it.",
        sharable: "Nobody knows how that worked, especially your dog.",
      },
    },
    {
      alias: "mushy-treats",
      name: "Mushy Treats",
      traits: "Wet treats in wet paper • A brown paste",
      verdict: {
        solved: false,
        adjective: "Mushy",
        message:
          "You try to slide wet treats through a soggy paper tube. It all turns into a brown paste on your doormat. Your dog is heartbroken.",
        sharable: "Your dog will never forgive you for this.",
      },
    },
    {
      alias: "drippy-fan",
      name: "Drippy Fan",
      traits: "A dripping paper fan • Sprays everywhere",
      verdict: {
        solved: false,
        adjective: "Drippy",
        message:
          "You flap a dripping paper fan. It sprays water everywhere and moves no air at all.",
        sharable: "You made a mess and fixed nothing.",
      },
    },
    {
      alias: "treat-launcher",
      name: "Treat Launcher",
      traits: "A slipper of treats on a hose • Hits hard",
      verdict: {
        solved: false,
        adjective: "Overboard",
        message:
          "You launch a slipper full of treats at the window with the hose. It smacks the glass and slides down. Your dog licks the window from the inside for the rest of the day.",
        sharable: "Your dog will be licking that window for weeks.",
      },
    },
    {
      alias: "dog-wash",
      name: "Dog Wash",
      traits: "Soap, water and treats • Ready for business",
      verdict: {
        solved: false,
        adjective: "Bubbly",
        message:
          "You set up a dog wash on the front lawn. Your dog is inside. You wash the lawn.",
        sharable: "You opened a business, but your only customer is locked inside.",
      },
    },
    {
      alias: "mush-stick",
      name: "Mush Stick",
      traits: "Wet paper on a stick • Splats",
      verdict: {
        solved: false,
        adjective: "Gloopy",
        message:
          "You make a stick of wet newspaper mush. It goes through the mail slot and falls on the floor with a splat.",
        sharable: "Splat. That was the whole plan.",
      },
    },
    {
      alias: "minty-delivery",
      name: "Minty Delivery",
      traits: "Minty treats down a paper tube • Smells odd",
      verdict: {
        solved: false,
        adjective: "Rejected",
        message:
          "You push minty treats through the mail slot. Your dog sniffs them, sneezes, and refuses to move.",
        sharable: "Your dog took one sniff and said no.",
      },
    },
    {
      alias: "doggy-butler",
      name: "Doggy Butler",
      traits: "Treats, a slipper and a command • Your dog does the rest",
      verdict: {
        solved: true,
        adjective: "Best",
        message:
          "BEST ESCAPE! You slide treats and your slipper through the mail slot and point the toothbrush like a tiny baton. Your dog opens the door, brings your slipper back, and paws the oven off before the rolls burn.",
        sharable: "Your dog did everything, and you still took the credit.",
      },
    },
    {
      alias: "rooftop-rescue",
      name: "Rooftop Rescue",
      traits: "A climbing hook and a happy helper • Teamwork",
      verdict: {
        solved: true,
        adjective: "Heroic",
        message:
          "HEROIC ESCAPE! You climb the hose up to the open window with treats in your pocket. Your dog meets you at the top, and the two of you race downstairs and pull out the cinnamon rolls just in time.",
        sharable: "A loyal sidekick, a happy ending, and warm cinnamon rolls.",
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
        "You hold up the lump of junk to the window. Your dog tilts its head, and inside, the smoke alarm starts beeping.",
      sharable: "Even your dog was embarrassed for you.",
    },
  },
};
