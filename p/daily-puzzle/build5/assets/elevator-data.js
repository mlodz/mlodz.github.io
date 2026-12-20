/**
 * Escapable scenario "elevator". Format and writing rules: see GAME-DATA-DEFINITION.md.
 * Its title, number and release date are in scenarios.js. Check it with inspect.html?id=elevator
 */
const SCENARIO = {
  emoji: "🛗",
  description:
    "Your big <strong>job interview</strong> starts in 10 minutes, and the elevator just got stuck between floors! The help button does nothing, but you can hear people chatting through the <strong>doors</strong> above you. Combine your items and make it to that interview!",

  initialItems: ["umbrella", "gum", "phone", "tie", "coffee"],

  // How many times the player can take a combined item apart.
  takeApartLimit: 3,

  recipes: {
    // Every pair of starting items
    "gum|umbrella": "sticky-umbrella",
    "phone|umbrella": "selfie-stick",
    "tie|umbrella": "door-lever",
    "coffee|umbrella": "coffee-delivery",
    "gum|phone": "sticky-phone",
    "gum|tie": "sticky-tie",
    "coffee|gum": "coffee-gum",
    "phone|tie": "phone-lanyard",
    "coffee|phone": "wet-phone",
    "coffee|tie": "stained-tie",

    // Phone, tie and umbrella: the interview from the elevator (any order)
    "phone-lanyard|umbrella": "interview-studio",
    "selfie-stick|tie": "interview-studio",
    "door-lever|phone": "interview-studio",

    // Gum, tie and umbrella: up through the roof hatch (any order)
    "sticky-tie|umbrella": "hatch-climber",
    "sticky-umbrella|tie": "hatch-climber",
    "door-lever|gum": "hatch-climber",

    // Gum, phone and umbrella: an alarm through the doors (any order)
    "phone|sticky-umbrella": "alarm-pole",
    "gum|selfie-stick": "phone-pole",
    "sticky-phone|umbrella": "phone-pole",

    // Coffee, gum and umbrella (any order)
    "coffee-gum|umbrella": "pogo-umbrella",
    "coffee-delivery|gum": "pogo-umbrella",
    "coffee|sticky-umbrella": "pogo-umbrella",

    // Coffee, phone and umbrella (any order)
    "coffee-delivery|phone": "coffee-order",
    "coffee|selfie-stick": "coffee-order",
    "umbrella|wet-phone": "coffee-order",

    // Coffee, tie and umbrella: a gift through the doors (any order)
    "coffee-delivery|tie": "fancy-delivery",
    "coffee|door-lever": "fancy-delivery",
    "stained-tie|umbrella": "fancy-delivery",

    // Coffee, gum and phone (any order)
    "coffee-gum|phone": "frantic-text",
    "coffee|sticky-phone": "frantic-text",
    "gum|wet-phone": "frantic-text",

    // Coffee, gum and tie (any order)
    "coffee|sticky-tie": "ruined-tie",
    "gum|stained-tie": "ruined-tie",
    "coffee-gum|tie": "ruined-tie",

    // Gum, phone and tie (any order)
    "gum|phone-lanyard": "name-badge",
    "sticky-phone|tie": "name-badge",
    "phone|sticky-tie": "name-badge",

    // Coffee, phone and tie (any order)
    "coffee|phone-lanyard": "soggy-lanyard",
    "tie|wet-phone": "soggy-lanyard",
    "phone|stained-tie": "soggy-lanyard",

    // Phone, tie, umbrella and coffee: the best interview (any order)
    "coffee|interview-studio": "power-interview",
    "fancy-delivery|phone": "power-interview",
    "coffee-order|tie": "power-interview",
    "coffee-delivery|phone-lanyard": "power-interview",

    // Gum, tie, umbrella and phone: the climb to the top (any order)
    "hatch-climber|phone": "rooftop-climb",
    "alarm-pole|tie": "rooftop-climb",
    "gum|interview-studio": "rooftop-climb",
    "door-lever|sticky-phone": "rooftop-climb",
  },

  items: [
    // --- Starting items ---
    {
      alias: "umbrella",
      name: "Umbrella",
      traits: "Long • Has a curved handle",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Hopeful",
        message:
          "You bang on the ceiling with the umbrella. A small piece of ceiling falls on your head. The elevator does not move.",
        sharable: "You fought the elevator, and the elevator won.",
      },
    },
    {
      alias: "gum",
      name: "Bubble Gum",
      traits: "Big pack • Very stretchy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Chewy",
        message:
          "You chew a whole pack of gum to calm your nerves. It helps a little. You're still stuck, but now your breath is minty fresh.",
        sharable: "Stuck between floors, and somehow calm about it.",
      },
    },
    {
      alias: "phone",
      name: "Phone",
      traits: "2% battery • Has a flashlight",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Unlucky",
        message:
          "You call for help. It rings once, and then the screen goes black. The battery is dead.",
        sharable: "So close to help, and then the screen went dark.",
      },
    },
    {
      alias: "tie",
      name: "Necktie",
      traits: "Silky • Very long • Bright red",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Formal",
        message:
          "You straighten your tie and wait calmly, like a professional. You wait for a very, very long time.",
        sharable: "You were perfectly dressed for being stuck forever.",
      },
    },
    {
      alias: "coffee",
      name: "Hot Coffee",
      traits: "Very hot • Very full",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Jittery",
        message:
          "You drink the whole cup in one go. Now you're stuck in an elevator, and your hands won't stop shaking.",
        sharable: "You made a stuck elevator even worse, which is impressive.",
      },
    },

    // --- Combined items ---
    {
      alias: "sticky-umbrella",
      name: "Sticky Umbrella",
      traits: "Gum on the tip • Grabby",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Sticky",
        message:
          "You poke the gum-tipped umbrella at the help button. It sticks to the button, and now the umbrella is stuck too.",
        sharable: "Now two things are stuck, and one of them is you.",
      },
    },
    {
      alias: "selfie-stick",
      name: "Selfie Stick",
      traits: "A phone on a pole • Reaches high",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Close",
        message:
          "You hold the phone up high on the umbrella to find a signal. One bar! You get as far as 'Hello?' before the battery dies.",
        sharable: "One bar of hope, then nothing.",
      },
    },
    {
      alias: "door-lever",
      name: "Door Lever",
      traits: "A hooked handle with a tie for grip • Strong",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Strong",
        message:
          "STRONG ESCAPE! You wrap the tie around the umbrella handle for grip, jam it between the doors and pull. They slide open onto the floor below. You run up the stairs and arrive sweaty, but on time.",
        sharable: "You arrived sweaty, but you arrived.",
      },
    },
    {
      alias: "coffee-delivery",
      name: "Coffee Delivery",
      traits: "A cup hanging from a hook • Smells amazing",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Lucky",
        message:
          "LUCKY ESCAPE! You hang the coffee on the umbrella hook and push it up through the gap in the doors. A voice above says, 'Is this... for me?' It's the building manager, who is so touched that the repair crew arrives in three minutes.",
        sharable: "One small kindness, and the whole building came to help.",
      },
    },
    {
      alias: "sticky-phone",
      name: "Sticky Phone",
      traits: "Gum on the back • Sticks to anything",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Clingy",
        message:
          "You stick the phone to the wall so you don't have to hold it. It's very handy. It still has 2% battery.",
        sharable: "Your plan went nowhere, and neither did you.",
      },
    },
    {
      alias: "sticky-tie",
      name: "Sticky Tie",
      traits: "Covered in gum • Stretchy",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Tangled",
        message:
          "You get gum all over your tie. Now it's stuck to your shirt, your chin and the elevator wall.",
        sharable: "The clock kept ticking, and you kept making it worse.",
      },
    },
    {
      alias: "coffee-gum",
      name: "Coffee Gum",
      traits: "Hot and chewy • Way too much energy",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Wired",
        message:
          "You chew gum soaked in coffee. You're now so full of energy that you start running laps of the elevator. It's a very small lap.",
        sharable: "You had all the energy in the world and nowhere to go.",
      },
    },
    {
      alias: "phone-lanyard",
      name: "Phone Lanyard",
      traits: "A phone on a tie • Hangs around your neck",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Fashionable",
        message:
          "You hang the phone around your neck on the tie. It looks very modern. It still has 2% battery.",
        sharable: "A bold fashion choice in a very small room.",
      },
    },
    {
      alias: "wet-phone",
      name: "Wet Phone",
      traits: "Soaked • Smells like a cafe",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Tragic",
        message:
          "You spill the coffee all over the phone. It fizzles, flashes once, and goes quiet forever.",
        sharable: "You lost a lot today, and none of it was the elevator's fault.",
      },
    },
    {
      alias: "stained-tie",
      name: "Stained Tie",
      traits: "A big brown splotch • Still warm",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Splotchy",
        message:
          "You spill coffee down your tie. You're still stuck, and now you look like you lost a fight with a cafe.",
        sharable: "Stuck, and somehow also a mess.",
      },
    },
    {
      alias: "interview-studio",
      name: "Interview Studio",
      traits: "A phone hung from a hook • Very professional",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Unplugged",
        message:
          "You hang the phone from the umbrella like a camera, fix your tie and call the interviewer. The battery dies halfway through 'Hello, I'm calling from an elevator.'",
        sharable: "Your interview lasted about four words.",
      },
    },
    {
      alias: "hatch-climber",
      name: "Hatch Climber",
      traits: "A hook on a sticky rope • Stretchy",
      verdict: {
        solved: true,
        score: 2,
        adjective: "Athletic",
        message:
          "ATHLETIC ESCAPE! You hook the umbrella on the roof hatch and climb the sticky tie like a rope. You crawl out, find a ladder, and step out right in front of the interview room.",
        sharable: "You climbed to that interview like an action hero.",
      },
    },
    {
      alias: "alarm-pole",
      name: "Alarm Pole",
      traits: "A blaring phone on a stick • Very loud",
      verdict: {
        solved: true,
        score: 3,
        adjective: "Best",
        message:
          "BEST ESCAPE! You set the phone alarm to full blast, press the phone onto the gum on the umbrella's tip and push it up through the gap in the doors. The people chatting upstairs come running and pull the doors open.",
        sharable: "You were the loudest person in the building, and it worked.",
      },
    },
    {
      alias: "pogo-umbrella",
      name: "Pogo Umbrella",
      traits: "Bouncy • Powered by coffee",
      verdict: {
        solved: true,
        score: 1,
        adjective: "Weird",
        message:
          "WEIRD ESCAPE! Buzzing on coffee gum, you bounce up and down on the umbrella like a pogo stick. The elevator wobbles, clunks, and jolts back to life.",
        sharable: "Nobody can explain how you got out, including you.",
      },
    },
    {
      alias: "coffee-order",
      name: "Coffee Order",
      traits: "A cup and a phone on a hook • Generous",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Thoughtful",
        message:
          "You send the coffee up through the doors with your phone attached, for some reason. Someone takes both and walks away happily.",
        sharable: "Someone upstairs is having a great day, thanks to you.",
      },
    },
    {
      alias: "fancy-delivery",
      name: "Fancy Delivery",
      traits: "A cup with a silky bow • Still hot",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Generous",
        message:
          "You tie a bow around the coffee cup with your necktie and hook it up through the doors. Someone upstairs takes it, says 'Thanks, whoever you are!', and walks off to a meeting. The doors stay shut.",
        sharable: "Somebody upstairs got a lovely gift, and you got nothing.",
      },
    },
    {
      alias: "frantic-text",
      name: "Frantic Text",
      traits: "Typed way too fast • Makes no sense",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Frantic",
        message:
          "You type a message for help so fast that it comes out as 'HLEP STCUK ELVATOR'. Then the battery dies.",
        sharable: "Help is on the way. Just kidding.",
      },
    },
    {
      alias: "ruined-tie",
      name: "Ruined Tie",
      traits: "Stained, sticky and stretched • Beyond saving",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Ruined",
        message:
          "Your tie is now covered in coffee and gum. Being stuck in an elevator is bad. Being stuck in an elevator in THAT tie is worse.",
        sharable: "The interview is off, and so is your whole morning.",
      },
    },
    {
      alias: "name-badge",
      name: "Giant Name Badge",
      traits: "A phone stuck to a tie • Hard to miss",
      verdict: {
        solved: false,
        score: 1,
        adjective: "Confident",
        message:
          "You stick the phone to your tie like a giant name badge. You look ready for the interview. You're just not at it.",
        sharable: "Dressed for success, stuck for good.",
      },
    },
    {
      alias: "soggy-lanyard",
      name: "Soggy Lanyard",
      traits: "A dripping phone on a tie • Ruined",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Doomed",
        message:
          "You wear the coffee-soaked phone around your neck. It drips on your shoes. Nothing about this is going well.",
        sharable: "You dripped your way through the worst morning ever.",
      },
    },
    {
      alias: "power-interview",
      name: "Power Interview",
      traits: "A camera, a tie and a coffee • Very official",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Overconfident",
        message:
          "You set up the phone on the umbrella, fix your tie and start the interview by video, coffee in hand. The battery dies, you jump, and the coffee goes all over the phone, the tie and you.",
        sharable: "You were ready for anything except what actually happened.",
      },
    },
    {
      alias: "rooftop-climb",
      name: "Rooftop Climb",
      traits: "A hook, a rope and a light • Climbs high",
      verdict: {
        solved: false,
        score: 3,
        adjective: "Terrifying",
        message:
          "With the phone light stuck to your chest, you climb out the roof hatch into the dark shaft. Then the elevator jolts back to life and rides all the way to the top floor, with you on the roof, where it stops for an hour.",
        sharable: "The elevator finally moved, and you were on the wrong side of it.",
      },
    },
    {
      alias: "phone-pole",
      name: "Phone Pole",
      traits: "A phone stuck to a pole • Reaches high",
      verdict: {
        solved: false,
        score: 2,
        adjective: "Butterfingered",
        message:
          "You push the phone up through the gap on the umbrella. The bit of gum on the back of the phone can't hold it at that angle. It slides off onto the floor above, and someone picks it up and walks off with it.",
        sharable: "Help was one floor away, and it just walked off.",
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
        "You wave your lump of junk at the doors. Nobody above can see it, and honestly, that's for the best.",
      sharable: "The elevator has never carried anything so pointless.",
    },
  },
};
