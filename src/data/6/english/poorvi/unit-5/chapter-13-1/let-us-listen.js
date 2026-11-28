export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 162, "Kalakritiyon ka Bharat").

export const sections = [
  {
    roman: "I",
    instruction: "Listen to the description of gakkad bharta and complete the notes given below. (refer to page 162 for transcript)",
    items: [
      {
        n: 1, type: "table",
        question: "Complete the notes on Gakkad Bharta.",
        columns: ["Gakkad Bharta", "Details"],
        rows: [
          ["1. Name of the speaker", "______"],
          ["2. The town of the speaker", "______"],
          ["3. The state he belongs to", "______"],
          ["4. The name of the food item", "______"],
          ["5. Vegetables roasted for bharta", "______"]
        ],
        answer: [
          ["1. Name of the speaker", "Sushil"],
          ["2. The town of the speaker", "Jabalpur"],
          ["3. The state he belongs to", "Madhya Pradesh"],
          ["4. The name of the food item", "Gakkad bharta"],
          ["5. Vegetables roasted for bharta", "Brinjals and tomatoes"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Now, listen to the description again and complete the flowchart on how to make gakkad bharta.",
    items: [
      {
        n: 1, type: "table",
        question: "Complete steps 1-3 of the flowchart.",
        columns: ["Step", "Method"],
        rows: [
          ["1", "To make gakkad, make balls of ______ dough and ______ them on high heat."],
          ["2", "To make bharta, ______ brinjal and tomatoes and garnish with ______ onions, coriander, green chillies and salt."],
          ["3", "To serve, crumble the gakkad, put some ______ on it and add one spoon of ghee."]
        ],
        answer: [
          ["1", "To make gakkad, make balls of **wheat** dough and **roast** them on high heat."],
          ["2", "To make bharta, **roast** brinjal and tomatoes and garnish with **chopped** onions, coriander, green chillies and salt."],
          ["3", "To serve, crumble the gakkad, put some **bharta** on it and add one spoon of ghee."]
        ]
      }
    ]
  }
];
