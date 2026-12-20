export const meta = { title: "Let Us Speak", order: 6, tags: ["Solutions", "Intonation", "Question words"] };

export const sections = [
  {
    roman: "I",
    instruction: `While asking questions, it is important to use the appropriate tone to convey the correct meaning.`,
    items: [
      {
        n: 1,
        reference: {
          title: "Rules of intonation (from the book)",
          body: `1. 'Yes' or 'No' questions have a rising tone at the end. *Are you coming home?*\n2. '-Wh' questions have a falling tone at the end. *When will you come home?*\n\nThis rise and fall in tone is called **intonation**.`
        },
        passage: `Now, work in pairs and mark the intonation in the questions given below. Take turns to practise by saying them aloud with the correct intonation.`,
        parts: [
          { label: "i", type: "short", question: `Is this your cat?`, answer: "Yes/No question: **rising tone (↗)** at the end, on 'cat'." },
          { label: "ii", type: "short", question: `What is the name of your cat?`, answer: "Wh- question: **falling tone (↘)** at the end, on 'cat'." },
          { label: "iii", type: "short", question: `Will you be going to your village?`, answer: "Yes/No question: **rising tone (↗)** at the end, on 'village'." },
          { label: "iv", type: "short", question: `Why are you going to your village?`, answer: "Wh- question: **falling tone (↘)** at the end, on 'village'." },
          { label: "v", type: "short", question: `Is this where you live?`, answer: "Yes/No question: **rising tone (↗)** at the end, on 'live'." },
          { label: "vi", type: "short", question: `Where do you live?`, answer: "Wh- question: **falling tone (↘)** at the end, on 'live'." },
          { label: "vii", type: "short", question: `Can I meet your parents?`, answer: "Yes/No question: **rising tone (↗)** at the end, on 'parents'." },
          { label: "viii", type: "short", question: `How are your parents?`, answer: "Wh- question: **falling tone (↘)** at the end, on 'parents'." },
          { label: "ix", type: "short", question: `Do you have any plans for tomorrow?`, answer: "Yes/No question: **rising tone (↗)** at the end, on 'tomorrow'." },
          { label: "x", type: "short", question: `What are you going to do tomorrow?`, answer: "Wh- question: **falling tone (↘)** at the end, on 'tomorrow'." }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: `'What', 'Why', 'When', 'How', 'Where', and 'Who' are the words used to ask questions. These words are called question words. Let us use these words and make some questions.`,
    items: [
      {
        n: 1, type: "activity",
        reference: {
          title: "Word order in questions (from the book)",
          body: `While making questions, remember the correct word order.\n\n- Who is the cleverest character in the story? (Correct)\n- Who the cleverest character is in the story? (Incorrect)`
        },
        question: `Work in pairs and take turns to ask and answer questions about a trip that you are planning. Remember to use the correct intonation while asking these questions. Here are some prompts for you.<br>• The destination (Where…)<br>• Purpose (Why…)<br>• Mode of transport (How…)<br>• Duration (When…)<br>• Travel companions (Who…)<br>• Activities (What…)`,
        answer: [
          "*(Pair activity - sample questions.)*",
          "- Where are you going? (↘)",
          "- Why are you going there? (↘)",
          "- How will you travel? (↘)",
          "- When will you leave and how long will you stay? (↘)",
          "- Who is going with you? (↘)",
          "- What will you do there? (↘)"
        ]
      },
      {
        n: 2,
        passage: `Now, work in pairs and take turns to ask and answer the questions about witty characters in folktales or stories you have read. Use the correct intonation while asking questions.\n\nFor example: Your favourite character in the folktale (Who...?)  \nWho is your favourite character in the folktale?`,
        parts: [
          { label: "1", type: "activity", question: `The name of the witty character (Who...?)`, answer: ["*(Pair activity - sample question and answer.)*", "Who is the witty character in your story? - Tenali Rama."] },
          { label: "2", type: "activity", question: `The reason for her/his wit being important in the story (Why...?)`, answer: ["*(Pair activity - sample question and answer.)*", "Why is his wit important in the story? - It helps him to end the quarrel between the king and the queen."] },
          { label: "3", type: "activity", question: `The most famous trick or clever idea she/he used (What…?)`, answer: ["*(Pair activity - sample question and answer.)*", "What clever idea did he use? - He talked about a sower who yawns while sowing seeds."] },
          { label: "4", type: "activity", question: `The time period or setting of the folktale/story (When…?)`, answer: ["*(Pair activity - sample question and answer.)*", "When does the story take place? - In the time of King Krishnadeva Raya, in the sixteenth century."] },
          { label: "5", type: "activity", question: `The way she/he used her/his intelligence to solve a problem (How...?)`, answer: ["*(Pair activity - sample question and answer.)*", "How did he solve the problem? - He made the king laugh and see his own mistake without blaming him."] },
          { label: "6", type: "activity", question: `The location where the story takes place (Where…?)`, answer: ["*(Pair activity - sample question and answer.)*", "Where does the story take place? - In the royal court and palace of Vijayanagara."] }
        ]
      }
    ]
  }
];
