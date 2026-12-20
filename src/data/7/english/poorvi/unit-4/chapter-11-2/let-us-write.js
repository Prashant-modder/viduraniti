export const meta = { title: "Let Us Write", order: 7, tags: ["Solutions", "Writing", "Poem"] };

export const sections = [
  {
    roman: "I",
    instruction: "A diamante poem is a seven-line poem shaped like a diamond that connects two topics. Write a diamante poem connecting 'Reading' and 'Adventure' using the structure given in the table.",
    items: [
      {
        n: 1, type: "table",
        question: "Complete the diamante poem connecting 'Reading' and 'Adventure'.",
        columns: ["Line", "Rule", "Your words"],
        rows: [
          ["Line 1", "Topic 1 (1 noun)", "Reading"],
          ["Line 2", "2 adjectives describing Topic 1", "______"],
          ["Line 3", "3 -ing verbs about Topic 1", "______"],
          ["Line 4", "4 nouns (2 about Topic 1, 2 about Topic 2)", "______"],
          ["Line 5", "3 -ing verbs about Topic 2", "______"],
          ["Line 6", "2 adjectives describing Topic 2", "______"],
          ["Line 7", "Topic 2 (1 noun)", "Adventure"]
        ],
        answer: [
          ["Line 1", "Topic 1 (1 noun)", "**Reading**"],
          ["Line 2", "2 adjectives describing Topic 1", "Quiet, magical"],
          ["Line 3", "3 -ing verbs about Topic 1", "Imagining, learning, dreaming"],
          ["Line 4", "4 nouns (2 about Topic 1, 2 about Topic 2)", "Pages, stories, trails, peaks"],
          ["Line 5", "3 -ing verbs about Topic 2", "Climbing, exploring, discovering"],
          ["Line 6", "2 adjectives describing Topic 2", "Thrilling, bold"],
          ["Line 7", "Topic 2 (1 noun)", "**Adventure**"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Write a short paragraph describing an interesting person you met while travelling. Use the clues: (i) where you met them; (ii) what they looked like; (iii) what they talked about; (iv) what made them interesting; (v) what you learnt from them.",
    items: [
      {
        n: 1, type: "activity",
        question: "Describe an interesting character you met while travelling.",
        answer: [
          "*(Sample paragraph.)*",
          "On a train journey to Shimla, I met a cheerful retired botanist sitting across from our family. He wore round spectacles, a khaki cap, and carried a worn leather sketchbook filled with pressed leaves. Throughout the ride, he pointed out pine, deodar, and oak trees outside the window and told us fascinating stories about how mountain plants survive winter snow. What made him unforgettable was his childlike curiosity — even at seventy, he sketched every new wildflower we passed at small stations. Meeting him taught me that travelling becomes twice as rewarding when we observe the world carefully and talk kindly to fellow passengers."
        ]
      }
    ]
  }
];
