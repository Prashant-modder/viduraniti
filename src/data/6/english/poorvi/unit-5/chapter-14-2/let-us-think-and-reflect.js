export const meta = { title: "Let Us Think and Reflect", order: 3, tags: ["Solutions", "Comprehension"] };

// Note on Section II item 2: The printed question asks "Why does the child say that they have to
// climb a tree first to get onto the kite?", though the poem itself only says "climb on a kite".
// Printed wording is preserved verbatim per Q1, and the answer addresses the logical idea gently.

export const sections = [
  {
    roman: "I",
    instruction: "Read the given lines from the poem and answer the following questions.",
    items: [
      {
        n: 1,
        passage: `What fun it would be
To look right down,
Over the park
And the rooftops of town.`,
        parts: [
          {
            label: "1", type: "short",
            question: "Circle the word that does not share the same feeling as 'fun': joy, excitement, care, happiness.",
            answer: "**care**"
          },
          {
            label: "2", type: "short",
            question: "Which line tells us that the poet was somewhere above?",
            answer: `*"To look right down,"* *(also "Over the park / And the rooftops of town.")*`
          },
          {
            label: "3", type: "mcq",
            figure: { src: "images/scenes-choice.png", alt: "Four scenes: (i) people crossing a road, (ii) top-down view over town rooftops and trees, (iii) cars on a highway, (iv) front view of houses" },
            question: "Choose the scene the child saw.",
            options: [
              "(i) People crossing a busy street",
              "(ii) A bird's-eye view looking down over town rooftops and green trees",
              "(iii) Cars moving along a wide highway",
              "(iv) Side/front view of houses from ground level"
            ],
            answer: "**(ii)** — it shows the view looking right down over the rooftops of town and green trees."
          }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Answer the following questions.",
    items: [
      {
        n: 1, type: "short",
        question: "How does the poet describe the kites in the first two lines?",
        answer: "In the first two lines (and opening stanza), the poet describes the kites flying high up in the air — like bright coloured birds soaring in the wind-whipped sky."
      },
      {
        n: 2, type: "short",
        question: "Why does the child say that they have to climb a tree first to get onto the kite?",
        answer: "Because kites fly high up in the air, reaching one from the ground would be impossible — climbing up to a high spot (like a tree) or being as small and light as air is the only way a child could imagine hopping onto a flying kite."
      },
      {
        n: 3, type: "short",
        question: "What are the songs that the child hears when flying atop the kite?",
        answer: "The child hears the whistling, rushing songs sung by the **wild wind** high up in the sky."
      },
      {
        n: 4, type: "long",
        question: "Why did the people look up at the child and stare? If you looked up and saw that, what feelings would you have?",
        answer: "People below would stand and stare in astonishment because seeing a child riding a paper kite high in the sky is magical and unimaginable — and they would wish they could fly up there too. If I saw that, I would feel amazed, delighted, and eager to try flying myself!"
      },
      {
        n: 5, type: "activity",
        question: "If you were the kite carrying the child high up in the air, what would you tell them?",
        answer: "*(Creative answer - sample.)* I would tell the child: 'Hold on tightly to my bamboo spine and enjoy the cool breeze! Look down at the tiny parks and colourful rooftops — let's race the clouds and listen to the wind's music together!'"
      }
    ]
  }
];
