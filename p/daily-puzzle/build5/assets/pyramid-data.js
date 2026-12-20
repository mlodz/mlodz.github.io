/**
 * Escapable scenario "pyramid". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=pyramid
 */
const SCENARIO = {
  emoji: "🏺",
  description:
    "You wandered away from your tour group, deep inside an ancient <strong>pyramid</strong>! The stone door is slowly sliding shut, sand is pouring in, and a sleepy <strong>mummy</strong> is starting to sit up. Combine your items and get out before the door closes!",

  initialItems: ["toilet-paper", "marbles", "camera", "juice-box", "harmonica"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "marbles|toilet-paper": "bowling-roll",
    "camera|toilet-paper": "baby-mummy",
    "juice-box|toilet-paper": "soggy-roll",
    "harmonica|toilet-paper": "lullaby",
    "camera|marbles": "flash-trap",
    "juice-box|marbles": "sticky-marbles",
    "harmonica|marbles": "marble-band",
    "camera|juice-box": "sticky-camera",
    "camera|harmonica": "music-video",
    "harmonica|juice-box": "gurgle-harmonica",

    // Toilet paper, juice and marbles: jam the door (any order)
    "marbles|soggy-roll": "door-stopper",
    "sticky-marbles|toilet-paper": "marble-wad",
    "bowling-roll|juice-box": "marble-wad",

    // Toilet paper, camera and harmonica: the mummy's big day (any order)
    "baby-mummy|harmonica": "red-carpet",
    "camera|lullaby": "red-carpet",
    "music-video|toilet-paper": "red-carpet",

    // Camera, marbles and harmonica: the disco (any order)
    "camera|marble-band": "disco-tomb",
    "flash-trap|harmonica": "disco-tomb",
    "marbles|music-video": "disco-tomb",

    // Toilet paper, harmonica and juice: bedtime (any order)
    "juice-box|lullaby": "bedtime-juice",
    "harmonica|soggy-roll": "bedtime-juice",
    "gurgle-harmonica|toilet-paper": "bedtime-juice",

    // Camera, marbles and juice (any order)
    "marbles|sticky-camera": "fizzled-disco",
    "camera|sticky-marbles": "fizzled-disco",
    "flash-trap|juice-box": "fizzled-disco",

    // Camera, toilet paper and juice (any order)
    "baby-mummy|juice-box": "soggy-selfie",
    "sticky-camera|toilet-paper": "soggy-selfie",
    "camera|soggy-roll": "soggy-selfie",

    // Marbles, harmonica and juice (any order)
    "harmonica|sticky-marbles": "juice-band",
    "juice-box|marble-band": "juice-band",
    "gurgle-harmonica|marbles": "juice-band",

    // Toilet paper, marbles and harmonica (any order)
    "bowling-roll|harmonica": "rattly-lullaby",
    "lullaby|marbles": "rattly-lullaby",
    "marble-band|toilet-paper": "rattly-lullaby",

    // Camera, harmonica and juice (any order)
    "juice-box|music-video": "juice-commercial",
    "harmonica|sticky-camera": "juice-commercial",
    "camera|gurgle-harmonica": "juice-commercial",

    // Camera, marbles, harmonica and toilet paper: the party of a lifetime (any order)
    "marbles|red-carpet": "grand-getaway",
    "disco-tomb|toilet-paper": "grand-getaway",
    "flash-trap|lullaby": "grand-getaway",
    "bowling-roll|music-video": "grand-getaway",

    // Camera, harmonica, toilet paper and juice: the movie star (any order)
    "juice-box|red-carpet": "movie-premiere",
    "bedtime-juice|camera": "movie-premiere",
    "juice-commercial|toilet-paper": "movie-premiere",
    "harmonica|soggy-selfie": "movie-premiere",
  },

  items: [
    // --- Starting items ---
    {
      alias: "toilet-paper",
      name: "Toilet Paper",
      traits: "A whole roll • Extra soft",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Generous",
        message:
          "You hand the mummy a fresh roll of toilet paper. It's delighted and starts rewrapping itself, very slowly. The door closes while it's still doing its arms.",
        sharable: "The mummy looks great now. You're still trapped.",
      },
    },
    {
      alias: "marbles",
      name: "Bag of Marbles",
      traits: "Shiny • Rolls everywhere",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Slippery",
        message:
          "You pour out the marbles to trip the mummy. You step on them first and slide all the way to the back of the tomb.",
        sharable: "You tripped over your own plan.",
      },
    },
    {
      alias: "camera",
      name: "Camera",
      traits: "Big flash • Loud click",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Snappy",
        message:
          "You take a picture of the mummy. It strikes a pose. It wants another. You keep snapping until the door shuts.",
        sharable: "Lovely memories, terrible ending.",
      },
    },
    {
      alias: "juice-box",
      name: "Juice Box",
      traits: "Apple flavor • Bendy straw",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Thirsty",
        message:
          "You sip your juice box and think. The mummy shuffles over and takes a sip too. Now you're both trapped, and it's empty.",
        sharable: "You made friends with a mummy and got nothing for it.",
      },
    },
    {
      alias: "harmonica",
      name: "Harmonica",
      traits: "Shiny • Knows one sad song",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Musical",
        message:
          "You play a tune on the harmonica. The mummy starts dancing, slowly and stiffly, right in front of the door.",
        sharable: "The mummy enjoyed the show more than you did.",
      },
    },

    // --- Combined items ---
    {
      alias: "bowling-roll",
      name: "Bowling Roll",
      traits: "A roll and some marbles • Knocks things over",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Rolling",
        message:
          "You bowl the roll and the marbles at the mummy. Strike! The mummy topples over, right in front of the door.",
        sharable: "A perfect hit, and you still lost.",
      },
    },
    {
      alias: "baby-mummy",
      name: "Baby Mummy",
      traits: "A camera wrapped up like a tiny mummy • Adorable",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Adorable",
        message:
          "You wrap the camera in toilet paper until it looks like a tiny mummy. The real mummy adopts it as its baby. It's very sweet. You're still trapped.",
        sharable: "You started a family reunion and missed your exit.",
      },
    },
    {
      alias: "soggy-roll",
      name: "Soggy Roll",
      traits: "Soaked in juice • Heavy and squishy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Squishy",
        message:
          "You throw a juice-soaked roll at the mummy. It hits with a wet slap. The mummy is now sticky, and still very much awake.",
        sharable: "You annoyed a mummy, and that's all.",
      },
    },
    {
      alias: "lullaby",
      name: "Lullaby",
      traits: "A soft, muffled tune • Very sleepy",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Sleepy",
        message:
          "SLEEPY ESCAPE! You wrap the harmonica in toilet paper to soften it and play a gentle lullaby. The mummy yawns, lies back down and snores. You tiptoe out just before the door closes.",
        sharable: "An ancient monster never even saw you leave.",
      },
    },
    {
      alias: "flash-trap",
      name: "Flash Trap",
      traits: "A bright flash and a slippery floor • Dazzling",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You scatter the marbles and fire the flash. The dazzled mummy stumbles onto them and rolls away down the hallway like a bowling ball. You dash out the door.",
        sharable: "A stroke of luck, and you were gone.",
      },
    },
    {
      alias: "sticky-marbles",
      name: "Sticky Marbles",
      traits: "Covered in juice • Glued to the floor",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Stuck",
        message:
          "You spill juice on the marbles to make them grip the floor. They grip your shoes instead. You're glued to the spot.",
        sharable: "You got stuck in a tomb in the silliest way possible.",
      },
    },
    {
      alias: "marble-band",
      name: "Marble Band",
      traits: "A rattle and a harmonica • One-person band",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Rattly",
        message:
          "You rattle the marbles and blow the harmonica like a one-person band. The mummy loves it and asks for an encore. You play until the door closes.",
        sharable: "Great show, terrible venue.",
      },
    },
    {
      alias: "sticky-camera",
      name: "Sticky Camera",
      traits: "Covered in juice • Flash is fizzling",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Fizzled",
        message:
          "You spill juice on the camera. It flashes once, fizzles, and dies. The mummy claps politely.",
        sharable: "The mummy clapped, and that was the only good part.",
      },
    },
    {
      alias: "music-video",
      name: "Music Video",
      traits: "A sad song on film • Might go viral",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Viral",
        message:
          "You film yourself playing a sad harmonica song inside a tomb. It's going to be a hit. You just won't be around to see it.",
        sharable: "A future internet hit, made in the worst place possible.",
      },
    },
    {
      alias: "gurgle-harmonica",
      name: "Gurgle Harmonica",
      traits: "Full of juice • Plays wet notes",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Gurgly",
        message:
          "You fill the harmonica with juice. It gurgles a wet, sad tune. The mummy covers its ears with its bandages.",
        sharable: "Even the mummy had to cover its ears.",
      },
    },
    {
      alias: "door-stopper",
      name: "Door Stopper",
      traits: "A soggy wad full of marbles • Heavy and lumpy",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST ESCAPE! You pack the marbles into the juice-soaked roll and jam the heavy wad under the sliding door. It grinds to a stop, just wide enough for you to squeeze out before the mummy is even on its feet.",
        sharable: "A clever trick, and the pyramid never saw it coming.",
      },
    },
    {
      alias: "red-carpet",
      name: "Red Carpet",
      traits: "Fresh wraps, music and a photographer • Glamorous",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Posed",
        message:
          "You rewrap the mummy in fresh toilet paper, play it a theme song and take its glamour shots. It poses happily in front of the door until the door slides shut.",
        sharable: "The mummy got its close-up, and you got locked in.",
      },
    },
    {
      alias: "disco-tomb",
      name: "Disco Tomb",
      traits: "Flashing lights, music and a rolling floor • Groovy",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Groovy",
        message:
          "GROOVY ESCAPE! You start a disco: flashing lights, harmonica music and marbles rolling everywhere. The mummy dances off down the hallway, and you dance out the door.",
        sharable: "The pyramid has never seen moves like yours.",
      },
    },
    {
      alias: "bedtime-juice",
      name: "Bedtime Juice",
      traits: "A blanket, a drink and a lullaby • Cozy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Sugary",
        message:
          "You tuck the mummy in with a toilet-paper blanket, hand it a juice box and play a soft lullaby. The sugar kicks in, and the mummy bounces right back up, wide awake and wanting to play.",
        sharable: "Bedtime went very wrong, very fast.",
      },
    },
    {
      alias: "fizzled-disco",
      name: "Fizzled Disco",
      traits: "Sticky lights, glued marbles • A dud",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Dud",
        message:
          "You try to dazzle the mummy, but the juice has gummed up the flash and glued the marbles together. Nothing sparkles. Nothing rolls.",
        sharable: "Nothing sparkled, and nothing worked.",
      },
    },
    {
      alias: "soggy-selfie",
      name: "Soggy Selfie",
      traits: "A blurry picture with a mummy • Smudged",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Blurry",
        message:
          "You take a selfie with the mummy using a soggy, juice-covered camera. It's a blurry brown smudge. The mummy hates it.",
        sharable: "Even the mummy was disappointed in you.",
      },
    },
    {
      alias: "juice-band",
      name: "Juice Band",
      traits: "Sticky, gurgly and rattly • Very loud",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Gooey",
        message:
          "Your one-person band is now sticky, gurgly and rattly. The mummy storms off, out through the only door, and slams it behind itself.",
        sharable: "You drove off a mummy, along with your way out.",
      },
    },
    {
      alias: "rattly-lullaby",
      name: "Rattly Lullaby",
      traits: "A soft song with a rattle • Not very sleepy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Restless",
        message:
          "The lullaby almost works, but the marbles rattle in your pocket with every note. The mummy sits right back up.",
        sharable: "The mummy was almost asleep. Almost.",
      },
    },
    {
      alias: "juice-commercial",
      name: "Juice Commercial",
      traits: "A camera, a song and a drink • Ready for TV",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Distracted",
        message:
          "You film a juice box commercial with a harmonica soundtrack. It's great. The mummy wants to be in it too. The door closes during the second take.",
        sharable: "Great idea, terrible timing.",
      },
    },
    {
      alias: "grand-getaway",
      name: "Grand Getaway",
      traits: "Wraps, music, lights and a dance floor • A party",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Rowdy",
        message:
          "You throw the mummy the party of a lifetime: fresh wraps, music, flashing lights and a dance floor of marbles. The noise wakes every other mummy in the pyramid, and they all shuffle in to join. The door closes on a very crowded dance floor.",
        sharable: "You threw the party of the millennium, and now you can never leave.",
      },
    },
    {
      alias: "movie-premiere",
      name: "Movie Premiere",
      traits: "Fresh wraps, a drink, a soundtrack and photos • Glamorous",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Starstruck",
        message:
          "Fresh wraps, a juice box, a harmonica soundtrack and a photo shoot. The mummy feels like a movie star and won't let its new photographer leave. The door slides shut behind the flashing lights.",
        sharable: "You found an ancient fan, and it won't let you go.",
      },
    },
    {
      alias: "marble-wad",
      name: "Marble Wad",
      traits: "Paper wrapped around a lump of marbles • Lumpy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Squashed",
        message:
          "You shove the wad under the sliding door. The dry paper on the outside squashes flat, the marbles pop out and roll away, and the door keeps on closing.",
        sharable: "The door didn't even slow down.",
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
        "You hold up the lump of junk. The mummy looks at it, shrugs its bandaged shoulders, and keeps shuffling toward you.",
      sharable: "The pyramid has seen four thousand years of history, and nothing that pointless.",
    },
  },
};
