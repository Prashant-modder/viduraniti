export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Choose the appropriate adjectives from the box given below to match with the words 1–8 that follow. Now, underline the sentences that use these adjectives in the text.",
    items: [
      {
        n: 1, type: "table",
        wordBox: ["nagging", "vague", "delighted", "narrow", "sluggish", "hushed", "inexplicable", "sheepish"],
        question: "Match each adjective to the right noun.",
        columns: ["Phrase", "Completed phrase"],
        rows: [
          ["1. ______ path", "______"],
          ["2. ______ worry", "______"],
          ["3. ______ plan", "______"],
          ["4. ______ look", "______"],
          ["5. ______ reason", "______"],
          ["6. ______ traffic", "______"],
          ["7. ______ voices", "______"],
          ["8. ______ expression", "______"]
        ],
        answer: [
          ["1. ______ path", "**narrow** path"],
          ["2. ______ worry", "**nagging** worry"],
          ["3. ______ plan", "**vague** plan"],
          ["4. ______ look", "**delighted** look"],
          ["5. ______ reason", "**inexplicable** reason"],
          ["6. ______ traffic", "**sluggish** traffic"],
          ["7. ______ voices", "**hushed** voices"],
          ["8. ______ expression", "**sheepish** expression"]
        ]
      },
      {
        n: 2, type: "activity",
        question: "Now, underline the sentences that use these adjectives in the text.",
        answer: [
          "*(Textbook underlining check — where each adjective appears in the story:)*",
          "- **narrow:** Part I (final paragraph, referring to close calls when hiding Claribel)",
          "- **nagging** and **vague:** Part II (opening paragraph, describing the narrator's headache and disturbed dreams)",
          "- **hushed:** Part II (when the crew waits silently as Jock Duncan checks for a heartbeat)",
          "- **delighted:** Part II (when Claribel revives in the oxygen mask)",
          "- **sluggish:** Part II (when the narrator feels his mind moving slowly that morning)",
          "- **sheepish:** Part II (when Jim returns ten minutes later after checking the purifier)",
          "- **inexplicable:** Part II (final paragraph, referring to a sudden snatch of birdsong on a space station)"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "The word 'intercom' is used in the text. It is called a merged word as it is made by combining the parts of two words — 'internal' and 'communication'. Merged words are made by combining two words. Combine the words in Column 1 with the words in Column 2 to make merged words. Write the merged word and its meaning. One example has been done for you.",
    items: [
      {
        n: 1, type: "table",
        question: "Complete the table of merged words and their meanings.",
        columns: ["Column 1", "Column 2", "Merged word", "Meaning"],
        rows: [
          ["breakfast", "lunch", "(i) brunch", "meal eaten between breakfast and lunch hours"],
          ["motor", "hotel", "(ii) ______", "______"],
          ["smoke", "fog", "(iii) ______", "______"],
          ["situation", "comedy", "(iv) ______", "______"],
          ["video", "log", "(v) ______", "______"],
          ["spoon", "fork", "(vi) ______", "______"],
          ["web", "seminar", "(vii) ______", "______"]
        ],
        answer: [
          ["breakfast", "lunch", "(i) brunch", "meal eaten between breakfast and lunch hours"],
          ["motor", "hotel", "(ii) **motel**", "a roadside hotel designed mainly for motorists"],
          ["smoke", "fog", "(iii) **smog**", "polluted hazy air formed by a mix of smoke and fog"],
          ["situation", "comedy", "(iv) **sitcom**", "a funny TV or radio series built around recurring characters in everyday situations"],
          ["video", "log", "(v) **vlog**", "an online personal journal or blog made in video form"],
          ["spoon", "fork", "(vi) **spork**", "a single utensil combining the bowl of a spoon and the prongs of a fork"],
          ["web", "seminar", "(vii) **webinar**", "a seminar or workshop hosted live over the internet"]
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Read the following sentence from the text and fill in the blank: 'It will mean that you're being doubly safeguarded.'",
    items: [
      {
        n: 1, type: "fill",
        reference: {
          title: "Usages of Future Time References",
          body: "| S. No. | Tense | Usage | Examples |\n|---|---|---|---|\n| 1. | 'will' [Note: also common in offers, promises, and orders expressing willingness, certainty or obligations] | When we provide information about future events or discuss possible future occurrences. | I think the Kailash House will win. |\n| 2. | Simple Present Tense | When we talk about the future only in situations that are a part of a regular schedule or planned action. | My school reopens on 03 January. |\n| 3. | Present Progressive Tense | When we use for future actions and events mostly for personal arrangements and fixed plans. | My exams are getting over this weekend. / I am visiting my grandparents during the vacation. |\n| 4. | 'Going to' | Present Progressive Tense of 'go' — This is common in informal style, especially in speech or conversation. | We're going to get a new motorbike soon. |\n| 5. | Future Perfect (will have + Past Participle) | When we say that something will be finished or completed by a certain time in future. | The teacher says, she will have completed the portions by next month. |\n| 6. | Future Progressive (will + be + -ing) | When we say that something will be in progress at a particular moment in the future. | This time tomorrow I will be relaxing at home. |\n| 7. | Future in the Past | Sometimes, when we talk about the past, we need to mention something that was still in the future at that time — something that had not happened yet. | I had no time to shop as I was leaving for Chennai in an hour. / Last time I saw you, you were going to start a new business. / In 2024, I arrived in a town where I would spend the rest of my life. |"
        },
        question: "In the given sentence, 'will' denotes ______ (past/present/future) time.",
        answer: "**future**"
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Fill in the blanks with the correct form (Simple Present, Present Progressive, 'will', or 'going to') to indicate future time.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "Our flight ______ (leave) at 10.00 a.m. tomorrow.", answer: "**leaves** *(Simple Present — fixed schedule)*" },
          { label: "2", type: "fill", question: "They ______ (finish) the project by the end of this week.", answer: "**will finish** *(also accepted: are going to finish)*" },
          { label: "3", type: "fill", question: "The weather forecast says it ______ (rain) later today.", answer: "**will rain** *(also accepted: is going to rain)*" },
          { label: "4", type: "fill", question: "We ______ (move) into our new house next month.", answer: "**are moving** *(also accepted: are going to move)*" },
          { label: "5", type: "fill", question: "I ______ (start) my new hobby class next Monday.", answer: "**am starting** *(also accepted: am going to start / start)*" },
          { label: "6", type: "fill", question: "She ______ (go) to the mall this afternoon.", answer: "**is going** *(Present Progressive — planned personal action)*" },
          { label: "7", type: "fill", question: "The team ______ (have) a meeting at 3.00 p.m. tomorrow.", answer: "**is having** *(also accepted: has / will have)*" },
          { label: "8", type: "fill", question: "I ______ (help) you with your homework after dinner.", answer: "**will help** *('will' — offer/promise)*" }
        ]
      }
    ]
  },
  {
    roman: "V",
    instruction: "Fill in the blanks with the suitable forms of verbs given in brackets to express future time reference.",
    items: [
      {
        n: 1, type: "blanks",
        figure: { src: "images/ai-laptop.png", alt: "Illustration representing Artificial Intelligence (AI) and technology" },
        question: "Complete the paragraph using suitable future forms of the verbs in brackets.",
        passage: "By 2040, artificial intelligence 1. ______ (revolutionise) medical treatments. Researchers 2. ______ (develop) AI-powered diagnostic tools that 3. ______ (transform) healthcare by the end of this decade. Next week, the International Science Congress 4. ______ (open) to showcase advancements in AI and robotics. In the coming years, robots 5. ______ (assist) surgeons in performing complex operations. Years ago, experts had predicted that AI would reshape our world, and now, as we approach the future, this 6. ______ (be) our new reality.",
        answer: [
          "1. **will have revolutionised** *(Future Perfect — 'By 2040')*",
          "2. **will develop** *(also accepted: are developing / will be developing)*",
          "3. **will have transformed** *(Future Perfect — 'by the end of this decade'; also accepted: will transform)*",
          "4. **opens** *(Simple Present — scheduled event; also accepted: is opening)*",
          "5. **will be assisting** *(Future Progressive; also accepted: will assist)*",
          "6. **will be** *(also accepted: is going to be)*"
        ]
      }
    ]
  }
];
