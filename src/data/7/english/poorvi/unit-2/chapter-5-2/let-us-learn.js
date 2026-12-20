export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar"] };

// III: "jog" and "trot" are both between "walk" and "run"; jog, trot, sprint follows the order of the steps.

export const sections = [
  {
    roman: "I",
    instruction: "Read the following phrases from the poem. walking down, taking out, sat down. These are phrasal verbs. (Phrasal verbs are combinations of a verb with a preposition or adverb that together function as a single unit. They often have meanings that are different from the individual words used alone. The same verb followed by different prepositions or adverbs conveys different meanings.)",
    items: [
      {
        n: 1, type: "table",
        question: "Match the phrasal verbs in Column 1 with their correct meaning in Column 2.",
        columns: ["Column 1", "Column 2"],
        rows: [
          ["1. take up", "(i) to understand or comprehend something"],
          ["2. take after", "(ii) to assume control or responsibility for something"],
          ["3. take in", "(iii) to begin to study, practice, or do something"],
          ["4. take over", "(iv) to become successful or popular quickly"],
          ["5. take off", "(v) to resemble or look similar to (usually a family member)"]
        ],
        answer: [
          ["1. take up", "(iii) to begin to study, practice, or do something"],
          ["2. take after", "(v) to resemble or look similar to (usually a family member)"],
          ["3. take in", "(i) to understand or comprehend something"],
          ["4. take over", "(ii) to assume control or responsibility for something"],
          ["5. take off", "(iv) to become successful or popular quickly"]
        ]
      },
      {
        n: 2, type: "blanks",
        question: "Now, fill in the blanks with suitable phrasal verbs from the table given in I. You may change the tense of the verb, if required.",
        passage: `1. The new technology is set to _________________ traditional methods of communication.
2. I tried hard to _________________ what the writer wanted to say but was unsuccessful.
3. Arjun decided to _________________ painting as a hobby.
4. The smartphone quickly _________________ the sales in the market.
5. Sheela _________________ her father; they have the same smile.`,
        answer: [
          "1. **take over**",
          "2. **take in**",
          "3. **take up**",
          "4. **took off**",
          "5. **takes after**"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Match the verbs in Column 1 with any suitable adverbs or prepositions in Column 2. Write their meanings in Column 3. An example has been done for you.",
    items: [
      {
        n: 1, type: "table",
        columns: ["Column 1", "Column 2", "Column 3"],
        rows: [
          ["1. look", "after, away, up, for, in, on, into, down, off, out", "look after: take care of,"],
          ["2. run", "", "______"],
          ["3. put", "", "______"],
          ["4. break", "", "______"],
          ["5. call", "", "______"]
        ],
        answer: [
          ["1. look", "after, away, up, for, in, on, into, down, off, out", "look after: take care of; look up: search for information; look for: search; look into: investigate"],
          ["2. run", "", "run away: escape; run out: have none left; run into: meet by chance"],
          ["3. put", "", "put off: postpone; put on: wear; put out: extinguish"],
          ["4. break", "", "break down: stop working; break in: enter by force; break out: begin suddenly"],
          ["5. call", "", "call off: cancel; call up: telephone; call for: require"]
        ]
      },
      {
        n: 2, type: "activity",
        question: "Now, frame sentences of your own using any five phrasal verbs.",
        answer: [
          "*(Sample sentences.)*",
          "- Please **look after** my plants while I am away.",
          "- The match was **called off** because of the rain.",
          "- Our car **broke down** on the highway.",
          "- He **put on** his raincoat and left.",
          "- We **ran out** of milk this morning."
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Read the following words from the poem. walking, staggered, hopped. The given words denote the different ways of walking. Arrange the words given in the box in increasing order of pace.",
    items: [
      {
        n: 1, type: "blanks",
        wordBox: ["sprint", "trot", "jog"],
        passage: "stagger -> walk -> 1. ______ -> hop -> 2. ______ -> run -> 3. ______",
        answer: [
          "1. **jog**",
          "2. **trot**",
          "3. **sprint**"
        ]
      }
    ]
  }
];
