export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 249).
// Note for I(5): Toby says he can see "even with my eye closed", not "much clearer with a closed eye", so (5) is marked wrong (✗).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to a conversation between Monika and Toby. Toby is a Martian and is stranded on Earth. He has become Monika's friend. As you listen, put a tick mark (✓) against the correct statements and a cross against the wrong ones. (Transcript for teacher on page 249)",
    items: [
      {
        n: 1, type: "table",
        figure: { src: "images/toby-monika.png", alt: "Monika talking with Toby, a friendly one-eyed Martian" },
        question: "Mark each statement with a tick (✓) for correct or a cross (✗) for wrong.",
        columns: ["Statement", "✓ / ✗"],
        rows: [
          ["1. Toby misses his school.", "______"],
          ["2. Monika accepts Toby as her friend.", "______"],
          ["3. Monika asks Toby about one of his facial features.", "______"],
          ["4. Toby tells Monika that she had a banana for breakfast.", "______"],
          ["5. Toby shares that he can see much clearer with a closed eye.", "______"]
        ],
        answer: [
          ["1. Toby misses his school.", "**✗** — He says he misses his people and home, not his school."],
          ["2. Monika accepts Toby as her friend.", "**✓** — She tells Toby she is happy to have him as her friend."],
          ["3. Monika asks Toby about one of his facial features.", "**✓** — She asks how he can see with only one big eye in the centre of his face."],
          ["4. Toby tells Monika that she had a banana for breakfast.", "**✗** — He says she had an apple for breakfast."],
          ["5. Toby shares that he can see much clearer with a closed eye.", "**✗** — He says he can see *even* with his eye closed, not *much clearer* with it closed."]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Listen to the conversation again and fill in the blanks with the exact words you hear.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "Toby: I miss my ______ and home.", answer: "**people**" },
          { label: "2", type: "fill", question: "Toby: Well, we ______ don't need to eat anything. We get our ______ from the Sun.", answer: "**Martians**; **energy**" },
          { label: "3", type: "fill", question: "Monika: Oh! Don't you ever feel like having ice-creams and ______!", answer: "**chocolates**" },
          { label: "4", type: "fill", question: "Monika: Okay, tell me one thing. How are you able to see only with ______ eye?", answer: "**one**" },
          { label: "5", type: "fill", question: "Toby: I can see beyond mountains and ______, woods and even ______.", answer: "**clouds**; **metals**" }
        ]
      }
    ]
  }
];
