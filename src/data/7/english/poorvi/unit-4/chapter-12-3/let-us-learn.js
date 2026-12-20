export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Match the underlined phrases in sentences (i)-(v) with their meanings 1-5 given in the box.",
    items: [
      {
        n: 1, type: "match",
        question: "Match each sentence's underlined phrase with its meaning.",
        left: [
          "(i) She refused to give in even when the storm grew fierce.",
          "(ii) The team set out at dawn to reach the base camp.",
          "(iii) Her courage won over even the most doubtful spectators.",
          "(iv) He kept going against all odds until he crossed the finish line.",
          "(v) Her story continues to look out for and lift up young athletes."
        ],
        right: [
          "1. began a journey or expedition",
          "2. persuaded or gained the support of",
          "3. accept defeat or surrender",
          "4. despite very great difficulties",
          "5. encourage and inspire"
        ],
        answer: ["C", "A", "B", "D", "E"]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Complete the table with the correct forms of the words (Noun, Adjective, Verb, Adverb). The first row has been done for you as an example.",
    items: [
      {
        n: 1, type: "table",
        question: "Fill in the missing word forms.",
        columns: ["Nouns", "Adjectives", "Verbs (present)", "Adverbs"],
        rows: [
          ["courage", "courageous", "encourage", "courageously"],
          ["success", "______", "succeed", "______"],
          ["______", "determined", "determine", "______"],
          ["inspiration", "______", "______", "inspiringly"],
          ["______", "strong", "strengthen", "______"]
        ],
        answer: [
          ["courage", "courageous", "encourage", "courageously"],
          ["success", "**successful**", "succeed", "**successfully**"],
          ["**determination**", "determined", "determine", "**determinedly**"],
          ["inspiration", "**inspiring / inspirational**", "**inspire**", "inspiringly"],
          ["**strength**", "strong", "strengthen", "**strongly**"]
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Articles ('a', 'an', 'the', or 'x' for no article). Remember: use 'a' before consonant sounds, 'an' before vowel sounds, 'the' for specific nouns, mountain ranges, and unique objects, and no article ('x') before individual mountain peaks and general plural nouns.",
    items: [
      {
        n: 1, type: "blanks",
        question: "1. Fill in the blanks with 'a', 'an', 'the', or 'x' (no article).",
        passage: "High up among (i) ______ majestic snow-capped peaks of (ii) ______ Himalayas, (iii) ______ famous mountaineer set out to climb (iv) ______ world's tallest mountain, (v) ______ Mount Everest. It was (vi) ______ challenging task that demanded (vii) ______ extraordinary determination. Along (viii) ______ way, she battled (ix) ______ freezing winds and (x) ______ steep slopes. Reaching the top was (xi) ______ remarkable achievement and (xii) ______ inspiration to (xiii) ______ countless others. Standing on (xiv) ______ summit was truly (xv) ______ unforgettable moment.",
        answer: [
          "(i) **the**", "(ii) **the**", "(iii) **a**", "(iv) **the**", "(v) **x**",
          "(vi) **a**", "(vii) **an**", "(viii) **the**", "(ix) **x**", "(x) **x**",
          "(xi) **a**", "(xii) **an**", "(xiii) **x**", "(xiv) **the**", "(xv) **an**"
        ]
      },
      {
        n: 2,
        question: "2. Correct the underlined article error in each sentence below.",
        parts: [
          { label: "i", type: "rectify", question: "He bought a umbrella before the monsoon began.", answer: "He bought **an** umbrella before the monsoon began." },
          { label: "ii", type: "rectify", question: "She wants to visit the Paris next summer.", answer: "She wants to visit **Paris** *(omit 'the')* next summer." },
          { label: "iii", type: "rectify", question: "I saw an one-eyed man in the market.", answer: "I saw **a** one-eyed man in the market. *('one' begins with the consonant sound /w/)*" },
          { label: "iv", type: "rectify", question: "The mountaineers reached a summit before noon.", answer: "The mountaineers reached **the** summit before noon." },
          { label: "v", type: "rectify", question: "He is a honest man, so everyone trusts him.", answer: "He is **an** honest man, so everyone trusts him. *(silent 'h')*" },
          { label: "vi", type: "rectify", question: "They stayed in an hotel near the beach.", answer: "They stayed in **a** hotel near the beach. *(pronounced 'h')*" }
        ]
      }
    ]
  }
];
