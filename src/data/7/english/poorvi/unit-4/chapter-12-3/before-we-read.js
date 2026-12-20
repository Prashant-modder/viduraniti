export const meta = { title: "Before We Read", order: 1, tags: ["Warm-up", "Discussion"] };

export const sections = [
  {
    roman: "I",
    instruction: "Identify the adventure activities represented by the icons given below.",
    items: [
      {
        n: 1, type: "table",
        figure: { src: "images/adventure-icons.png", alt: "Four adventure sport icons: hang-gliding, mountain biking, rock climbing, and river rafting" },
        question: "Name the four adventure activities shown in the icons.",
        columns: ["Icon", "Adventure Activity"],
        rows: [
          ["1", "______"],
          ["2", "______"],
          ["3", "______"],
          ["4", "______"]
        ],
        answer: [
          ["1", "**Hang-gliding** (or paragliding)"],
          ["2", "**Mountain biking** (or cycling)"],
          ["3", "**Rock climbing** (or mountaineering)"],
          ["4", "**River rafting**"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Discuss the following questions in pairs.",
    items: [
      { n: 1, type: "activity", question: "Which of these adventure activities would you like to try and why?", answer: "*(Personal answer — sample.)* I would like to try rock climbing because it builds strength, focus, and problem-solving skills." },
      { n: 2, type: "activity", question: "What challenges do people face while climbing a mountain?", answer: "*(Class discussion — sample.)* Extreme cold, thin air (low oxygen), steep icy slopes, avalanches, fatigue, and sudden storms." },
      { n: 3, type: "activity", question: "Have you heard of any famous Indian mountaineers?", answer: "*(Class discussion — sample.)* Yes — Tenzing Norgay, Bachendri Pal, Santosh Yadav, Arunima Sinha, and Malavath Poorna." }
    ]
  },
  {
    roman: "III",
    instruction: "Complete the word web given below with the qualities of a mountaineer.",
    items: [
      {
        n: 1, type: "table",
        figure: {
          alt: "Word web with 'Qualities of a mountaineer' at the centre and six blank boxes around it",
          svg: `<svg viewBox="0 0 600 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Qualities of a Mountaineer Word Web">
  <style>
    .ctr { fill: #fef3c7; stroke: #b45309; stroke-width: 2; rx: 18; }
    .nd { fill: #f8fafc; stroke: #475569; stroke-width: 1.5; stroke-dasharray: 4 2; rx: 10; }
    .ln { stroke: #64748b; stroke-width: 1.5; }
    .t { font: 700 13px system-ui, sans-serif; fill: #78350f; text-anchor: middle; }
    .s { font: 600 12px system-ui, sans-serif; fill: #334155; text-anchor: middle; }
  </style>
  <line x1="300" y1="130" x2="110" y2="48" class="ln" />
  <line x1="300" y1="130" x2="300" y2="38" class="ln" />
  <line x1="300" y1="130" x2="490" y2="48" class="ln" />
  <line x1="300" y1="130" x2="110" y2="212" class="ln" />
  <line x1="300" y1="130" x2="300" y2="222" class="ln" />
  <line x1="300" y1="130" x2="490" y2="212" class="ln" />
  <rect x="205" y="104" width="190" height="52" class="ctr" />
  <text x="300" y="126" class="t">Qualities of a</text>
  <text x="300" y="144" class="t">mountaineer</text>
  <rect x="40" y="26" width="140" height="40" class="nd" /><text x="110" y="51" class="s">1. ______</text>
  <rect x="230" y="16" width="140" height="40" class="nd" /><text x="300" y="41" class="s">2. ______</text>
  <rect x="420" y="26" width="140" height="40" class="nd" /><text x="490" y="51" class="s">3. ______</text>
  <rect x="40" y="194" width="140" height="40" class="nd" /><text x="110" y="219" class="s">4. ______</text>
  <rect x="230" y="204" width="140" height="40" class="nd" /><text x="300" y="229" class="s">5. ______</text>
  <rect x="420" y="194" width="140" height="40" class="nd" /><text x="490" y="219" class="s">6. ______</text>
</svg>`
        },
        question: "Write six qualities of a mountaineer.",
        columns: ["Box", "Quality"],
        rows: [
          ["1", "______"], ["2", "______"], ["3", "______"],
          ["4", "______"], ["5", "______"], ["6", "______"]
        ],
        answer: [
          ["1", "Courage"],
          ["2", "Determination"],
          ["3", "Physical endurance"],
          ["4", "Teamwork"],
          ["5", "Patience"],
          ["6", "Mental resilience"]
        ]
      }
    ]
  }
];
