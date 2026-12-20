export const meta = { title: "Before We Read", order: 1, tags: ["Warm-up", "Qualities", "Riddles", "Discussion"] };

export const sections = [
  {
    roman: "I",
    instruction: `Select qualities of a person who uses wit from the box given below.`,
    items: [
      {
        n: 1, type: "activity",
        wordBox: ["wise", "serious", "clever", "powerful", "humorous", "stubborn", "courageous", "observant", "charming", "creative", "punctual", "confident", "energetic"],
        answer: [
          "*(Class discussion - sample answer.)*",
          "A person who uses wit is **clever, humorous, observant, creative, confident** and often **wise** and **charming**.",
          "- **clever** and **observant**, because wit needs quick thinking and a sharp eye for what others miss.",
          "- **humorous** and **creative**, because a witty person finds new and funny ways to say things.",
          "- **confident**, because it takes courage to speak up with a joke in front of others."
        ]
      },
      {
        n: 2, type: "activity",
        question: `Now, discuss reasons for your choice of qualities.`,
        answer: ["*(Class discussion - sample answer.)*", "I chose clever, humorous and observant. A witty person has to notice a situation quickly (observant), think of a smart reply (clever) and say it in a light way that makes people smile (humorous). Confidence helps such a person to speak without fear."]
      }
    ]
  },
  {
    roman: "II",
    instruction: `Work in pairs and answer the riddles that are given below. Share the answers with your classmates and teacher.`,
    items: [
      {
        n: 1,
        reference: { title: "Note from the book", body: `You will find the answers of these riddles on page 16.` },
        parts: [
          { label: "1", type: "short", question: `I can be a friend or a foe, depending on how you use me. I can bring both joy or pain.<br>What am I?`, answer: "**Words.** Kind words bring joy and harsh words bring pain." },
          { label: "2", type: "short", question: `I can be measured, but I cannot be touched. I can be spent, but I cannot be saved.<br>What am I?`, answer: "**Time.** We measure it in hours and minutes and we spend it, but we can never store it." },
          { label: "3", type: "short", question: `What is always in front of you but can't be seen?`, answer: "**The future.**" },
          { label: "4", type: "short", question: `What has to be shared before you can keep it?`, answer: "**A secret.** It stays a secret only after it has been told to someone who promises to keep it." }
        ]
      }
    ]
  },
  {
    roman: "",
    instruction: `Discuss in pairs.`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "activity", question: `Why are qualities like humour and wit important in a person?`, answer: ["*(Class discussion - sample answer.)*", "Humour and wit help a person to stay calm in difficult moments, to make others feel at ease and to solve problems in a gentle way instead of by arguing."] },
          { label: "2", type: "activity", question: `Why do you think kings and queens preferred to have witty people among their courtiers?`, answer: ["*(Class discussion - sample answer.)*", "A witty courtier could give wise advice in an interesting way, lighten a tense court and tell the ruler the truth without hurting his pride."] },
          { label: "3", type: "activity", question: `If you were asked to solve a disagreement between two people, what approach would you take?`, answer: ["*(Personal answer - sample.)*", "I would listen to both people patiently and calmly, find out what each of them really wants, point out where the misunderstanding lies and then help them to say sorry and move on."] },
          { label: "4", type: "activity", question: `Have you ever been in a situation where a small misunderstanding led to a big problem? How was it resolved?`, answer: ["*(Personal answer - sample.)*", "Once my friend thought that I had ignored her in the school corridor, and she stopped talking to me. In fact I had not seen her. When we talked openly, she understood, and we became friends again."] }
        ]
      }
    ]
  }
];
