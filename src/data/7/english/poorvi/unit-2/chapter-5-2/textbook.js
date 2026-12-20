export const meta = { title: "Textbook", status: "published", tags: ["Guided reading", "Poem"] };
export const originalUrl = "https://solutions.nic.in/textbook.php";

export const author = "Natalie Joan";

export const cover = {
  image: "image.png",
  alt: "The funny man with a shoe on his head and hats on the ground, with a mouse looking up at him",
  caption: "The funny man"
};

export const intro = `A guided reading of the poem "A Funny Man" by Natalie Joan. The poem has six short stanzas and is explained below in simple words, stanza by stanza.`;

export const parts = [
  {
    heading: "A Shoe on His Head (stanzas 1-2)",
    image: "images/juggler.png",
    imageAlt: "A clown juggling balls while children clap and laugh",
    explain: `One day a very funny man comes walking down the street. He has a shoe on his head, and on his feet he wears hats. He lifts the shoe like a hat to greet the poet and smiles at her. His manners are polite, but the poet has never seen such a funny-sounding sight before.`,
    glossary: []
  },
  {
    heading: "A Rose That Is a Bun (stanzas 3-4)",
    image: "images/rose.png",
    imageAlt: "A pink rose with green leaves and a rosebud",
    explain: `With a bow, the man says he would like to give "Your Highness" a rose. But what he takes out of his pocket and holds up to her nose is a currant bun! The poet is so surprised that she staggers back against the wall. She says that she has never seen a rose with such a funny-looking smell.`,
    glossary: [
      { word: "currant", meaning: "a small seedless raisin" },
      { word: "staggered", meaning: "moved unsteadily" }
    ]
  },
  {
    heading: "A Song and a Strange Exit (stanzas 5-6)",
    image: "images/funny-man-headstand.png",
    imageAlt: "The funny man standing on his hands with hats on his feet",
    explain: `The man sits down on the ground and starts singing. His song is so odd that nobody has ever heard a sound like it, a funny feeling sound. The poet politely asks her "friend" why he wears two hats on his feet. He does not answer. He turns himself around and hops home on his head.`,
    glossary: []
  },
  {
    heading: "More Fun: My Lost Pencil",
    explain: `The book ends the chapter with another light-hearted poem, "My Lost Pencil". A child talks to a pencil that was sharp and ready one minute and gone the next. Did it roll off the desk, fall on the floor or get borrowed by somebody? The child has lost fifty pencils this year and decides to tie the next one down with tape or string.`,
    glossary: []
  }
];

export const characters = [
  { name: "The funny man", traits: ["playful", "polite", "unpredictable", "full of nonsense"] },
  { name: "The poet", traits: ["surprised", "curious", "good-humoured", "friendly"] }
];

export const themes = [
  "Humour and nonsense: not everything needs a reason to make us smile.",
  "Imagination: a bun can be a rose and a shoe can be a hat.",
  "Polite behaviour can go with silly behaviour.",
  "Enjoy simple, harmless fun."
];
