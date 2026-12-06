export const meta = { title: "Before We Read", order: 1, tags: ["Warm-up", "Discussion"] };

export const sections = [
  {
    roman: "I",
    instruction: "Work in pairs. What qualities do you associate with a scientist? Share your answers with your classmates and teacher. Complete the word web given below.",
    items: [
      {
        n: 1, type: "table",
        question: "Qualities of a scientist",
        columns: ["Qualities of a scientist"],
        rows: [
          ["______"],
          ["______"],
          ["______"],
          ["______"],
          ["______"],
          ["______"]
        ],
        answer: [
          ["Curiosity — asking 'why' and 'how' about the world"],
          ["Persistence — never giving up after failed experiments"],
          ["Observation — noticing small details carefully"],
          ["Critical thinking — testing ideas with evidence and logic"],
          ["Patience — working steadily over long periods"],
          ["Creativity — imagining new solutions and experiments"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Some pictures of women scientists are given below. What do you know about their work? Share your answers with your classmates and teacher.",
    items: [
      {
        n: 1, type: "activity",
        figure: { src: "images/women-scientists.png", alt: "An ISRO launch vehicle with a lunar orbit trajectory alongside portraits of six Indian women scientists" },
        question: "Some pictures of women scientists are given below. What do you know about their work? Share your answers with your classmates and teacher.",
        answer: [
          "*(Class discussion — sample answer. Note: the textbook prints these six portraits unlabelled alongside the Chandrayaan launch vehicle and lunar trajectory.)*",
          "These illustrations celebrate pioneering Indian women space scientists and engineers who led major missions at ISRO and DRDO. Prominent women leaders students often discuss here include:",
          "- **Dr. Ritu Karidhal Srivastava** ('Rocket Woman of India') — Deputy Operations Director for the Mars Orbiter Mission (Mangalyaan) and Mission Director for Chandrayaan-2, with a leading role in Chandrayaan-3.",
          "- **Muthayya Vanitha** — Project Director of Chandrayaan-2, the first woman to lead an interplanetary mission at ISRO.",
          "- **Kalpana Kalahasti** — Associate Project Director of Chandrayaan-3, who played a key role in India's historic lunar south-pole landing.",
          "- **Nandini Harinath** — Rocket scientist and Deputy Operations Director for the Mars Orbiter Mission.",
          "- **Dr. Tessy Thomas** ('Missile Woman of India') — First woman scientist to head a missile project in India (Agni-IV and Agni-V).",
          "- **Anuradha T.K. / Nigar Shaji** — Senior ISRO leaders who directed India's communication satellite programmes and the Aditya-L1 solar mission respectively."
        ]
      }
    ]
  }
];
