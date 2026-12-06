export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Complete the crossword puzzle by filling in the antonyms from the clues given below in the table. You may refer to the text.",
    items: [
      {
        n: 1, type: "table",
        question: "Fill in the antonyms from the text for the Across and Down crossword clues.",
        columns: ["Across", "Down"],
        rows: [
          ["4. core", "1. effortless"],
          ["5. dependent", "2. weakness"],
          ["7. extinguish", "3. neglect"],
          ["8. terrestrial", "6. trivial"]
        ],
        answer: [
          ["4. core — **PERIPHERY** (9 letters)", "1. effortless — **ARDUOUS** (7 letters)"],
          ["5. dependent — **AUTONOMOUS** (10 letters)", "2. weakness — **TENACITY** (8 letters)"],
          ["7. extinguish — **IGNITE** (6 letters)", "3. neglect — **RECOGNITION** (11 letters)"],
          ["8. terrestrial — **COSMIC** (6 letters)", "6. trivial — **PIVOTAL** (7 letters)"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Substitute the underlined phrase in the sentences with the suitable words from the box given below.",
    items: [
      {
        n: 1,
        wordBox: ["physicist", "luminaries", "pioneers", "peers", "barriers", "persistence"],
        parts: [
          {
            label: "1", type: "short",
            question: "They are considered to be **the first people to start** the online markets.",
            answer: "**pioneers** — They are considered to be pioneers of the online markets."
          },
          {
            label: "2", type: "short",
            question: "A **scientist who studies matter, energy, light, etc.**",
            answer: "**physicist** — A physicist."
          },
          {
            label: "3", type: "short",
            question: "Most of my **friends are my classmates and are my age**.",
            answer: "**peers** — Most of my peers are my classmates."
          },
          {
            label: "4", type: "short",
            question: "We first welcomed all the **famous and important people** in folk song for the award ceremony.",
            answer: "**luminaries** — We first welcomed all the luminaries in folk song for the award ceremony."
          },
          {
            label: "5", type: "short",
            question: "My brother finally succeeded in his business because of his **continuous efforts and determination**.",
            answer: "**persistence** — My brother finally succeeded in his business because of his persistence."
          },
          {
            label: "6", type: "short",
            question: "We should remove all the **things that block our way** in achieving success.",
            answer: "**barriers** — We should remove all the barriers in achieving success."
          }
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "The words 'professorship', 'mentorship', and 'leadership' are used in the text. These words are made by adding the suffix '-ship' to the words 'professor', 'mentor' and 'leader'. Similarly, we can make words by adding -ment and -hood to certain words. Now, make words by adding suitable suffixes -ship, -ment, and -hood to the words given below. One example has been done for you.",
    items: [
      {
        n: 1,
        example: "achieve + ment = achievement",
        parts: [
          { label: "1", type: "fill", question: "member + ______ = ______", answer: "member + **ship** = **membership**" },
          { label: "2", type: "fill", question: "govern + ______ = ______", answer: "govern + **ment** = **government**" },
          { label: "3", type: "fill", question: "partner + ______ = ______", answer: "partner + **ship** = **partnership**" },
          { label: "4", type: "fill", question: "child + ______ = ______", answer: "child + **hood** = **childhood**" },
          { label: "5", type: "fill", question: "citizen + ______ = ______", answer: "citizen + **ship** = **citizenship**" },
          { label: "6", type: "fill", question: "entertain + ______ = ______", answer: "entertain + **ment** = **entertainment**" },
          { label: "7", type: "fill", question: "brother + ______ = ______", answer: "brother + **hood** = **brotherhood**" },
          { label: "8", type: "fill", question: "agree + ______ = ______", answer: "agree + **ment** = **agreement**" }
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "The abbreviations — ISRO and STEM — used in the text are called acronyms because they are read or pronounced as full words. The grid given below has acronyms for the following. Circle the acronyms in the grid.\n1. National Aeronautics and Space Administration\n2. All India Institute of Medical Sciences\n3. Ayurveda, Yoga and Naturopathy, Unani, Siddha, and Homoeopathy\n4. National Institute of Pharmaceutical Education and Research\n5. World Health Organization",
    items: [
      {
        n: 1, type: "table",
        question: "Find and circle the five acronyms in the grid.",
        reference: {
          title: "Clipping",
          body: "The short form of laboratory is lab. In making this short form, the front part of the word is retained and the end part is removed or clipped.\n\nClipping is a method of making words from larger words in English. There are three clipping methods.\n1. Back clipping: a word is made by removing the end part of a word and retaining the front part (exam — examination, ad — advertisement, gas — gasoline, memo — memorandum, gym — gymnasium, photo — photograph, etc.).\n2. Front clipping: a word is made by removing the front part of a word and retaining the end part (phone — telephone, net — internet, bike — motorbike, etc.).\n3. Middle clipping: a word is made by removing the front and the end parts of the word and retaining the middle part (flu — influenza, fridge — refrigerator, etc.)."
        },
        columns: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
        rows: [
          ["A", "C", "B", "G", "A", "I", "I", "M", "S"],
          ["Y", "R", "T", "H", "A", "I", "T", "A", "W"],
          ["U", "S", "W", "H", "O", "C", "M", "T", "J"],
          ["S", "A", "R", "O", "F", "G", "C", "R", "T"],
          ["H", "B", "N", "I", "P", "E", "R", "B", "I"],
          ["D", "G", "N", "O", "J", "T", "O", "N", "M"],
          ["E", "F", "N", "A", "S", "A", "J", "E", "E"]
        ],
        answer: [
          ["**A**", "C", "B", "G", "**A**", "**I**", "**I**", "**M**", "**S**"],
          ["**Y**", "R", "T", "H", "A", "I", "T", "A", "W"],
          ["**U**", "S", "**W**", "**H**", "**O**", "C", "M", "T", "J"],
          ["**S**", "A", "R", "O", "F", "G", "C", "R", "T"],
          ["**H**", "B", "**N**", "**I**", "**P**", "**E**", "**R**", "B", "I"],
          ["D", "G", "N", "O", "J", "T", "O", "N", "M"],
          ["E", "F", "**N**", "**A**", "**S**", "**A**", "J", "E", "E"]
        ]
      },
      {
        n: 2, type: "short",
        question: "List the five acronyms and their positions in the grid.",
        answer: [
          "1. **NASA** — Row 7, Columns 3 to 6 (across)",
          "2. **AIIMS** — Row 1, Columns 5 to 9 (across)",
          "3. **AYUSH** — Column 1, Rows 1 to 5 (down)",
          "4. **NIPER** — Row 5, Columns 3 to 7 (across)",
          "5. **WHO** — Row 3, Columns 3 to 5 (across)"
        ]
      }
    ]
  },
  {
    roman: "V",
    instruction: "Read the following sentence from the text and the table that follows.\n..., the foundation was laid by early pioneers like Bibha Chowdhuri...\n(Subject: The foundation | Verb: was laid | Object: early pioneers like Bibha Chowdhuri...)\nHere the verb is expressed in passive form. Verbs can be expressed in either active voice or passive voice. When the subject performs the action, the sentence is said to be in active voice. On the other hand, when the subject receives the action, the sentence is in passive voice.\nGenerally, sentences written in active voice are considered effective. However, passive voice is used when the\n- action is more important than the doer, A cure for the disease was discovered. (The focus is on the discovery, not on who discovered it.)\n- doer of the action (agent) is obvious, The national anthem is sung at the beginning of the event. (It is clear that people sing it, so mentioning the doer is unnecessary.)\n- doer of the action is unknown. The car was stolen last night. (The identity of the thief is unknown.)\nNow, complete the following news report with the passive form of verbs given in the box below. (Remember that the verb must agree with the subject.)",
    items: [
      {
        n: 1, type: "blanks",
        wordBox: ["discover", "test", "measure", "publish", "record", "take"],
        question: "Complete the news report with the passive form of verbs given in the box.",
        passage: "Last year, significant advancements in medical science 1. ______ in leading medical journals when a new vaccine for malaria 2. ______. The vaccine 3. ______ through several clinical trials and results 4. ______ in those journals. During the trials, blood samples 5. ______ regularly from participants to monitor their immune response. The amount of antibodies produced 6. ______ carefully to assess the effectiveness of the vaccine.",
        answer: [
          "1. **were recorded** (also accepted: were published)",
          "2. **was discovered**",
          "3. **was tested**",
          "4. **were published** (also accepted: were recorded)",
          "5. **were taken**",
          "6. **was measured**"
        ]
      }
    ]
  },
  {
    roman: "VI",
    instruction: "Read the following report of an experiment. Rewrite the report using passive verbs wherever necessary.",
    items: [
      {
        n: 1, type: "long",
        passage: "I conducted an experiment to investigate the effects of light on plant growth. I placed various plants under different light conditions and measured their growth over several weeks. I recorded data daily to track the height of each plant. At the end of the experiment, I analysed the results and found that plants exposed to natural light grew significantly taller than those under artificial light. I concluded that sunlight plays a crucial role in plant development. I presented my findings to the class, highlighting the importance of light in enhancing photosynthesis and overall plant health.",
        question: "Rewrite the report using passive verbs wherever necessary. You may begin like this: An experiment was conducted...",
        answer: "An experiment was conducted to investigate the effects of light on plant growth. Various plants were placed under different light conditions, and their growth was measured over several weeks. Data was recorded daily to track the height of each plant. At the end of the experiment, the results were analysed, and it was found that plants exposed to natural light grew significantly taller than those under artificial light. It was concluded that sunlight plays a crucial role in plant development. The findings were presented to the class, highlighting the importance of light in enhancing photosynthesis and overall plant health."
      }
    ]
  },
  {
    roman: "VII",
    instruction: "Read the instructions given in the box on landing of Chandrayaan. Complete the passage by choosing the correct answer from the options given.\n- Launch the spacecraft towards the Moon from Earth.\n- Position the spacecraft to enter the Moon's orbit.\n- Adjust the spacecraft's path for landing.\n- Slow down the spacecraft as it nears the Moon's surface.\n- Release the rover to explore the surface and collect valuable data.",
    items: [
      {
        n: 1,
        figure: { src: "images/chandrayaan-lander.png", alt: "Chandrayaan lander and rover on the surface of the Moon" },
        passage: "Chandrayaan's landing mission involves several key steps. First, the spacecraft 1. ______ towards the Moon from the Earth. Then, it 2. ______ to enter the Moon's orbit. After reaching the Moon's orbit, the spacecraft's path 3. ______ for landing. Next, the spacecraft 4. ______ as it nears the Moon's surface. Finally, the rover 5. ______ to explore the surface and collect valuable data.",
        parts: [
          {
            label: "i", type: "mcq",
            question: "Choose the correct option for blank 1.",
            options: ["A. launched", "B. were launched", "C. was launched", "D. is launched"],
            answer: "**D. is launched** — Simple present passive matches 'involves several key steps' for describing a process."
          },
          {
            label: "ii", type: "mcq",
            question: "Choose the correct option for blank 2.",
            options: ["A. position", "B. was positioned", "C. is positioned", "D. has positioned"],
            answer: "**C. is positioned**"
          },
          {
            label: "iii", type: "mcq",
            question: "Choose the correct option for blank 3.",
            options: ["A. adjusted", "B. was adjusted", "C. is adjusted", "D. were adjusted"],
            answer: "**C. is adjusted**"
          },
          {
            label: "iv", type: "mcq",
            question: "Choose the correct option for blank 4.",
            options: ["A. slowed down", "B. was slowed down", "C. is slowed down", "D. were slowed down"],
            answer: "**C. is slowed down**"
          },
          {
            label: "v", type: "mcq",
            question: "Choose the correct option for blank 5.",
            options: ["A. is released", "B. has released", "C. were released", "D. was released"],
            answer: "**A. is released**"
          }
        ]
      }
    ]
  }
];
