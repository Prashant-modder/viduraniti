export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 88-89).
// II: the transcript has no event for "put shoes in the room"; events 3 and 7 are placed last, in that order.

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to a girl narrate a personal incident. As you listen, select the picture related to the narration. (Transcript for the teacher on pg. 88)",
    items: [
      {
        n: 1, type: "short",
        figure: { src: "images/girl-pictures.png", alt: "Four pictures of a girl: 1 reading a book, 2 meditating, 3 sitting at a table with a bowl of food, 4 working on a laptop" },
        answer: "**Picture 3** - the girl sitting at the table with her bowl. The narration is about eating lunch (dal-chawal) and mixing up where she put her plate and her shoes."
      }
    ]
  },
  {
    roman: "II",
    instruction: "You will once again listen to the girl narrate a personal incident. As you listen, arrange the events in order of occurrence.",
    items: [
      {
        n: 1, type: "order",
        items: [
          "Ate lunch",
          "Took off shoes",
          "Put shoes in the room",
          "Laughed at the mistake",
          "Placed the plate in the room",
          "Prepared for the presentation",
          "Put the plate in the kitchen"
        ],
        answer: [6, 2, 1, 5, 4, 3, 7]
      }
    ]
  }
];
