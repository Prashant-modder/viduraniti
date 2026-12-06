export const meta = { title: "Let Us Explore", order: 8, tags: ["Solutions", "Project", "Adventure Sports"] };

export const sections = [
  {
    roman: "I",
    instruction: "Complete the table below with information about adventure sports in India (Area, Preferred Time of the Year, and Equipment Required).",
    items: [
      {
        n: 1, type: "table",
        figure: { src: "images/scuba-diver.png", alt: "A scuba diver exploring underwater coral reefs" },
        question: "Fill in the adventure sports table.",
        columns: ["Adventure Sport", "Area in India", "Preferred Time of the Year", "Equipment Required"],
        rows: [
          ["Snow skiing", "______", "______", "______"],
          ["Trekking", "______", "______", "______"],
          ["Camping", "______", "______", "______"],
          ["River rafting", "______", "______", "______"],
          ["Scuba diving", "______", "______", "______"]
        ],
        answer: [
          ["Snow skiing", "Gulmarg (J&K), Auli (Uttarakhand), Solang Valley (HP)", "December to March", "Skis, ski poles, boots, helmet, goggles, thermal wear"],
          ["Trekking", "Uttarakhand, Himachal Pradesh, Ladakh, Western Ghats", "March to June; September to November", "Trekking shoes, backpack, trekking pole, map/compass, first-aid kit"],
          ["Camping", "Rishikesh, Coorg, Spiti Valley, Jaisalmer", "October to March (plains); April to June (hills)", "Tent, sleeping bag, torch, mat, reusable water bottle"],
          ["River rafting", "Rishikesh (Ganga), Zanskar (Ladakh), Teesta (Sikkim)", "September to November; March to May", "Inflatable raft, paddles, life jacket, helmet, wet suit"],
          ["Scuba diving", "Andaman & Nicobar Islands, Lakshadweep, Goa, Pondicherry", "October to May", "Diving mask, oxygen cylinder, wetsuit, fins, buoyancy vest"]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Prepare an information booklet with fact sheets on five famous Indian mountaineers. Include: (1) Name, (2) Birthplace, (3) Notable peaks climbed, (4) Year of major achievement, (5) Awards won, and (6) One inspiring quote or fact.",
    items: [
      {
        n: 1, type: "activity",
        question: "Prepare a fact sheet outline for five Indian mountaineers.",
        answer: [
          "*(Project guide — five mountaineers to feature.)*",
          "1. **Tenzing Norgay** — First (with Edmund Hillary) to summit Mount Everest (1953); Padma Bhushan.",
          "2. **Bachendri Pal** — Born in Nakuri, Uttarakhand; first Indian woman to summit Mount Everest (1984); Padma Bhushan.",
          "3. **Santosh Yadav** — Born in Haryana; first woman in the world to climb Mount Everest twice (1992, 1993); Padma Shri.",
          "4. **Arunima Sinha** — Born in Ambedkar Nagar, UP; first female amputee to summit Mount Everest (2013); Padma Shri.",
          "5. **Malavath Poorna** — Born in Telangana; youngest girl to summit Mount Everest (2014, aged 13)."
        ]
      }
    ]
  }
];
