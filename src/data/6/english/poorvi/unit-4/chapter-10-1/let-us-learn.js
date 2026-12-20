export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Make as many words as possible using consecutive letters, without changing the order of the letters, from the words in the boxes. One has been done for you. Now, you can choose words of your own and create such puzzles. Share them with your class and try solving others.",
    items: [
      {
        n: 1, type: "table",
        question: "Form words using consecutive letters from PHENOMENON and BASKETBALL (1. BADMINTON is given as an example).",
        columns: ["Word", "Consecutive-letter words"],
        rows: [
          ["1. BADMINTON", "BAD, ADMIN, MINT, IN, TON, ON"],
          ["2. PHENOMENON", "______"],
          ["3. BASKETBALL", "______"]
        ],
        answer: [
          ["1. BADMINTON", "BAD, ADMIN, MINT, IN, TON, ON"],
          ["2. PHENOMENON", "HE, HEN, NO, ME, MEN, ON"],
          ["3. BASKETBALL", "AS, ASK, BASK, BASKET, BALL, ALL"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Read the following sentences and circle the verbs.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "short", question: "Everyone was discussing their game and how Prabhat had played so well.", answer: "**was discussing**, **had played**" },
          { label: "2", type: "short", question: "He had won the game but he did not feel as happy as he usually did.", answer: "**had won**, **did not feel** *(and **did**)*" },
          { label: "3", type: "short", question: "What was more surprising that Surya had not felt bad about losing.", answer: "**was**, **had not felt**" }
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Arrange the circled verbs as the first action (old action) or second action (new action). One has been done for you. (The verbs in column A that refer to the first action or the old action are past perfect.)",
    items: [
      {
        n: 1, type: "table",
        question: "Complete the table with the first action (old) and second action (new).",
        columns: ["S. No.", "Column A FIRST ACTION (OLD)", "Column B SECOND ACTION (NEW)"],
        rows: [
          ["1.", "had played", "was discussing"],
          ["2.", "______", "______"],
          ["3.", "______", "______"]
        ],
        answer: [
          ["1.", "had played", "was discussing"],
          ["2.", "had won", "did not feel"],
          ["3.", "had not felt", "was"]
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Fill in the blanks with the past perfect form of verbs given within the brackets.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "Prabhat ______ already ______ his homework before going to the badminton match. (finish)", answer: "**had** ... **finished**" },
          { label: "2", type: "fill", question: "Surya ______ basketball for years before joining the school's badminton team. (play)", answer: "**had played**" },
          { label: "3", type: "fill", question: "By the time Prabhat arrived, Surya ______ already ______ several matches. (win)", answer: "**had** ... **won**" },
          { label: "4", type: "fill", question: "The new student, Surya, ______ Prabhat before coming to the school. (never meet)", answer: "**had never met**" },
          { label: "5", type: "fill", question: "Before the games period, Prabhat ______ badminton extensively. (practise)", answer: "**had practised**" }
        ]
      }
    ]
  }
];
