export const meta = { title: "Let Us Discuss", order: 2, tags: ["Solutions", "Poem"] };

export const sections = [
  {
    roman: "I",
    instruction: "Read the given lines from the poem. Write the meaning of the lines by identifying the words/expressions in them.",
    items: [
      {
        n: 1, type: "table",
        question: "Write the meaning of each line from the poem using the given clues.",
        columns: ["S.No.", "Lines from the poem", "Meaning"],
        rows: [
          ["1.", "next to the creek (Clue: a small body of water)", "______"],
          ["2.", "I can't even catch my breath (Clue: the child has been running)", "______"],
          ["3.", "When blue dark turns to black (Clue: the colour of the sky changes from blue to black — What does it mean?)", "______"],
          ["4.", "trees creep close (Clue: it is evening time — Why do you think the trees seem close?)", "______"]
        ],
        answer: [
          ["1.", "next to the creek", "Beside a small stream or narrow body of water."],
          ["2.", "I can't even catch my breath", "The child has been running so fast that she is panting and completely out of breath."],
          ["3.", "When blue dark turns to black", "Twilight fades into complete darkness as evening turns into night."],
          ["4.", "trees creep close", "As darkness falls, the shadows of the trees lengthen and blend together, making the trees appear to move closer."]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Read the poem. Complete the following based on the poem.",
    items: [
      {
        n: 1, type: "blanks",
        question: "Complete the summary paragraph based on the poem.",
        passage: "The children play ______ in the ______ in the neighbour's ______. They run so ______ that they run out of breath. They continue to play till the evening when the blue sky turns ______, and the trees are not clearly visible. They can feel their feet ______, now that it is cold. Finally, they stop ______ and go home as it is night.",
        answer: [
          "1. **ball**",
          "2. **evening** *(or **evenings**)*",
          "3. **field**",
          "4. **fast**",
          "5. **black**",
          "6. **aching**",
          "7. **playing**"
        ]
      }
    ]
  }
];
