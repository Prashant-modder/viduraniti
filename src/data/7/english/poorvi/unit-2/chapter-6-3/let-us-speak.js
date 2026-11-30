export const meta = { title: "Let Us Speak", order: 7, tags: ["Solutions", "Speaking", "Stress and intonation"] };

// III: stress on 'I' = (iv), 'didn't' = (iii), 'hurt' = (i), 'anyone' = (v), 'today' = (ii).

export const sections = [
  {
    roman: "I",
    instruction: "Speak the given declarative sentence aloud.",
    items: [
      {
        n: 1, type: "activity",
        passage: `As you know

- **Intonation** is the rise and fall of the pitch of tone while speaking.

Let us learn about sentence stress.

- **Sentence stress** is laying emphasis on certain word(s) in a sentence.
- The emphasis on particular words helps to convey the meaning and importance of the sentence.
- **Content words** like book, run, beautiful, quickly, etc., are mostly stressed instead of **function words** like she, in, is, etc., in a sentence.`,
        question: "*I saw **Mrs. Cotter** this afternoon.*<br>Use falling intonation towards end of the sentence as declarative sentences usually have falling intonation.<br>Stress the words 'Mrs. Cotter'.<br>Remember, stress does not mean to say the word louder than others. It means to say a word with more emphasis than others.",
        answer: "Say the sentence with a little extra emphasis (a slightly longer, clearer sound) on **Mrs. Cotter**, and let your voice fall at the end of 'afternoon'. This tells the listener that it was Mrs. Cotter, and nobody else, whom you saw."
      }
    ]
  },
  {
    roman: "II",
    instruction: "Speak the following declarative sentences with falling intonation and stress the highlighted words.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "activity", question: "***The*** room **looks** cleaner ***now***.", answer: "Stress **The**, **looks** and **now**; let your voice fall at the end." },
          { label: "2", type: "activity", question: "***You*** always **talk** too much.", answer: "Stress **You** and **talk**; fall at 'much'." },
          { label: "3", type: "activity", question: "***You*** leave **your** clothes **all** over the **house**.", answer: "Stress **You**, **your**, **all** and **house**; fall at 'house'." }
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Work in pairs and speak the following sentences 1–5 aloud, as Mary. Apply stress and falling intonation. Match each of the sentences to the meaning they convey in (i)–(v).",
    items: [
      {
        n: 1, type: "table",
        columns: ["Sentences", "Meaning conveyed"],
        rows: [
          ["1. **I** didn't hurt anyone today.", "(i) I might have done other things but did not hurt anyone."],
          ["2. I **didn't** hurt anyone today.", "(ii) I might cause hurt usually, but not anyone on this day."],
          ["3. I didn't **hurt** anyone today.", "(iii) The action of hurting anyone did not occur."],
          ["4. I didn't hurt **anyone** today.", "(iv) I, specifically, did not hurt anyone, possibly implying someone else might have."],
          ["5. I didn't hurt anyone **today**.", "(v) I may have spoken a lot many things but not a single person was hurt."]
        ],
        answer: [
          ["1. **I** didn't hurt anyone today.", "(iv) I, specifically, did not hurt anyone, possibly implying someone else might have."],
          ["2. I **didn't** hurt anyone today.", "(iii) The action of hurting anyone did not occur."],
          ["3. I didn't **hurt** anyone today.", "(i) I might have done other things but did not hurt anyone."],
          ["4. I didn't hurt **anyone** today.", "(v) I may have spoken a lot many things but not a single person was hurt."],
          ["5. I didn't hurt anyone **today**.", "(ii) I might cause hurt usually, but not anyone on this day."]
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Now, speak the given declarative sentence with rising intonation towards the end of sentence and stress the highlighted words.",
    items: [
      {
        n: 1, type: "activity",
        question: "*I saw **Mrs. Cotter** this afternoon.*",
        answer: [
          "Raise your voice at the end of the sentence and stress **Mrs. Cotter**. The rising intonation makes it sound like a question: *Did I see Mrs. Cotter this afternoon?*",
          "**Remember:** the way we use stress and intonation in a sentence can change the meaning of what we wish to say if we are not careful."
        ]
      }
    ]
  }
];
