export const meta = { title: "Let Us Discuss", order: 2, tags: ["Solutions", "Poem", "Comprehension"] };

export const sections = [
  {
    roman: "I",
    instruction: "Complete the summary with an exact word from the poem. An example has been done for you. Share your answers with your classmates and the teacher.",
    items: [
      {
        n: 1, type: "blanks",
        figure: { src: "images/air-force-officer.png", alt: "An Indian Air Force officer saluting proudly" },
        question: "Complete the summary using exact words from the poem.",
        passage: "The poem is a tribute to the soldiers of the 1. land who defend the 2. ______ of their country. It highlights their untiring commitment and sacrifices as they guard the nation. The soldiers remain vigilant and dedicated, whether it's windy, snowy, or 3. ______ hot. They walk on 4. ______ stretches of land like the yogis. Their duty takes them to different terrains, including mountains, valleys, 5. ______, and marshes. The poet acknowledges that they have given a major part of their 6. ______ to protect the nation. The poet says the wind chimes show their respect to the soldiers' 7. ______. The poet concludes with prayers for their well-being and blessings.",
        answer: [
          "1. **land** *(given)*",
          "2. **borders**",
          "3. **scorching** *(also: sweltering)*",
          "4. **lonely**",
          "5. **deserts**",
          "6. **youth**",
          "7. **feat**"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Select the correct option for the following questions.",
    items: [
      {
        n: 1, type: "mcq",
        question: "The theme of the poem is ______ .",
        options: [
          "(i) patriotism and sacrifice",
          "(ii) heroism and awareness",
          "(iii) nature and hardship",
          "(iv) seasons and terrains"
        ],
        answer: "**(i) patriotism and sacrifice**"
      },
      {
        n: 2, type: "mcq",
        question: "The tone of the poem is ______ . (i) admiring (ii) sad (iii) respectful (iv) grateful (v) prayerful",
        options: [
          "A. Only (v)",
          "B. (i) and (iii)",
          "C. (ii), (iii) and (v)",
          "D. (i), (iii), (iv) and (v)"
        ],
        answer: "**D. (i), (iii), (iv) and (v)** — the poet admires, respects, thanks, and prays for the soldiers."
      }
    ]
  },
  {
    roman: "III",
    instruction: "Complete the following sentences by explaining why the poet has used the following poetic devices.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "Imagery because ______ .", answer: "...vivid pictures of windy seasons, snowy days, scorching sun, deserts, marshes, seas, and skies help readers visualise the harsh conditions soldiers endure." },
          { label: "2", type: "fill", question: "Simile because the soldiers are likened to ______ .", answer: "...**yogis** ('Treading the lonely expanses as yogis') to highlight their self-discipline, focus, and selfless devotion." },
          { label: "3", type: "fill", question: "Metaphor because the poet uses wind chimes ______ .", answer: "...to represent the whole nation's voice echoing and celebrating the soldiers' heroic achievements ('Wind chimes of my land vibrate your feat')." },
          { label: "4", type: "fill", question: "Repetition of the words 'you' and 'we' because ______ .", answer: "...it creates a direct, heartfelt bond between the grateful citizens ('we') who sleep safely and the vigilant soldiers ('you') who guard the nation." },
          { label: "5", type: "fill", question: "Alliteration such as 'season or snowy' and ______ to create ______ .", answer: "...**'scorching sun's sweltering'** (or *'Defending the deserts'*, *'Surveillance in seas'*) to create **rhythm, musicality, and emphasis on the soldiers' tireless effort**." }
        ]
      }
    ]
  }
];
