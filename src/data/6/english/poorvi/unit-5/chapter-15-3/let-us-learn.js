export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Read the words from the text given in Column A. Then, try to understand what they mean by reading the sentences in Column B. Now, match the word to its correct synonym in Column C. There are two extra synonyms given. You may refer to the dictionary.",
    items: [
      {
        n: 1, type: "table",
        wordBox: ["silent", "work", "happy", "small", "difficult", "fantastic", "dangerous"],
        question: "Match each word in Column A with its correct synonym from Column C.",
        columns: ["Column A (Word)", "Column B (Sentence)", "Column C (Synonym)"],
        rows: [
          ["tiny", "The garden was tiny but the park was really big.", "______"],
          ["wonderful", "The wonderful artwork made everyone clap.", "______"],
          ["quiet", "The quiet library was a better place to study than the noisy classroom.", "______"],
          ["task", "Completing the Science homework was a challenging task as it had many questions.", "______"],
          ["tough", "We know that tough times can be overcome, if we try sincerely.", "______"]
        ],
        answer: [
          ["tiny", "The garden was tiny but the park was really big.", "small"],
          ["wonderful", "The wonderful artwork made everyone clap.", "fantastic"],
          ["quiet", "The quiet library was a better place to study than the noisy classroom.", "silent"],
          ["task", "Completing the Science homework was a challenging task as it had many questions.", "work"],
          ["tough", "We know that tough times can be overcome, if we try sincerely.", "difficult *(extra synonyms not used: happy, dangerous)*"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Unscramble the antonyms of the words in Column A. An example has been given for you. Use these antonyms in sentences of your own.",
    items: [
      {
        n: 1,
        example: "display – E D I H (H I D E)",
        parts: [
          { label: "1", type: "fill", question: "tiny – E G H U (H __ __ __)", answer: "**HUGE** — *Sample sentence:* A **huge** banyan tree stands in the middle of our village." },
          { label: "2", type: "fill", question: "wonderful – R E E B L I T R (T __ R __ __ B ___ E)", answer: "**TERRIBLE** — *Sample sentence:* A **terrible** storm broke several branches last night." },
          { label: "3", type: "fill", question: "quiet – I Y N S O (N __ __ __ __)", answer: "**NOISY** — *Sample sentence:* The market becomes very **noisy** on Sunday evenings." },
          { label: "4", type: "fill", question: "task – S I A E M T P (P __ S T __ __ E)", answer: "**PASTIME** — *Sample sentence:* Gardening is my grandfather's favourite **pastime**." },
          { label: "5", type: "fill", question: "tough – SEYA (E __ __ __)", answer: "**EASY** — *Sample sentence:* With regular practice, even hard maths sums become **easy**." }
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Read the sentences from the text and focus on the highlighted words: lots of bright colours; many lovely things; many beautiful patterns; many styles; many awards.",
    items: [
      {
        n: 1, type: "mcq",
        question: "The highlighted words tell us about the quantity. Choose what the words show.",
        options: ["(i) Unmentioned quantity", "(ii) Large quantity"],
        answer: "**(ii) Large quantity**"
      },
      {
        n: 2, type: "table",
        question: "Fill in the blanks to complete an example for each word of quantity. Hints are given in the brackets. Now, create two sentences for each word of quantity (i-vi), and share them with your teacher and classmates.",
        columns: ["S. No.", "Example sentence", "Hint", "Sample extra sentences"],
        rows: [
          ["(i)", "We saw ______ buses on the road.", "(countable noun)", "______"],
          ["(ii)", "How ______ milk do you want?", "(uncountable noun)", "______"],
          ["(iii)", "There is ______ milk needed.", "(uncountable noun)", "______"],
          ["(iv)", "I need ______ examples.", "(countable noun)", "______"],
          ["(v)", "I have ______ energy left. / She picked ______ flowers.", "(countable and uncountable nouns)", "______"],
          ["(vi)", "I ate ______ rice.", "(uncountable noun)", "______"]
        ],
        answer: [
          ["(i)", "We saw **many** buses on the road.", "(countable noun)", "1. **Many** students joined the art club. 2. She read **many** storybooks."],
          ["(ii)", "How **much** milk do you want?", "(uncountable noun)", "1. How **much** water is in the bottle? 2. There isn't **much** time left."],
          ["(iii)", "There is **little** *(or **some / more**)* milk needed.", "(uncountable noun)", "1. Add a **little** salt to the soup. 2. We have **little** rain in April."],
          ["(iv)", "I need **a few** *(or **some / several**)* examples.", "(countable noun)", "1. Only **a few** seats were empty. 2. I bought **a few** pencils."],
          ["(v)", "I have **lots of** *(or **some / enough**)* energy left. / She picked **lots of** *(or **some / enough**)* flowers.", "(countable and uncountable nouns)", "1. He drank **lots of** juice. 2. There are **lots of** stars tonight."],
          ["(vi)", "I ate **some** *(or **a little**)* rice.", "(uncountable noun)", "1. Please give me **some** warm tea. 2. She bought **some** fresh fruit."]
        ]
      }
    ]
  }
];
