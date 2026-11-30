export const meta = { title: "Let Us Speak", order: 6, tags: ["Solutions", "Apologies", "Formal and informal speech"] };

export const sections = [
  {
    roman: "I",
    instruction: `The speaker of the poem might have felt sorry for stepping on Mrs. Jones' flower. When we make a mistake, we must express regret and apologise for our actions.`,
    items: [
      {
        n: 1,
        reference: {
          title: "Phrases to use (informal)",
          body: `| Phrases for Apology | Phrases to Respond to Apology |\n|---|---|\n| I'm sorry about… | That's alright. |\n| I'm really sorry… | It's no big deal. |\n| Please forgive me for… | No problem. |\n| Sorry, I didn't mean to… | These things happen. |`
        },
        passage: `When we apologise to a friend or a family member, we use informal language. Take turns to apologise for the following situations and respond to the apology.\n\nYou may use the following phrases given below.`,
        parts: [
          { label: "i", type: "activity", question: `You have eaten your brother's share of sweets.`, answer: ["*(Pair activity - sample.)*", "**You:** I'm really sorry. I ate your share of the sweets. Please forgive me.", "**Brother:** It's no big deal. Next time, just ask me first."] },
          { label: "ii", type: "activity", question: `You have broken your sister's flower craft.`, answer: ["*(Pair activity - sample.)*", "**You:** Sorry, I didn't mean to break your flower craft.", "**Sister:** That's alright. These things happen. We can make it again together."] },
          { label: "iii", type: "activity", question: `You accidentally spilled ink on your mother's important documents.`, answer: ["*(Pair activity - sample.)*", "**You:** I'm really sorry, Ma. I spilled ink on your documents by accident.", "**Mother:** No problem, dear. Let us see if we can get another copy."] },
          { label: "iv", type: "activity", question: `You forgot to bring your friend's notebook to the school after borrowing it.`, answer: ["*(Pair activity - sample.)*", "**You:** I'm sorry about forgetting your notebook. I will bring it tomorrow without fail.", "**Friend:** That's alright. Please do not forget it tomorrow."] }
        ]
      },
      {
        n: 2,
        reference: {
          title: "Phrases to use (formal)",
          body: `| Phrases for Apology | Phrases to Respond to Apology |\n|---|---|\n| I'm extremely sorry for…<br>I promise it won't happen again. | I accept your apology. Please ensure you… |\n| I owe you an apology for…<br>I'll do my best not to repeat it. | I appreciate you saying this, but… |\n| I really regret…<br>I assure you that this will never happen again. | I'm glad you realised your mistake… |`
        },
        passage: `When we apologise to someone in authority like a Principal or a teacher in a formal setting, we use formal language. Work in pairs and take turns to apologise for the following situations and respond to the apology.\n\nYou may use the phrases given below.`,
        parts: [
          { label: "i", type: "activity", question: `You did not bring an assignment that was due for submission.`, answer: ["*(Pair activity - sample.)*", "**You:** I'm extremely sorry for not bringing my assignment today. I promise it won't happen again.", "**Teacher:** I accept your apology. Please ensure you submit it tomorrow."] },
          { label: "ii", type: "activity", question: `You were late to school for the past three days and had to meet the Principal.`, answer: ["*(Pair activity - sample.)*", "**You:** I owe you an apology for coming late for three days. I'll do my best not to repeat it.", "**Principal:** I appreciate you saying this, but punctuality is important. Please leave home on time."] },
          { label: "iii", type: "activity", question: `You did not submit your project work and were asked to explain.`, answer: ["*(Pair activity - sample.)*", "**You:** I really regret not submitting my project work. I assure you that this will never happen again.", "**Teacher:** I'm glad you realised your mistake. Please submit it by Monday."] }
        ]
      }
    ]
  }
];
