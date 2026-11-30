export const meta = { title: "Let Us Think and Reflect", order: 3, tags: ["Solutions", "Comprehension", "Character", "Theme"] };

export const sections = [
  {
    roman: "I",
    instruction: `Read the given extract and answer the questions that follow.`,
    items: [
      {
        n: 1,
        passage: `*My next-door neighbour, Mrs. Jones,*  \n*has got a garden full of stones:*  \n*A crazy path, a lily pond,*  \n*a rockery and, just beyond*  \n*A sundial with a strange device,*  \n*which Mrs. Jones thinks rather nice.*`,
        figure: { src: "images/sundial.png", alt: "A sundial with a pointed metal blade on a round stone face" },
        parts: [
          { label: "i", type: "short", question: `What can be inferred about Mrs. Jones's taste in gardening from the description of her garden being 'full of stones'?`, answer: "Mrs. Jones has an unusual taste. Most people fill gardens with flowers and grass, but she prefers stones, paths and ponds. She is also quite proud of her choice." },
          { label: "ii", type: "short", question: `Identify whether the following statement is true or false.<br>The garden serves as a means to reveal more about Mrs. Jones herself.`, answer: "**True.** Her stony garden with a crazy path and a strange sundial tells us that she is unusual, creative and proud of her own taste." },
          { label: "iii", type: "short", question: `What does the poet mean by 'crazy path'?`, answer: "A 'crazy path' is a winding, uneven path made of stones laid in an irregular pattern. It is odd-looking and not straight or regular." },
          { label: "iv", type: "mcq", question: `What does the sundial with a 'strange device' suggest about Mrs. Jones' personality?`, options: [`A. She has a fascination with unusual items.`, `B. She prefers traditional garden decorations.`, `C. She is uninterested in her garden's appearance.`, `D. She likes modern and expensive items.`], answer: "**A.** The sundial has a strange device and she thinks it rather nice, so she likes unusual things." }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: `Answer the following questions.`,
    items: [
      { n: 1, type: "long", question: `How does Mrs. Jones feel about her garden? Support your answer with evidence from the poem.`, answer: "Mrs. Jones is proud of her garden and fond of it. The poem says that she thinks the sundial with a strange device is rather nice, she puts delicate little plants carefully between the stones, and she invites the speaker to come and see her stones. She talks to him about a flower for a quarter of an hour, which shows how much she treasures it." },
      { n: 2, type: "long", question: `Why do you think the speaker describes the plants as being so small that they could be planted with a pin?`, answer: "The speaker exaggerates to be humorous. The plants are so tiny and delicate that he can hardly see them, and he jokes that only something as small as a pin could put them between the stones. The exaggeration shows how small they are and how little he thinks of them, which prepares us for the surprise at the end." },
      { n: 3, type: "long", question: `What do we get to know about Mrs. Jones—based on her gardening style and her interaction with the speaker?`, answer: "We learn that Mrs. Jones is unusual and creative, because she makes a garden of stones. She is patient and loves small, delicate things. She is friendly, as she invites her neighbour to see the garden, and she has a gentle sense of humour, since she answers with a calm joke that he is standing on the flower." },
      { n: 4, type: "long", question: `The poem portrays Mrs. Jones in a positive light. Support this statement.`, answer: "The poet does not make fun of Mrs. Jones. She is described as a good neighbour who has the courage to make her garden her own way. She loves her plants, takes great care of the tiny ones, welcomes a visitor kindly and takes the joke at the end in a good spirit. The speaker's tone is warm and amused, not mocking, so the reader also likes her." },
      { n: 5, type: "long", question: `What does the poem tell us about the way people think differently about the world around them?`, answer: "To Mrs. Jones, the tiny plants among the stones are lovely and valuable. To the speaker, they are so small that they mean nothing, and he cannot even see the flower. The poem tells us that people notice and value different things, and that what seems ordinary to one person may be precious to another." }
    ]
  }
];
