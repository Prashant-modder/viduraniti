export const meta = { title: "Let Us Learn", order: 5, tags: ["Solutions", "Vocabulary", "Grammar"] };

// Part II (compound words) and Part VI (present perfect) follow the book's printed key where given.

export const sections = [
  {
    roman: "I",
    instruction: "Read the following words from the text. Cat's-food-Man, bird language, flowerpots",
    items: [
      {
        n: 1, type: "short",
        question: "Are all the words that are combined to form another word written the same way?",
        answer: "**No.** *Cat's-food-Man* is joined with hyphens (a hyphenated compound), *bird language* is written as two separate words (an open compound) and *flowerpots* is written as one word (a closed compound)."
      },
      {
        n: 2, type: "table",
        wordBox: ["sailor song", "teatime", "check-in", "plough horse", "harvest mice", "windowsill", "well-bred"],
        question: "Complete the following table correctly by choosing words from the box given below. An example has been done for you.",
        columns: ["Hyphenated Words", "Open Compound Words", "Closed Compound Words"],
        rows: [["check-in", "______", "______"]],
        answer: [["check-in, well-bred", "sailor song, plough horse, harvest mice", "teatime, windowsill"]]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Create compound words from the table given below.",
    items: [
      {
        n: 1, type: "table",
        columns: ["A", "B"],
        rows: [
          ["1. fun", "(i) head"],
          ["2. high", "(ii) birds"],
          ["3. never", "(iii) flying"],
          ["4. early", "(iv) loving"],
          ["5. song", "(v) risers"],
          ["6. over", "(vi) tops"],
          ["7. tree", "(vii) ending"]
        ],
        answer: [
          ["1. fun", "(iv) loving = fun-loving"],
          ["2. high", "(iii) flying = high-flying"],
          ["3. never", "(vii) ending = never-ending"],
          ["4. early", "(v) risers = early risers"],
          ["5. song", "(ii) birds = songbirds"],
          ["6. over", "(i) head = overhead"],
          ["7. tree", "(vi) tops = treetops"]
        ]
      },
      {
        n: 2, type: "blanks",
        question: "Now, complete the paragraph with suitable compound words from the table. An example has been done for you.",
        passage: "After being treated by Doctor Dolittle, the A. **fun-loving** dolphins danced playfully in his sanctuary. The B. ______________ chatter of monkeys echoed through the C. ______________, their ailments cured. D. ______________ eagles soared gracefully E. ______________ their health restored. F. ______________ among the G. ______________ chirped joyfully from the branches. All creatures were happy with Doctor Dolittle's care.",
        answer: [
          "B. **never-ending**",
          "C. **treetops**",
          "D. **High-flying**",
          "E. **overhead**",
          "F. **Early risers**",
          "G. **songbirds**"
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Underline the names of animals that are hidden in the sentences given below. Clues are given within the brackets. An example has been done for you.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "short", question: "Dr. Dolittle was eating oatmeal for his breakfast. (a farm animal)", answer: "**goat** - eatin**g oat**meal (the example in the book)." },
          { label: "2", type: "short", question: "Old ladies began to bring him their pets. (an insect)", answer: "**ant** - beg**an t**o." },
          { label: "3", type: "short", question: "The author sees the connection between humans and animals. (a farm animal)", answer: "**horse** - aut**hor se**es." },
          { label: "4", type: "short", question: "The three baby dinosaurs are from ice age. (field animal)", answer: "**mice** - fro**m ice**." },
          { label: "5", type: "short", question: "The patients who came late didn't know where to go. (ship of the desert)", answer: "**camel** - who **came l**ate." }
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Read the sentences below and identify the palindrome words and sentences.",
    items: [
      {
        n: 1,
        passage: `Read the following sentence from the text. Study the highlighted words.

*But that stupid man over the hill **never even** looked at my eyes.*

The highlighted words spell and read the same backwards too.

A word, phrase, or sequence that reads the same backwards as forwards is a **palindrome**.

Some of the common palindromes include 'Was it a car or a cat I saw?', 'Madam, I'm Adam' and 'A man, a plan, a canal—Panama'.`,
        parts: [
          { label: "1", type: "short", question: "Step on no pets.", answer: "The whole sentence is a palindrome (stepononopets)." },
          { label: "2", type: "short", question: "Naman saw a race car at the show.", answer: "Palindromes: **Naman**, **a**, **race car** (racecar)." },
          { label: "3", type: "short", question: "Nitin speaks in Malayalam.", answer: "Palindromes: **Nitin**, **Malayalam**." },
          { label: "4", type: "short", question: "The engineer used a rotator to check the surface level.", answer: "Palindromes: **rotator**, **level**." },
          { label: "5", type: "short", question: "The pilot relied on the radar to navigate safely.", answer: "Palindrome: **radar**." },
          { label: "6", type: "short", question: "Eva can I see bees in a cave?", answer: "The whole sentence is a palindrome (evacanIseebeesinacave)." }
        ]
      },
      {
        n: 2, type: "activity",
        question: "Now, create your own palindrome and share it with your classmates and the teacher.",
        answer: [
          "*(Sample answers.)*",
          "- Words: **mom**, **noon**, **kayak**, **civic**, **refer**.",
          "- Sentence: **Was it a rat I saw?**",
          "- Sentence: **Never odd or even.**"
        ]
      }
    ]
  },
  {
    roman: "V",
    instruction: "Underline the verbs and identify the tense form in the following sentences from the text.",
    items: [
      {
        n: 1,
        passage: "The verbs in 1. and 3. are in present continuous form. The verbs in 2. and 4. are in simple present.",
        parts: [
          { label: "1", type: "short", question: "He is asking you a question.", answer: "**is asking** - present continuous." },
          { label: "2", type: "short", question: "Oh, there are plenty of animal doctors.", answer: "**are** - simple present." },
          { label: "3", type: "short", question: "I am going blind in one eye.", answer: "**am going** - present continuous." },
          { label: "4", type: "short", question: "... the trouble is that anybody thinks he can doctor animals.", answer: "**is**, **thinks** - simple present." }
        ]
      }
    ]
  },
  {
    roman: "VI",
    instruction: "Read the following sentences from the text. That man's (man has) got sense. Can't you see that it has stopped raining?",
    items: [
      {
        n: 1,
        passage: `In the first sentence the verbs, 'has got' denote an action that is relevant at the time of speaking.

In the second sentence, the verbs 'has stopped' denote an action that is recently completed.

We use **present perfect tense** to indicate:

- a recently completed action
- an action that started in the past and is relevant even at the moment of speaking
- an action in the past where the focus is on the action and not on the time of occurrence (but relevant at the time of speaking)

Structure of Present Perfect Tense: has/ have + V3 (past participle)`,
        type: "blanks",
        question: "Fill in the blanks using the correct form of verbs (present perfect) given within brackets.",
        answer: [
          "1. **has learnt** (or has learned)",
          "2. **has treated**",
          "3. **has taught**",
          "4. **has written**",
          "5. **have brought**",
          "6. **has become**"
        ]
      }
    ]
  }
];
