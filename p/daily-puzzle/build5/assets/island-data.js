/**
 * Escapable scenario "island". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Check it with inspect.html?id=island
 */
const SCENARIO = {
  title: "Stranded on a Tiny Island",
  emoji: "🏝️",
  description:
    "You are stranded on a tiny, empty island. A <strong>fishing boat</strong> is passing by, and a huge <strong>great white shark</strong> is circling in the shallow water. Combine your items to signal the boat or scare off the shark!",

  initialItems: [
    "coconut",
    "glasses",
    "sunscreen",
    "trunks",
    "flare",
    "bottle",
    "mirror",
    "line",
    "plank",
  ],

  // Two item aliases, sorted and joined with "|" -> alias of the item they make.
  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    "coconut|glasses": "solar-coconut-cooker",
    "coconut|sunscreen": "greased-cannonball",
    "coconut|trunks": "coconut-sling",
    "glasses|sunscreen": "molotov-torch",
    "glasses|trunks": "disco-reflector",
    "sunscreen|trunks": "slippery-neon-flag",
    "solar-coconut-cooker|sunscreen": "black-signal-brazier",
    "disco-reflector|sunscreen": "solar-heliograph",
    "molotov-torch|trunks": "flaming-distress-flare",
    "coconut-sling|sunscreen": "concussion-slingshot",
    "solar-coconut-cooker|trunks": "hot-air-underwear",
    "black-signal-brazier|trunks": "macgyver-signal-mortar",
    // From "Stranded on a Desert Island" (beach2)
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
    // Three starting items in another order that makes the same thing
    "bottle|shiny-flare-gun": "sun-dried-flare-gun",
    "glass-cased-flare-gun|mirror": "sun-dried-flare-gun",
    "coconut|shiny-flare-gun": "solar-kiln-flare-dryer",
    "flare-in-a-bowl|mirror": "solar-kiln-flare-dryer",
    "bottle|signaling-paddle": "plank-mounted-heliograph",
    "bottle-boat|mirror": "plank-mounted-heliograph",
    "coconut|spinning-mirror": "flash-baited-shark-lure",
    // More items made from three starting items
    "coconut|rigged-driftboard": "shark-taxi",
    "bottle-boat|line": "message-boat",
    "bottle-on-a-string|plank": "message-boat",
    "bottle|coconut-drum": "one-person-band",
    "plank|spinning-mirror": "disco-board",
    "bottle|spinning-mirror": "wind-chime",
    "coconut|solar-concentrator": "hot-lunch",
    "plank|tripwire-flare-rig": "soggy-crossbow",
    "flare-gun-stand|line": "soggy-crossbow",
    "coconut|tripwire-flare-rig": "flare-on-a-leash",
    "flare-in-a-bowl|line": "flare-on-a-leash",
    "bottle|flare-in-a-bowl": "island-cocktail",
    "glass-cased-flare-gun|plank": "toy-warship",
  },

  items: [
    // --- Starting items ---
    {
      alias: "coconut",
      name: "Coconut",
      traits: "Dry husk • Hollow shell",
      verdict: {
        solved: false,
        adjective: "Epic",
        message:
          "You hurl the empty coconut into the ocean. It bobs ten feet from the shark, which gently boops it with its nose like a beach ball. The fishing boat does not notice your fruit offering.",
        sharable: "The shark is now less afraid of you than ever.",
      },
    },
    {
      alias: "glasses",
      name: "Reading Glasses",
      traits: "Convex lenses • Snapped frame",
      verdict: {
        solved: false,
        adjective: "Valiant",
        message:
          "You put on the crooked glasses and squint hard at the horizon. Now you can see the fishing boat sailing away in crisp HD, and the shark's teeth look twice as sharp.",
        sharable: "You are still on the island, and now you feel worse about it.",
      },
    },
    {
      alias: "sunscreen",
      name: "Sunscreen",
      traits: "Flammable oil • Slippery SPF 50",
      verdict: {
        solved: false,
        adjective: "Messy",
        message:
          "You squirt a stream of SPF 50 into the ocean to create an oil slick. The shark is now thoroughly protected against UV rays, and you are still stranded.",
        sharable: "Scientists will study this escape plan as a warning.",
      },
    },
    {
      alias: "trunks",
      name: "Swim Trunks",
      traits: "Fluorescent cloth • Elastic band",
      verdict: {
        solved: false,
        adjective: "Questionable",
        message:
          "You take off your trunks and wave them frantically above your head in your birthday suit. The fishing boat is three miles away and cannot see a pair of shorts the size of a postage stamp.",
        sharable: "Let's never speak of what you just tried.",
      },
    },

    // --- Combined items ---
    {
      alias: "solar-coconut-cooker",
      name: "Smoking Coconut",
      traits: "Smoldering husk • Focused beam",
      verdict: {
        solved: false,
        adjective: "Clumsy",
        message:
          "You focus sunlight through the lens onto the dry coconut husk until it smolders nicely. Unfortunately, dry coconut hair only produces a tiny wisp of white smoke that vanishes six feet above your head.",
        sharable: "So close to brilliant, so far from rescued.",
      },
    },
    {
      alias: "greased-cannonball",
      name: "Greased Cannonball",
      traits: "Hard • Extremely slippery",
      verdict: {
        solved: false,
        adjective: "Total",
        message:
          "You chuck the greased coconut at the shark. It bounces cleanly off its wet snout like a bar of soap, and the shark swims away looking mildly insulted rather than scared.",
        sharable: "The shark expected more from you.",
      },
    },
    {
      alias: "coconut-sling",
      name: "Coconut Sling",
      traits: "High velocity • Hard ammo",
      verdict: {
        solved: false,
        adjective: "Impressive",
        message:
          "You whip the coconut from your swim-trunk sling across the water. It lands near the shark with a loud crack, startling it for three seconds before it circles right back.",
        sharable: "For three whole seconds, you were winning.",
      },
    },
    {
      alias: "molotov-torch",
      name: "Sunscreen Torch",
      traits: "Burning oil • Plastic bottle",
      verdict: {
        solved: false,
        adjective: "Awkward",
        message:
          "Focusing the sun onto the oily sunscreen ignites a sputtering flame! You wave the burning plastic bottle around, though the clear flame is barely visible in bright daylight before the plastic melts onto your fingers.",
        sharable: "Bold plan, terrible results, ten out of ten for confidence.",
      },
    },
    {
      alias: "disco-reflector",
      name: "Disco Reflector",
      traits: "Scratched lenses • Neon backing",
      verdict: {
        solved: false,
        adjective: "Classic",
        message:
          "You stretch the neon fabric around the scratched lenses and try flashing sunlight at the boat. The salt-fogged glass scatters the light into a weak, blurry shimmer that never reaches it.",
        sharable: "You had style, but you did not have a way home.",
      },
    },
    {
      alias: "slippery-neon-flag",
      name: "Slippery Neon Flag",
      traits: "Zinc-coated • Waterproof",
      verdict: {
        solved: false,
        adjective: "Hopeful",
        message:
          "You smear white zinc sunscreen across your neon trunks and wave them like a semaphore flag. It looks like modern art, which the fishing boat crew completely ignores.",
        sharable: "The boat kept going, and honestly, who can blame it?",
      },
    },
    {
      alias: "black-signal-brazier",
      name: "Black Smoke Coconut",
      traits: "Oily fuel • Roaring smoke plume",
      verdict: {
        solved: true,
        adjective: "Obvious",
        message:
          "OBVIOUS ESCAPE! You ignite the coconut husk with the glasses and pour oily sunscreen into the shell. It erupts into a towering pillar of pitch-black smoke! The fishing boat spots the plume immediately and sends a rescue raft.",
        sharable: "Rescued! It was so obvious that even you figured it out.",
      },
    },
    {
      alias: "solar-heliograph",
      name: "Sun Signal Mirror",
      traits: "Mirror-buffed lens • Neon frame",
      verdict: {
        solved: true,
        adjective: "Clever",
        message:
          "CLEVER ESCAPE! You use zinc sunscreen to buff the scratches out of the lenses, mount them in the bright neon trunks, and flash three short, three long, three short beams straight at the fishing boat. The crew turns around to pick you up!",
        sharable: "Somebody give this genius a medal and a boat ride.",
      },
    },
    {
      alias: "flaming-distress-flare",
      name: "Flaming Distress Flare",
      traits: "Blinding torch • High-vis flame",
      verdict: {
        solved: true,
        adjective: "Shameful",
        message:
          "SHAMEFUL ESCAPE! You wrap your burning sunscreen torch in your only pair of swim trunks, creating a blinding distress flare! You wave it overhead like a maniac, wearing nothing but a smile, until the fishing boat blasts its horn and turns toward your island.",
        sharable: "You made it off the island, but your dignity did not.",
      },
    },
    {
      alias: "concussion-slingshot",
      name: "Shark Slingshot",
      traits: "Mach-1 coconut • Eye-stinging SPF",
      verdict: {
        solved: true,
        adjective: "Shocking",
        message:
          "SHOCKING ESCAPE! You whip the sunscreen-slicked coconut from your elastic sling at Mach 1 directly onto the shark's sensitive snout. Between the blunt impact and SPF 50 stinging its eyes, the shark flees into the abyss—clearing the way for you to swim out to the fishing boat!",
        sharable: "You escaped, and nobody saw that coming, least of all you.",
      },
    },
    {
      alias: "hot-air-underwear",
      name: "Hot-Air Underwear",
      traits: "Trapped heat • Questionable lift",
      verdict: {
        solved: false,
        adjective: "Memorable",
        message:
          "You hold the smoldering coconut under your tied-up swim trunks. They inflate like a tiny neon hot-air balloon, float six feet into the sky, catch fire, and drop gently onto the shark's dorsal fin. The shark now wears a burning hat.",
        sharable: "You lost, but it was the funniest thing this ocean has ever seen.",
      },
    },
    {
      alias: "macgyver-signal-mortar",
      name: "Flaming Coconut Launcher",
      traits: "Flaming projectile • Maximum chaos",
      verdict: {
        solved: true,
        adjective: "Legendary",
        message:
          "LEGENDARY ESCAPE! You ignite the sunscreen-soaked coconut with the lenses and launch it skyward using your elastic swim-trunk slingshot. A blazing, smoking neon fireball arcs 200 feet into the air—scaring the shark into another zip code and alerting every boat for miles!",
        sharable: "They will tell stories about this escape for generations.",
      },
    },
    // --- From "Stranded on a Desert Island" (beach2) ---
    // --- Starting items ---
    {
      alias: "flare",
      name: "Wet Flare Gun",
      traits: "Single shot • Soaking wet",
      verdict: {
        solved: false,
        adjective: "Mighty",
        message:
          "You aim skyward and pull the trigger. *Click.* The wet flare gives a sad little hiss and dribbles a drop of grey seawater onto your thumb.",
        sharable: "A promising start, followed immediately by a terrible ending.",
      },
    },
    {
      alias: "bottle",
      name: "Glass Bottle",
      traits: "Thick green glass • Hollow",
      verdict: {
        solved: false,
        adjective: "Noble",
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
        adjective: "Glorious",
        message:
          "You try angling the broken mirror toward the distant fishing boat, but the cracked pieces scatter the sunlight into wild zigzags across the waves.",
        sharable: "Rescue was right there, and you still missed it.",
      },
    },
    {
      alias: "line",
      name: "Fishing Line",
      traits: "Long • Thin • Hard to see",
      verdict: {
        solved: false,
        adjective: "Brave",
        message:
          "You unspool fifty feet of nearly invisible fishing line into the water. Neither the boat captain nor the shark is impressed by your air-guitar solo.",
        sharable: "Neither the boat nor the shark was impressed by you.",
      },
    },
    {
      alias: "plank",
      name: "Wooden Board",
      traits: "Floats • Heavy",
      verdict: {
        solved: false,
        adjective: "Wobbly",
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
        adjective: "Brief",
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
        adjective: "Funny",
        message:
          "FUNNY ESCAPE! Using the coconut shell to scoop just the right amount of seawater into the bottle, you blow across the rim and unleash an ear-splitting foghorn blast! The fishing boat crew looks over in utter confusion, spots you waving on the beach, and steers in to pick you up.",
        sharable: "You got rescued in the silliest way possible.",
      },
    },
    {
      alias: "tethered-coconut-decoy",
      name: "Tethered Coconut Decoy",
      traits: "Floating bait • Long line",
      verdict: {
        solved: false,
        adjective: "Bold",
        message:
          "You tie the hollow coconut to the fishing line and cast it past the waves, jerking the line so it splashes like struggling prey. The shark takes the bait and circles the bobbing shell. The shark is having a great day. You are still on the island.",
        sharable: "Half a great plan is still a whole failure.",
      },
    },
    {
      alias: "signaling-paddle",
      name: "Signaling Paddle",
      traits: "Floating paddle • Mirror face",
      verdict: {
        solved: false,
        adjective: "Dramatic",
        message:
          "You wedge the mirror onto the wooden board and paddle out, flashing sunlight as you go. Every stroke points the mirror at the sky, so the only one who notices is the shark. You paddle back much faster than you paddled out.",
        sharable: "You almost made it, which is what people say when you didn't.",
      },
    },
    {
      alias: "parabolic-sun-scoop",
      name: "Coconut Sun Oven",
      traits: "Shiny bowl • Toasty warm",
      verdict: {
        solved: false,
        adjective: "Honest",
        message:
          "You line the inside of the coconut shell with mirror pieces to make a mini sun oven. It gets toasty warm in the midday sun, ready to dry out anything you put inside.",
        sharable: "You did something clever and then forgot to escape.",
      },
    },
    {
      alias: "rigged-driftboard",
      name: "Rigged Driftboard",
      traits: "Good grip • Long line",
      verdict: {
        solved: false,
        adjective: "Confident",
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
        adjective: "Chaotic",
        message:
          "You jam the wet flare gun into the wide bottle neck to keep sea spray off it. It is now safe from the waves, still soaking wet, and impossible to fire.",
        sharable: "You managed to make a bad situation slightly worse.",
      },
    },
    {
      alias: "tripwire-flare-rig",
      name: "Tripwire Flare Rig",
      traits: "Long pull-cord • Damp flare",
      verdict: {
        solved: false,
        adjective: "Spectacular",
        message:
          "You tie the fishing line to the flare trigger and yank it from behind a big rock. The trigger snaps cleanly, but the damp flare still refuses to light.",
        sharable: "All that suspense for absolutely nothing.",
      },
    },
    {
      alias: "shiny-flare-gun",
      name: "Shiny Flare Gun",
      traits: "Dazzling • Still damp",
      verdict: {
        solved: false,
        adjective: "Painful",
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
        adjective: "Legendary",
        message:
          "You set the flare gun inside the coconut shell and float it in the shallow water. It bobs along nicely, but the flare is still too wet to fire.",
        sharable: "It was a cute idea, and you are still stranded.",
      },
    },
    {
      alias: "flare-gun-stand",
      name: "Flare Gun Stand",
      traits: "Steady aim • Damp flare",
      verdict: {
        solved: false,
        adjective: "Creative",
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
        adjective: "Earnest",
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
        adjective: "Humbling",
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
        adjective: "Heroic",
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
        adjective: "Embarrassing",
        message:
          "You bang the coconut shell on the wooden board and find a pretty good beat. The fishing boat is too far away to hear it, but the shark seems to enjoy it.",
        sharable: "The shark had a lovely time, and you are still stranded.",
      },
    },
    {
      alias: "sun-dried-flare-gun",
      name: "Sun-Dried Flare Gun",
      traits: "Dry flare • Ready to fire",
      verdict: {
        solved: true,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! With the bottle and mirror focusing the sun, you bake every drop of seawater out of the flare. You aim into the clear sky and fire. The single red star bursts brilliantly above the island just as the fishing boat's lookout turns your way!",
        sharable: "You got so lucky that you should buy a lottery ticket.",
      },
    },
    {
      alias: "solar-kiln-flare-dryer",
      name: "Oven-Dried Flare Gun",
      traits: "Toasty warm • Ready to fire",
      verdict: {
        solved: true,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You leave the damp flare gun in your mirror-lined coconut sun oven until it is bone-dry. One pull of the trigger sends a blazing red flare soaring high enough to flag down the passing fishing boat!",
        sharable: "It was pure luck, but you can tell everyone it was skill.",
      },
    },
    {
      alias: "flash-baited-shark-lure",
      name: "Flash-Baited Shark Lure",
      traits: "Flashing bait • Long line",
      verdict: {
        solved: false,
        adjective: "Unfortunate",
        message:
          "You add a spinning piece of mirror to your coconut bait and cast it far down the beach. The shark goes wild chasing the flashes and leaves the water wide open. But you have nothing to paddle on and the boat hasn't seen you, so you stand there and watch the shark have fun.",
        sharable: "So much excitement, so little rescue.",
      },
    },
    {
      alias: "plank-mounted-heliograph",
      name: "Sun Signal Board",
      traits: "Bright beam • Steady aim",
      verdict: {
        solved: true,
        adjective: "Clever",
        message:
          "CLEVER ESCAPE! You mount the bottle and mirror pieces on the steady wooden board and beam SOS flashes straight at the fishing boat. The captain flashes a light back, steers around the shark, and picks you up right off the beach!",
        sharable: "Rescued before lunch, like an absolute professional.",
      },
    },
    {
      alias: "decoy-towing-driftboard",
      name: "Decoy-Towing Driftboard",
      traits: "Floating board • Trailing shark bait",
      verdict: {
        solved: false,
        adjective: "Sincere",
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
        adjective: "Funny",
        message:
          "FUNNY ESCAPE! With your bottle horn tied to the wooden board, you paddle straight out, honking like a tugboat. The shark hates the noise and flees. The fishing boat crew laughs so hard that they almost forget to pull you aboard!",
        sharable: "You were rescued, and the crew has not stopped laughing.",
      },
    },
    {
      alias: "decoy-and-flash-escape-board",
      name: "Decoy-and-Flash Escape Board",
      traits: "Shark decoy • Signal paddle",
      verdict: {
        solved: true,
        adjective: "Shameful",
        message:
          "SHAMEFUL ESCAPE! You cast the tethered coconut decoy past the waves to keep the shark busy fighting a hollow fruit, then belly-flop onto the wooden board and paddle furiously toward the fishing boat while frantically flashing your broken mirror. You arrive soaking wet, dignity gone, and completely alive!",
        sharable: "You survived, but your dignity was lost at sea.",
      },
    },
    {
      alias: "decoy-and-signal-paddle-combo",
      name: "Shark Lure and Paddle",
      traits: "Busy shark • Flashing board",
      verdict: {
        solved: true,
        adjective: "Shameful",
        message:
          "SHAMEFUL ESCAPE! You toss out your coconut bait to keep the shark busy, then paddle out on your mirrored board, flashing sunlight and screaming the whole way, until the fishing boat crew hauls you aboard!",
        sharable: "You escaped in a way your family must never find out about.",
      },
    },
    {
      alias: "tethered-helio-decoy-rig",
      name: "Sunbeam and Shark Lure",
      traits: "Bright SOS beam • Flashing bait",
      verdict: {
        solved: true,
        adjective: "Best",
        message:
          "BEST ESCAPE! From the safety of the beach, you cast the glinting coconut decoy far down the shore to lure the shark away, while aiming a razor-sharp sunbeam straight at the fishing boat. Its rescue raft glides through the shark-free water to pick you up!",
        sharable: "That was a flawless escape, and you're allowed to brag about it.",
      },
    },
    {
      alias: "shore-battery-flare-decoy-kit",
      name: "Flare and Shark Lure",
      traits: "Dry flare • Busy shark",
      verdict: {
        solved: true,
        adjective: "Best",
        message:
          "BEST ESCAPE! You lure the shark away with your tethered coconut decoy, then fire your sun-dried flare cleanly into the sky. With the shark occupied and a bright red flare hanging overhead, the fishing boat sends a raft straight to your beach!",
        sharable: "The island never stood a chance against that brain.",
      },
    },
    {
      alias: "castaway-rube-goldberg-armada",
      name: "The Everything Raft",
      traits: "Six items combined • Maximum absurdity",
      verdict: {
        solved: true,
        adjective: "Legendary",
        message:
          "LEGENDARY ESCAPE! You lash six items into one floating contraption: a wooden board towing a mirror-baited coconut decoy, topped with a bottle foghorn, a sunbeam signal, and a sun-dried flare gun. You honk, flash, launch a flare, and distract the shark all at once, earning a standing ovation from the fishing boat crew!",
        sharable: "You just pulled off the most ridiculous rescue in history.",
      },
    },
    {
      alias: "shark-taxi",
      name: "Shark Taxi",
      traits: "Very fast • No brakes",
      verdict: {
        solved: true,
        adjective: "Shocking",
        message:
          "SHOCKING ESCAPE! You loop the line around the shark and dangle the coconut just out of its reach. It tows you across the water at top speed and drops you right beside the fishing boat. The crew has no questions, only screams!",
        sharable: "Nobody on that boat will ever believe what they saw.",
      },
    },
    {
      alias: "message-boat",
      name: "Message Boat",
      traits: "Tiny ship • Very long line",
      verdict: {
        solved: true,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! Your little bottle boat sails out on its line and gets tangled in the fishing boat's net. The crew follows the line all the way back to the beach, hoping for a giant fish. They get you instead!",
        sharable: "The crew was hoping for something better, but they got you.",
      },
    },
    {
      alias: "one-person-band",
      name: "One-Person Band",
      traits: "Loud • No talent needed",
      verdict: {
        solved: true,
        adjective: "Unserious",
        message:
          "UNSERIOUS ESCAPE! You drum on the board and toot the bottle at the same time, with great feeling. The fishing boat turns around and comes all the way to the beach to ask you to please stop!",
        sharable: "You were rescued as a favor to everyone nearby.",
      },
    },
    {
      alias: "disco-board",
      name: "Disco Board",
      traits: "Sparkly • Party lights",
      verdict: {
        solved: true,
        adjective: "Weird",
        message:
          "WEIRD ESCAPE! You stand the board in the sand with the mirror spinning from the top, and the whole beach fills with dancing lights. The crew thinks there's a party and comes ashore with snacks!",
        sharable: "You got rescued, and somehow there were snacks.",
      },
    },
    {
      alias: "wind-chime",
      name: "Wind Chime",
      traits: "Gentle tinkle • Very relaxing",
      verdict: {
        solved: false,
        adjective: "Tragic",
        message:
          "The mirror taps softly against the bottle in the sea breeze. It is so relaxing that you fall asleep. When you wake up, the fishing boat is a tiny dot.",
        sharable: "You found inner peace instead of a way home.",
      },
    },
    {
      alias: "hot-lunch",
      name: "Hot Lunch",
      traits: "Warm • Smells great",
      verdict: {
        solved: false,
        adjective: "Doomed",
        message:
          "You use the sunbeam to toast the last bits of coconut inside the shell. Lunch is delicious. The fishing boat passes by while you lick the bowl.",
        sharable: "Five stars for the food, zero stars for the escape.",
      },
    },
    {
      alias: "soggy-crossbow",
      name: "Soggy Crossbow",
      traits: "Looks dangerous • Still damp",
      verdict: {
        solved: false,
        adjective: "Ambitious",
        message:
          "You aim your mighty crossbow at the sky and pull the line. It goes *click*, then *drip*. The shark was worried for a second, but it feels fine now.",
        sharable: "For one second, you looked like you had a plan.",
      },
    },
    {
      alias: "flare-on-a-leash",
      name: "Flare on a Leash",
      traits: "Floating • Looks tasty",
      verdict: {
        solved: false,
        adjective: "Baffling",
        message:
          "You float the flare gun out in its coconut on the end of the line. The shark swallows the whole thing, burps, and waits for another one.",
        sharable: "The shark gives your escape plan a ten out of ten.",
      },
    },
    {
      alias: "island-cocktail",
      name: "Island Cocktail",
      traits: "Salty • Served in a coconut",
      verdict: {
        solved: false,
        adjective: "Epic",
        message:
          "You pour seawater from the bottle into the coconut and stir it with the flare gun. It looks like a fancy vacation drink and tastes like a wet boot. The boat sails on.",
        sharable: "You treated a disaster like a vacation, and it shows.",
      },
    },
    {
      alias: "toy-warship",
      name: "Toy Warship",
      traits: "One cannon • Sinks easily",
      verdict: {
        solved: false,
        adjective: "Valiant",
        message:
          "You launch your warship, with the flare gun as its cannon. It sails three feet, tips over, and sinks with honor. You salute from the beach.",
        sharable: "You gave the order, and everything went down from there.",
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
      adjective: "Pointless",
      message:
        "You hold your lump of junk up to the sky and wait to be rescued. The fishing boat sails on. The shark swims closer to get a better look at it, then leaves, disappointed.",
      sharable: "You had one island and zero good ideas.",
    },
  },
};
