export const meta = { title: "Let Us Speak", order: 7, tags: ["Solutions", "Speaking", "Role play"] };

export const sections = [
  {
    roman: "I",
    instruction: "Conversation between a doctor and a patient. Read the information about the problems 1–4. Use the cue cards provided to guide your conversation. Take turns to play parts of doctor and patient.",
    reference: {
      title: "Cue Cards",
      body: "| Doctor | Patient |\n|---|---|\n| Greet the patient | Respond to the greeting |\n| Enquire about the problem | Tell your problem |\n| Ask about symptoms | Describe the symptoms |\n| Make a diagnosis and give solution | Ask for clarification |\n| Provide additional advice | Acknowledge the information and ask about the next appointment |\n| Share details of next appointment | Express agreement and thank the doctor |"
    },
    items: [
      {
        n: 1, type: "activity",
        figure: { src: "images/ginger-honey.png", alt: "Fresh ginger and a pot of honey" },
        question: "**Problem 1:** Cough and cold<br>Solution: Ginger and honey mix<br>Additional Advice: Drink warm fluids and rest.",
        answer: [
          "*(Sample role play.)*",
          "**Doctor:** Good morning! Please sit down. What seems to be the problem?",
          "**Patient:** Good morning, doctor. I have a cough and a cold.",
          "**Doctor:** How long have you had it? Do you have a fever or a headache?",
          "**Patient:** For two days. My nose is blocked and my throat itches. No fever.",
          "**Doctor:** It is a common cold. Take a mix of ginger and honey twice a day. Also drink warm fluids and rest.",
          "**Patient:** Is it all right if I go to school tomorrow?",
          "**Doctor:** Better to rest one more day. Come back after three days if it does not improve.",
          "**Patient:** Thank you, doctor. I will follow your advice."
        ]
      },
      {
        n: 2, type: "activity",
        figure: { src: "images/ghee.png", alt: "A jar of ghee" },
        question: "**Problem 2:** Dry lips<br>Solution: Apply ghee<br>Additional Advice: Stay hydrated and avoid wetting your lips.",
        answer: [
          "*(Sample role play.)*",
          "**Doctor:** Hello! What brings you here today?",
          "**Patient:** My lips are very dry and sometimes they crack.",
          "**Doctor:** Do they hurt or bleed? Do you lick them often?",
          "**Patient:** They sting a little, and yes, I keep wetting them.",
          "**Doctor:** Apply a little ghee at night and in the morning. Stay hydrated and avoid wetting your lips.",
          "**Patient:** Thank you. When should I come again?",
          "**Doctor:** If there is no change in a week, see me again."
        ]
      },
      {
        n: 3, type: "activity",
        figure: { src: "images/sore-throat.png", alt: "A glass of warm salt water and a boy holding his sore throat" },
        question: "**Problem 3:** Sore throat<br>Solution: Gargle with warm salt water.<br>Additional Advice: Drink herbal teas and avoid cold drinks.",
        answer: [
          "*(Sample role play.)*",
          "**Doctor:** Good afternoon. How can I help you?",
          "**Patient:** My throat hurts, especially when I swallow.",
          "**Doctor:** Has it been painful for long? Do you have a cough?",
          "**Patient:** Since yesterday. I had ice cream two days ago.",
          "**Doctor:** Gargle with warm salt water a few times a day, drink herbal teas and avoid cold drinks.",
          "**Patient:** Should I come again?",
          "**Doctor:** Yes, after three days if the pain stays."
        ]
      },
      {
        n: 4, type: "activity",
        figure: { src: "images/balanced-diet.png", alt: "A plate of fruits, vegetables, grains and dairy" },
        question: "**Problem 4:** Fatigue<br>Solution: Ensure adequate sleep and a balanced diet.<br>Additional Advice: Take short walks to increase energy levels.",
        answer: [
          "*(Sample role play.)*",
          "**Doctor:** Hello! Tell me what is troubling you.",
          "**Patient:** I feel tired all the time, even in the morning.",
          "**Doctor:** How many hours do you sleep, and what do you usually eat?",
          "**Patient:** About five hours, and mostly snacks.",
          "**Doctor:** Please sleep at least eight hours and eat a balanced diet. Take short walks to increase your energy.",
          "**Patient:** Thank you, doctor. When is my next appointment?",
          "**Doctor:** Come on Friday and we will see how you feel."
        ]
      }
    ]
  }
];
