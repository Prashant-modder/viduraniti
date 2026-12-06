export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Grammar"] };

export const sections = [
  {
    roman: "I",
    instruction: "Match the prefixes with their meanings and the root words to create a new word in the table given below. An example has been done for you. Then complete the paragraph by using the new words created in the table.",
    items: [
      {
        n: 1, type: "table",
        question: "Match the prefixes with their meanings and root words to create new words.",
        columns: ["1. Prefixes", "2. Meanings", "3. Root Words", "4. New Words"],
        rows: [
          ["re-", "badly, wrongly", "questionable", "______"],
          ["mal-", "beyond, outside", "activate", "______"],
          ["un-", "opposed to; against", "define", "______"],
          ["anti-", "former", "functioning", "______"],
          ["extra-", "lacking; not", "service", "Extraordinary"],
          ["ex-", "remove", "ordinary", "______"],
          ["de-", "do again", "social", "______"]
        ],
        answer: [
          ["re-", "do again", "define", "**redefine**"],
          ["mal-", "badly, wrongly", "functioning", "**malfunctioning**"],
          ["un-", "lacking; not", "questionable", "**unquestionable**"],
          ["anti-", "opposed to; against", "social", "**antisocial**"],
          ["extra-", "beyond, outside", "ordinary", "**Extraordinary**"],
          ["ex-", "former", "service", "**ex-service**"],
          ["de-", "remove", "activate", "**deactivate**"]
        ]
      },
      {
        n: 2, type: "blanks",
        question: "Now, complete the paragraph by using the new words created in the table.",
        passage: "Soldiers undergo (i) extraordinary training to prepare for their challenging duties. They learn to (ii) ______ explosives and handle (iii) ______ equipment with precision. They stand as a powerful force against (iv) ______ elements, displaying (v) ______ bravery. (vi) ______ members often share their experiences to inspire new recruits. Their service can continually (vii) ______ the essence of commitment and sacrifice.",
        answer: [
          "(i) **extraordinary** *(given)*",
          "(ii) **deactivate**",
          "(iii) **malfunctioning**",
          "(iv) **antisocial**",
          "(v) **unquestionable**",
          "(vi) **Ex-service**",
          "(vii) **redefine**"
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Find words associated with 'brave' by filling in the missing vowels in the boxes given below.",
    items: [
      {
        n: 1, type: "table",
        figure: {
          alt: "Radial diagram with BRAVE at the centre surrounded by 9 words with missing vowels",
          svg: `<svg viewBox="0 0 620 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Words associated with BRAVE">
  <style>
    .ctr { fill: #64748b; rx: 8; }
    .box { fill: #f1f5f9; stroke: #475569; stroke-width: 1.5; stroke-dasharray: 4 3; rx: 6; }
    .ln { stroke: #334155; stroke-width: 1.4; marker-end: url(#bah); }
    .ct { font: 700 15px system-ui, sans-serif; fill: #ffffff; text-anchor: middle; }
    .tx { font: 600 13px monospace; fill: #0f172a; text-anchor: middle; }
  </style>
  <defs>
    <marker id="bah" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#334155" />
    </marker>
  </defs>
  <rect x="255" y="110" width="110" height="36" class="ctr" />
  <text x="310" y="133" class="ct">BRAVE</text>
  <!-- Arrows -->
  <line x1="255" y1="115" x2="175" y2="62" class="ln" />
  <line x1="310" y1="110" x2="310" y2="52" class="ln" />
  <line x1="365" y1="115" x2="435" y2="62" class="ln" />
  <line x1="255" y1="128" x2="165" y2="128" class="ln" />
  <line x1="365" y1="122" x2="435" y2="108" class="ln" />
  <line x1="365" y1="136" x2="435" y2="152" class="ln" />
  <line x1="255" y1="142" x2="175" y2="195" class="ln" />
  <line x1="310" y1="146" x2="310" y2="205" class="ln" />
  <line x1="365" y1="144" x2="435" y2="198" class="ln" />
  <!-- Boxes -->
  <rect x="45" y="34" width="130" height="32" class="box" /><text x="110" y="55" class="tx">C _ _ R _ G _</text>
  <rect x="245" y="18" width="130" height="32" class="box" /><text x="310" y="39" class="tx">V _ L _ _ N T</text>
  <rect x="435" y="34" width="135" height="32" class="box" /><text x="502" y="55" class="tx">V _ L _ _ R</text>
  <rect x="30" y="112" width="130" height="32" class="box" /><text x="95" y="133" class="tx">H _ R _ _ C</text>
  <rect x="440" y="88" width="145" height="32" class="box" /><text x="512" y="109" class="tx">G _ L L _ N T</text>
  <rect x="440" y="138" width="145" height="32" class="box" /><text x="512" y="159" class="tx">F _ _ R L _ S S</text>
  <rect x="45" y="192" width="130" height="32" class="box" /><text x="110" y="213" class="tx">B _ L D</text>
  <rect x="245" y="208" width="130" height="32" class="box" /><text x="310" y="229" class="tx">D _ R _ N G</text>
  <rect x="430" y="192" width="160" height="32" class="box" /><text x="510" y="213" class="tx">_ N D _ _ N T _ D</text>
</svg>`
        },
        question: "Fill in the missing vowels to find the nine words associated with 'BRAVE'.",
        columns: ["Clue", "Completed Word"],
        rows: [
          ["C _ _ R _ G _", "______"],
          ["V _ L _ _ N T", "______"],
          ["V _ L _ _ R", "______"],
          ["H _ R _ _ C", "______"],
          ["G _ L L _ N T", "______"],
          ["F _ _ R L _ S S", "______"],
          ["B _ L D", "______"],
          ["D _ R _ N G", "______"],
          ["_ N D _ _ N T _ D", "______"]
        ],
        answer: [
          ["C _ _ R _ G _", "**COURAGE**"],
          ["V _ L _ _ N T", "**VALIANT**"],
          ["V _ L _ _ R", "**VALOUR**"],
          ["H _ R _ _ C", "**HEROIC**"],
          ["G _ L L _ N T", "**GALLANT**"],
          ["F _ _ R L _ S S", "**FEARLESS**"],
          ["B _ L D", "**BOLD**"],
          ["D _ R _ N G", "**DARING**"],
          ["_ N D _ _ N T _ D", "**UNDAUNTED**"]
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Fill in the blanks with the correct opposite words of 'brave' from the box to complete the following sentences.",
    items: [
      {
        n: 1,
        wordBox: ["fear", "cowardly", "timid", "afraid"],
        parts: [
          { label: "1", type: "fill", question: "Ajay's ______ refusal to stand up for his friend was disappointing to everyone.", answer: "**cowardly**" },
          { label: "2", type: "fill", question: "The ______ child hid behind his mother, too scared to meet the new teacher.", answer: "**timid**" },
          { label: "3", type: "fill", question: "Anjali's ______ of heights prevented her from climbing the tall ladder.", answer: "**fear**" },
          { label: "4", type: "fill", question: "Sushma felt ______ as she entered the dark, abandoned building alone.", answer: "**afraid**" }
        ]
      }
    ]
  },
  {
    roman: "IV",
    instruction: "Read the following sentences from the text and divide them into two parts (Part 1: Main clause, Part 2: Subordinate clause). An example has been done for you.",
    items: [
      {
        n: 1, type: "table",
        question: "Divide each sentence into Part 1 (main clause) and Part 2 (subordinate clause).",
        columns: ["Part 1", "Part 2"],
        rows: [
          ["1. I aspire to be courageous like him", "when I join the army!"],
          ["2. ______", "______"],
          ["3. ______", "______"],
          ["4. ______", "______"]
        ],
        answer: [
          ["1. I aspire to be courageous like him", "when I join the army!"],
          ["2. They exchange letters and share their feelings of gratitude for the freedom they enjoy", "because of the sacrifices made by the bravehearts of the country."],
          ["3. he continued to fight alongside his comrades.", "Though seriously wounded in this encounter,"],
          ["4. The sacrifices of the soldiers make monuments like the National War Memorial extremely important", "so that we should never forget the cost of freedom."]
        ]
      }
    ]
  },
  {
    roman: "V",
    instruction: "Combine the following pairs of sentences using suitable subordinating conjunctions given in the box below.",
    items: [
      {
        n: 1,
        wordBox: ["because", "unless", "when", "where", "though"],
        parts: [
          { label: "1", type: "short", question: "Wasi burst into tears. He heard the good news.", answer: "Wasi burst into tears **when** he heard the good news." },
          { label: "2", type: "short", question: "Himani was very nervous. She delivered a great presentation.", answer: "**Though** Himani was very nervous, she delivered a great presentation." },
          { label: "3", type: "short", question: "This is the place. I was born.", answer: "This is the place **where** I was born." },
          { label: "4", type: "short", question: "The students performed very well. They studied diligently.", answer: "The students performed very well **because** they studied diligently." },
          { label: "5", type: "short", question: "Water the plants. They will die.", answer: "The plants will die **unless** you water them. *(or: Unless you water the plants, they will die.)*" }
        ]
      }
    ]
  },
  {
    roman: "VI",
    instruction: "Complete the following sentences with suitable main clause or subordinate clause.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "Farheen was late to work because ______ .", answer: "...she missed the morning bus. *(sample)*" },
          { label: "2", type: "fill", question: "The dog started barking when ______ .", answer: "...a stranger rang the doorbell. *(sample)*" },
          { label: "3", type: "fill", question: "She completed the marathon although ______ .", answer: "...her legs were aching badly. *(sample)*" },
          { label: "4", type: "fill", question: "______ while they were hiking in the mountains.", answer: "It suddenly began to snow... *(sample)*" },
          { label: "5", type: "fill", question: "Abhishek received a promotion after ______ .", answer: "...he successfully led the new project. *(sample)*" },
          { label: "6", type: "fill", question: "______ before the deadline approached.", answer: "We submitted our science models... *(sample)*" },
          { label: "7", type: "fill", question: "We waited in the car until ______ .", answer: "...the heavy rain stopped. *(sample)*" },
          { label: "8", type: "fill", question: "______ as the waves rushed to the shore.", answer: "The children laughed and jumped back... *(sample)*" }
        ]
      }
    ]
  }
];
