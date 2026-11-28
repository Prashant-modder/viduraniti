export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 128).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to an announcement. As you listen, circle the pair that was chosen to play chess. (refer to page 128 for transcript)",
    items: [
      {
        n: 1, type: "mcq",
        question: "Circle the pair that was chosen to play chess.",
        options: ["Rima - Dhiraj", "Gita - Hitesh", "Sarita - Nupur"],
        answer: "**Sarita - Nupur**"
      }
    ]
  },
  {
    roman: "II",
    instruction: "You will once again listen to the announcement. As you listen, fill in the notes with important details.",
    items: [
      {
        n: 1, type: "table",
        question: "Fill in the answers based on the announcement.",
        columns: ["Questions", "Answers"],
        rows: [
          ["1. How many Friday matches will be played?", "______"],
          ["2. What was put up on the sports' notice board?", "______"],
          ["3. Who will sponsor the kho-kho team's refreshments?", "______"],
          ["4. Who will be the scorekeeper for chess?", "______"],
          ["5. Who will be the referee for kho-kho?", "______"],
          ["6. Which Friday periods are meant for kho-kho?", "______"]
        ],
        answer: [
          ["1. How many Friday matches will be played?", "Three (chess, kho-kho, and badminton)"],
          ["2. What was put up on the sports' notice board?", "The kho-kho teams' name list"],
          ["3. Who will sponsor the kho-kho team's refreshments?", "Xydium Sports Club"],
          ["4. Who will be the scorekeeper for chess?", "Vani"],
          ["5. Who will be the referee for kho-kho?", "The coach / speaker ('I myself')"],
          ["6. Which Friday periods are meant for kho-kho?", "The 2nd and 3rd periods"]
        ]
      }
    ]
  }
];
