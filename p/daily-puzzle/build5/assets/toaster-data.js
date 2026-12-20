const SCENARIO = {
  emoji: "🦖",
  description:
    "Your toaster time machine worked! You're back in the age of the <strong>dinosaurs</strong>, but a weird bug has jammed the controls. Now hungry dinosaurs are closing in fast. Combine your items to fix the machine or fight them off!",

  initialItems: [
    "toaster",
    "fork",
    "butter-knife",
    "dish-towel",
    "string",
    "frying-pan",
    "oven-mitt",
  ],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // =========================================================================
    // TIER 2: ALL 21 STARTING PAIRS (C(7,2) = 21, sorted keys)
    // =========================================================================
    "fork|toaster": "spark-rig",
    "butter-knife|toaster": "wedged-toaster",
    "dish-towel|toaster": "wrapped-toaster",
    "string|toaster": "pulley-toaster",
    "frying-pan|toaster": "pan-shield-toaster",
    "oven-mitt|toaster": "insulated-toaster",

    "butter-knife|fork": "prying-duo",
    "dish-towel|fork": "padded-fork",
    "fork|string": "tethered-fork",
    "fork|frying-pan": "spork-club",
    "fork|oven-mitt": "mitten-prong",

    "butter-knife|dish-towel": "covered-blade",
    "butter-knife|string": "knife-line",
    "butter-knife|frying-pan": "scraper-pan",
    "butter-knife|oven-mitt": "guarded-blade",

    "dish-towel|string": "sling-cloth",
    "dish-towel|frying-pan": "muffled-pan",
    "dish-towel|oven-mitt": "double-pad",

    "frying-pan|string": "flail-pan",
    "oven-mitt|string": "tethered-mitt",
    "frying-pan|oven-mitt": "heavy-gauntlet",

    // =========================================================================
    // TIER 3: ALL 35 THREE-ITEM COMBINATIONS (C(7,3) = 35, sorted keys)
    // =========================================================================
    // --- Toaster + Fork + X ---
    "butter-knife|spark-rig": "bridged-timer-rig",
    "dish-towel|spark-rig": "cloth-shielded-spark-rig",
    "spark-rig|string": "pull-spark-rig",
    "frying-pan|spark-rig": "arc-skillet-rig",
    "oven-mitt|spark-rig": "insulated-spark-rig",

    // --- Toaster + Butter Knife + X ---
    "dish-towel|wedged-toaster": "padded-wedged-toaster",
    "string|wedged-toaster": "remote-lever-rig",
    "frying-pan|wedged-toaster": "armored-lever-toaster",
    "oven-mitt|wedged-toaster": "mitt-wedged-toaster",

    // --- Toaster + Dish Towel + X ---
    "string|wrapped-toaster": "tow-wrapped-toaster",
    "frying-pan|wrapped-toaster": "quilted-pan-toaster",
    "oven-mitt|wrapped-toaster": "double-wrapped-toaster",

    // --- Toaster + String + X ---
    "frying-pan|pulley-toaster": "skillet-tow-toaster",
    "oven-mitt|pulley-toaster": "mitt-pulley-toaster",

    // --- Toaster + Frying Pan + Oven Mitt ---
    "oven-mitt|pan-shield-toaster": "fortified-jump-toaster",

    // --- Fork + Butter Knife + X ---
    "dish-towel|prying-duo": "wrapped-pry-tool",
    "prying-duo|string": "tethered-pry-tool",
    "frying-pan|prying-duo": "jagged-club",
    "oven-mitt|prying-duo": "guarded-pry-tool",

    // --- Fork + Dish Towel + X ---
    "padded-fork|string": "tethered-pad-fork",
    "frying-pan|padded-fork": "padded-spork-club",
    "oven-mitt|padded-fork": "soft-prong-mitt",

    // --- Fork + String + X ---
    "frying-pan|tethered-fork": "fork-flail-pan",
    "oven-mitt|tethered-fork": "tethered-mitt-prong",

    // --- Fork + Frying Pan + Oven Mitt ---
    "oven-mitt|spork-club": "gauntlet-spork-club",

    // --- Butter Knife + Dish Towel + X ---
    "covered-blade|string": "tethered-covered-blade",
    "covered-blade|frying-pan": "muffled-scraper-pan",
    "covered-blade|oven-mitt": "double-guarded-blade",

    // --- Butter Knife + String + X ---
    "frying-pan|knife-line": "blade-flail-pan",
    "knife-line|oven-mitt": "tethered-guarded-blade",

    // --- Butter Knife + Frying Pan + Oven Mitt ---
    "oven-mitt|scraper-pan": "gauntlet-scraper-pan",

    // --- Dish Towel + String + X ---
    "frying-pan|sling-cloth": "cloth-flail-pan",
    "oven-mitt|sling-cloth": "mitt-sling",

    // --- Dish Towel + Frying Pan + Oven Mitt ---
    "muffled-pan|oven-mitt": "armored-cushion-pan",

    // --- Frying Pan + String + Oven Mitt ---
    "flail-pan|oven-mitt": "gauntlet-flail",

    // =========================================================================
    // TIER 4+: WEAPON ESCALATION & TIME MACHINE ESCAPE FINISHERS
    // =========================================================================
    "jagged-club|string": "spiked-flail",
    "spiked-flail|toaster": "shock-flail",
    "sling-cloth|toaster": "lizard-slingshot",
    "butter-knife|insulated-spark-rig": "stable-jump-rig",
    "stable-jump-rig|string": "timed-rift-rig",
    "fork|wedged-toaster": "shorted-rig",
    "fork|insulated-toaster": "smoking-mitt",
  },

  items: [
    // =========================================================================
    // TIER 1: STARTING ITEMS (7)
    // =========================================================================
    {
      alias: "toaster",
      name: "Toaster",
      traits: "Heavy • Sparking",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Mighty",
        message: "You shake the toaster. A sad spark pops out while heavy footsteps get closer.",
        sharable: "The toaster had other plans for your timeline.",
      },
    },
    {
      alias: "fork",
      name: "Fork",
      traits: "Metal • Pointy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Noble",
        message: "You hold up a fork at a giant lizard. It blinks and keeps walking toward you.",
        sharable: "The dinosaurs were not impressed, and neither are we.",
      },
    },
    {
      alias: "butter-knife",
      name: "Butter Knife",
      traits: "Dull • Flat",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Glorious",
        message: "You wave a dull butter knife at prehistoric teeth. Zero effect.",
        sharable: "You were the least scary thing in the whole Cretaceous.",
      },
    },
    {
      alias: "dish-towel",
      name: "Dish Towel",
      traits: "Thick • Cloth",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Brave",
        message: "You snap the dish towel like a matador. A passing raptor cocks its head.",
        sharable: "Sixty-six million years of history, and you made it awkward.",
      },
    },
    {
      alias: "string",
      name: "String",
      traits: "Thin • Long",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Wobbly",
        message: "You pull out a piece of string as the ground trembles.",
        sharable: "You had a time machine and still ran out of time.",
      },
    },
    {
      alias: "frying-pan",
      name: "Frying Pan",
      traits: "Heavy • Loud",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Brief",
        message: "You clang the frying pan once. It echoes off the ferns and draws curious eyes.",
        sharable: "Somewhere, a dinosaur is telling its friends about you.",
      },
    },
    {
      alias: "oven-mitt",
      name: "Oven Mitt",
      traits: "Thick • Heatproof",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Bold",
        message: "You slip on the oven mitt. Your hand is cozy, though the dinosaurs look hungry.",
        sharable: "You faced the dinosaurs with confidence and nothing else.",
      },
    },

    // =========================================================================
    // TIER 2: STARTING PAIRS (21)
    // =========================================================================
    {
      alias: "spark-rig",
      name: "Spark Rig",
      traits: "Live • Risky",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Dramatic",
        message: "The fork bridges the coils and shoots bright sparks across the grass, startling nearby brush.",
        sharable: "You invented time travel, then immediately regretted it.",
      },
    },
    {
      alias: "wedged-toaster",
      name: "Wedged Toaster",
      traits: "Jammed • Sturdy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Honest",
        message: "You wedge the blade into the jammed lever. The slot clicks free, though the jump still won't lock.",
        sharable: "So close to home, and only sixty-six million years off.",
      },
    },
    {
      alias: "wrapped-toaster",
      name: "Wrapped Toaster",
      traits: "Safe • Bulky",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Confident",
        message: "You wrap the hot toaster in cloth. Safe to handle, still stuck in the past.",
        sharable: "You stayed calm, which was your first mistake.",
      },
    },
    {
      alias: "pulley-toaster",
      name: "Pulley Toaster",
      traits: "Tethered • Awkward",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Chaotic",
        message: "You tie string to the handle and tug. The toaster drags a few inches and tilts.",
        sharable: "Progress was made, but not in any useful direction.",
      },
    },
    {
      alias: "pan-shield-toaster",
      name: "Pan Shield Toaster",
      traits: "Armored • Clunky",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Spectacular",
        message: "You brace the pan against the toaster. Tougher to dent, much harder to carry.",
        sharable: "You were ready for anything except dinosaurs.",
      },
    },
    {
      alias: "insulated-toaster",
      name: "Insulated Toaster",
      traits: "Shielded • Steady",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Painful",
        message: "You wrap the sparking housing safely in the oven mitt. Warm to the touch and steadier to wire.",
        sharable: "Safety first, survival second.",
      },
    },
    {
      alias: "prying-duo",
      name: "Prying Duo",
      traits: "Handy • Sharp",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Legendary",
        message: "Fork and blade together make a neat pry tool, though nothing moves the time dial yet.",
        sharable: "Great effort, wrong era.",
      },
    },
    {
      alias: "padded-fork",
      name: "Padded Fork",
      traits: "Soft • Odd",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Creative",
        message: "You wrap cloth around the prongs. Completely harmless to both you and the lizards.",
        sharable: "The dinosaurs felt a little sorry for you.",
      },
    },
    {
      alias: "tethered-fork",
      name: "Tethered Fork",
      traits: "Reach • Swingy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Earnest",
        message: "You swing the string-tied fork in a circle. A giant beetle ducks underneath.",
        sharable: "Even the prehistoric bugs saw that one coming.",
      },
    },
    {
      alias: "spork-club",
      name: "Spork Club",
      traits: "Blunt • Pronged",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Humbling",
        message: "You lash the fork onto the pan handle like a stubby mace. Good for thwacking small scavengers.",
        sharable: "You picked a fight with the Cretaceous, and the Cretaceous won.",
      },
    },
    {
      alias: "mitten-prong",
      name: "Mitten Prong",
      traits: "Protected • Awkward",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Heroic",
        message: "Holding a fork through a thick oven mitt gives you a clumsy grip.",
        sharable: "Evolution took one look at you and started over.",
      },
    },
    {
      alias: "covered-blade",
      name: "Covered Blade",
      traits: "Muffled • Safe",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Embarrassing",
        message: "The dull blade is wrapped in cloth. Neat and tidy, not remotely threatening.",
        sharable: "You were very responsible, and then you were lunch.",
      },
    },
    {
      alias: "knife-line",
      name: "Knife Line",
      traits: "Weighted • Taut",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Unfortunate",
        message: "You tie string to the butter knife and toss it. It flops into a fern.",
        sharable: "You missed your chance, your target, and your century.",
      },
    },
    {
      alias: "scraper-pan",
      name: "Scraper Pan",
      traits: "Wide • Flat",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Sincere",
        message: "You brace the flat blade against the pan rim. Good for scraping mud, bad against teeth.",
        sharable: "Historians will leave this part out.",
      },
    },
    {
      alias: "guarded-blade",
      name: "Guarded Blade",
      traits: "Safe • Grip-Friendly",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Tragic",
        message: "You hold the dull blade in a padded mitt. Safe for your hand, still dull.",
        sharable: "Nobody has ever lost to a dinosaur so carefully.",
      },
    },
    {
      alias: "sling-cloth",
      name: "Sling Cloth",
      traits: "Looped • Stretchy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Doomed",
        message: "You loop the string through the towel into a makeshift sling.",
        sharable: "You had a plan right up until you needed one.",
      },
    },
    {
      alias: "muffled-pan",
      name: "Muffled Pan",
      traits: "Quiet • Padded",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Ambitious",
        message: "Wrapping the pan in a dish towel deadens the clang—great for stealth, terrible for noise.",
        sharable: "You went quietly, at least.",
      },
    },
    {
      alias: "double-pad",
      name: "Double Pad",
      traits: "Extra-Thick • Soft",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Baffling",
        message: "Doubling up cloth and mitt makes a cushiony pad that cushions nothing of importance.",
        sharable: "The dinosaurs found you adorable, then delicious.",
      },
    },
    {
      alias: "flail-pan",
      name: "Flail Pan",
      traits: "Swinging • Heavy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Epic",
        message: "You swing the string-tied frying pan on a cord. Watch your own shins.",
        sharable: "The biggest danger to you today was you.",
      },
    },
    {
      alias: "tethered-mitt",
      name: "Tethered Mitt",
      traits: "Dangling • Soft",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Valiant",
        message: "You tie string to the oven mitt and dangle it. A curious lizard sniffs it.",
        sharable: "You made a new friend, and it has very large teeth.",
      },
    },
    {
      alias: "heavy-gauntlet",
      name: "Heavy Gauntlet",
      traits: "Sturdy • Protective",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Messy",
        message: "Strapping the skillet onto the oven mitt creates a heavy forearm guard.",
        sharable: "You looked like a hero for almost four seconds.",
      },
    },

    // =========================================================================
    // TIER 3: ALL 35 THREE-ITEM COMBINATIONS DEFINED
    // =========================================================================
    {
      alias: "bridged-timer-rig",
      name: "Bridged Timer Rig",
      traits: "Buzzing • Overheated",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Questionable",
        message: "The knife bridges another contact on the sparking toaster. It buzzes loudly but won't lock onto a date.",
        sharable: "Your time machine would like to speak to a manager.",
      },
    },
    {
      alias: "cloth-shielded-spark-rig",
      name: "Cloth-Shielded Spark Rig",
      traits: "Smoldering • Partially Safe",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Clumsy",
        message: "The towel blocks stray sparks from your face, though the cloth starts to singe near the coils.",
        sharable: "You nearly wiped out the dinosaurs ahead of schedule.",
      },
    },
    {
      alias: "pull-spark-rig",
      name: "Pull Spark Rig",
      traits: "Remote • Flickering",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Total",
        message: "Tugging the string flickers the sparking fork-bridge from a few steps back without opening a rift.",
        sharable: "You put on a lovely show for the dinosaurs.",
      },
    },
    {
      alias: "arc-skillet-rig",
      name: "Arc Skillet Rig",
      traits: "Crackling • Heavy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Impressive",
        message: "Sparks jump across the pan rim with a sharp pop, making nearby lizards jump back a step.",
        sharable: "The dinosaurs took one step back, then two steps forward.",
      },
    },
    {
      alias: "insulated-spark-rig",
      name: "Insulated Spark Rig",
      traits: "Safe Grip • Live Coils",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Awkward",
        message: "With the oven mitt shielding your hand, you hold the sparking fork-rig steady—still missing a clean jump lock.",
        sharable: "You were one good idea away from going home.",
      },
    },
    {
      alias: "padded-wedged-toaster",
      name: "Padded Wedged Toaster",
      traits: "Quiet • Unjammed",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Classic",
        message: "The lever is wedged free and muffled in cloth, but the time circuit still needs power to jump.",
        sharable: "Your time machine is fine, but your timing is not.",
      },
    },
    {
      alias: "remote-lever-rig",
      name: "Remote Lever Rig",
      traits: "Long-Reach • Tugs",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Clever",
        message: "CLEVER ESCAPE! From behind cover you yank the unjammed lever on a string right as jaws snap shut—warping home in a flash.",
        sharable: "You outsmarted the dinosaurs and made it home for breakfast.",
      },
    },
    {
      alias: "armored-lever-toaster",
      name: "Armored Lever Toaster",
      traits: "Skillet-Backed • Unjammed",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Hopeful",
        message: "A stray claw dings the pan instead of breaking the wedged lever, though you still can't trigger a jump.",
        sharable: "You won the battle and missed your ride home.",
      },
    },
    {
      alias: "mitt-wedged-toaster",
      name: "Mitt Wedged Toaster",
      traits: "Heat-Safe • Unjammed",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Memorable",
        message: "You adjust the wedged lever safely in your oven mitt, but the timer stays stubbornly stuck.",
        sharable: "Have you tried turning the Cretaceous off and on again?",
      },
    },
    {
      alias: "tow-wrapped-toaster",
      name: "Tow-Wrapped Toaster",
      traits: "Cushioned • Leashed",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Mighty",
        message: "You drag the cloth-wrapped toaster along on a string. Cozy, cushioned, and still in the past.",
        sharable: "You went for a nice walk at the worst moment in history.",
      },
    },
    {
      alias: "quilted-pan-toaster",
      name: "Quilted Pan Toaster",
      traits: "Padded • Bulky",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Noble",
        message: "Towel and pan pad the toaster heavily, turning it into a clumsy brick.",
        sharable: "Bold design, terrible results.",
      },
    },
    {
      alias: "double-wrapped-toaster",
      name: "Double-Wrapped Toaster",
      traits: "Extra-Safe • Warm",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Glorious",
        message: "Wrapped in both towel and mitt, the toaster won't burn you—nor will it warp you home yet.",
        sharable: "Your warranty does not cover the Cretaceous.",
      },
    },
    {
      alias: "skillet-tow-toaster",
      name: "Skillet Tow Toaster",
      traits: "Clanking • Leashed",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Brave",
        message: "Dragging the pan and toaster together makes a loud clatter that draws curious stares.",
        sharable: "Every dinosaur for miles now knows where you are.",
      },
    },
    {
      alias: "mitt-pulley-toaster",
      name: "Mitt Pulley Toaster",
      traits: "Tethered • Protected",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Wobbly",
        message: "You pull the cord while wearing the mitt, nudging the toaster sideways without opening a rift.",
        sharable: "You moved through space, but sadly not through time.",
      },
    },
    {
      alias: "fortified-jump-toaster",
      name: "Fortified Jump Toaster",
      traits: "Armored • Insulated",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Brief",
        message: "Pan armor and oven-mitt insulation keep the toaster intact under heavy bumps, though power is still low.",
        sharable: "The time machine will survive, but you might not.",
      },
    },
    {
      alias: "wrapped-pry-tool",
      name: "Wrapped Pry Tool",
      traits: "Cushioned Grip • Sharp Tip",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Bold",
        message: "A towel-wrapped handle gives you a comfortable grip on the fork-and-blade pry combo.",
        sharable: "At least you were comfortable at the end.",
      },
    },
    {
      alias: "tethered-pry-tool",
      name: "Tethered Pry Tool",
      traits: "Leashed • Pokey",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Dramatic",
        message: "Tying string to the pry duo lets you dangle it at arm's length—still not a time fix.",
        sharable: "You kept your distance, but the dinosaurs did not.",
      },
    },
    {
      alias: "jagged-club",
      name: "Jagged Club",
      traits: "Rough • Hard-Hitting",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Honest",
        message: "Wedging the blade and prongs onto the pan gives your club serious bite against mid-sized dinos.",
        sharable: "You were briefly near the top of the food chain.",
      },
    },
    {
      alias: "guarded-pry-tool",
      name: "Guarded Pry Tool",
      traits: "Hand-Safe • Pronged",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Confident",
        message: "The oven mitt protects your palm while you hold the fork-and-blade pry duo.",
        sharable: "Not a scratch on you, until the dinosaurs arrived.",
      },
    },
    {
      alias: "tethered-pad-fork",
      name: "Tethered Pad Fork",
      traits: "Soft • Swinging",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Chaotic",
        message: "You swing a cloth-padded fork on a string. A passing lizard yawns.",
        sharable: "You bored a dinosaur, which is technically a world first.",
      },
    },
    {
      alias: "padded-spork-club",
      name: "Padded Spork Club",
      traits: "Muffled Hit • Pronged",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Spectacular",
        message: "Padding the pan-fork club muffles the whack, which takes some of the punch out of your swing.",
        sharable: "You brought kindness to a dinosaur fight.",
      },
    },
    {
      alias: "soft-prong-mitt",
      name: "Soft Prong Mitt",
      traits: "Padded • Stubby",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Painful",
        message: "Cloth and mitt cushion a small fork, leaving it more comical than intimidating.",
        sharable: "The dinosaurs laughed, and then they ate.",
      },
    },
    {
      alias: "fork-flail-pan",
      name: "Fork Flail Pan",
      traits: "Swinging • Pronged",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Legendary",
        message: "Swinging the pan and fork on a line creates a wide, clattering arc—careful not to snag your own feet.",
        sharable: "It was chaos, and most of it was your fault.",
      },
    },
    {
      alias: "tethered-mitt-prong",
      name: "Tethered Mitt Prong",
      traits: "Dangling • Protected",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Creative",
        message: "You dangle the string-tied mitt and fork at a curious raptor. It sniffs and backs up slightly.",
        sharable: "A dinosaur judged you, and it was right.",
      },
    },
    {
      alias: "gauntlet-spork-club",
      name: "Gauntlet Spork Club",
      traits: "Armored Swing • Blunt",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Earnest",
        message: "Wearing the mitt while wielding the pan-fork club gives you a solid, controlled swing.",
        sharable: "Excellent form, shame about the dinosaurs.",
      },
    },
    {
      alias: "tethered-covered-blade",
      name: "Tethered Covered Blade",
      traits: "Leashed • Dull",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Humbling",
        message: "You toss the cloth-wrapped butter knife on a string. It lands softly on a fern.",
        sharable: "That was the gentlest attack in all of history.",
      },
    },
    {
      alias: "muffled-scraper-pan",
      name: "Muffled Scraper Pan",
      traits: "Quiet • Flat-Edged",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Heroic",
        message: "A quiet pan-and-blade scraper with zero clang—handy for sneaking, weak for fighting.",
        sharable: "You snuck up on the dinosaurs and then had no follow-up.",
      },
    },
    {
      alias: "double-guarded-blade",
      name: "Double Guarded Blade",
      traits: "Ultra-Safe • Dull",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Embarrassing",
        message: "Wrapped in cloth and held in an oven mitt, this dull blade couldn't hurt anyone.",
        sharable: "No dinosaurs were harmed in the making of this disaster.",
      },
    },
    {
      alias: "blade-flail-pan",
      name: "Blade Flail Pan",
      traits: "Swinging • Heavy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Unfortunate",
        message: "You whirl the string-tied pan and blade in a wide arc, keeping small scavengers at bay.",
        sharable: "The small dinosaurs respect you now, but the big ones do not.",
      },
    },
    {
      alias: "tethered-guarded-blade",
      name: "Tethered Guarded Blade",
      traits: "Leashed • Padded",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Sincere",
        message: "A string-tied, mitt-held dull blade—safe to handle, not enough to stop a charger.",
        sharable: "You were perfectly safe from everything except the dinosaurs.",
      },
    },
    {
      alias: "gauntlet-scraper-pan",
      name: "Gauntlet Scraper Pan",
      traits: "Armored • Wide",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Tragic",
        message: "The padded mitt braces your wrist while you hold the skillet-and-blade scraper.",
        sharable: "You braced for impact, and impact showed up.",
      },
    },
    {
      alias: "cloth-flail-pan",
      name: "Cloth Flail Pan",
      traits: "Padded Swing • Heavy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Doomed",
        message: "The towel-wrapped pan swings smoothly on its string without clanging too loudly.",
        sharable: "Smooth moves, tragic ending.",
      },
    },
    {
      alias: "mitt-sling",
      name: "Mitt Sling",
      traits: "Looped • Padded",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Ambitious",
        message: "You rig the string and towel into a padded sling around the oven mitt.",
        sharable: "Future scientists will be very confused by your fossil.",
      },
    },
    {
      alias: "armored-cushion-pan",
      name: "Armored Cushion Pan",
      traits: "Shock-Absorbing • Sturdy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Baffling",
        message: "Towel and mitt cushion the skillet nicely against bumps, though it still needs a purpose.",
        sharable: "You were prepared for a completely different problem.",
      },
    },
    {
      alias: "gauntlet-flail",
      name: "Gauntlet Flail",
      traits: "Heavy Swing • Protected",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Epic",
        message: "With your swinging hand protected by the mitt, you whip the string-tied pan with confidence.",
        sharable: "You had all the confidence of someone about to be eaten.",
      },
    },

    // =========================================================================
    // TIER 4+: WEAPON ESCALATION & TIME MACHINE ESCAPE FINISHERS
    // =========================================================================
    {
      alias: "spiked-flail",
      name: "Spiked Flail",
      traits: "Long-Reach • Brutal",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Valiant",
        message: "You whip the jagged pan-club on a taut line—keeping snapping jaws well back.",
        sharable: "The dinosaurs gave you space, just not a way home.",
      },
    },
    {
      alias: "shock-flail",
      name: "Shock Flail",
      traits: "Crackling • Swinging",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message: "LUCKY ESCAPE! Your crackling flail sends a loud snap and bright arc that drives the pack back just long enough for the toaster to jump home!",
        sharable: "You made it home, and the dinosaurs need a minute.",
      },
    },
    {
      alias: "lizard-slingshot",
      name: "Lizard Slingshot",
      traits: "Wild • Loud",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Messy",
        message: "You launch the clattering toaster with the sling. It thuds into a fern and flashes once, scattering small dinos.",
        sharable: "You threw away your best chance of getting home.",
      },
    },
    {
      alias: "stable-jump-rig",
      name: "Stable Jump Rig",
      traits: "Insulated • Powered",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message: "BEST ESCAPE! The mitt blocks the sparks, the fork keeps the power on, and the butter knife frees the jammed lever. The toaster hums to life and pulls you straight back to your kitchen without a scratch.",
        sharable: "You broke time, fixed it, and were home before breakfast.",
      },
    },
    {
      alias: "timed-rift-rig",
      name: "Timed Rift Rig",
      traits: "Chaotic • Dramatic",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Funny",
        message: "FUNNY ESCAPE! You trigger the stabilized, remote-pulled toaster just as a dinosaur charges—blasting home in a hail of toast crumbs.",
        sharable: "You got home, but you made it weird.",
      },
    },
    {
      alias: "shorted-rig",
      name: "Shorted Rig",
      traits: "Unjammed • Sparking",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Fried",
        message:
          "With the butter knife already wedged in the lever, you jam the fork into the coils. The fork touches the knife, there's a blinding flash, and the toaster lets out one long sad beep before going dark for good.",
        sharable: "You had one way home, and you fried it.",
      },
    },
    {
      alias: "smoking-mitt",
      name: "Smoking Mitt",
      traits: "Insulated • Sparking",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Smoky",
        message:
          "You push the fork in through the oven mitt wrapped around the toaster. Sparks catch the mitt, and the whole thing starts to smoke like a campfire. Every dinosaur nearby turns to sniff the air.",
        sharable: "You sent up a smoke signal for every dinosaur in the valley.",
      },
    },
  ],

  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "Clunky • Pointless",
    verdict: {
      solved: false,
      score: 1,
      adjective: "Pointless",
      message: "You shake your pile of junk at the dinosaurs. It falls apart in your hands, and they step over the pieces to get to you.",
      sharable: "You had all of history to work with, and you made this.",
    },
  },
};