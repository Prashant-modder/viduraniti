export const meta = { title: "Textbook", status: "published", tags: ["Guided reading", "Poem"] };
export const originalUrl = "https://solutions.nic.in/textbook.php";

export const author = "Walter de la Mare";

export const cover = {
  image: "image.png",
  alt: "A magnifying glass enlarging miniature natural details",
  caption: "Seeing hidden worlds through a magnifying glass"
};

export const intro = `A guided reading of "Magnifying Glass" by Walter de la Mare. The six-stanza poem is explained stanza group by stanza group in fresh third-person prose, highlighting its imagery, vocabulary, and themes.`;

export const parts = [
  {
    heading: "Everyday Wonders Up Close (Stanzas 1–2)",
    image: "images/girl-magnifying-glass.png",
    imageAlt: "A young girl looking closely at nature through a magnifying glass",
    explain: `Holding a simple round lens, the speaker feels able to make magic speak. Ordinary objects instantly reveal astonishing miniature worlds: a small piece of chalk displays countless tiny shells, a single inch of damp moss opens up into a rich forest of flowers and trees, and a lone drop of water appears as bustling and full of life as a beehive.`,
    glossary: [
      { word: "myriad", meaning: "countless; a very large number" },
      { word: "scrap", meaning: "a very small piece or fragment" },
      { word: "moss", meaning: "a small, soft green plant growing in damp spots" }
    ]
  },
  {
    heading: "Watching the Spider at Work (Stanzas 3–4)",
    explain: `Waiting quietly with the lens, the speaker observes a quick, skilful spider streaming woven silk straight from its spinnerets. Up close, the spider's claws look as fierce as a tiger's, and the speaker marvels with playful amazement at how careless flies — despite having so many eyes — still blunder straight into its web.`,
    glossary: [
      { word: "deft", meaning: "quick, neat, and skilful" },
      { word: "jets", meaning: "shoots or streams out swiftly" },
      { word: "spinnerets", meaning: "tiny silk-producing organs on a spider" },
      { word: "tigerish", meaning: "fierce or sharp like a tiger" },
      { word: "stumble", meaning: "trip or fall awkwardly" }
    ]
  },
  {
    heading: "From the Tiniest Speck to the Moon (Stanzas 5–6)",
    explain: `The speaker declares that not even the smallest speck escapes the lens's charm — magnification makes everything look more wonderful than before, surpassing itself. In the final stanza, the poet extends this idea to telescope lenses: looking up at the distant moon through lenses makes it feel so close that one could almost stroll there in an afternoon.`,
    glossary: [
      { word: "marvellous", meaning: "wonderful; astonishing" },
      { word: "surpass", meaning: "go beyond or exceed" },
      { word: "eyeing", meaning: "looking closely at" }
    ]
  }
];

export const characters = [
  { name: "The Speaker", traits: ["curious", "patient observer", "imaginative", "delighted by science and nature"] }
];

export const themes = [
  "Close observation reveals hidden beauty inside ordinary everyday objects.",
  "Curiosity bridges science and imagination — optical lenses bring both miniature life and distant planets closer.",
  "Nature is full of intricate design, from microscopic shells and spiders to the cosmos."
];
