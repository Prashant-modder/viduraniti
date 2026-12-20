export const meta = { title: "Let Us Listen", order: 6, tags: ["Solutions", "Listening", "Matching"] };

// Answers are based on the teacher's transcript (textbook page 48): four speakers on witty characters.
// Statements 2 and 5 are the two the book says are not needed. Speakers (ii) and (iv) overlap with other
// statements, so the matching below is the best fit and should be checked against the teacher's key.

export const sections = [
  {
    roman: "I",
    instruction: `You will listen to four people sharing their thoughts on why they enjoy witty characters in stories. As you listen, match statements 1–6 given below to the speakers (i)–(iv). There are two statements you do not need. (Transcript for teacher on page 48)`,
    items: [
      {
        n: 1, type: "table",
        columns: ["Statements", "Speaker No."],
        rows: [
          ["1. Witty characters prove that cleverness is as powerful as strength.", "______"],
          ["2. Witty characters show us ways to make learning enjoyable.", "______"],
          ["3. Witty characters in a story keep the reader involved.", "______"],
          ["4. Witty characters teach me that tricky situations can be managed calmly.", "______"],
          ["5. Witty characters add excitement to a story by their extraordinary deeds.", "______"],
          ["6. Witty characters can deactivate tense situations with their cleverness.", "______"]
        ],
        answer: [
          ["1. Witty characters prove that cleverness is as powerful as strength.", "(ii)"],
          ["2. Witty characters show us ways to make learning enjoyable.", "not needed"],
          ["3. Witty characters in a story keep the reader involved.", "(iv)"],
          ["4. Witty characters teach me that tricky situations can be managed calmly.", "(iii)"],
          ["5. Witty characters add excitement to a story by their extraordinary deeds.", "not needed"],
          ["6. Witty characters can deactivate tense situations with their cleverness.", "(i)"]
        ]
      }
    ]
  }
];
