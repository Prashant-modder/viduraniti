export const meta = { title: "Let Us Speak", order: 6, tags: ["Solutions", "Speaking", "Pronunciation"] };

export const sections = [
  {
    roman: "I",
    instruction: "Read the following words from the text aloud and circle the letters that are not pronounced (silent letters). Now, read some more words with silent letters. As you read, circle the letters that are not pronounced.",
    items: [
      {
        n: 1, type: "table",
        question: "Identify the silent letter(s) in the four words from the text.",
        columns: ["Word (pronunciation guide)", "Silent letter(s)"],
        rows: [
          ["ballet (ba-lay) [ba pronounced as in bat]", "______"],
          ["whistle (wi-sl)", "______"],
          ["alarm (uh-laam)", "______"],
          ["psychologist (sai-ko-luh-juhst)", "______"]
        ],
        answer: [
          ["ballet (ba-lay) [ba pronounced as in bat]", "**t** — balle**t**"],
          ["whistle (wi-sl)", "**h**, **t** (and final **e**) — w**h**is**t**l**e**"],
          ["alarm (uh-laam)", "**r** (in non-rhotic pronunciation) — ala**r**m"],
          ["psychologist (sai-ko-luh-juhst)", "**p** — **p**sychologist"]
        ]
      },
      {
        n: 2, type: "table",
        wordBox: ["receipt", "debris", "pneumonia", "almond", "foreign", "island", "wreck", "aisle", "campaign", "fasten"],
        question: "Identify the silent letter in each of the ten words.",
        columns: ["Word", "Silent letter"],
        rows: [
          ["receipt", "______"],
          ["debris", "______"],
          ["pneumonia", "______"],
          ["almond", "______"],
          ["foreign", "______"],
          ["island", "______"],
          ["wreck", "______"],
          ["aisle", "______"],
          ["campaign", "______"],
          ["fasten", "______"]
        ],
        answer: [
          ["receipt", "**p** — recei**p**t"],
          ["debris", "**s** — debri**s**"],
          ["pneumonia", "**p** — **p**neumonia"],
          ["almond", "**l** — a**l**mond"],
          ["foreign", "**g** — forei**g**n"],
          ["island", "**s** — i**s**land"],
          ["wreck", "**w** — **w**reck"],
          ["aisle", "**s** — ai**s**le"],
          ["campaign", "**g** — campai**g**n"],
          ["fasten", "**t** — fas**t**en"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Work in pairs. Use the given situations to ask for and give suggestions. You may use the prompts given below.",
    items: [
      {
        n: 1, type: "activity",
        reference: {
          title: "Useful Prompts",
          body: "**Asking for Advice:** What should I do... ? | How can I... ? | What are the best ways... ? | How can I make sure... ? | What should I... ?\n\n**Giving Advice:** I feel you should... | You should ensure... | It's good to prepare yourself... | If you have an issue... , try... | It is best to use..."
        },
        question: "You need to make a model of the solar system for the Science Exhibition but don't know what materials to use. Ask your friend for suggestions.",
        answer: [
          "*(Sample pair dialogue.)*",
          "**A:** I have to make a model of the solar system for the Science Exhibition, but I don't know what materials to use. What should I do?",
          "**B:** It is best to use eco-friendly items like papier-mache balls or old newspapers coated with glue instead of thermocol. You can paint each planet accurately and mount them on thin wire around a glowing LED Sun.",
          "**A:** How can I make sure the relative sizes and orbits look neat?",
          "**B:** You should ensure that the planets are arranged in the right order and clearly labelled on a dark cardboard base. If you have an issue balancing the outer planets, try using sturdy wooden skewers."
        ]
      },
      {
        n: 2, type: "activity",
        question: "You need to prepare for the inter-class quiz on the topic Chandrayaan-3. Ask your friend for advice on how to prepare.",
        answer: [
          "*(Sample pair dialogue.)*",
          "**A:** I am participating in the inter-class quiz on Chandrayaan-3. What are the best ways to prepare for it?",
          "**B:** It's good to prepare yourself by reading ISRO's official mission facts — launch date, launch vehicle LVM3-M4, lander Vikram, rover Pragyan, and the lunar south-pole landing site, Shiv Shakti Point.",
          "**A:** How can I remember all the technical names and dates?",
          "**B:** I feel you should make short flashcards and test yourself with a partner every evening. If you have an issue with scientific terms, try watching ISRO's short educational videos."
        ]
      }
    ]
  }
];
