export const meta = { title: "Let Us Speak", order: 7, tags: ["Solutions", "Sentence stress", "Intonation"] };

export const sections = [
  {
    roman: "I",
    instruction: `The way in which a word is stressed in a sentence can change its meaning. Read the following examples.`,
    items: [
      {
        n: 1,
        reference: {
          title: "Examples from the book",
          body: `| Sentence | Meaning |\n|---|---|\n| **Look** there, friends. | look, not go or do some other action |\n| Look **there**, friends. | look there, not here or somewhere else |\n| Look there, **friends**. | is addressing the friends and not anybody else around |`
        },
        passage: `Now, work in pairs. Take turns to say the following sentences aloud by stressing on the highlighted words. Share the meanings of the sentences with each other and teacher.`,
        parts: [
          { label: "", type: "activity", question: `**I** take my dog for a walk in the evening.`, answer: ["*(Pair activity - sample.)*", "Stress on **I**: it is I who takes the dog, not someone else."] },
          { label: "", type: "activity", question: `I **take** my dog for a walk in the evening.`, answer: ["*(Pair activity - sample.)*", "Stress on **take**: I do take the dog out; I do not just send it out or leave it at home."] },
          { label: "", type: "activity", question: `I take **my dog** for a walk in the evening.`, answer: ["*(Pair activity - sample.)*", "Stress on **my dog**: it is my dog that I take, not the neighbour's pet or another animal."] },
          { label: "", type: "activity", question: `I take my dog for **a walk** in the evening.`, answer: ["*(Pair activity - sample.)*", "Stress on **a walk**: I take my dog for a walk, not for a run or a ride."] },
          { label: "", type: "activity", question: `I take my dog for a walk **in the evening**.`, answer: ["*(Pair activity - sample.)*", "Stress on **in the evening**: the walk is in the evening, not in the morning or at some other time."] }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: `Statements and exclamatory sentences usually end with a falling tone. Listen to the teacher read these sentences aloud and repeat it with the correct intonation.`,
    items: [
      {
        n: 1, type: "activity",
        reference: {
          title: "Examples from the book",
          body: `Very well. We shall go to the king. (falling tone ↘ on 'well' and on 'king')\n\nYes, yes, it is! (falling tone ↘ on 'is')`
        },
        question: `Now, practise by saying the following sentences with the correct intonation.<br>• Good day, kind sirs.<br>• We regret to inform you that we do not know where it is.<br>• You describe it perfectly!<br>• You shall come with me to face the King!`,
        answer: [
          "*(Speaking activity - tips.)*",
          "Each of these is a statement or an exclamation, so it ends with a **falling tone (↘)**:",
          "- Good day, kind sirs ↘",
          "- We regret to inform you that we do not know where it is ↘",
          "- You describe it perfectly ↘!",
          "- You shall come with me to face the King ↘!",
          "Say each sentence aloud with your partner, and let your voice rise a little at the stressed word and fall at the end."
        ]
      }
    ]
  }
];
