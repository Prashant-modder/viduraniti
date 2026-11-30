export const meta = { title: "Let Us Listen", order: 6, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook pages 89-90).
// II: statements 1, 2, 3 and 7 are the four true ones; statement 2 is the loosest fit.

export const sections = [
  {
    roman: "I",
    instruction: "Mrs. Shaw wanted Mary to learn to say the right thing. You will listen to a conversation between a mother and her son about basic manners. As you listen, fill in the blanks given below by selecting the correct option. (Transcript for the teacher on pg. 89 )",
    items: [
      {
        n: 1,
        parts: [
          {
            label: "1", type: "mcq",
            question: "How did the son behave in the grocery queue?",
            options: ["(i) strangely", "(ii) impatiently", "(iii) politely"],
            answer: "**(ii) impatiently** - the mother asks, 'Why were you getting impatient in the grocery store?'"
          },
          {
            label: "2", type: "mcq",
            question: "The mother finally refers to her son as a __________________.",
            options: ["(i) polite young man", "(ii) responsible son", "(iii) grateful person"],
            answer: "**(i) polite young man** - 'You're becoming a really polite young man.'"
          }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "You will once again listen to the conversation. As you listen, select four true statements from 1– 7 given below.",
    items: [
      {
        n: 1, type: "table",
        columns: ["Statement", "True or False?"],
        rows: [
          ["1. The mother uses the grocery store incident as an opportunity to teach her son about patience and fairness.", "______"],
          ["2. The son recognises the value of apologising and understands that it shows he notices others.", "______"],
          ["3. The son is gradually learning the importance of polite words and actions from his mother's guidance.", "______"],
          ["4. The mother discourages her son from speaking softly in public, suggesting that people should adjust to his voice level.", "______"],
          ["5. The son feels that covering his mouth when coughing is only important when he's at home.", "______"],
          ["6. The son receives all advice readily while understanding its importance.", "______"],
          ["7. The mother uses praise to support the polite behaviours she wants her son to continue practising.", "______"]
        ],
        answer: [
          ["1. The mother uses the grocery store incident as an opportunity to teach her son about patience and fairness.", "True - she talks about waiting for one's turn, patience and fairness."],
          ["2. The son recognises the value of apologising and understands that it shows he notices others.", "True - he says sorry so that people know he did not mean it and that he cares."],
          ["3. The son is gradually learning the importance of polite words and actions from his mother's guidance.", "True"],
          ["4. The mother discourages her son from speaking softly in public, suggesting that people should adjust to his voice level.", "False - she praises him for using an 'inside voice'."],
          ["5. The son feels that covering his mouth when coughing is only important when he's at home.", "False - he says we should cover our mouth in a gathering or a public place."],
          ["6. The son receives all advice readily while understanding its importance.", "False - he questions some advice, such as waiting for a long time."],
          ["7. The mother uses praise to support the polite behaviours she wants her son to continue practising.", "True - 'You're getting really good at remembering these things.'"]
        ]
      }
    ]
  }
];
