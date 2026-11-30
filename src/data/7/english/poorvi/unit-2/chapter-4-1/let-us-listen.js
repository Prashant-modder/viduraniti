export const meta = { title: "Let Us Listen", order: 6, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 88).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to an announcement. As you listen, state whether the following statement is true or false. (Transcript for the teacher on pg. 88)",
    items: [
      {
        n: 1, type: "short",
        question: "Dr. Dolittle's new clinic presents an offer of free medicines.",
        answer: "**False.** The announcement gives the place, address and timings of the new clinic, but it does not mention any offer of free medicines."
      }
    ]
  },
  {
    roman: "II",
    instruction: "You will listen to the announcement again. As you listen, complete the details given below with one or two exact words you hear.",
    items: [
      {
        n: 1, type: "blanks",
        passage: `1. The new clinic is located in the town of ______________.
2. The address is 12, ______________ Lane.
3. The clinic is open Monday to Friday from ______________ a.m. to 5 p.m.
4. Special timings for ______________ are on Saturdays from 11 a.m. to 2 p.m.
5. Dr. Dolittle will ensure that animals get the ______________.
6. All animals—horses, cows, ______________, wild animals, and others are welcome.`,
        answer: [
          "1. **Woodstock**",
          "2. **Rose**",
          "3. **9** (nine)",
          "4. **birds**",
          "5. **best care** (possible)",
          "6. **pets**"
        ]
      }
    ]
  }
];
