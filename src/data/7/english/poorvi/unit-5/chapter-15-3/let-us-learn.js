export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Spelling", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Study the following words from the text: seize, sovereign, their, soldiers. Spelling tip: 'i' before 'e' except after 'c' (e.g., receive, deceive). Now, fill in the blanks with 'ie' or 'ei' for the following words.",
    items: [
      {
        n: 1, type: "table",
        question: "Fill in each blank with 'ie' or 'ei'.",
        columns: ["Word with blank", "Correct spelling"],
        rows: [
          ["1. c___ling", "______"], ["2. bel___ve", "______"],
          ["3. th___f", "______"], ["4. ach___ve", "______"],
          ["5. perc___ve", "______"], ["6. prot___n", "______"],
          ["7. soc___ty", "______"], ["8. sh___ld", "______"],
          ["9. w___ght", "______"], ["10. fr___nd", "______"]
        ],
        answer: [
          ["1. c___ling", "**ceiling**"], ["2. bel___ve", "**believe**"],
          ["3. th___f", "**thief**"], ["4. ach___ve", "**achieve**"],
          ["5. perc___ve", "**perceive**"], ["6. prot___n", "**protein**"],
          ["7. soc___ty", "**society**"], ["8. sh___ld", "**shield**"],
          ["9. w___ght", "**weight**"], ["10. fr___nd", "**friend**"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Study the highlighted word in the sentence: '...; and Bangadi too may have to face their wrath.' Words where certain letters are not pronounced but are spelt are called 'silent letters' (e.g., campaign, knowledge, pneumonia, honour, calm). Now, find more words with silent letters.",
    items: [
      {
        n: 1, type: "activity",
        question: "Find more words with silent letters.",
        answer: [
          "*(Sample list — silent letter in brackets.)*",
          "- **k**night, **k**nee, **k**nock *(silent k)*",
          "- **w**rite, **w**rist, s**w**ord *(silent w)*",
          "- **h**onest, **h**our, g**h**ost *(silent h)*",
          "- cas**t**le, lis**t**en, of**t**en *(silent t)*",
          "- clim**b**, thum**b**, dou**b**t *(silent b)*",
          "- i**s**land, **p**sychology, autum**n** *(silent s, p, n)*"
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Read the expressions from the text: laughing stock, last laugh. Use the dictionary page (Oxford Advanced Learners Dictionary entry for 'laugh') to find the meanings of the following expressions, then use them in sentences of your own.",
    items: [
      {
        n: 1,
        reference: {
          title: "Dictionary Reference — laugh (Oxford Advanced Learners Dictionary)",
          body: "- **burst out laughing:** suddenly start laughing.\n- **don't make me laugh** *(informal)*: used to show that you think what somebody has just said is impossible or stupid.\n- **laugh till/until you cry:** to laugh so long and hard that there are tears in your eyes.\n- **have a (good) laugh (about something):** to find something amusing."
        },
        parts: [
          { label: "1", type: "short", question: "burst out laughing", answer: "**Meaning:** suddenly start laughing.  \n**Sentence:** The whole class burst out laughing when the kitten jumped onto the teacher's desk." },
          { label: "2", type: "short", question: "don't make me laugh", answer: "**Meaning:** used to show that what someone just said is impossible or silly.  \n**Sentence:** \"You think you can finish the entire project in ten minutes? Don't make me laugh!\"" },
          { label: "3", type: "short", question: "laugh until you cry", answer: "**Meaning:** to laugh so long and hard that tears come to your eyes.  \n**Sentence:** Grandfather's childhood stories made us laugh until we cried." },
          { label: "4", type: "short", question: "have a good laugh", answer: "**Meaning:** to find something amusing and enjoy laughing about it.  \n**Sentence:** We were nervous before the skit, but afterwards we had a good laugh about our funny mistakes." }
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Rewrite the following sentences in direct speech to indirect speech. Remember to make the necessary changes.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "The teacher said, \"Women of valour have made significant contributions throughout history.\" -> The teacher remarked that ______ .", answer: "**women of valour had made significant contributions throughout history** *(note: 'have made' is also accepted for a continuing historical truth)*." },
          { label: "2", type: "fill", question: "\"I enjoy reading historical novels,\" said Smitha. -> Smitha shared that ______ .", answer: "**she enjoyed reading historical novels**." },
          { label: "3", type: "fill", question: "The captain said to the coach, \"Our team won the championship last year.\" -> The captain told the coach that ______ .", answer: "**their team had won the championship the previous year** *(or: the year before)*." },
          { label: "4", type: "fill", question: "The class teacher said, \"Please turn off the lights when you leave.\" -> The class teacher requested ______ .", answer: "**the students to turn off the lights when they left** *(or: us to turn off the lights when we left)*." },
          { label: "5", type: "fill", question: "\"Finish the work before dinner,\" said mother to Ravi. -> Mother advised ______ .", answer: "**Ravi to finish the work before dinner**." },
          { label: "6", type: "fill", question: "The vet said to the pet owner, \"Take the dog for a walk.\" -> The vet instructed ______ .", answer: "**the pet owner to take the dog for a walk**." }
        ]
      }
    ]
  },
  {
    roman: "V",
    instruction: "Read the conversation between the Captain and the team. Complete the following paragraph by transforming the dialogue in the indirect form of speech.",
    items: [
      {
        n: 1, type: "blanks",
        passage: `Captain: We need to focus on our strategy for the final match.
Player: I have some ideas on how we can improve our strategy.
Captain: Make sure to share those ideas with the team during practice.

The Captain remarked that 1. ______ . To which one of the players replied that 2. ______ . The Captain advised the player to 3. ______ .`,
        question: "Complete blanks 1-3 in indirect speech.",
        answer: [
          "1. **they needed to focus on their strategy for the final match**",
          "2. **he/she had some ideas on how they could improve their strategy**",
          "3. **make sure to share those ideas with the team during practice**"
        ]
      }
    ]
  }
];
