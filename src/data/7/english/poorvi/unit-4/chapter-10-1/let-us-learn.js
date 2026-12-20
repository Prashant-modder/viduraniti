export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar", "Punctuation"] };

export const sections = [
  {
    roman: "I",
    instruction: "Fill in the blanks using the phrases given in the box below.",
    items: [
      {
        n: 1, type: "blanks",
        wordBox: ["puffed out", "stepped into", "died away", "rushed past"],
        question: "Fill in the blanks with the suitable phrases.",
        passage: "1. The steam engine ______ thick clouds of white smoke as it climbed the hill.\n2. She took a deep breath and ______ the dark cave with a torch in her hand.\n3. The cool breeze ______ us as the train picked up speed.\n4. The sound of the distant whistle slowly ______ into the quiet night.",
        answer: [
          "1. **puffed out**",
          "2. **stepped into**",
          "3. **rushed past**",
          "4. **died away**"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Match the sound words in Column 1 with what produces them in Column 2. Then fill in the blanks using the sound words from Column 1.",
    items: [
      {
        n: 1, type: "match",
        question: "Match Column 1 with Column 2.",
        left: [
          "1. hiss",
          "2. roar",
          "3. screech",
          "4. rumble",
          "5. rustle"
        ],
        right: [
          "(i) dry leaves moving in the wind",
          "(ii) steam escaping from an engine",
          "(iii) a train passing over a bridge or through a tunnel",
          "(iv) brakes applied suddenly",
          "(v) a lion or a fast-moving engine"
        ],
        answer: ["B", "E", "D", "C", "A"]
      },
      {
        n: 2, type: "blanks",
        wordBox: ["hiss", "roar", "screech", "rumble", "rustle"],
        question: "Fill in the blanks using the sound words from Column 1.",
        passage: "1. We heard a soft ______ in the bushes and saw a deer leap away.\n2. The car stopped with a loud ______ of its tyres.\n3. A deep ______ shook the ground as the goods train approached.\n4. With a sharp ______ of steam, the old locomotive slowed down.\n5. The sudden ______ of the engine echoed off the rocky walls of the cutting.",
        answer: [
          "1. **rustle**",
          "2. **screech**",
          "3. **rumble**",
          "4. **hiss**",
          "5. **roar**"
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Read the sentence from the story: 'The train would come on time.' Notice the use of 'would' here. Both 'used to' and 'would' can talk about repeated actions in the past, but only 'used to' is used for past states or feelings (such as like, be, know, live).",
    items: [
      {
        n: 1, type: "mcq",
        question: "What does 'The train would come on time.' mean?",
        options: [
          "1. The train came on time once.",
          "2. The train used to come on time regularly.",
          "3. The train might come on time.",
          "4. The train will always come on time."
        ],
        answer: "**2. The train used to come on time regularly.**"
      },
      {
        n: 2, type: "blanks",
        question: "Fill in the blanks with 'used to' or 'would'.",
        passage: "When I was a child, I (i) ______ like reading adventure stories. Every night before bed, my grandmother (ii) ______ tell me stories about her travels. She (iii) ______ be a great storyteller, and I (iv) ______ listen to her intently. Sometimes, we (v) ______ go for walks in the park, and she (vi) ______ point out different types of birds. I (vii) ______ know so much about nature because of her!",
        answer: [
          "(i) **used to** *(state verb: like)*",
          "(ii) **would** *(also: used to)*",
          "(iii) **used to** *(state verb: be)*",
          "(iv) **would** *(also: used to)*",
          "(v) **would** *(also: used to)*",
          "(vi) **would** *(also: used to)*",
          "(vii) **used to** *(state verb: know)*"
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Punctuate the following paragraph using semicolons (;) and colons (:) where necessary.",
    items: [
      {
        n: 1, type: "rectify",
        question: "Suraj packed three things for his trip a torch a water bottle and a notebook. The forest path was quiet however he could hear birds calling in the distance. Sunder Singh had one simple rule never disturb the animals of the jungle. The night was dark the stars shone brightly overhead.",
        answer: "Suraj packed three things for his trip**:** a torch, a water bottle, and a notebook. The forest path was quiet**;** however, he could hear birds calling in the distance. Sunder Singh had one simple rule**:** never disturb the animals of the jungle. The night was dark**;** the stars shone brightly overhead."
      }
    ]
  }
];
