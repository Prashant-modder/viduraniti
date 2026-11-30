export const meta = { title: "Let Us Learn", order: 5, tags: ["Solutions", "Noun forms", "Expressions", "Multiple meanings", "Modals"] };

export const sections = [
  {
    roman: "I",
    instruction: `Complete the sentences by filling in the noun form of the textual words given in the brackets.`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: `Some word games need a lot of thought and _________________. (deduce)`, answer: "**deduction**" },
          { label: "2", type: "fill", question: `We need to make close _________________of animals in order to understand their behaviour. (observe)`, answer: "**observation** (or **observations**)" },
          { label: "3", type: "fill", question: `A detailed _________________ of the documents shows a lot of errors. (scrutinise)`, answer: "**scrutiny**" },
          { label: "4", type: "fill", question: `You should not make any false _________________against anyone. (accuse)`, answer: "**accusation** (or **accusations**)" },
          { label: "5", type: "fill", question: `She was given an award in _________________of her contribution to literature. (recognise)`, answer: "**recognition**" }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: `Match the expressions in Column 1 with their meanings in Column 2.`,
    items: [
      {
        n: 1, type: "match",
        left: ["with all our hearts", "to be precise", "gain an audience with", "catch his breath", "erupts in applause", "grand scheme of things", "taken aback", "more than meets the eye"],
        right: ["surprised", "starts cheering together", "hidden information that is not obvious", "exact and accurate", "meeting or hearing someone", "complete sincerity", "to pause or rest for some time", "overall plan of life in a larger context"],
        leftLabels: ["1.", "2.", "3.", "4.", "5.", "6.", "7.", "8."],
        rightLabels: ["(i)", "(ii)", "(iii)", "(iv)", "(v)", "(vi)", "(vii)", "(viii)"],
        answer: ["F", "D", "E", "G", "B", "H", "A", "C"]
      },
      {
        n: 2, type: "activity",
        question: `Now, make sentences using any five of the expressions from Column 1.`,
        answer: [
          "*(Personal answer - sample.)*",
          "1. We thank our teacher with all our hearts.",
          "2. The train arrives at 6:15 p.m., to be precise.",
          "3. It is not easy to gain an audience with the Prime Minister.",
          "4. After the long run, the boy stopped to catch his breath.",
          "5. In the grand scheme of things, one bad mark is not very important."
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: `Match the different meanings of 'face' and 'bear' with the correct usage in the sentences given in the table below. (n. stands for the word noun and v. stands for the word verb.)`,
    items: [
      {
        n: 1, type: "table",
        columns: ["Words", "Meanings", "Sentences"],
        answerHead: "Match",
        rows: [
          [{ text: "face", rowspan: 4 }, "1. (n.) the front part of a person's head from the forehead to the chin", "(i) Ravi turned to <u>face</u> his father, when he was called."],
          ["2. (v.) to be positioned with the face or front towards", "(ii) The <u>face</u> of the clock was painted red and blue."],
          ["3. (v.) to deal with a difficult task or situation", "(iii) She has a round, smiling <u>face</u>."],
          ["4. (n.) the front or surface of a thing", "(iv) We should be ready to <u>face</u> life's challenges."],
          [{ text: "bear", rowspan: 4 }, "1. (v.) tolerate", "(i) The trees that I planted in my garden took a long time to <u>bear</u> fruit."],
          ["2. (v.) accept", "(ii) I spotted a <u>bear</u> on a wildlife safari."],
          ["3. (n.) a large heavy mammal", "(iii) Riya agreed to <u>bear</u> the responsibilities with confidence."],
          ["4. (v.) produce; give birth to", "(iv) I can't <u>bear</u> the sound of vehicles honking."]
        ],
        answer: [
          [{ text: "face", rowspan: 4 }, "1. (n.) the front part of a person's head from the forehead to the chin", "(i) Ravi turned to <u>face</u> his father, when he was called.", "1 - (iii)"],
          ["2. (v.) to be positioned with the face or front towards", "(ii) The <u>face</u> of the clock was painted red and blue.", "2 - (i)"],
          ["3. (v.) to deal with a difficult task or situation", "(iii) She has a round, smiling <u>face</u>.", "3 - (iv)"],
          ["4. (n.) the front or surface of a thing", "(iv) We should be ready to <u>face</u> life's challenges.", "4 - (ii)"],
          [{ text: "bear", rowspan: 4 }, "1. (v.) tolerate", "(i) The trees that I planted in my garden took a long time to <u>bear</u> fruit.", "1 - (iv)"],
          ["2. (v.) accept", "(ii) I spotted a <u>bear</u> on a wildlife safari.", "2 - (iii)"],
          ["3. (n.) a large heavy mammal", "(iii) Riya agreed to <u>bear</u> the responsibilities with confidence.", "3 - (ii)"],
          ["4. (v.) produce; give birth to", "(iv) I can't <u>bear</u> the sound of vehicles honking.", "4 - (i)"]
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: `Match the highlighted words in the sentences in Column 1 with the functions they express in Column 2.`,
    items: [
      {
        n: 1, type: "match",
        left: [
          `I **will** gladly pay your fee if you can cure it.`,
          `You **must** have stolen it and sold it off.`,
          `You **shall** come with me to face the King!`,
          `How **could** you possibly know that?`,
          `I am confident he **would** recognise our talents and appoint us to his service.`,
          `A camel with a long tail **would** have fended off these pests with ease.`,
          `They **may** tell us more than meets the eye.`,
          `**May** your wisdom shine upon Ujjain and guide us to prosperity.`,
          `Indeed, we **ought to** be united in this hope.`,
          `We **need to** devise a strategy.`,
          `You speak of my camel as if it stood before you, yet you **dare to** claim not to have seen it!`
        ],
        right: ["expression of disbelief", "imagined (hypothetical) possibility", "moral obligation or advice", "challenge", "logical conclusion", "wish or hope", "necessity", "prediction", "willingness", "command", "possibility"],
        leftLabels: ["1.", "2.", "3.", "4.", "5.", "6.", "7.", "8.", "9.", "10.", "11."],
        rightLabels: ["(i)", "(ii)", "(iii)", "(iv)", "(v)", "(vi)", "(vii)", "(viii)", "(ix)", "(x)", "(xi)"],
        answer: ["I", "E", "J", "A", "H", "B", "K", "F", "C", "G", "D"]
      }
    ]
  },
  {
    roman: "V",
    instruction: `Complete the following story with modal verbs in the box given below by using the clues from the functions given within brackets.`,
    items: [
      {
        n: 1, type: "blanks",
        wordBox: ["may", "must", "should", "can", "might", "could", "need to"],
        passage: `An old man, known for his wisdom, lived in a small village. One day, a young boy asked him, "How 1. _______ (ability) I become wise like you?" The old man smiled and said, "Wisdom 2._______ (necessity) be earned through patience. You 3. _______ (suggestion) listen, more than you speak." The boy thought for a while and replied, "It 4. _______ (weak possibility) take years, but I'll try." The old man nodded. "You 5._______ (obligation) learn from your mistakes too. Wisdom 6. _______ (possibility) come slowly, but it always arrives for those who seek it." The boy knew he 7. _______ (ability) become wise if he followed the old man's advice.`,
        answer: ["**can**", "**must**", "**should**", "**might**", "**need to**", "**may**", "**could**"]
      }
    ]
  },
  {
    roman: "VI",
    instruction: `Rewrite the following sentences using appropriate modal verbs. You may take clues from the highlighted words. One example has been done for you.`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "short", question: `It is **advisable** for you to think before you speak.<br>You <u>should</u> think before you speak.`, answer: "*(Example given in the book.)*" },
          { label: "2", type: "short", question: `It is **unnecessary** to worry about things beyond your control.`, answer: "You **need not** worry about things beyond your control." },
          { label: "3", type: "short", question: `It is **not possible** for a person to gain experience without taking risks.`, answer: "A person **cannot** gain experience without taking risks." },
          { label: "4", type: "short", question: `It is **essential** to treat others with kindness, even when they disagree with you.`, answer: "You **must** treat others with kindness, even when they disagree with you." },
          { label: "5", type: "short", question: `It is **not allowed** to interrupt when someone else is speaking.`, answer: "You **must not** interrupt when someone else is speaking." }
        ]
      }
    ]
  }
];
