export const meta = { title: "Let Us Discuss", order: 2, tags: ["Solutions", "Poem", "Figures of speech"] };

// I (1): the poem says "You never heard in all your life / Such a funny feeling sound", so statement 1 is
// taken as true. Statements 3, 4 and 6 are clearly true; 2 and 5 are false.
// IV (2): the poem is a conversation between the poet and the funny man, so "dialogue".

export const sections = [
  {
    roman: "I",
    instruction: "Work in pairs. Identify the true statements. Check your answers with the teacher.",
    items: [
      {
        n: 1, type: "table",
        question: "Mark each statement True or False.",
        columns: ["Statement", "True or False?"],
        rows: [
          ["1. The poet says that she had never heard such an amusing song.", "______"],
          ["2. The funny man was quite ill-mannered.", "______"],
          ["3. The funny man wore two hats on his feet.", "______"],
          ["4. The funny man hopped on his head to reach home.", "______"],
          ["5. The funny man gave a rose to the poet.", "______"],
          ["6. The funny man smiled at the poet.", "______"]
        ],
        answer: [
          ["1. The poet says that she had never heard such an amusing song.", "True - she says no one has ever heard such a funny sound."],
          ["2. The funny man was quite ill-mannered.", "False - his manners were polite."],
          ["3. The funny man wore two hats on his feet.", "True"],
          ["4. The funny man hopped on his head to reach home.", "True"],
          ["5. The funny man gave a rose to the poet.", "False - he offered a currant bun and called it a rose."],
          ["6. The funny man smiled at the poet.", "True"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Identify the words from the poem based on the meanings given. Share your answers with your classmates and the teacher.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "short", question: "a small seedless raisin – C __ R __ __ __ T", answer: "**CURRANT**" },
          { label: "2", type: "short", question: "moved unsteadily – S __ __ G G __ __ __ D", answer: "**STAGGERED**" }
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Complete the following sentences with a reason.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "The tone of the poem is ___________ because ___________.", answer: "**humorous (light-hearted)** because the funny man does absurd things, such as wearing a shoe on his head and hats on his feet, and offering a bun as a rose." },
          { label: "2", type: "fill", question: "The rhyme scheme of the poem is ___________; and it gives a ___________ quality to the poem.", answer: "**ABCB**; and it gives a **musical (sing-song)** quality to the poem - in each stanza the second and fourth lines rhyme." },
          { label: "3", type: "fill", question: "The poet has frequently repeated the word 'funny' in order to ___________.", answer: "...stress how odd and amusing the man and everything about him is, and to keep the playful, nonsense mood going." }
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Choose the correct answer from the options given in the brackets.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "The poem uses vivid imagery to create a _______________________ (humorous and nonsensical/ confusing but thought-provoking) scene.", answer: "**humorous and nonsensical**" },
          { label: "2", type: "fill", question: "The structure of the poem is in ___________ (monologue/ dialogue) form.", answer: "**dialogue** - the poet and the funny man speak to each other." },
          { label: "3", type: "fill", question: "The phrases 'sounding sight' and 'hopped home' are examples of ___________. (alliteration/simile)", answer: "**alliteration** - the repeated 's' in 'sounding sight' and 'h' in 'hopped home'." }
        ]
      }
    ]
  },
  {
    roman: "V",
    instruction: "Rewrite the following line from the poem in the correct order.",
    items: [
      {
        n: 1,
        passage: "*Sometimes, the poets change the word order (inversion) in a line in order to maintain a rhythm.*",
        parts: [
          {
            label: "1", type: "short",
            question: "But never had I seen before<br>Such a funny sounding sight.",
            answer: "**But I had never seen such a funny sounding sight before.**"
          },
          {
            label: "2", type: "long",
            question: "Why has the poet used phrases like 'funny sounding sight' and 'funny feeling sound' with reference to the funny man?",
            answer: "The poet mixes up the senses (a *sight* that is *sounding*, a *sound* that is *feeling*) to make the language as topsy-turvy as the man himself. These nonsense phrases add to the humour and show that everything about him is strange and unexpected."
          }
        ]
      }
    ]
  },
  {
    roman: "VI",
    instruction: "Can you think of any real-world situations where people do similar things for fun, entertainment, or performance? Share with your classmates and the teacher.",
    items: [
      {
        n: 1, type: "activity",
        answer: [
          "*(Class discussion - sample answer.)*",
          "Clowns and jugglers at a circus, street performers who dress in odd costumes, mime artists, stand-up comedians, magicians, funny skits at school annual days, and children's comedy shows on television all do surprising things to make people laugh."
        ]
      }
    ]
  }
];
