export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening", "Riddles"] };

export const sections = [
  {
    roman: "I",
    instruction: "Listen to the riddles and write which sport is being referred to in the table below. Try to create a riddle about your favourite game/sport/activity. Share your riddles with your classmates. Let's see who all are able to guess it right.",
    items: [
      {
        n: 1, type: "table",
        reference: {
          title: "Printed Sports Riddles (textbook page 120)",
          body: "**Riddle 1:** Run and pass, run and pass / Kick a black and white ball / Kick it straight into the goal / Watch for mud—don't fall. What sport am I?\n\n**Riddle 2:** Hold your breath, say Hu-tu-tu, / till you touch one or two. / Take care to keep a distance wide / As you run back to your team's side. Which sport am I?\n\n**Riddle 3:** In the water, hold your breath, / The water is very cool, / Arms turn, legs kick / In the blue pool. Which sport am I?\n\n**Riddle 4:** Breathe in, breathe out! / Practise every day just right, / You will be healthy and fit / Get energy and grow in might. What am I?"
        },
        question: "Write which sport is referred to in Riddles 1-4.",
        columns: ["Riddle", "1", "2", "3", "4"],
        rows: [
          ["Sport", "______", "______", "______", "______"]
        ],
        answer: [
          ["Sport", "Football", "Kabaddi", "Swimming", "Yoga / Pranayama (breathing exercises)"]
        ]
      },
      {
        n: 2, type: "activity",
        question: "Create a riddle about your favourite game/sport/activity.",
        answer: [
          "*(Creative activity - sample riddle.)*",
          "A feathery birdie flies over the net,",
          "Swing your racket — don't miss it yet!",
          "Jump and smash across the white line,",
          "Fast and fun — what sport is mine?",
          "**Answer: Badminton**"
        ]
      }
    ]
  }
];
