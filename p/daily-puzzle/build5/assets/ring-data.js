/**
 * Escapable scenario "ring". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Check it with inspect.html?id=ring
 */
const SCENARIO = {
  emoji: "💍",
  description:
    "The outdoor wedding starts in 10 minutes, and you just dropped the <strong>platinum diamond ring</strong> straight through the iron bars of a street storm drain! It rests on damp leaves three feet down while the bride's mother walks toward you. Combine your items and save the wedding!",

  initialItems: ["cider", "flashlight", "gum", "magnet", "silk", "stick"],

  // Two item aliases, sorted and joined with "|" -> alias of the item they make.
  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Two starting items
    "cider|flashlight": "glowing-cider",
    "cider|magnet": "magnet-bottle",
    "flashlight|silk": "soft-lantern",
    "magnet|silk": "magnet-on-a-cloth",
    "gum|stick": "sticky-telescoping-grabber",
    "flashlight|stick": "illuminated-periscope-probe",
    "magnet|stick": "telescoping-taco-wand",
    "cider|stick": "cider-battering-ram",
    "silk|stick": "miniature-surrender-flag",
    "gum|magnet": "sticky-taco-magnet",
    "flashlight|gum": "glowing-gum-blob",
    "cider|gum": "mint-cider-foam-bomb",
    "gum|silk": "sticky-yo-yo-snare",
    "flashlight|magnet": "magnetic-steel-ring-pair",
    "cider|silk": "cider-lubricated-sleeve",
    // Three starting items. Some can be combined in any order, and some can't.
    "gum|illuminated-periscope-probe": "illuminated-precision-gum-probe",
    "illuminated-periscope-probe|magnet": "telescoping-steel-tab-spatula",
    "gum|miniature-surrender-flag": "extended-sticky-lasso",
    "cider|sticky-yo-yo-snare": "pressurized-foam-geyser-net",
    "cider|miniature-surrender-flag": "long-reach-cider-mop",
    "illuminated-periscope-probe|silk": "illuminated-silk-grappler",
    "flashlight|sticky-telescoping-grabber": "lit-gum-stick",
    "glowing-gum-blob|stick": "lit-gum-stick",
    "flashlight|telescoping-taco-wand": "telescoping-steel-tab-spatula",
    "magnetic-steel-ring-pair|stick": "telescoping-steel-tab-spatula",
    "flashlight|miniature-surrender-flag": "illuminated-silk-grappler",
    "stick|sticky-yo-yo-snare": "extended-sticky-lasso",
    "cider-lubricated-sleeve|stick": "long-reach-cider-mop",
    "mint-cider-foam-bomb|silk": "pressurized-foam-geyser-net",
    "cider|telescoping-taco-wand": "grate-lifter",
    "magnet-bottle|stick": "grate-lifter",
    "cider-battering-ram|magnet": "grate-lifter",
    "stick|sticky-taco-magnet": "sticky-magnet-wand",
    "gum|telescoping-taco-wand": "sticky-magnet-wand",
    "magnet|sticky-telescoping-grabber": "sticky-magnet-wand",
    "glowing-cider|silk": "candlelit-toast",
    "cider|soft-lantern": "candlelit-toast",
    "flashlight|mint-cider-foam-bomb": "glowing-foam-party",
    "glowing-cider|gum": "glowing-foam-party",
    "cider|glowing-gum-blob": "glowing-foam-party",
    "cider-lubricated-sleeve|gum": "sticky-glove",
    "magnet|miniature-surrender-flag": "fishing-rod",
    "magnet-on-a-cloth|stick": "fishing-rod",
    "silk|telescoping-taco-wand": "magic-wand",
    "soft-lantern|stick": "wedding-lantern",
    "silk|sticky-telescoping-grabber": "giant-lollipop",
    "magnet|soft-lantern": "ghost-lamp",
    "magnetic-steel-ring-pair|silk": "ghost-lamp",
    "magnet-bottle|silk": "wedding-gift",
    "cider|magnet-on-a-cloth": "wedding-gift",
    "magnet|mint-cider-foam-bomb": "bottle-rocket",
    "cider|sticky-taco-magnet": "bottle-rocket",
    "gum|magnet-bottle": "bottle-rocket",
    "mint-cider-foam-bomb|stick": "foam-blaster",
    "cider-battering-ram|gum": "foam-blaster",
    "glowing-cider|stick": "fancy-torch",
    "cider-battering-ram|flashlight": "fancy-torch",
    "flashlight|magnet-bottle": "bottle-lamp",
    "cider|magnetic-steel-ring-pair": "bottle-lamp",
    "glowing-cider|magnet": "bottle-lamp",
    "flashlight|sticky-taco-magnet": "stick-on-spotlight",
    "gum|magnetic-steel-ring-pair": "stick-on-spotlight",
    "flashlight|sticky-yo-yo-snare": "glowing-yo-yo",
    "glowing-gum-blob|silk": "glowing-yo-yo",
    "magnet|sticky-yo-yo-snare": "sticky-pendulum",
    "gum|magnet-on-a-cloth": "sticky-pendulum",
    "silk|sticky-taco-magnet": "sticky-pendulum",
    // Four starting items
    "fishing-rod|gum": "sticky-fishing-rod",
    "stick|sticky-pendulum": "sticky-fishing-rod",
    "silk|sticky-magnet-wand": "sticky-fishing-rod",
    "gum|illuminated-silk-grappler": "deluxe-ring-rescuer",
    "glowing-yo-yo|stick": "deluxe-ring-rescuer",
    "illuminated-precision-gum-probe|silk": "deluxe-ring-rescuer",
    "extended-sticky-lasso|flashlight": "deluxe-ring-rescuer",
  },

  items: [
    // --- Starting items ---
    {
      alias: "cider",
      name: "Sparkling Cider",
      traits: "Very fizzy • Sticky sweet",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Brave",
        message:
          "You pour sparkling cider down the storm drain hoping to flush the leaves away. Instead, the rush of liquid washes the ring straight down the city pipe.",
        sharable:
          "The wedding is in 10 minutes, and you somehow made it worse.",
      },
    },
    {
      alias: "flashlight",
      name: "Flashlight",
      traits: "Bright beam • Steel key ring",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Wobbly",
        message:
          "You shine the tiny LED beam into the drain. You can see the diamond sparkling clearly three feet down, but light beams cannot lift platinum.",
        sharable: "You now know exactly how much trouble you are in.",
      },
    },
    {
      alias: "gum",
      name: "Chewing Gum",
      traits: "Sticky when chewed • Minty",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Brief",
        message:
          "You chew two pieces of mint gum and drop the wad down the grate hoping it bounces back with the ring. It just sticks to a wet leaf.",
        sharable: "The groom should have picked a different best man.",
      },
    },
    {
      alias: "magnet",
      name: "Fridge Magnet",
      traits: "Small magnet • Sticks to steel",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Bold",
        message:
          "You lower the fridge magnet through the grate. Platinum and diamonds are non-magnetic, so the magnet clanks uselessly against the iron bars.",
        sharable: "The bride's mother saw the whole thing.",
      },
    },
    {
      alias: "silk",
      name: "Silk Handkerchief",
      traits: "12-inch smooth cloth • Strong weave",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Dramatic",
        message:
          "You lower a corner of your silk handkerchief into the drain like a tiny rope. It brushes softly over the leaves and comes back up empty.",
        sharable: "Quick, start practicing your apology speech.",
      },
    },
    {
      alias: "stick",
      name: "Selfie Stick",
      traits: "3ft telescoping rod • Phone clamp",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Honest",
        message:
          "You extend the selfie stick between the iron bars and poke at the ring like a putter. You only nudge it deeper into the damp leaves.",
        sharable: "The ring was in trouble before, and then you made it worse.",
      },
    },

    // --- Combined items ---
    {
      alias: "glowing-cider",
      name: "Glowing Cider",
      traits: "Bubbly • Softly lit",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Confident",
        message:
          "You shine the flashlight through the cider bottle and it glows like a golden lamp. It is a lovely centerpiece, but the ring is still three feet down.",
        sharable: "Wonderful effort, but there is still no ring.",
      },
    },
    {
      alias: "magnet-bottle",
      name: "Magnet Bottle",
      traits: "Heavy • Magnetic cap",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Chaotic",
        message:
          "The magnet snaps onto the metal cap of the cider bottle and stays there. You have rescued a bottle cap. The ring is not impressed.",
        sharable: "The ring is not impressed, and neither is the groom.",
      },
    },
    {
      alias: "soft-lantern",
      name: "Soft Lantern",
      traits: "Warm glow • Romantic",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Spectacular",
        message:
          "You drape the silk handkerchief over the flashlight and get a soft, romantic glow. It is perfect lighting for telling the groom that the ring is gone.",
        sharable: "Ten minutes to go, and you chose this.",
      },
    },
    {
      alias: "magnet-on-a-cloth",
      name: "Magnet on a Cloth",
      traits: "Dangling • Too short",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Painful",
        message:
          "You tie the magnet into a corner of the silk handkerchief and dangle it through the bars. It is too short to reach, and the ring isn't magnetic anyway.",
        sharable: "That was never going to work, but thank you for trying.",
      },
    },
    {
      alias: "sticky-telescoping-grabber",
      name: "Gum on a Stick",
      traits: "3ft reach • Sticky tip",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Obvious",
        message:
          "OBVIOUS ESCAPE! You put gum on a stick and poke the ring with it. It sticks. That's it, that's the whole plan. The ring comes up covered in gum and wet leaves, and nobody claps.",
        sharable: "Yes, you won. No, nobody is impressed.",
      },
    },
    {
      alias: "illuminated-periscope-probe",
      name: "Flashlight on a Stick",
      traits: "3ft reach • Spotlight tip",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Legendary",
        message:
          "You clamp the flashlight onto the selfie stick and lower a lit inspection rod into the drain. You have a clear view of the ring, but nothing to grab it with.",
        sharable: "You were one small step away from being a hero.",
      },
    },
    {
      alias: "telescoping-taco-wand",
      name: "Long Magnet Wand",
      traits: "3ft reach • Magnet tip",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Creative",
        message:
          "You lower the magnet wand right onto the ring, and nothing happens. Magnets don't work on platinum, genius. Most people learn that in school. You do pull up a rusty bottle cap, so congratulations on your new ring.",
        sharable: "This wedding may need a new plan and a new best man.",
      },
    },
    {
      alias: "cider-battering-ram",
      name: "Cider Battering Ram",
      traits: "Heavy bottle • Flimsy reach",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Earnest",
        message:
          "You clamp the heavy cider bottle onto the thin selfie stick and lower it in. The rod buckles and drops the bottle onto the leaves, burying the ring in mud.",
        sharable: "Some people solve problems, and some people are you.",
      },
    },
    {
      alias: "miniature-surrender-flag",
      name: "Miniature Surrender Flag",
      traits: "3ft pole • Smooth silk",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Humbling",
        message:
          "You tie your silk handkerchief to the selfie stick and wave it at the bride's mother. She does not find the gesture reassuring.",
        sharable: "The bride's mother has several questions.",
      },
    },
    {
      alias: "sticky-taco-magnet",
      name: "Sticky Magnet",
      traits: "Chewed gum • Small magnet",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Heroic",
        message:
          "You coat the fridge magnet in chewed gum. It looks like a strange craft project, but it still cannot reach three feet down to the bottom of the drain.",
        sharable: "Let's call this one a practice attempt.",
      },
    },
    {
      alias: "glowing-gum-blob",
      name: "Glowing Gum Blob",
      traits: "Glowing and sticky • No reach",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Embarrassing",
        message:
          "You press chewed gum onto the flashlight lens. It glows like a minty lantern in your hand while the ring stays out of reach below.",
        sharable: "You made something strange and saved absolutely nothing.",
      },
    },
    {
      alias: "mint-cider-foam-bomb",
      name: "Mint-Cider Foam Bomb",
      traits: "Ready to burst • Sticky spray",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Unfortunate",
        message:
          "You drop mint gum into the sparkling cider and shake it. The bottle erupts with sticky foam all over your suit while washing the ring deeper into the drain.",
        sharable: "This is why nobody trusts you with the important stuff.",
      },
    },
    {
      alias: "sticky-yo-yo-snare",
      name: "Sticky Yo-Yo Snare",
      traits: "Good swing • Too short",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Sincere",
        message:
          "You knead the gum into a ball, tie it into your silk handkerchief, and swing it through the bars. It sticks to everything it touches, but it stops two feet above the ring.",
        sharable: "So close, and yet the groom is still crying.",
      },
    },
    {
      alias: "magnetic-steel-ring-pair",
      name: "Magnet Flashlight",
      traits: "Steel key ring • Bright beam",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Tragic",
        message:
          "The fridge magnet snaps onto the flashlight's steel key ring. You have proved that steel is magnetic. The platinum ring is still three feet down.",
        sharable: "You learned something today, but the ring is still gone.",
      },
    },
    {
      alias: "cider-lubricated-sleeve",
      name: "Slippery Sleeve",
      traits: "Slippery sugar glaze • Silk wrap",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Shameful",
        message:
          "SHAMEFUL ESCAPE! You spot a wide gap in the curb beside the grate. You wrap your arm in silk, slick it with cider, and squeeze in up to your shoulder with your cheek on the road. You pull out a sludge-coated ring just as the wedding starts!",
        sharable:
          "The wedding is saved, but you may never be proud of yourself again.",
      },
    },
    {
      alias: "illuminated-precision-gum-probe",
      name: "Lighted Gum Grabber",
      traits: "Spotlight • 3ft reach • Sticky tip",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST ESCAPE! Guided by the flashlight beam on your selfie stick, you press the gum tip cleanly onto the diamond ring and lift it out spotless with minutes to spare!",
        sharable: "Best man? More like best human alive.",
      },
    },
    {
      alias: "telescoping-steel-tab-spatula",
      name: "Long Magnet Scoop",
      traits: "3ft reach • Lit magnet tip",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Magnetic",
        message:
          "In the flashlight beam, you lower the magnet right onto the ring. Platinum isn't magnetic, so the magnet comes back up with a hairpin and two paper clips. The ring stays put, now nicely lit.",
        sharable: "You found everything in that drain except the one thing that mattered.",
      },
    },
    {
      alias: "extended-sticky-lasso",
      name: "Extended Sticky Lasso",
      traits: "4ft reach • Sticky tip",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Floppy",
        message:
          "You tie the gum-tipped silk to the end of the selfie stick and lower it in. The silk swings like a pendulum, slaps the gum onto the drain wall, and knocks a clump of wet leaves down on top of the ring.",
        sharable: "You buried the problem a little deeper.",
      },
    },
    {
      alias: "pressurized-foam-geyser-net",
      name: "Cider Geyser Net",
      traits: "Mint-cider jet • Silk catch-net",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Foamy",
        message:
          "You pour the fizzing mint cider into the drain. Foam shoots straight back up through the grate and all over you and the bride's mother. The ring stays under the foam.",
        sharable: "The bride's mother is now sticky, and she knows why.",
      },
    },
    {
      alias: "long-reach-cider-mop",
      name: "Long-Reach Cider Mop",
      traits: "3ft rod • Cider-soaked cloth",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Slippery",
        message:
          "You soak the silk on the stick in cider and dab at the ring. Wet cider isn't sticky yet, so the ring slides around under the mop like a hockey puck.",
        sharable: "You chased the ring around for ten minutes and caught nothing.",
      },
    },
    {
      alias: "illuminated-silk-grappler",
      name: "Lighted Silk Loop",
      traits: "Lit 3ft rod • Cloth loop",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Doomed",
        message:
          "You can see the ring clearly through the silk loop on your lit selfie stick, but smooth silk slips right off without anything sticky to grip it.",
        sharable: "You could almost taste victory, and then it was gone.",
      },
    },
    {
      alias: "grate-lifter",
      name: "Grate Lifter",
      traits: "Grips iron • Strong lever",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Clever",
        message:
          "CLEVER ESCAPE! The magnet grips the iron grate and lifts it just enough to wedge the stick under. You rest the stick on the bottle, lean on it, and the whole grate pops open. You climb down and pick up the ring like a normal person!",
        sharable: "You are clearly the smartest person at this wedding.",
      },
    },
    {
      alias: "sticky-magnet-wand",
      name: "Sticky Magnet Wand",
      traits: "3ft reach • Magnet and gum tip",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Stuck",
        message:
          "You lower the magnet wand toward the ring. On the way down, the magnet snaps onto the iron grate and won't let go. Your stick is now stuck to the drain.",
        sharable: "Now two things are stuck in that drain, and one of them is your dignity.",
      },
    },
    {
      alias: "candlelit-toast",
      name: "Candlelit Toast",
      traits: "Romantic • Very classy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Busted",
        message:
          "You set the glowing cider on the silk and offer the bride's mother a toast beside the drain. She raises her glass, glances down, and sees the ring sparkling at the bottom.",
        sharable: "The bride's mother found out, and she did not take it well.",
      },
    },
    {
      alias: "glowing-foam-party",
      name: "Glowing Foam Party",
      traits: "Lots of foam • Bright lights",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Bubbly",
        message:
          "Glowing foam pours into the drain and fills it to the top. The guests think it's part of the show and start dancing. The ring is somewhere under three feet of glowing foam.",
        sharable: "The guests started dancing, and the wedding still has no ring.",
      },
    },
    {
      alias: "sticky-glove",
      name: "Sticky Glove",
      traits: "Slippery arm • Sticky fingers",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Gummed",
        message:
          "You squeeze your slippery arm through the gap with gum on every finger. Your fingers stick to the first wet leaf, and then to each other. The ring stays an inch out of reach.",
        sharable: "You got your hands dirty and nothing else.",
      },
    },
    {
      alias: "fishing-rod",
      name: "Fishing Rod",
      traits: "Long line • Magnet hook",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Ambitious",
        message:
          "You dangle the magnet from the silk on the end of the stick and wait for a bite. You catch a rusty key and an old spoon. The platinum ring isn't biting.",
        sharable: "You were very patient, and it got you nowhere.",
      },
    },
    {
      alias: "magic-wand",
      name: "Magic Wand",
      traits: "Silk scarf • Dramatic",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Baffling",
        message:
          "You wave the wand, whip away the silk, and shout \"Ta-da!\" The ring does not appear. The bride's mother claps once, very slowly.",
        sharable: "The only thing that disappeared was your reputation.",
      },
    },
    {
      alias: "wedding-lantern",
      name: "Wedding Lantern",
      traits: "Tall • Soft glow",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Epic",
        message:
          "You hold the soft lantern up high on the stick. Twelve guests think you are leading them to the ceremony and line up behind you. Now you have an audience.",
        sharable: "It is going badly, and now there is an audience.",
      },
    },
    {
      alias: "giant-lollipop",
      name: "Giant Lollipop",
      traits: "Minty • Wrapped in silk",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Valiant",
        message:
          "You wrap silk around the gum on the stick, which covers up the only sticky part. It looks delicious, and it slides right off the ring.",
        sharable: "You had a good thing going, and then you kept going.",
      },
    },
    {
      alias: "ghost-lamp",
      name: "Ghost Lamp",
      traits: "Spooky • Clings to metal",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Messy",
        message:
          "The magnet sticks the glowing silk to the grate, where it flutters like a tiny ghost. The flower girl screams. The ring stays put.",
        sharable: "You saved no one and scared a child.",
      },
    },
    {
      alias: "wedding-gift",
      name: "Wedding Gift",
      traits: "Nicely wrapped • Magnet bow",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Questionable",
        message:
          "You wrap the bottle in silk and use the magnet as a bow. The bride's mother loves it. Then she asks to see the ring.",
        sharable: "The bride's mother liked you for almost nine seconds.",
      },
    },
    {
      alias: "bottle-rocket",
      name: "Bottle Rocket",
      traits: "Plugged tight • About to blow",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Clumsy",
        message:
          "The gum makes the cider foam up behind the magnet until the whole bottle takes off. It sails over the wedding tent. It was beautiful, and it was no help at all.",
        sharable: "You will not be invited to the next wedding.",
      },
    },
    {
      alias: "foam-blaster",
      name: "Foam Blaster",
      traits: "3ft reach • Messy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Total",
        message:
          "You lower the foaming bottle into the drain on the stick. It sprays in every direction except the useful one, and now you can't see the ring at all.",
        sharable: "You aimed for hero and hit disaster.",
      },
    },
    {
      alias: "fancy-torch",
      name: "Fancy Torch",
      traits: "Tall • Golden glow",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Impressive",
        message:
          "You raise the glowing bottle high on the stick. You look just like a famous statue, and a tourist takes your picture. The ring is still in the drain.",
        sharable: "At least you looked good while failing.",
      },
    },
    {
      alias: "bottle-lamp",
      name: "Bottle Lamp",
      traits: "Golden glow • Magnet cap",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Awkward",
        message:
          "The magnet holds the flashlight tight against the bottle, and you have made a very nice lamp. A moth moves in. The ring stays where it is.",
        sharable: "You have a future in something, but it isn't weddings.",
      },
    },
    {
      alias: "stick-on-spotlight",
      name: "Stick-On Spotlight",
      traits: "Clings to metal • Hands-free",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Classic",
        message:
          "You stick the flashlight to the underside of the grate. The whole drain lights up and both your hands are free. Sadly, your hands are empty.",
        sharable: "You were so well prepared to do absolutely nothing.",
      },
    },
    {
      alias: "glowing-yo-yo",
      name: "Glowing Yo-Yo",
      traits: "Sticky • Lit • Too short",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Hopeful",
        message:
          "You lower a glowing ball of gum on your silk handkerchief. Now you can see exactly how far it is from reaching the ring. It is two feet.",
        sharable: "You measured your failure, and it was not small.",
      },
    },
    {
      alias: "sticky-pendulum",
      name: "Sticky Pendulum",
      traits: "Heavy swing • Too short",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Memorable",
        message:
          "The magnet gives your sticky silk a lovely heavy swing. It goes back and forth, back and forth, two feet above the ring. You are getting sleepy.",
        sharable: "You almost had it, if almost means not really.",
      },
    },
    {
      alias: "sticky-fishing-rod",
      name: "Sticky Fishing Rod",
      traits: "Long line • Sticky hook",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Patient",
        message:
          "PATIENT ESCAPE! You lower the line, let the heavy magnet settle on the ring, and wait for the gum to take hold. Then you reel in the catch of the day: one platinum ring!",
        sharable: "Calm under pressure, and back before the music started.",
      },
    },
    {
      alias: "deluxe-ring-rescuer",
      name: "Deluxe Ring Rescuer",
      traits: "Lit • Sticky • Padded with silk",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Padded",
        message:
          "The silk padding slides down over the gum tip as you lower it. The light finds the ring, but the soft silk just pats it gently. Twice.",
        sharable: "Your rescue was very gentle and completely useless.",
      },
    },
    {
      alias: "lit-gum-stick",
      name: "Lit Gum Stick",
      traits: "Sticky tip • Lit up • 3ft reach",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Squashed",
        message:
          "You clamp the flashlight on over the gum, which squashes the gum flat against the lens. The beam turns minty green, and the tip isn't sticky anymore. It bumps the ring and comes back empty.",
        sharable: "The ring is well lit and still exactly where it was.",
      },
    },
  ],

  // The result of any two items that have no recipe.
  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "Pointless mash-up • Does nothing",
    verdict: {
      solved: false,
      score: 1,
      adjective: "Pointless",
      message:
        "You lower your lump of junk toward the ring and hope for the best. It gets stuck in the bars. The bride's mother asks what it is, and you honestly can't tell her.",
      sharable: "Somewhere, a wedding planner just started crying.",
    },
  },
};
