export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook pages 250-251).
// Loose textbook prompt: the instruction asks for "four true statements", but strictly only (1), (5), and (6) match the transcript cleanly — (2) and (3) are clearly false, and (4) is a loose fit because the father also learns new facts and contributes the USB port fact himself. Flagged clearly below for teacher verification.

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to a conversation between a father and daughter about lesser-known Indian inventions. As you listen, mark the four true statements from (1)–(6) given below. (Transcript for teacher on page 250)",
    items: [
      {
        n: 1, type: "table",
        figure: { src: "images/father-daughter-inventions.png", alt: "Daughter talking with her father about Indian inventions" },
        question: "Identify which statements are True and which are False.",
        columns: ["Statement", "True / False"],
        rows: [
          ["1. The father is surprised by the fact that India was involved in the invention of radio broadcasting and fibre optics.", "______"],
          ["2. The daughter appears indifferent when learning the origins of the USB port.", "______"],
          ["3. The father shows little interest in the information about the origin of snakes and ladders.", "______"],
          ["4. The father was simply confirming all the facts shared by the daughter.", "______"],
          ["5. The daughter expresses pride and admiration for India's role in global inventions.", "______"],
          ["6. The daughter is excited as she shares new discoveries about India's contributions with her father.", "______"]
        ],
        answer: [
          ["1. The father is surprised by the fact that India was involved in the invention of radio broadcasting and fibre optics.", "**True** — He exclaims 'Wow, I didn't know that! That's incredible' about J. C. Bose and marvels at India's role in everyday fibre optics."],
          ["2. The daughter appears indifferent when learning the origins of the USB port.", "**False** — She responds enthusiastically: 'That's amazing. USB is such a basic part of life now.'"],
          ["3. The father shows little interest in the information about the origin of snakes and ladders.", "**False** — He actively asks about fun inventions and appreciates that the simple game had 'deep roots'."],
          ["4. The father was simply confirming all the facts shared by the daughter.", "**Disputed / Check with teacher** — Strictly **False** (he learned about radio broadcasting and Snakes and Ladders from her and added the USB port fact himself). However, since (2) and (3) are definitely false and the question asks for four true statements, (1), (4), (5), and (6) are the closest four."],
          ["5. The daughter expresses pride and admiration for India's role in global inventions.", "**True** — She highlights Indian pioneers like Jagadish Chandra Bose and Narinder Kapany with clear admiration."],
          ["6. The daughter is excited as she shares new discoveries about India's contributions with her father.", "**True** — Her lively tone ('Well, did you know...', 'And guess what?', 'Yes indeed! You'll love this one') shows genuine excitement."]
        ]
      }
    ]
  }
];
