export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 164).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to a talk about Kathiawar embroidery. As you listen, circle the correct option. (refer to page 164 for transcript)",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "mcq", question: "Form", options: ["(i) old", "(ii) new"], answer: "**(i) old**" },
          { label: "2", type: "mcq", question: "Colours", options: ["(i) soft", "(ii) bright"], answer: "**(ii) bright**" },
          { label: "3", type: "mcq", question: "Stitches", options: ["(i) running stitch", "(ii) chain stitch"], answer: "**(ii) chain stitch**" },
          { label: "4", type: "mcq", question: "Seen on", options: ["(i) children's caps", "(ii) pants"], answer: "**(i) children's caps**" },
          { label: "5", type: "mcq", question: "Things used", options: ["(i) small mirrors", "(ii) shapes of buttons"], answer: "**(i) small mirrors**" },
          { label: "6", type: "mcq", question: "Designs", options: ["(i) elephants and horses", "(ii) squares and triangles"], answer: "**(ii) squares and triangles**" }
        ]
      }
    ]
  }
];
