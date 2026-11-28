export const meta = { title: "Let Us Think and Reflect", order: 3, tags: ["Solutions", "Comprehension"] };

export const sections = [
  {
    roman: "I",
    instruction: "Read the given lines and answer the questions that follow.",
    items: [
      {
        n: 1,
        passage: `We run so fast
I
can't
even
catch
my
breath.`,
        parts: [
          {
            label: "(i)", type: "mcq",
            question: "Complete the sentence given below with the correct option.\n\nThe speaker needs to catch her breath because ______.",
            options: [
              "A. everyone decides to walk",
              "B. all the friends wish to go home",
              "C. running fast results in being breathless",
              "D. they need to do breathing exercises"
            ],
            answer: "**C. running fast results in being breathless**"
          },
          {
            label: "(ii)", type: "short",
            question: "Is the speaker alone? Why do you say so?",
            answer: "No, the speaker is not alone — she uses the plural pronouns **'we'** and **'our'** (*'We run so fast'*, *'our feet'*), showing she is playing with her friends."
          },
          {
            label: "(iii)", type: "short",
            question: "What does the pattern in the lines tell us?",
            answer: "Placing one word on each short line visually mimics gasping for air and shows that the children are completely out of breath from running fast."
          }
        ]
      },
      {
        n: 2,
        passage: `When blue dark turns to black,
cold grass aches our feet,
trees creep close—
game's over.
Night wins!`,
        parts: [
          {
            label: "(i)", type: "short",
            question: "Give one reason why the grass is cold.",
            answer: "The sun has set and evening has turned into night, so the cool night air and evening dew make the grass cold."
          },
          {
            label: "(ii)", type: "fill",
            question: "Complete the sentence suitably.\n\nThe children's feet are aching because ______.",
            answer: "...**they have been running barefoot on the cold evening grass**."
          },
          {
            label: "(iii)", type: "mcq",
            question: "Why does 'Night' win?\n\nNight wins because the ______.",
            options: [
              "A. time for play has ended",
              "B. children are tired",
              "C. time to play at home begins",
              "D. night follows day"
            ],
            answer: "**A. time for play has ended**"
          }
        ]
      }
    ]
  }
];
