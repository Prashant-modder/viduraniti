export const meta = { title: "Let Us Discuss", order: 2, tags: ["Solutions", "Poem", "Poetic devices"] };

export const sections = [
  {
    roman: "I",
    instruction: "Read the poem silently. As you read, mark the given statements as True or False.",
    items: [
      {
        n: 1, type: "table",
        question: "Mark each statement True (T) or False (F).",
        columns: ["Statements", "T / F"],
        rows: [
          ["1. The child is looking at the kites.", "______"],
          ["2. The kites look like birds of different colours.", "______"],
          ["3. It was a rainy day.", "______"],
          ["4. The child wants to be like a kite.", "______"],
          ["5. The child wishes to climb on a kite.", "______"],
          ["6. The kite is made of cloth and plastic.", "______"],
          ["7. The child wants to ride the kite.", "______"],
          ["8. The child knows they would have fun.", "______"],
          ["9. The child wants to look at the kite from a rooftop.", "______"],
          ["10. The child would like to look at people down below.", "______"],
          ["11. The child knows that the people would stare.", "______"]
        ],
        answer: [
          ["1. The child is looking at the kites.", "T"],
          ["2. The kites look like birds of different colours.", "T"],
          ["3. It was a rainy day.", "F — it was a windy day."],
          ["4. The child wants to be like a kite.", "F — the child wishes to be small and light as air to ride a kite."],
          ["5. The child wishes to climb on a kite.", "T"],
          ["6. The kite is made of cloth and plastic.", "F — it has paper wings."],
          ["7. The child wants to ride the kite.", "T"],
          ["8. The child knows they would have fun.", "T"],
          ["9. The child wants to look at the kite from a rooftop.", "F — the child wants to look down over rooftops from the kite."],
          ["10. The child would like to look at people down below.", "F — the child wants to look down over the park and rooftops; people below look up."],
          ["11. The child knows that the people would stare.", "T"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Complete the following sentences. (The poet uses simile in 1 and 2 to compare the kites with coloured birds and the quality of being light as air. Do you think that the use of simile in this poem helps us imagine better when we read the poem?)",
    items: [
      {
        n: 1, type: "fill",
        question: "The poet says that the kites are like coloured birds – See the kites fly/Like coloured birds in the sky.\n\nThe kites have been compared to b __ __ __ __ because they ______.",
        answer: "**birds** ... **are bright, colourful, and fly high across the sky**"
      },
      {
        n: 2, type: "fill",
        question: "The child wishes to be like air – I wish I were small / And as light as air.\n\nThe child wishes to be as l __ __ __ t as __ __ __. The child wishes this to be able to c __ __ m __ on a kite and fly.",
        answer: "**light**, **air**, **climb**"
      }
    ]
  },
  {
    roman: "III",
    instruction: "Find a set of words from the poem that begin with the same consonant sound. This is called alliteration. Create 4 other sets of words using alliteration.",
    items: [
      {
        n: 1,
        parts: [
          { label: "Stanza 1", type: "short", question: "Which consonant sound do both words begin with?", answer: "**wind-whipped** — both begin with the **/w/** sound." },
          { label: "Stanza 3", type: "short", question: "Which consonant sound do both words begin with?", answer: "**wild wind** — both begin with the **/w/** sound *(also: songs ... sings — /s/)*." },
          {
            label: "Create 4 sets", type: "activity",
            question: "Create 4 other sets of words using alliteration.",
            answer: "*(Sample sets)* 1. **s**oft **s**ilver **s**ky; 2. **p**retty **p**aper **p**lanes; 3. **c**olourful **c**lever **k**ites; 4. **d**ancing **d**iamond **d**ragons."
          }
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Complete the sentence about repetition.",
    items: [
      {
        n: 1, type: "fill",
        question: "In the last stanza, the two words that the poet repeats are ______, ______ to tell us that the kite is flying __ __ __ y high.",
        answer: "**High**, **high** ... **very**"
      }
    ]
  },
  {
    roman: "V",
    instruction: "Study each stanza and underline the rhyming words from the end of each line. Also, circle the end words in the stanzas that do not rhyme.",
    items: [
      {
        n: 1, type: "table",
        question: "List the rhyming (underlined) and non-rhyming (circled) end words in each stanza.",
        columns: ["Stanza", "Rhyming end words (underline)", "Non-rhyming end words (circle)"],
        rows: [
          ["Stanza 1", "______", "______"],
          ["Stanza 2", "______", "______"],
          ["Stanza 3", "______", "______"],
          ["Stanza 4", "______", "______"],
          ["Stanza 5", "______", "______"]
        ],
        answer: [
          ["Stanza 1", "fly, sky", "air, birds"],
          ["Stanza 2", "air, there", "small, kite"],
          ["Stanza 3", "wings, sings", "upon, songs"],
          ["Stanza 4", "down, town", "be, park"],
          ["Stanza 5", "stare, air", "below, me"]
        ]
      }
    ]
  }
];
