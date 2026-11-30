export const meta = { title: "Let Us Learn", order: 5, tags: ["Solutions", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Study the following words taken from the text. humorous, hilariously, coming, beautiful. The given words are made by adding word endings like -ous, -ly, -ing, and -ful to the root words humour, hilarious, come, and beauty. Such word endings are called suffixes. (humour + -ous, hilarious + -ly, come + -ing, beauty + -ful. Note: the spelling variant when the word ends in 'e' as in 'come' and 'y' as in 'beauty'.)",
    items: [
      {
        n: 1, type: "table",
        wordBox: ["gladly", "banker", "guidance", "quietly", "walking"],
        question: "Now, divide the following words from the text as root words and suffixes. Check your answer with the teacher.",
        columns: ["Word", "Root word", "Suffix"],
        rows: [
          ["gladly", "______", "______"],
          ["banker", "______", "______"],
          ["guidance", "______", "______"],
          ["quietly", "______", "______"],
          ["walking", "______", "______"]
        ],
        answer: [
          ["gladly", "glad", "-ly"],
          ["banker", "bank", "-er"],
          ["guidance", "guide (spelling changes to guid-)", "-ance"],
          ["quietly", "quiet", "-ly"],
          ["walking", "walk", "-ing"]
        ]
      },
      {
        n: 2, type: "table",
        question: "1. Study the words in Column 1. Match the suffixes in Column 2 with their meanings or purpose in Column 3. Write a few examples for each in Column 4. Share your answers with the teacher.",
        columns: ["Column 1", "Column 2", "Column 3", "Column 4"],
        rows: [
          ["Biology", "(i) -logy", "A. change to adverb", "Sociology"],
          ["tolerance", "(ii) -ance", "B. change to plural", "______"],
          ["stopped", "(iii) -ed", "C. a study of", "______"],
          ["backward", "(iv) -ward", "D. change to superlative", "______"],
          ["courageous", "(v) -ous", "E. change to past tense", "______"],
          ["quietly", "(vi) -ly", "F. change to a noun", "______"],
          ["toughest", "(vii) -est", "G. in a certain direction", "______"],
          ["tomatoes", "(viii) -es", "H. change to adjective", "______"]
        ],
        answer: [
          ["Biology", "(i) -logy", "C. a study of", "Sociology, zoology, psychology"],
          ["tolerance", "(ii) -ance", "F. change to a noun", "guidance, importance, performance"],
          ["stopped", "(iii) -ed", "E. change to past tense", "walked, played, jumped"],
          ["backward", "(iv) -ward", "G. in a certain direction", "forward, homeward, upward"],
          ["courageous", "(v) -ous", "H. change to adjective", "famous, dangerous, humorous"],
          ["quietly", "(vi) -ly", "A. change to adverb", "slowly, gladly, hilariously"],
          ["toughest", "(vii) -est", "D. change to superlative", "tallest, smallest, kindest"],
          ["tomatoes", "(viii) -es", "B. change to plural", "boxes, buses, potatoes"]
        ]
      },
      {
        n: 3, type: "blanks",
        question: "2. Fill in the blanks using words given in the brackets by adding suitable suffixes.",
        passage: "To communicate (i) ___________ (effective), choose your words and topics (ii) ___________ (wise). Avoid (iii) ___________ (discuss) things you don't know much about or that could upset someone. Remember to be (iv) ___________ (respect) towards others, including yourself, and express your (v) ___________ (appreciate). Finally, always be (vi) ___________ (response) by replying promptly to communicate.",
        answer: [
          "(i) **effectively**",
          "(ii) **wisely**",
          "(iii) **discussing**",
          "(iv) **respectful**",
          "(v) **appreciation**",
          "(vi) **responsive**"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Read the highlighted words in the following sentences from the text. But does anyone want to hear the things that you say? I can't tell you everything.",
    items: [
      {
        n: 1, type: "short",
        passage: `'Say' focuses on the message and does not always require a listener.

'Tell' focuses on who receives the message and always needs a listener.`,
        question: "Select the correct answer.<br>Is there a difference in the meanings of 'say' and 'tell'? (Yes/ No)",
        answer: "**Yes.** 'Say' is about the words spoken, and there need not be a listener ('I said it aloud'). 'Tell' always has someone who receives the message ('I told him the news')."
      },
      {
        n: 2, type: "blanks",
        wordBox: [
          "fetch: go somewhere to get something and bring it back",
          "bring: take something with you to the place you are going",
          "see: something that we view, whether or not we pay attention",
          "look: focus your eyes in a certain direction by paying attention",
          "live: permanent place of residence",
          "stay: temporary presence in a location as a guest or visitor",
          "study: spend time learning something as part of formal education",
          "learn: gain knowledge or skill through study or experience",
          "speak: express thoughts or ideas aloud, often in formal situations",
          "talk: engage in informal conversation with someone",
          "hear: perceive sounds unintentionally through the ears",
          "listen: pay attention to sounds or speech intentionally"
        ],
        question: "1. Fill in the blanks with suitable words from the sets of words given in the box below. Make changes in the verb forms (tense), if necessary.",
        passage: `(i) I _________ at the photo, but I didn't _________ anyone familiar.<br>(ii) I'd better go and _________ my mother from the station, and then _________ her home.<br>(iii) I need to _________ for my mathematics exam this weekend, so I hope to _________ new concepts along the way.<br>(iv) I can _________ the music from my neighbour's house, but I need to _________ to it carefully to understand the lyrics.<br>(v) "Could I _________ to Mrs. Kalpana, who is going to _________ to us about gardening," said Ritu.<br>(vi) I _________ in a small town, but I often _________ with my relatives in the city.`,
        answer: [
          "(i) **looked**, **see**",
          "(ii) **fetch**, **bring**",
          "(iii) **study**, **learn**",
          "(iv) **hear**, **listen**",
          "(v) **talk**, **speak**",
          "(vi) **live**, **stay**"
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Read the following sentences from the text and underline the verbs.",
    items: [
      {
        n: 1,
        parts: [
          { label: "", type: "short", question: "They lived in London before.", answer: "**lived** - simple past tense." },
          { label: "", type: "short", question: "I met her in a shop and asked her to come.", answer: "**met**, **asked** - simple past tense (actions that happened in the past or distant past)." }
        ]
      },
      {
        n: 2, type: "short",
        question: "Read the following sentence from the text and underline the verb.<br>She has been staying with them for a while.",
        passage: `The verb you have underlined is in **present perfect continuous** tense.

We use present perfect continuous (has/have + been + verb + -ing) to indicate:

The duration of an action that started in the past and continues up to the present moment.

- Mrs. Shaw **has been preparing** the room since the morning for Mrs. Harding and Mrs. Lee's visit.

An action that was ongoing in the recent past, with its results evident now. The focus is on the ongoing activity rather than its completion.

- Mrs. Shaw **has been cleaning** the room since the morning. (The room looks spotless now.)
- The students **have been practising** a play about the story. (They are rehearsed and ready.)`,
        answer: "**has been staying** - present perfect continuous tense."
      },
      {
        n: 3, type: "blanks",
        question: "1. Fill in the blanks using the verbs given in brackets in present continuous or present perfect continuous tense.",
        passage: "The students (i) ______________ (organise) a play and setting up the stage. They (ii) ______________ (prepare) for weeks to make everything perfect. The performers (iii) ______________ (rehearse) every day, and their excitement (iv) ______________ (grow). The sound in-charge (v) ______________ (test) the microphones to check the sound quality. Everyone (vi) ______________ (work) hard, and now the place (vii) ______________ (buzz) with energy and excitement.",
        answer: [
          "(i) **are organising**",
          "(ii) **have been preparing**",
          "(iii) **have been rehearsing**",
          "(iv) **has been growing**",
          "(v) **is testing**",
          "(vi) **has been working**",
          "(vii) **is buzzing**"
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Read the explanation about the kinds of sentences given in the table below.",
    items: [
      {
        n: 1,
        passage: `| Kinds of Sentences | Function | Punctuation | Examples from the text |
|---|---|---|---|
| Declarative sentences | to state or convey information | end with a full stop (.) | There's always something to say. |
| Interrogative sentences | to ask questions | end with a question mark (?) | What shall I do when they want to go? |
| Exclamatory sentences | to express strong feelings or emotions | end with an exclamatory mark (!) | What beautiful children you have, Mrs. Harding! |
| Imperative sentences | to give order, command or request | end with a full stop (.) | Put that coat away in your bedroom. |`,
        parts: [
          { label: "", type: "short", question: "1. Identify the kinds of sentences and punctuate them appropriately.", answer: "*(See the sentences below.)*" },
          { label: "(i)", type: "short", question: "the meeting starts at 10.00 a.m. in the conference room", answer: "**The meeting starts at 10.00 a.m. in the conference room.** - declarative" },
          { label: "(ii)", type: "short", question: "what an exciting adventure it was", answer: "**What an exciting adventure it was!** - exclamatory" },
          { label: "(iii)", type: "short", question: "how did you solve the problem so quickly", answer: "**How did you solve the problem so quickly?** - interrogative" },
          { label: "(iv)", type: "short", question: "what is the weather forecast today", answer: "**What is the weather forecast today?** - interrogative" },
          { label: "(v)", type: "short", question: "how beautiful is the rainbow", answer: "**How beautiful is the rainbow!** - exclamatory" },
          { label: "(vi)", type: "short", question: "clean up your room before dinner", answer: "**Clean up your room before dinner.** - imperative" },
          { label: "(vii)", type: "short", question: "the children are planning a surprise party for their mom", answer: "**The children are planning a surprise party for their mom.** - declarative" },
          { label: "(viii)", type: "short", question: "turn off the music", answer: "**Turn off the music.** - imperative" }
        ]
      }
    ]
  }
];
