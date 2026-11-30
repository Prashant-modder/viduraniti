export const meta = { title: "Before We Read", order: 1, tags: ["Warm-up", "Knowledge and wisdom", "Prediction"] };

export const sections = [
  {
    roman: "I",
    instruction: `Why do we seek advice of the elderly in our family? Share your thoughts with your classmates and teacher.`,
    items: [
      {
        n: 1, type: "activity",
        answer: ["*(Class discussion - sample answer.)*", "We seek the advice of the elderly because they have lived longer and have seen many situations. They have learnt from their own mistakes and successes, so they can guide us to take wise decisions. They also care for us and give us advice with love and patience."]
      }
    ]
  },
  {
    roman: "II",
    instruction: `Knowledge is about learning facts and information, while wisdom is about using that knowledge with good judgement.`,
    items: [
      {
        n: 1, type: "table",
        passage: `Work in pairs. Read the following situations and classify each one as either 'knowledge' or 'wisdom'. One example has been done for you.\n\n1. Riya's understanding of plant care helped her grow a healthy vegetable garden in her backyard.\n\n2. Mr. Kumar values time with family over chasing wealth.\n\n3. Karuna's expertise in computer programming helped her develop a successful app.\n\n4. Rohan understood the value of time management and created a timetable to complete his assignments systematically.\n\n5. Ramesh chose to forgive his friend for a misunderstanding.\n\n6. Ms. Vaijayanthi delivered a lecture on Indian Classical music at the cultural festival.`,
        columns: ["Knowledge", "Wisdom"],
        rows: [["1.", "______"]],
        answer: [["1., 3., 6.", "2., 4., 5."]]
      }
    ]
  },
  {
    roman: "III",
    instruction: `Observe the picture carefully. What do you think might have happened? Share your answers with your classmates and teacher.`,
    items: [
      {
        n: 1, type: "activity",
        figure: { src: "images/village-scene.png", alt: "Villagers standing outside a damaged house; a monkey sits on the thatched roof and a cat is stuck in the branches of a tree" },
        answer: ["*(Class discussion - sample answer.)*", "A monkey seems to have jumped onto the thatched roof and caused damage, and the villagers are standing outside the house, upset and discussing what to do. A cat is stuck in a tree, perhaps chased by the monkey. The villagers may now need a wise person's advice to solve the problem."]
      }
    ]
  }
];
