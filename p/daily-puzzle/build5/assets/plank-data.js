/**
 * Escapable scenario "plank". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=plank
 */
const SCENARIO = {
  emoji: "🏴‍☠️",
  description:
    "The <strong>pirate captain</strong> is making you walk the plank, and a hungry <strong>crocodile</strong> is waiting in the water below! The crew is chanting, the plank is wobbling, and land is just a short swim away. Combine your items and escape the pirates!",

  initialItems: ["pool-noodle", "popcorn", "whistle", "alarm-clock", "rubber-gloves"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "pool-noodle|popcorn": "popcorn-float",
    "pool-noodle|whistle": "snorkel",
    "alarm-clock|pool-noodle": "ticking-float",
    "pool-noodle|rubber-gloves": "swim-fins",
    "popcorn|whistle": "popcorn-whistle",
    "alarm-clock|popcorn": "snack-timer",
    "popcorn|rubber-gloves": "glove-puppet",
    "alarm-clock|whistle": "double-alarm",
    "rubber-gloves|whistle": "squeaky-tune",
    "alarm-clock|rubber-gloves": "ticking-hand",

    // Pool Noodle, Whistle and Rubber Gloves: Diving Kit (any order)
    "pool-noodle|squeaky-tune": "diving-kit",
    "rubber-gloves|snorkel": "diving-kit",
    "swim-fins|whistle": "diving-kit",

    // Pool Noodle, Bag of Popcorn and Whistle: Soggy Snorkel (any order)
    "pool-noodle|popcorn-whistle": "soggy-snorkel",
    "popcorn|snorkel": "soggy-snorkel",
    "popcorn-float|whistle": "soggy-snorkel",

    // Pool Noodle, Whistle and Alarm Clock: Decoy Dive (any order)
    "alarm-clock|snorkel": "decoy-dive",
    "double-alarm|pool-noodle": "decoy-dive",
    "ticking-float|whistle": "decoy-dive",

    // Pool Noodle, Bag of Popcorn and Alarm Clock: Snack Boat (any order)
    "alarm-clock|popcorn-float": "snack-boat",
    "pool-noodle|snack-timer": "snack-boat",
    "popcorn|ticking-float": "snack-boat",

    // Pool Noodle, Bag of Popcorn and Rubber Gloves: Glove Raft (any order)
    "glove-puppet|pool-noodle": "glove-raft",
    "popcorn|swim-fins": "glove-raft",
    "popcorn-float|rubber-gloves": "glove-raft",

    // Pool Noodle, Alarm Clock and Rubber Gloves: Ticking Raft (any order)
    "alarm-clock|swim-fins": "ticking-raft",
    "pool-noodle|ticking-hand": "ticking-raft",
    "rubber-gloves|ticking-float": "ticking-raft",

    // Bag of Popcorn, Whistle and Alarm Clock: Snack Break (any order)
    "alarm-clock|popcorn-whistle": "snack-break",
    "double-alarm|popcorn": "snack-break",
    "snack-timer|whistle": "snack-break",

    // Bag of Popcorn, Whistle and Rubber Gloves: Puppet Band (any order)
    "popcorn|squeaky-tune": "puppet-band",
    "popcorn-whistle|rubber-gloves": "puppet-band",
    "glove-puppet|whistle": "puppet-band",

    // Bag of Popcorn, Alarm Clock and Rubber Gloves: Popcorn Bomb (any order)
    "alarm-clock|glove-puppet": "popcorn-bomb",
    "popcorn|ticking-hand": "popcorn-bomb",
    "rubber-gloves|snack-timer": "popcorn-bomb",

    // Whistle, Alarm Clock and Rubber Gloves: Fake Alarm (any order)
    "alarm-clock|squeaky-tune": "fake-alarm",
    "double-alarm|rubber-gloves": "fake-alarm",
    "ticking-hand|whistle": "fake-alarm",

    // Pool Noodle, Whistle, Alarm Clock and Rubber Gloves: Perfect Dive (any order)
    "alarm-clock|diving-kit": "perfect-dive",
    "fake-alarm|pool-noodle": "perfect-dive",
    "decoy-dive|rubber-gloves": "perfect-dive",
    "ticking-raft|whistle": "perfect-dive",
    "squeaky-tune|ticking-float": "perfect-dive",
    "snorkel|ticking-hand": "perfect-dive",
    "double-alarm|swim-fins": "perfect-dive",

    // Bag of Popcorn, Whistle, Alarm Clock and Rubber Gloves: Mutiny (any order)
    "alarm-clock|puppet-band": "mutiny",
    "fake-alarm|popcorn": "mutiny",
    "rubber-gloves|snack-break": "mutiny",
    "popcorn-bomb|whistle": "mutiny",
    "snack-timer|squeaky-tune": "mutiny",
    "popcorn-whistle|ticking-hand": "mutiny",
    "double-alarm|glove-puppet": "mutiny",

    // Pool Noodle, Bag of Popcorn, Whistle and Rubber Gloves: Crocodile Picnic (any order)
    "pool-noodle|puppet-band": "crocodile-picnic",
    "diving-kit|popcorn": "crocodile-picnic",
    "rubber-gloves|soggy-snorkel": "crocodile-picnic",
    "glove-raft|whistle": "crocodile-picnic",
    "popcorn-float|squeaky-tune": "crocodile-picnic",
    "popcorn-whistle|swim-fins": "crocodile-picnic",
    "glove-puppet|snorkel": "crocodile-picnic",
  },

  items: [
    // --- Starting items ---
    {
      alias: "pool-noodle",
      name: "Pool Noodle",
      traits: "Bright green • Floats well",
      verdict: {
        solved: false,
        adjective: "Floaty",
        message:
          "You jump in hugging the pool noodle. You float beautifully, right next to the crocodile.",
        sharable: "You floated perfectly, right into the worst spot.",
      },
    },
    {
      alias: "popcorn",
      name: "Bag of Popcorn",
      traits: "Buttery • Extra large",
      verdict: {
        solved: false,
        adjective: "Snacky",
        message:
          "You toss popcorn down to the crocodile. It ignores it. The pirates eat the rest and cheer even louder.",
        sharable: "The pirates enjoyed the show very much.",
      },
    },
    {
      alias: "whistle",
      name: "Whistle",
      traits: "Silver • Very shrill",
      verdict: {
        solved: false,
        adjective: "Bossy",
        message:
          "You blow the whistle like a referee and shout 'Foul!' The captain explains that pirates don't have rules.",
        sharable: "Pirates don't have rules, and now you know.",
      },
    },
    {
      alias: "alarm-clock",
      name: "Alarm Clock",
      traits: "Ticks loudly • Rings louder",
      verdict: {
        solved: false,
        adjective: "Bluffing",
        message:
          "You hold up the alarm clock and say it's a bomb. Nobody believes you. It rings: it's 7 a.m.",
        sharable: "Nobody was fooled, not even a little.",
      },
    },
    {
      alias: "rubber-gloves",
      name: "Rubber Gloves",
      traits: "Yellow • Elbow-length",
      verdict: {
        solved: false,
        adjective: "Tough",
        message:
          "You put on the rubber gloves to look tough. The captain laughs so hard his hat falls off. Then he gives you a push.",
        sharable: "The captain laughed so hard his hat fell off.",
      },
    },

    // --- Combined items ---
    {
      alias: "popcorn-float",
      name: "Popcorn Float",
      traits: "A float stuffed with snacks • Soggy",
      verdict: {
        solved: false,
        adjective: "Soggy",
        message:
          "You stuff popcorn into the noodle to make it extra floaty. It gets soggy and sinks. The crocodile eats the popcorn.",
        sharable: "The crocodile had a great time, and you didn't.",
      },
    },
    {
      alias: "snorkel",
      name: "Snorkel",
      traits: "A long breathing tube • Works underwater",
      verdict: {
        solved: true,
        adjective: "Sneaky",
        message:
          "SNEAKY ESCAPE! You push the whistle into the end of the noodle to make a long snorkel, dive deep and swim underwater all the way to land. The crocodile and the pirates never see you go.",
        sharable: "You vanished, and the pirates are still looking.",
      },
    },
    {
      alias: "ticking-float",
      name: "Ticking Float",
      traits: "A clock on a noodle • Ticks as it drifts",
      verdict: {
        solved: false,
        adjective: "Ticking",
        message:
          "You float the ticking clock away on the noodle. The crocodile chases it in circles. You're still on the plank.",
        sharable: "The crocodile had fun. You're still on the plank.",
      },
    },
    {
      alias: "swim-fins",
      name: "Swim Fins",
      traits: "Flippers and a float • Very fast",
      verdict: {
        solved: true,
        adjective: "Speedy",
        message:
          "SPEEDY ESCAPE! With rubber gloves as flippers and the noodle to float on, you zoom to shore faster than the crocodile can blink.",
        sharable: "Fastest escape on the seven seas, apparently.",
      },
    },
    {
      alias: "popcorn-whistle",
      name: "Popcorn Whistle",
      traits: "Shoots kernels • Very shrill",
      verdict: {
        solved: false,
        adjective: "Crunchy",
        message:
          "You blow the popcorn-filled whistle. A kernel shoots out and hits the captain on the nose. He makes you walk faster.",
        sharable: "You made the captain angrier, which was a mistake.",
      },
    },
    {
      alias: "snack-timer",
      name: "Snack Timer",
      traits: "Rings at snack time • Very convincing",
      verdict: {
        solved: false,
        adjective: "Hungry",
        message:
          "You set the alarm to announce snack time. The pirates agree it's snack time. They eat your popcorn, then push you off.",
        sharable: "Everyone got a break except you.",
      },
    },
    {
      alias: "glove-puppet",
      name: "Glove Puppet",
      traits: "Stuffed gloves that wave • Pretty good puppet",
      verdict: {
        solved: false,
        adjective: "Silly",
        message:
          "You stuff the gloves with popcorn and make them wave. It's a pretty good puppet. The pirates clap, then push you off.",
        sharable: "Great show, terrible ending.",
      },
    },
    {
      alias: "double-alarm",
      name: "Double Alarm",
      traits: "A whistle and a ringing clock • Very loud",
      verdict: {
        solved: false,
        adjective: "Loud",
        message:
          "You blow the whistle and set off the alarm at the same time. The crocodile wakes up. It was asleep before.",
        sharable: "You woke up the one thing you didn't want awake.",
      },
    },
    {
      alias: "squeaky-tune",
      name: "Squeaky Tune",
      traits: "Squeaks and whistles • Very catchy",
      verdict: {
        solved: false,
        adjective: "Catchy",
        message:
          "You squeak the rubber gloves and whistle a tune. The crew starts dancing. They dance you right off the plank.",
        sharable: "The crew danced you right off the edge.",
      },
    },
    {
      alias: "ticking-hand",
      name: "Ticking Hand",
      traits: "A glove that ticks • Very creepy",
      verdict: {
        solved: false,
        adjective: "Creepy",
        message:
          "You stuff the ticking clock in a glove and wave it around. It's creepy. The pirates scream. Then they push you anyway.",
        sharable: "Creepy, but not creepy enough.",
      },
    },
    {
      alias: "diving-kit",
      name: "Diving Kit",
      traits: "A snorkel, flippers and a float • For experts",
      verdict: {
        solved: true,
        adjective: "Expert",
        message:
          "EXPERT ESCAPE! Snorkel, flippers and a float: you dive off the plank like a pro and swim underwater all the way to shore. The pirates think the crocodile got you.",
        sharable: "The pirates think you're gone. You're on a beach.",
      },
    },
    {
      alias: "soggy-snorkel",
      name: "Soggy Snorkel",
      traits: "A breathing tube full of snacks • Blocked",
      verdict: {
        solved: false,
        adjective: "Spluttering",
        message:
          "Popcorn gets stuck in your snorkel. You come up spluttering, right in front of the crocodile.",
        sharable: "You came up spluttering, right where you shouldn't.",
      },
    },
    {
      alias: "decoy-dive",
      name: "Decoy Dive",
      traits: "A ticking decoy and a snorkel • Tricky",
      verdict: {
        solved: true,
        adjective: "Tricky",
        message:
          "TRICKY ESCAPE! You set the alarm and float the clock off one way on the noodle. The crocodile chases the ticking, and you snorkel off the other way to shore.",
        sharable: "The crocodile chased the wrong thing, and you swam free.",
      },
    },
    {
      alias: "snack-boat",
      name: "Snack Boat",
      traits: "Snacks and a clock on a float • Delicious",
      verdict: {
        solved: false,
        adjective: "Gobbled",
        message:
          "You float popcorn and a ticking clock on the noodle. The crocodile eats all three.",
        sharable: "The crocodile ate your whole plan.",
      },
    },
    {
      alias: "glove-raft",
      name: "Glove Raft",
      traits: "Gloves, snacks and a noodle • Barely floats",
      verdict: {
        solved: false,
        adjective: "Brief",
        message:
          "You build a raft out of gloves, popcorn and a noodle. It floats for four seconds.",
        sharable: "It floated for four whole seconds.",
      },
    },
    {
      alias: "ticking-raft",
      name: "Ticking Raft",
      traits: "Paddles and a clock • Very noisy",
      verdict: {
        solved: false,
        adjective: "Hunted",
        message:
          "You paddle away on the noodle with the gloves while the clock ticks. The crocodile follows the ticking. Closely.",
        sharable: "Something with lots of teeth followed you all the way.",
      },
    },
    {
      alias: "snack-break",
      name: "Snack Break",
      traits: "An alarm, a whistle and snacks • Everybody stops",
      verdict: {
        solved: true,
        adjective: "Lazy",
        message:
          "LAZY ESCAPE! You ring the alarm, blow the whistle and shout 'SNACK BREAK!' The whole crew drops everything and lines up for popcorn. You stroll off the ship.",
        sharable: "You found a way out without even trying.",
      },
    },
    {
      alias: "puppet-band",
      name: "Puppet Band",
      traits: "Singing gloves and a whistle • A real show",
      verdict: {
        solved: false,
        adjective: "Musical",
        message:
          "You put on a puppet concert with popcorn-stuffed gloves and a whistle. The crew loves it so much they demand an encore at the end of the plank.",
        sharable: "Your encore was at the end of a plank.",
      },
    },
    {
      alias: "popcorn-bomb",
      name: "Popcorn Bomb",
      traits: "A ticking glove full of snacks • Bursts open",
      verdict: {
        solved: false,
        adjective: "Generous",
        message:
          "You stuff a glove with popcorn and the ticking clock and throw it at the pirates. It bursts into a shower of popcorn. They eat it happily.",
        sharable: "The pirates had a lovely afternoon, thanks to you.",
      },
    },
    {
      alias: "fake-alarm",
      name: "Fake Alarm",
      traits: "Captain's gloves and a battle alarm • Very official",
      verdict: {
        solved: true,
        adjective: "Commanding",
        message:
          "COMMANDING ESCAPE! You put on the gloves like a captain, ring the alarm and blow the whistle: 'Man the cannons! The navy is coming!' The crew panics and runs below deck, and you stroll off the plank.",
        sharable: "You gave the orders, and the pirates obeyed.",
      },
    },
    {
      alias: "perfect-dive",
      name: "Perfect Dive",
      traits: "A decoy, a snorkel, flippers and a float • Flawless",
      verdict: {
        solved: true,
        adjective: "Best",
        message:
          "BEST ESCAPE! You set the alarm and float it away as a decoy, then dive in with your snorkel, flippers and float. The crocodile chases the ticking, the pirates watch the splash, and you swim to shore without a scratch.",
        sharable: "Not a scratch on you, and the pirates never knew.",
      },
    },
    {
      alias: "mutiny",
      name: "Mutiny",
      traits: "Snacks, orders and an alarm • The crew is yours",
      verdict: {
        solved: true,
        adjective: "Rebellious",
        message:
          "REBELLIOUS ESCAPE! You call a snack break, hand out popcorn and give orders in your captain's gloves. The crew decides they like you better than the captain. Now HE walks the plank.",
        sharable: "The crew picked a new captain, and it was you.",
      },
    },
    {
      alias: "crocodile-picnic",
      name: "Crocodile Picnic",
      traits: "Snacks for the croc, gear for you • Friendly",
      verdict: {
        solved: true,
        adjective: "Friendly",
        message:
          "FRIENDLY ESCAPE! You float popcorn to the crocodile, snorkel past while it snacks, and paddle to shore with glove flippers. It waves a claw goodbye.",
        sharable: "You made friends with a crocodile, which almost nobody does.",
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
        "You wave your lump of junk at the captain. He takes it, looks at it, and throws it to the crocodile. You're next.",
      sharable: "Even the pirates thought that was pointless.",
    },
  },
};
