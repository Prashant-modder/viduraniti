export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Synonyms", "Instruments", "Word building"] };

export const sections = [
  {
    roman: "I",
    instruction: `Select the appropriate word from the brackets that correctly replaces the underlined word in the sentences from the text.`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: `A sundial with a <u>strange</u> device,<br>(unusual, peculiar, new, rare, external)`, answer: "**unusual** (also acceptable: **peculiar**)" },
          { label: "2", type: "fill", question: `… which Mrs. Jones thinks rather <u>nice</u>.<br>(pleasant, superior, agreeable, gentle, charming)`, answer: "**pleasant** (also acceptable: **agreeable**, **charming**)" },
          { label: "3", type: "fill", question: `They are so <u>delicate</u>…<br>(delicious, fragile, dainty, graceful, weak)`, answer: "**fragile** (also acceptable: **dainty**)" },
          { label: "4", type: "fill", question: `"Where is this lovely thing?" I <u>cried</u>.<br>(exclaimed, wept, shouted, announced, whispered)`, answer: "**exclaimed**" }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: `The 'sundial' is referred to as a 'device' in the poem. Work in pairs to infer the meaning of 'device'. Share your thoughts with your classmates and teacher.`,
    items: [
      {
        n: 1, type: "short",
        answer: "A **device** is an object or instrument made for a particular purpose. In the poem, the sundial is a device because it tells the time by the shadow of its pointer."
      },
      {
        n: 2, type: "table",
        question: `Now, match the type of instruments in Column 1 with their definitions in Column 2. Column 3 shows one example of each type of instrument. Add more examples in Column 3.`,
        columns: ["Column 1", "Column 2", "Column 3"],
        answerHead: "Match",
        rows: [
          ["1. implement", "(i) something that is electrical and is used to do work in the house", "spade, knife"],
          ["2. tool", "(ii) something small that is mechanical or electronic", "hammer"],
          ["3. equipment", "(iii) something that works on being moved by hand", "cricket bat, helmet, batting gloves, etc."],
          ["4. appliance", "(iv) a set of necessary items for a particular purpose", "mixer grinder"],
          ["5. gadget", "(v) something used by hand to make or repair", "mobile phone, laptop"]
        ],
        answer: [
          ["1. implement", "(i) something that is electrical and is used to do work in the house", "spade, knife; more: ladle, spoon", "1 - (iii)"],
          ["2. tool", "(ii) something small that is mechanical or electronic", "hammer; more: screwdriver, saw, spanner", "2 - (v)"],
          ["3. equipment", "(iii) something that works on being moved by hand", "cricket bat, helmet, batting gloves, etc.; more: stumps, pads", "3 - (iv)"],
          ["4. appliance", "(iv) a set of necessary items for a particular purpose", "mixer grinder; more: refrigerator, washing machine", "4 - (i)"],
          ["5. gadget", "(v) something used by hand to make or repair", "mobile phone, laptop; more: calculator, smartwatch", "5 - (ii)"]
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: `Complete the table by making new words in Column 1 using the hints given in Column 2. Replace the first letter of the given word to create new words. One example has been done for you.`,
    items: [
      {
        n: 1,
        parts: [
          {
            label: "1", type: "table",
            columns: ["Column 1", "Column 2"],
            rows: [
              [{ text: "nice", colspan: 2 }],
              ["(i) dice", "cut into small pieces"],
              ["(ii) ______", "grain that we cook"],
              ["(iii) ______", "plural of mouse"],
              ["(iv) ______", "bad habit"]
            ],
            answer: [
              [{ text: "nice", colspan: 2 }],
              ["(i) dice", "cut into small pieces"],
              ["(ii) rice", "grain that we cook"],
              ["(iii) mice", "plural of mouse"],
              ["(iv) vice", "bad habit"]
            ]
          },
          {
            label: "2", type: "table",
            columns: ["Column 1", "Column 2"],
            rows: [
              [{ text: "soil", colspan: 2 }],
              ["(i) ______", "heat something"],
              ["(ii) ______", "work very hard"],
              ["(iii) ______", "length of wire in a circle"],
              ["(iv) ______", "sheets to wrap food items"]
            ],
            answer: [
              [{ text: "soil", colspan: 2 }],
              ["(i) boil", "heat something"],
              ["(ii) toil", "work very hard"],
              ["(iii) coil", "length of wire in a circle"],
              ["(iv) foil", "sheets to wrap food items"]
            ]
          }
        ]
      }
    ]
  }
];
