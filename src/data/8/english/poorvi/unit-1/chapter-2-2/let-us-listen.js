export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening", "Rock Garden"] };

// Answers are based on the teacher's transcript (textbook page 47): the Rock Garden of Chandigarh.

export const sections = [
  {
    roman: "I",
    instruction: `You will listen to a presentation about the wonderful Rock Garden of Chandigarh. As you listen, answer the following questions using one to three exact words from the presentation. (Transcript for teacher on page 47)`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "short", figure: { src: "images/rock-garden-stamp.png", alt: "An Indian postage stamp of the Rock Garden, Chandigarh, showing three tall figures made of colourful pieces", caption: "The Rock Garden on an Indian postage stamp" }, question: `Where was Nek Chand's Rock Garden featured?`, answer: "**On an Indian postage stamp** (in 1983)." },
          { label: "2", type: "short", question: `What kind of sculptures does the Rock Garden have?`, answer: "**Colourful** sculptures." },
          { label: "3", type: "short", question: `How is the Rock Garden divided?`, answer: "Into **three distinct phases**." },
          { label: "4", type: "short", question: `Name any one thing that has been transformed into a piece of art in the Rock Garden.`, answer: "Any one of: **terracotta pots**, **light fixtures**, **broken toilet pots**." },
          { label: "5", type: "short", question: `Approximately, how many statues border the Rock Garden?`, answer: "**5,000** (around 5,000 statues)." }
        ]
      }
    ]
  }
];
