# Authoring a Data File for "Improvise!"

This document explains how to write a **scenario data file** for `game.html`. Follow
it closely: the game does almost no checking, so mistakes usually fail silently (a
combination turns into Useless Junk, or an item can't be reached). Always open the
scenario in `inspect.html?id=<id>`, which lists any problems it finds.

- **§1–§7** cover the format.
- **§8–§10** cover the writing and puzzle design rules, which matter just as much.
- **§11–§12** are a checklist and an example.

---

## 1. Files

Each scenario has an id (kebab-case, e.g. `beach`, `beach2`, `ring`) and three files
in `assets/`:

- `assets/<id>-data.js` — the data file described here
- `assets/<id>-hero.jpeg` — the scene image
- `assets/<id>-theme.css` — the color theme

Add the three files, then open `game.html?id=<id>` to play or `inspect.html?id=<id>`
to check the data. To list the scenario on the index page and under "More games" in
the game's Info window, add it to `scenarios.js`.

The data file is a plain JavaScript file (no `import`/`export`) that declares exactly
one global, `const SCENARIO`. Don't declare anything else.

---

## 2. `SCENARIO`

```js
const SCENARIO = {
  title: "Stranded on a Desert Island",
  description: "You are stranded on a sunny desert island. ...",
  initialItems: ["bottle", "coconut"],
  recipes: { "bottle|coconut": "bottle-horn" },
  items: [ /* every item, starting and combined */ ],
  uselessJunk: { /* an item */ },
};
```

| Key            | Type   | Purpose                                                |
| -------------- | ------ | ------------------------------------------------------ |
| `title`        | string | The scenario's name (§8). Plain text.                  |
| `description`  | string | Introduces the scenario (§8). Simple inline HTML.      |
| `initialItems` | array  | Aliases of the items the player starts with.           |
| `recipes`      | object | Which two items combine into which item (§4).          |
| `items`        | array  | Every item in the game, starting and combined (§3).    |
| `uselessJunk`  | object | The result of two items that have no recipe (§5).      |

All six are required.

---

## 3. Items

Starting items, combined items and `uselessJunk` all have the same shape. Every field
is required:

```js
{
  alias: "bottle-horn",
  name: "Bottle Horn",
  traits: "Tuned with seawater • Very loud",
  verdict: {
    solved: true,
    message: "FUNNY ESCAPE! You blow across the bottle and ...",
    sharable: "You got rescued in the silliest way possible.",
  },
}
```

| Field              | Type    | Purpose                                                    |
| ------------------ | ------- | ---------------------------------------------------------- |
| `alias`            | string  | The item's unique id, used in `recipes` and `initialItems`. |
| `name`             | string  | Shown on the item. Keep it short: it is cut off past ~225px. |
| `traits`           | string  | A short description shown in the item's details.           |
| `verdict.solved`   | boolean | `true` if using this item wins the game.                   |
| `verdict.message`  | string  | What happens when the player uses the item (§9).           |
| `verdict.sharable` | string  | A spoiler-free line for social media (§9).                 |

All text is plain text, not HTML. Don't add emoji or images to item names.

### Alias rules
- Unique across all items, including `uselessJunk`.
- kebab-case: lowercase words separated by hyphens, e.g. `flare-gun`.
- Never contains `|`, which separates the two aliases in a recipe.

---

## 4. Recipes

`recipes` maps two items to the item they make. Both sides are aliases:

```js
recipes: {
  "bottle|coconut": "bottle-horn",
  "bottle-horn|plank": "paddle-horn",
},
```

- The key is **exactly two aliases joined with `|`**. Write them in alphabetical order,
  so it is easy to spot a pair that is listed twice. The player can combine them either
  way round.
- The value is the alias of an item in `items`.
- **A pair makes exactly one item.** If the same key is written twice, JavaScript
  silently keeps only the last one.
- **Several pairs can make the same item** (`A + B → C` and `D + E → C`). Just add a
  recipe for each pair.
- **The path matters.** `(A + B) + C` and `(A + C) + B` are different recipes. They can
  make different items, or the same item if you write both.
- **Sometimes several orders should make the same item.** If a player would end up with
  the same thing whichever way they built it, write a recipe for each order. Flashlight,
  gum and stick make a lighted gum grabber in any order. This is a case-by-case choice,
  not a rule: if one order gives a different result, make it a different item, and if
  it makes no sense, leave it as Useless Junk. Don't add orders just to reduce junk.
- Combining uses up both items, so a path can't need the same starting item twice.

Don't record what an item is made from anywhere else. The game and the inspector work
it out from `recipes`.

### Everything must be reachable
Every item must be a starting item or be made by a recipe whose two items can
themselves be reached. At least one reachable item must have `solved: true`.

---

## 5. `uselessJunk`

- Useless Junk is the result of two items that do not have a recipe. Therefore,
  combining starting items should never produce Useless Junk: every pair of starting
  items needs a recipe (§10).
- Other pairs (those that include a combined item) are safe to leave out.
- It has the same shape as any other item (§3), and its name and text can be different
  in each scenario.
- It does not count toward the "Discovered" total.

---

## 6. What the game works out itself

Don't put these in the data:

- What an item was made from, and taking it apart again.
- The "Discovered" total, which is the number of entries in `items`.

---

## 7. Practical limits

- Players combine **two items at a time**.
- **4–6 starting items** is comfortable. More gets cramped on small phones, and each
  extra one adds required recipes: 4 items need 6, 5 need 10, and 6 need 15.
- Combinations can go as deep as you like.

---

## 8. Writing the title and description

The title and description are the first things a player reads, and they introduce
the game. A new player should know where they are, what went wrong, and what to do.

### Use simple language (title and description)
- Use everyday words that a 10-year-old would know. If a word needs specialist
  knowledge (sailing, geography, skydiving), replace it.
- Say it the way you'd tell a friend. Simple doesn't mean vague: keep the details
  that help the player picture the scene.

| Instead of                 | Write                               |
| -------------------------- | ----------------------------------- |
| Castaway on Coral Reef     | Stranded on a Desert Island         |
| sun-bleached coral atoll   | sunny desert island                 |
| fishing trawler            | fishing boat                        |
| patrols the lagoon channel | is swimming between you and the boat |
| salvaged gear              | items                               |

### Title
- Name the situation in a few plain words.
- Keep it short: **5 words or fewer when possible**.
- No "Scenario #02" prefix or numbering.

### Description
Aim for **30–50 words** (about 175–270 characters), usually 3 short sentences, in
this order:

1. **The situation.** Say where the player is and what went wrong. "You are…" is a
   good default, but not required.
2. **The scene.** Describe what the player can see, what's in the way, and any time
   pressure. Mention things the endings use, such as the boat or the shark.
3. **The call to action.** Always end by telling the player to combine their items
   to reach this scenario's goal. Word it for the scenario: "Combine your items and
   save the wedding!", not a generic "Combine your items to win!"

A good example that doesn't start with "You are":

> The outdoor wedding starts in 10 minutes, and you just dropped the **platinum
> diamond ring** straight through the iron bars of a street storm drain! It rests
> on damp leaves three feet down while the bride's mother walks toward you. Combine
> your items and save the wedding!

It works because it has a clear problem, a deadline, details you can picture, and a
goal specific to the scene.

### Format
- `title` is injected as text.
- `description` is injected as **HTML** (via `innerHTML`), so simple inline tags
  are allowed. Use `<strong>` for the one or two most important things in the
  scene. Do not include untrusted/script content.

---

## 9. Writing verdicts

Every item has a `verdict`, because the player can try to escape with any item. It has
two pieces of text with very different jobs.

### `message`: for the player, spoilers allowed
- Shown only when the player tries to win with the item. It is the ending of their
  story, so describe what happens when they use the item in the scene.
- **No game instructions.** Never tell the player how to play or what to do next, such
  as "try a different combination" or "take it apart to get your items back".
- This includes `uselessJunk`. Its message is not shown when the junk is made, so write
  what happens when the player tries to win with it, not how it was put together. It can
  come from many different pairs, so don't name the items in it.
- It explains what happened and why it worked or didn't, so it can name the items and
  give everything away.

### `sharable`: for social media, NO SPOILERS
The `sharable` is meant to be posted on social media, where people who haven't played
yet will read it.

- It **MUST NOT CONTAIN SPOILERS**. Never name or hint at the items, the combination,
  or how the player won or lost.
- It can mention whether the player won or lost, and anything already in the scenario
  description, such as the shark or the wedding.
- It can tease the game, playfully insult the player, or talk them up.
- Keep it to **one quick sentence**.
- **Every verdict needs one**, including losing items and `uselessJunk`. Funny losing
  endings are often the best ones to share.
- Give each item its own line. Don't repeat one within a scenario.

| Good                                              | Bad                                      | Why it's bad           |
| ------------------------------------------------- | ---------------------------------------- | ---------------------- |
| You survived, but your dignity was lost at sea.   | You distracted the shark with a coconut! | Gives away how to win  |
| Some people solve problems, and some people are you. | Cider won't get the ring back.        | Names an item          |

---

## 10. Content rules (all scenarios)

### Starting items: simple and familiar
- Keep starting items simple, short, and relatable to everyday people.
- Avoid technical, niche or obscure names and jargon. Prefer "Dive Mask" over
  "Anti-Fog Dive Mask", and avoid terms like "Paracord Bundle" or "Loupe".

### Combined items: simple when possible
- Keep combined items simple too when possible, but let them get more complex when
  the game requires it.

### Every pair of starting items needs a recipe
- Combining any two starting items must make a real item. With 4 starting items
  that is 6 recipes, with 5 it is 10, and with 6 it is 15.
- The result doesn't have to win or lead to a win, but it must be its own item with
  its own `verdict`.
- Useless Junk is the result of two items that do not have a recipe. Therefore,
  combining starting items should never produce Useless Junk.

### Endings: use a mix of victory types
- Give each scenario several types of victory. Examples: Best, Shameful, Lucky,
  Unexpected, Weird, Confusing, Shocking, Brilliant, Obvious, Clever, Unserious.
- Open the winning `message` with the type, e.g. "LUCKY ESCAPE! …" or "BEST
  LANDING! …".
- This list isn't fixed. Use types that fit the scenario, don't force ones that
  don't work, and feel free to come up with new ones.

---

## 11. Checklist

`inspect.html?id=<id>` checks the items marked with 🔍.

Format:

- [ ] The file is valid JS (`node --check assets/<id>-data.js`) and only declares `SCENARIO`.
- [ ] 🔍 All six `SCENARIO` keys are present.
- [ ] 🔍 Every item has every field, including `solved`, `message` and `sharable`.
- [ ] 🔍 Every alias is unique and kebab-case.
- [ ] 🔍 Every recipe key is two aliases in alphabetical order, and no pair is listed in
      both orders.
- [ ] 🔍 Every alias in `recipes` and `initialItems` exists in `items`.
- [ ] 🔍 Every item can be reached from the starting items.
- [ ] 🔍 There is at least one way to win.

Content:

- [ ] The title uses everyday words, is 5 words or fewer when possible, and has no
      "Scenario #" prefix.
- [ ] The description uses everyday words, is 30–50 words long, and explains the
      situation and what's in the way.
- [ ] The description ends with a call to action specific to this scenario.
- [ ] Starting items have short, familiar names.
- [ ] Combined item names are as simple as they can be.
- [ ] 🔍 Every pair of starting items has a recipe.
- [ ] The winning items cover several victory types that fit the scenario.
- [ ] Every `message` describes using the item, with no game instructions, including
      the one in `uselessJunk`.
- [ ] Every `sharable` is one quick sentence with **no spoilers**.
- [ ] 🔍 No `sharable` is repeated.

---

## 12. Minimal example

```js
const SCENARIO = {
  title: "Lost in the Woods",
  description:
    "You are lost in the woods, and it is getting dark. A <strong>park ranger</strong> is walking on the next hill, but they are too far away to hear you shout. Combine your items and get the ranger's attention!",

  initialItems: ["rock", "stick", "cloth"],

  recipes: {
    // Every pair of starting items
    "cloth|rock": "wrapped-rock",
    "cloth|stick": "white-flag",
    "rock|stick": "hammer",
    // Further items
    "cloth|hammer": "signal-flag",
  },

  items: [
    // --- Starting items ---
    {
      alias: "rock",
      name: "Rock",
      traits: "Hard • Heavy",
      verdict: {
        solved: false,
        message: "You wave a rock. Nothing happens.",
        sharable: "The ranger has seen smarter squirrels.",
      },
    },
    {
      alias: "stick",
      name: "Stick",
      traits: "Long • Dry",
      verdict: {
        solved: false,
        message: "You poke the air with a stick. The air does not mind.",
        sharable: "You live in the woods now.",
      },
    },
    {
      alias: "cloth",
      name: "Cloth",
      traits: "Soft • Bright",
      verdict: {
        solved: false,
        message: "You wave a cloth. It is too low for anyone to see.",
        sharable: "It was a good try, if we are being very kind.",
      },
    },

    // --- Combined items ---
    {
      alias: "wrapped-rock",
      name: "Wrapped Rock",
      traits: "Soft • Heavy",
      verdict: {
        solved: false,
        message: "You throw the wrapped rock. It lands with a quiet thud, and no one hears it.",
        sharable: "Even the trees were embarrassed for you.",
      },
    },
    {
      alias: "white-flag",
      name: "White Flag",
      traits: "Small • Sad",
      verdict: {
        solved: true,
        message: "SHAMEFUL ESCAPE! You wave your little flag and sob until the ranger comes over to see what is wrong.",
        sharable: "You were rescued, but let's not talk about how.",
      },
    },
    {
      alias: "hammer",
      name: "Hammer",
      traits: "Blunt • Useful",
      verdict: {
        solved: false,
        message: "A fine hammer, but you're still lost.",
        sharable: "You were so productive, and yet so lost.",
      },
    },
    {
      alias: "signal-flag",
      name: "Signal Flag",
      traits: "Tall • Easy to see",
      verdict: {
        solved: true,
        message: "BEST ESCAPE! You hammer a tall flag into the hilltop. The ranger spots it and walks you home.",
        sharable: "The woods never stood a chance against you.",
      },
    },
  ],

  uselessJunk: {
    alias: "useless-junk",
    name: "Useless Junk",
    traits: "A pointless mash-up • Does nothing",
    verdict: {
      solved: false,
      message: "You wave your lump of junk at the ranger. They wave back politely and keep walking.",
      sharable: "The woods have never seen anything so pointless.",
    },
  },
};
```

All three pairs of starting items have a recipe. `signal-flag` can only be reached by
making the `hammer` first and then adding the `cloth`. Combining `wrapped-rock` with
`stick` makes Useless Junk, because that pair has no recipe.
