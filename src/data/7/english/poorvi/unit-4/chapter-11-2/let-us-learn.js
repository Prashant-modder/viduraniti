export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary"] };

export const sections = [
  {
    roman: "I",
    instruction: "Match the travel-related expressions in Column 1 with their meanings in Column 2. Then fill in the blanks using the expressions from Column 1.",
    items: [
      {
        n: 1, type: "match",
        question: "Match Column 1 with Column 2.",
        left: [
          "1. hit the road",
          "2. off the beaten track",
          "3. travel light",
          "4. broaden one's horizons",
          "5. set off"
        ],
        right: [
          "(i) to start a journey",
          "(ii) to pack very little luggage",
          "(iii) to leave and begin travelling",
          "(iv) to gain new knowledge and experiences",
          "(v) a quiet place not visited by many tourists"
        ],
        answer: ["C", "E", "B", "D", "A"]
      },
      {
        n: 2, type: "blanks",
        wordBox: ["hit the road", "off the beaten track", "travel light", "broaden one's horizons", "set off"],
        question: "Fill in the blanks using the expressions from Column 1.",
        passage: "1. We decided to ______ early in the morning to avoid city traffic.\n2. When going on a trek, it is always wise to ______ so your backpack stays comfortable.\n3. Visiting different cultures and regions helps to ______ .\n4. They packed their bags, locked the door, and were ready to ______ .\n5. Instead of crowded tourist spots, my uncle prefers peaceful villages ______ .",
        answer: [
          "1. **set off**",
          "2. **travel light**",
          "3. **broaden one's horizons**",
          "4. **hit the road**",
          "5. **off the beaten track**"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Match the words in Column 1 with their travel-related synonyms or meanings in Column 2. Then complete the paragraph using words from Column 2.",
    items: [
      {
        n: 1, type: "match",
        question: "Match Column 1 with Column 2.",
        left: [
          "1. journey",
          "2. traveller",
          "3. scenery",
          "4. luggage",
          "5. destination",
          "6. schedule",
          "7. memorable"
        ],
        right: [
          "(i) baggage",
          "(ii) unforgettable",
          "(iii) itinerary",
          "(iv) voyage",
          "(v) passenger",
          "(vi) landscape",
          "(vii) stopover / goal"
        ],
        answer: ["D", "E", "F", "A", "G", "C", "B"]
      },
      {
        n: 2, type: "blanks",
        wordBox: ["baggage", "unforgettable", "itinerary", "passenger", "landscape"],
        question: "Complete the paragraph using suitable words from Column 2.",
        passage: "Before boarding the train, every 1. ______ checked their tickets and placed their 2. ______ neatly under the seats. Our teacher shared the three-day 3. ______ with the class. As the train climbed the hills, the green 4. ______ outside the window looked breathtaking. Truly, it turned out to be an 5. ______ trip.",
        answer: [
          "1. **passenger**",
          "2. **baggage**",
          "3. **itinerary**",
          "4. **landscape**",
          "5. **unforgettable**"
        ]
      }
    ]
  }
];
