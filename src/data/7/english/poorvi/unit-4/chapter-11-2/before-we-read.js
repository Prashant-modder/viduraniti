export const meta = { title: "Before We Read", order: 1, tags: ["Warm-up", "Discussion"] };

export const sections = [
  {
    roman: "I",
    instruction: "Complete the word web given below with words related to travel.",
    items: [
      {
        n: 1, type: "table",
        figure: {
          alt: "Word web on Travel with six categories: Modes of Transport (bus), Reasons for Travel (work), Adventure Activities (exploring), Challenges (bad weather), Destinations (riverside), Feelings (joy)",
          svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Travel Word Web">
  <style>
    .ctr { fill: #dbeafe; stroke: #1d4ed8; stroke-width: 2; rx: 22; }
    .nd { fill: #f8fafc; stroke: #475569; stroke-width: 1.5; rx: 10; }
    .ln { stroke: #64748b; stroke-width: 1.5; }
    .t { font: 700 15px system-ui, sans-serif; fill: #1e3a8a; text-anchor: middle; }
    .h { font: 600 12px system-ui, sans-serif; fill: #0f172a; text-anchor: middle; }
    .s { font: 500 11px system-ui, sans-serif; fill: #475569; text-anchor: middle; }
  </style>
  <line x1="320" y1="150" x2="120" y2="55" class="ln" />
  <line x1="320" y1="150" x2="320" y2="42" class="ln" />
  <line x1="320" y1="150" x2="520" y2="55" class="ln" />
  <line x1="320" y1="150" x2="120" y2="245" class="ln" />
  <line x1="320" y1="150" x2="320" y2="258" class="ln" />
  <line x1="320" y1="150" x2="520" y2="245" class="ln" />
  <rect x="260" y="128" width="120" height="44" class="ctr" />
  <text x="320" y="155" class="t">TRAVEL</text>
  <rect x="30" y="25" width="180" height="54" class="nd" />
  <text x="120" y="47" class="h">Modes of Transport</text>
  <text x="120" y="66" class="s">bus, ______, ______</text>
  <rect x="230" y="15" width="180" height="54" class="nd" />
  <text x="320" y="37" class="h">Reasons for Travel</text>
  <text x="320" y="56" class="s">work, ______, ______</text>
  <rect x="430" y="25" width="180" height="54" class="nd" />
  <text x="520" y="47" class="h">Adventure Activities</text>
  <text x="520" y="66" class="s">exploring, ______, ______</text>
  <rect x="30" y="218" width="180" height="54" class="nd" />
  <text x="120" y="240" class="h">Challenges</text>
  <text x="120" y="259" class="s">bad weather, ______, ______</text>
  <rect x="230" y="228" width="180" height="54" class="nd" />
  <text x="320" y="250" class="h">Destinations</text>
  <text x="320" y="269" class="s">riverside, ______, ______</text>
  <rect x="430" y="218" width="180" height="54" class="nd" />
  <text x="520" y="240" class="h">Feelings</text>
  <text x="520" y="259" class="s">joy, ______, ______</text>
</svg>`
        },
        question: "Add words to each branch of the Travel word web.",
        columns: ["Category", "Words"],
        rows: [
          ["Modes of Transport", "bus, ______"],
          ["Reasons for Travel", "work, ______"],
          ["Adventure Activities", "exploring, ______"],
          ["Challenges", "bad weather, ______"],
          ["Destinations", "riverside, ______"],
          ["Feelings", "joy, ______"]
        ],
        answer: [
          ["Modes of Transport", "bus, train, aeroplane, ship, bicycle, car"],
          ["Reasons for Travel", "work, holiday, education, visiting family, pilgrimage"],
          ["Adventure Activities", "exploring, trekking, rafting, camping, rock climbing"],
          ["Challenges", "bad weather, delays, lost luggage, fatigue, language barrier"],
          ["Destinations", "riverside, mountains, beach, desert, historical city"],
          ["Feelings", "joy, excitement, curiosity, wonder, relaxation"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Imagine you are going on a trip to an adventure camp with your classmates. Answer the following questions.",
    items: [
      { n: 1, type: "activity", question: "Where would you like to go?", answer: "*(Personal answer — sample.)* I would like to go to Rishikesh or Manali in the Himalayan foothills." },
      { n: 2, type: "activity", question: "How would you prefer to travel — by train, bus, or aeroplane? Why?", answer: "*(Personal answer — sample.)* I would prefer to travel by train because we can sit together with friends, play games, share snacks, and enjoy the changing scenery." },
      { n: 3, type: "activity", question: "What five essential things would you pack?", answer: "*(Personal answer — sample.)* Sturdy shoes, a torch, a reusable water bottle, a warm jacket, and a small first-aid kit." },
      { n: 4, type: "activity", question: "What activities would you look forward to?", answer: "*(Personal answer — sample.)* Nature trekking, pitching tents, campfire storytelling, and stargazing." },
      { n: 5, type: "activity", question: "What safety rules should everyone follow at an adventure camp?", answer: "*(Personal answer — sample.)* Stay with the group, listen to instructors, wear proper safety gear, and never litter in nature." }
    ]
  },
  {
    roman: "III",
    instruction: "Work in pairs. Discuss the reasons why people enjoy travelling by train.",
    items: [
      {
        n: 1, type: "activity",
        question: "Why do people enjoy travelling by train?",
        answer: [
          "*(Class discussion — sample points.)*",
          "- Trains offer scenic views of fields, rivers, hills, and tunnels.",
          "- Passengers can walk around, stretch their legs, and chat comfortably.",
          "- It is affordable, eco-friendly, and gives a sense of romance and adventure."
        ]
      }
    ]
  }
];
