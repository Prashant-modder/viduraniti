export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening", "Sequencing"] };

// Answers are based on the teacher's transcript (textbook page 46): Tenali Rama and the visiting scholar.

export const sections = [
  {
    roman: "I",
    instruction: `You will listen to a woman narrating a story. As you listen, fill in the blanks in the following sentences by selecting the correct options. (Transcript for teacher on page 46)`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "mcq", question: `The rope tying the bundle of sticks was _____.`, options: [`(i) loose`, `(ii) thick`, `(iii) short`], answer: "**(ii) thick** - Rama shows 'a huge bundle of sticks tied with a thick rope'." },
          { label: "2", type: "mcq", question: `The scholar is finally referred to as ________.`, options: [`(i) irritable`, `(ii) mischievous`, `(iii) arrogant`], answer: "**(iii) arrogant** - the story ends by saying that Rama taught the arrogant scholar a lesson." }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: `You will once again listen to the story. As you listen, number the events of the story in the correct order of occurrence.`,
    items: [
      {
        n: 1, type: "order",
        items: [
          `The great scholar was ashamed because he did not know what to say.`,
          `Rama accepted the challenge thrown by the visitor.`,
          `Rama had a bundle tied in silk when he came to the palace.`,
          `The king laughed at the explanation given by Rama.`,
          `The visitor wanted to show his superiority over others in the palace.`,
          `Rama showed the work to be a bundle of sticks tied together by a rope.`,
          `The king wanted to know more about the work mentioned by Rama.`,
          `The court scholars were afraid of the king's anger.`
        ],
        answer: [5, 8, 2, 3, 1, 7, 6, 4]
      }
    ]
  }
];
