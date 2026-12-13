/**
 * Improvise! scenario "beach2". Format and writing rules: see README-DATA.md.
 * Check it with inspect.html?id=beach2
 */
const SCENARIO = {
  title: "Stranded on a Desert Island",
  description:
    "You are stranded on a sunny desert island. A <strong>fishing boat</strong> is passing by, but a hungry <strong>shark</strong> is swimming between you and the boat. Combine your items to get off the island!",

  initialItems: ["flare", "bottle", "mirror", "line", "coconut", "plank"],

  // Two item aliases, sorted and joined with "|" -> alias of the item they make.
  recipes: {
    "bottle|mirror": "solar-concentrator",
    "bottle|coconut": "water-tuned-bottle-horn",
    "coconut|line": "tethered-coconut-decoy",
    "mirror|plank": "signaling-paddle",
    "coconut|mirror": "parabolic-sun-scoop",
    "line|plank": "rigged-driftboard",
    "bottle|flare": "glass-cased-flare-gun",
    "flare|line": "tripwire-flare-rig",
    "flare|mirror": "shiny-flare-gun",
    "coconut|flare": "flare-in-a-bowl",
    "flare|plank": "flare-gun-stand",
    "bottle|line": "bottle-on-a-string",
    "bottle|plank": "bottle-boat",
    "line|mirror": "spinning-mirror",
    "coconut|plank": "coconut-drum",
    "flare|solar-concentrator": "sun-dried-flare-gun",
    "flare|parabolic-sun-scoop": "solar-kiln-flare-dryer",
    "mirror|tethered-coconut-decoy": "flash-baited-shark-lure",
    "plank|solar-concentrator": "plank-mounted-heliograph",
    "plank|tethered-coconut-decoy": "decoy-towing-driftboard",
    "plank|water-tuned-bottle-horn": "tuned-paddle-horn",
    "flash-baited-shark-lure|plank": "decoy-and-flash-escape-board",
    "signaling-paddle|tethered-coconut-decoy": "decoy-and-signal-paddle-combo",
    "bottle|flash-baited-shark-lure": "tethered-helio-decoy-rig",
    "flare|tethered-helio-decoy-rig": "shore-battery-flare-decoy-kit",
    "plank|shore-battery-flare-decoy-kit": "castaway-rube-goldberg-armada",
  },

  items: [
    // --- Starting items ---
    {
      alias: "flare",
      name: "Wet Flare Gun",
      traits: "Single shot • Damp cartridge",
      verdict: {
        solved: false,
        message:
          "You aim skyward and pull the trigger. *Click.* The waterlogged primer gives a pathetic hiss and dribbles a drop of grey seawater onto your thumb.",
        sharable: "A promising start, followed immediately by a terrible ending.",
      },
    },
    {
      alias: "bottle",
      name: "Glass Bottle",
      traits: "Thick green glass • Hollow",
      verdict: {
        solved: false,
        message:
          "You wave the empty green bottle at the horizon and blow across the top. It makes a faint, airy whistle that gets swallowed instantly by the surf.",
        sharable: "The fishing boat did not even slow down.",
      },
    },
    {
      alias: "mirror",
      name: "Broken Mirror",
      traits: "Shiny pieces • Sharp edge",
      verdict: {
        solved: false,
        message:
          "You try angling the broken mirror toward the distant fishing boat, but the cracked pieces scatter the sunlight into wild zigzags across the waves.",
        sharable: "Rescue was right there, and you still missed it.",
      },
    },
    {
      alias: "line",
      name: "Fishing Line",
      traits: "Long monofilament • Thin",
      verdict: {
        solved: false,
        message:
          "You unspool fifty feet of nearly invisible fishing line into the water. Neither the boat captain nor the shark is impressed by your air-guitar solo.",
        sharable: "Neither the boat nor the shark was impressed by you.",
      },
    },
    {
      alias: "coconut",
      name: "Coconut Shell",
      traits: "Buoyant bowl • Hard shell",
      verdict: {
        solved: false,
        message:
          "You toss the hollow coconut shell into the water. It bobs along like a tiny wooden bowl until the shark nudges it aside with a bored flick of its snout.",
        sharable: "You bored a shark today, which is honestly hard to do.",
      },
    },
    {
      alias: "plank",
      name: "Wooden Board",
      traits: "Buoyant timber • Heavy",
      verdict: {
        solved: false,
        message:
          "You lay the board in the shallow water and try paddling out bare-handed. Two strokes in, the shark's fin cuts sharply toward you and you scramble back onto the sand.",
        sharable: "You lasted about four seconds, and the shark was counting.",
      },
    },

    // --- Combined items ---
    {
      alias: "solar-concentrator",
      name: "Sunbeam Maker",
      traits: "Focused sunbeam • High heat",
      verdict: {
        solved: false,
        message:
          "You line up the mirror pieces behind the curved glass bottle, focusing sunlight into a blinding dot of heat on the sand. It is hot enough to dry wet gear, but too narrow for the fishing boat to notice.",
        sharable: "You were onto something, but you were not off the island.",
      },
    },
    {
      alias: "water-tuned-bottle-horn",
      name: "Water-Tuned Bottle Horn",
      traits: "Seawater-tuned • Booming foghorn",
      verdict: {
        solved: true,
        message:
          "FUNNY ESCAPE! Using the coconut shell to scoop just the right amount of seawater into the bottle, you blow across the rim and unleash an ear-splitting foghorn blast! The fishing boat crew looks over in utter confusion, spots you waving on the beach, and steers in to pick you up.",
        sharable: "You got rescued in the silliest way possible.",
      },
    },
    {
      alias: "tethered-coconut-decoy",
      name: "Tethered Coconut Decoy",
      traits: "Floating bait • Long tow-line",
      verdict: {
        solved: false,
        message:
          "You tie the hollow coconut to the fishing line and cast it past the waves, jerking the line so it splashes like struggling prey. The shark takes the bait and circles the bobbing shell. Now you just need a way off the island!",
        sharable: "Half a great plan is still a whole failure.",
      },
    },
    {
      alias: "signaling-paddle",
      name: "Signaling Paddle",
      traits: "Buoyant paddle • Mirror face",
      verdict: {
        solved: false,
        message:
          "You wedge the mirror onto the wooden board and paddle out while flashing sunlight toward the fishing boat. The crew spots your glint, but the shark blocks your way before you can get any closer.",
        sharable: "You almost made it, which is what people say when you didn't.",
      },
    },
    {
      alias: "parabolic-sun-scoop",
      name: "Coconut Sun Oven",
      traits: "Reflective bowl • Solar heater",
      verdict: {
        solved: false,
        message:
          "You line the inside of the coconut shell with mirror pieces to make a mini sun oven. It gets toasty warm in the midday sun, ready to dry out anything you put inside.",
        sharable: "You did something clever and then forgot to escape.",
      },
    },
    {
      alias: "rigged-driftboard",
      name: "Rigged Driftboard",
      traits: "Lashed handholds • Tow-line",
      verdict: {
        solved: false,
        message:
          "You wrap the wooden board with fishing line for grip and paddle hard for open water. With nothing to distract the shark or signal the boat, you drift around nervously and then turn back.",
        sharable: "You tried your best, and that is the sad part.",
      },
    },
    {
      alias: "glass-cased-flare-gun",
      name: "Glass-Cased Flare Gun",
      traits: "Splash-proof • Trigger blocked",
      verdict: {
        solved: false,
        message:
          "You jam the wet flare gun into the wide bottle neck to keep sea spray off it. It is safe from waves, completely damp inside, and impossible to pull the trigger.",
        sharable: "You managed to make a bad situation slightly worse.",
      },
    },
    {
      alias: "tripwire-flare-rig",
      name: "Tripwire Flare Rig",
      traits: "Remote pull-cord • Damp primer",
      verdict: {
        solved: false,
        message:
          "You tie the fishing line to the flare trigger and yank it from behind a big rock. The hammer snaps cleanly, but the damp cartridge still refuses to light.",
        sharable: "All that suspense for absolutely nothing.",
      },
    },
    {
      alias: "shiny-flare-gun",
      name: "Shiny Flare Gun",
      traits: "Dazzling • Still damp",
      verdict: {
        solved: false,
        message:
          "You stick the mirror pieces all over the flare gun. It looks fantastic. You strike a heroic pose, pull the trigger, and hear a soggy little *click.*",
        sharable: "You looked amazing while failing completely.",
      },
    },
    {
      alias: "flare-in-a-bowl",
      name: "Flare in a Bowl",
      traits: "Floating • Still damp",
      verdict: {
        solved: false,
        message:
          "You set the flare gun inside the coconut shell and float it in the shallow water. It bobs along nicely, but the flare is still too wet to fire.",
        sharable: "It was a cute idea, and you are still stranded.",
      },
    },
    {
      alias: "flare-gun-stand",
      name: "Flare Gun Stand",
      traits: "Steady aim • Damp cartridge",
      verdict: {
        solved: false,
        message:
          "You prop the flare gun against the wooden board and line up the perfect shot. Your aim is flawless. The wet flare just goes *click.*",
        sharable: "Perfect form, zero results.",
      },
    },
    {
      alias: "bottle-on-a-string",
      name: "Bottle on a String",
      traits: "Castable • Good for seaweed",
      verdict: {
        solved: false,
        message:
          "You tie the fishing line to the bottle and cast it toward the boat. It lands far too short, and you reel in a bottle full of seaweed.",
        sharable: "Today's forecast is sunny with no chance of rescue.",
      },
    },
    {
      alias: "bottle-boat",
      name: "Bottle Boat",
      traits: "Tiny ship • No room for you",
      verdict: {
        solved: false,
        message:
          "You stand the bottle on the wooden board like a little mast and push it into the water. It sails off beautifully without you, until a wave brings it back.",
        sharable: "The island would like you to know you can stay forever.",
      },
    },
    {
      alias: "spinning-mirror",
      name: "Spinning Mirror",
      traits: "Twirling • Flashes everywhere",
      verdict: {
        solved: false,
        message:
          "You hang the broken mirror from the fishing line and give it a spin. It flashes at the sand, the sky, and your own eyes, but never at the fishing boat.",
        sharable: "You confused everyone, including yourself.",
      },
    },
    {
      alias: "coconut-drum",
      name: "Coconut Drum",
      traits: "Loud knock • Good beat",
      verdict: {
        solved: false,
        message:
          "You bang the coconut shell on the wooden board and find a pretty good beat. The fishing boat is too far away to hear it, but the shark seems to enjoy it.",
        sharable: "The shark had a lovely time, and you are still stranded.",
      },
    },
    {
      alias: "sun-dried-flare-gun",
      name: "Sun-Dried Flare Gun",
      traits: "Baked cartridge • Ready to fire",
      verdict: {
        solved: true,
        message:
          "LUCKY ESCAPE! Using your bottle-and-mirror sunbeam maker, you bake every drop of seawater out of the flare cartridge. You aim into the clear sky and fire. The single red star bursts brilliantly above the island just as the fishing boat's lookout turns your way!",
        sharable: "You got so lucky that you should buy a lottery ticket.",
      },
    },
    {
      alias: "solar-kiln-flare-dryer",
      name: "Solar-Kiln Flare Dryer",
      traits: "Sun-cured shell • Live flare",
      verdict: {
        solved: true,
        message:
          "LUCKY ESCAPE! You nestle the damp flare gun inside your mirror-lined coconut sun oven until the powder is bone-dry. One pull of the trigger sends a blazing red flare soaring high enough to flag down the passing fishing boat!",
        sharable: "It was pure luck, but you can tell everyone it was skill.",
      },
    },
    {
      alias: "flash-baited-shark-lure",
      name: "Flash-Baited Shark Lure",
      traits: "Glinting decoy • Long tether",
      verdict: {
        solved: false,
        message:
          "You attach a spinning piece of mirror to your tethered coconut decoy and cast it far down the beach. The underwater flashes drive the shark into a frenzy chasing the shiny coconut, leaving the way to the boat wide open.",
        sharable: "So much excitement, so little rescue.",
      },
    },
    {
      alias: "plank-mounted-heliograph",
      name: "Sun Signal Board",
      traits: "Water-lens beacon • Steady aim",
      verdict: {
        solved: false,
        message:
          "You mount the water-filled bottle and mirror pieces onto the steady wooden board, beaming crisp SOS flashes straight at the fishing boat. They spot you. Now you just need to get past the shark!",
        sharable: "You solved half the problem and celebrated too early.",
      },
    },
    {
      alias: "decoy-towing-driftboard",
      name: "Decoy-Towing Driftboard",
      traits: "Buoyant board • Trailing shark bait",
      verdict: {
        solved: false,
        message:
          "You paddle out on the wooden board while trailing the tethered coconut decoy behind you. The shark peels off after the bobbing shell, giving you a clear path, though the fishing boat still hasn't noticed you.",
        sharable: "Brave, bold, and still very much stranded.",
      },
    },
    {
      alias: "tuned-paddle-horn",
      name: "Tuned Paddle-Horn",
      traits: "Wooden paddle • Foghorn blast",
      verdict: {
        solved: true,
        message:
          "FUNNY ESCAPE! With your bottle horn lashed to the wooden board, you paddle out past the waves blowing deep foghorn blasts until the fishing boat crew spots a lone castaway honking like a tugboat!",
        sharable: "You were rescued, and the crew has not stopped laughing.",
      },
    },
    {
      alias: "decoy-and-flash-escape-board",
      name: "Decoy-and-Flash Escape Board",
      traits: "Shark decoy • Signal paddle",
      verdict: {
        solved: true,
        message:
          "SHAMEFUL ESCAPE! You cast the tethered coconut decoy past the waves to keep the shark busy fighting a hollow fruit, then belly-flop onto the wooden board and paddle furiously toward the fishing boat while frantically flashing your broken mirror. You arrive soaking wet, dignity gone, and completely alive!",
        sharable: "You survived, but your dignity was lost at sea.",
      },
    },
    {
      alias: "decoy-and-signal-paddle-combo",
      name: "Decoy & Signal Paddle Combo",
      traits: "Diverted shark • Flashing rescue board",
      verdict: {
        solved: true,
        message:
          "SHAMEFUL ESCAPE! You toss your tethered coconut decoy out to keep the shark occupied, then paddle out on your mirrored wooden board flashing SOS signals until the fishing boat crew hauls you aboard!",
        sharable: "You escaped in a way your family must never find out about.",
      },
    },
    {
      alias: "tethered-helio-decoy-rig",
      name: "Sunbeam and Shark Lure",
      traits: "Water-lens SOS • Flash-baited decoy",
      verdict: {
        solved: true,
        message:
          "BEST ESCAPE! From the safety of the beach, you cast the glinting coconut decoy far down the shore to lure the shark away, while aiming a razor-sharp sunbeam straight at the fishing boat. Its rescue raft glides through the shark-free water to pick you up!",
        sharable: "That was a flawless escape, and you're allowed to brag about it.",
      },
    },
    {
      alias: "shore-battery-flare-decoy-kit",
      name: "Shore-Battery Flare & Decoy Kit",
      traits: "Sun-dried flare • Tethered shark decoy",
      verdict: {
        solved: true,
        message:
          "BEST ESCAPE! You lure the shark away with your tethered coconut decoy, then fire your sun-dried flare cleanly into the sky. With the shark occupied and a bright red flare hanging overhead, the fishing boat sends a raft straight to your beach!",
        sharable: "The island never stood a chance against that brain.",
      },
    },
    {
      alias: "castaway-rube-goldberg-armada",
      name: "The Everything Raft",
      traits: "Every item combined • Maximum absurdity",
      verdict: {
        solved: true,
        message:
          "LEGENDARY ESCAPE! You lash all six items into one floating contraption: a wooden board towing a mirror-baited coconut decoy, topped with a bottle foghorn, a sunbeam signal, and a sun-dried flare gun. You honk, flash, launch a flare, and distract the shark all at once, earning a standing ovation from the fishing boat crew!",
        sharable: "You just pulled off the most ridiculous rescue in history.",
      },
    },
  ],

  // The result of any two items that have no recipe.
  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "A pointless mash-up • Does nothing",
    verdict: {
      solved: false,
      message:
        "You jam the two things together and... nothing useful happens. You're now holding a sad, pointless lump of junk. Try a different combination — or deconstruct it to get your items back.",
      sharable: "The shark is starting to feel sorry for you.",
    },
  },
};
