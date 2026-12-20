export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 129).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to a girl talk about practising yoga. As you listen, select four true statements from the sentences given in the table. (refer to page 129 for transcript)",
    items: [
      {
        n: 1, type: "checklist",
        question: "Select the four true statements (1-7).",
        items: [
          "The girl sees people at the park doing breathing exercises.",
          "Her grandfather began practising yoga sixteen years ago.",
          "The girl practises some easy yoga exercises with her grandfather.",
          "The girl practises breathing exercises to relax.",
          "Her grandfather is fit even though he has untimely meals.",
          "Her grandfather's regular yoga practise has kept him strong.",
          "The girl wishes to learn asanas over the weekend."
        ],
        answer: [1, 3, 4, 6]
      }
    ]
  }
];
