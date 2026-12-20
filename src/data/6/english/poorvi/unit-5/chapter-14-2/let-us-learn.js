export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Poetry"] };

export const sections = [
  {
    roman: "I",
    instruction: "Look at the picture of the kite and read what some of its parts are named. Now, complete the given conversation by filling the blanks with some 'parts of a kite' from above.",
    items: [
      {
        n: 1, type: "blanks",
        figure: { src: "images/kite-parts.png", alt: "Diagram of a diamond kite and spool labelling Nose, Spine, Cover, Tail, Kite line, and Reel" },
        question: "Complete Bina and Saroj's conversation using the labelled parts of a kite.",
        passage: "Bina : I like the long t _ _ _ at the end of my kite. What is your kite like?\nSaroj : My kite's c _ _ _ _ _ is bright. The s _ _ _ e is black.\nBina : Oh wonderful! My kite's l _ _ _ is attached to the r _ _ l that wraps it. I really like it.\nSaroj : Did you know that the tip of a kite is called a _ _ s _?\nBina : Wonderful! Thanks for letting me know. Let's go and fly our pretty kites.",
        answer: [
          "1. **tail**",
          "2. **cover** *(note: textbook prints 5 underscores `c _ _ _ _ _` for the 5-letter word `cover`)*",
          "3. **spine**",
          "4. **line**",
          "5. **reel**",
          "6. **nose**"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Let us create a poem using words in a kite! This is called a cinquain poem. It is a five line poem that describes a person, a place or a thing. Now, create a cinquain poem yourself on anything you like.",
    items: [
      {
        n: 1, type: "activity",
        example: "Kite / pretty, colourful / flying, floating, soaring / quickly, happily / paper-bird",
        question: "Create a five-line cinquain poem (1 noun / 2 adjectives / 3 action words / 2 adverbs / 1 synonym).",
        answer: [
          "*(Creative writing - sample cinquain.)*",
          "**River**",
          "cool, sparkling",
          "flowing, curving, shining",
          "gently, endlessly",
          "stream"
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "The poet uses the word 'fly' and 'drift' to tell us about the kite's movement.",
    items: [
      {
        n: 1, type: "short",
        wordBox: ["slow", "fast", "quick", "upward", "downward", "round and round", "float"],
        question: "Circle the words that match with the 'drift' movement. You can choose more than one word.",
        answer: "**slow** and **float** *(drifting is a gentle, slow floating motion carried by the air)*."
      },
      {
        n: 2, type: "table",
        wordBox: ["glide", "dive", "soar", "swoop", "circle"],
        question: "Study some other words about the kite's movement and share what type of movement they show.",
        columns: ["Movement word", "Type of movement"],
        rows: [
          ["glide", "______"],
          ["dive", "______"],
          ["soar", "______"],
          ["swoop", "______"],
          ["circle", "______"]
        ],
        answer: [
          ["glide", "smooth, slow, effortless floating movement"],
          ["dive", "fast, sudden downward movement"],
          ["soar", "rising high and fast upward into the sky"],
          ["swoop", "quick, curving downward rush"],
          ["circle", "moving round and round in a loop"]
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "The poet has used expressions like— up in the air; look right down; stay up there; stand and stare. 1. Read how these expressions are used in the poem. 2. In pairs, make sentences using these expressions. Discuss with your teacher and then write in your notebooks.",
    items: [
      {
        n: 1, type: "activity",
        question: "Make sentences using: up in the air; look right down; stay up there; stand and stare.",
        answer: [
          "*(Sample sentences.)*",
          "1. **up in the air:** Dozens of bright balloons floated **up in the air** on Sports Day.",
          "2. **look right down:** From the top floor of the tower, you can **look right down** at the busy market.",
          "3. **stay up there:** The breeze was so steady that my kite seemed ready to **stay up there** all afternoon.",
          "4. **stand and stare:** Passers-by stopped to **stand and stare** at the giant dragon kite."
        ]
      }
    ]
  }
];
