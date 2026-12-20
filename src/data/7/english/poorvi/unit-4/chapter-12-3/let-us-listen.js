export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook pages 177-178 / PDF pages 39-40).
// Note: Speaker (i) briefly mentions building stamina/strength, but uniquely matches Statement 2 ("not littering" -> "not polluting the environment"); Statements 1, 4, and 5 are unused.

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to five speakers talking about their favourite adventure activities. As you listen, match statements 1-8 with speakers (i)-(v). There are three extra statements that you do not need.",
    items: [
      {
        n: 1, type: "match",
        question: "Match each statement 1-8 to Speakers (i)-(v). Statements 1, 4, and 5 are not needed.",
        left: [
          "1. Stresses the importance of wearing proper safety gear.",
          "2. Highlights the importance of not polluting the environment.",
          "3. Encourages others to try the adventure activity for the thrill.",
          "4. Advises choosing the right location before beginning.",
          "5. Focuses only on building physical endurance.",
          "6. Explains how an adventure activity develops skills that are helpful in daily life.",
          "7. Discusses the need for teamwork in an adventure activity.",
          "8. Shares how an adventure activity helped them appreciate marine life."
        ],
        right: [
          "Speaker (i) — Mountain Hiking",
          "Speaker (ii) — Skydiving",
          "Speaker (iii) — Scuba Diving",
          "Speaker (iv) — Rock Climbing",
          "Speaker (v) — River Rafting"
        ],
        answer: ["", "A", "B", "", "", "D", "E", "C"]
      }
    ]
  }
];
