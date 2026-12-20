export const meta = { title: "Let Us Write", order: 7, tags: ["Solutions", "Writing", "Formal Letter"] };

export const sections = [
  {
    roman: "I",
    instruction: "Study the format of a formal letter given below. Label the ten components using the words from the box.",
    items: [
      {
        n: 1, type: "table",
        wordBox: [
          "Sender's address", "Date", "Receiver's designation and address", "Subject",
          "Salutation", "Opening / Purpose", "Body / Details", "Closing line",
          "Complimentary close", "Sender's name and signature"
        ],
        figure: {
          alt: "Annotated formal letter diagram with arrows pointing to 10 components from Sender's address to Signature",
          svg: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Formal Letter Components Diagram">
  <style>
    .pg { fill: #ffffff; stroke: #64748b; stroke-width: 1.5; rx: 6; }
    .ln { fill: #e2e8f0; rx: 3; }
    .arr { stroke: #2563eb; stroke-width: 1.5; marker-end: url(#fah); }
    .lbl { font: 600 11.5px system-ui, sans-serif; fill: #0f172a; }
    .sm { font: 500 10.5px system-ui, sans-serif; fill: #334155; }
  </style>
  <defs>
    <marker id="fah" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#2563eb" />
    </marker>
  </defs>
  <rect x="20" y="15" width="320" height="310" class="pg" />
  <text x="34" y="36" class="sm">24, Shanti Nagar, Dehradun</text>
  <text x="34" y="56" class="sm">15 October 20XX</text>
  <text x="34" y="78" class="sm">The Principal, Vidya Public School</text>
  <text x="34" y="102" class="sm">Subject: Request for an educational excursion</text>
  <text x="34" y="124" class="sm">Respected Ma'am,</text>
  <rect x="34" y="136" width="280" height="16" class="ln" />
  <rect x="34" y="160" width="280" height="44" class="ln" />
  <rect x="34" y="212" width="250" height="16" class="ln" />
  <text x="34" y="252" class="sm">Yours obediently,</text>
  <text x="34" y="280" class="sm">Aarav Sharma (Class VII-A)</text>
  <!-- Arrows & numbered labels -->
  <line x1="340" y1="32" x2="405" y2="32" class="arr" /><text x="412" y="36" class="lbl">1. ______</text>
  <line x1="340" y1="52" x2="405" y2="52" class="arr" /><text x="412" y="56" class="lbl">2. ______</text>
  <line x1="340" y1="74" x2="405" y2="74" class="arr" /><text x="412" y="78" class="lbl">3. ______</text>
  <line x1="340" y1="98" x2="405" y2="98" class="arr" /><text x="412" y="102" class="lbl">4. ______</text>
  <line x1="340" y1="120" x2="405" y2="120" class="arr" /><text x="412" y="124" class="lbl">5. ______</text>
  <line x1="340" y1="144" x2="405" y2="144" class="arr" /><text x="412" y="148" class="lbl">6. ______</text>
  <line x1="340" y1="182" x2="405" y2="182" class="arr" /><text x="412" y="186" class="lbl">7. ______</text>
  <line x1="340" y1="220" x2="405" y2="220" class="arr" /><text x="412" y="224" class="lbl">8. ______</text>
  <line x1="340" y1="248" x2="405" y2="248" class="arr" /><text x="412" y="252" class="lbl">9. ______</text>
  <line x1="340" y1="276" x2="405" y2="276" class="arr" /><text x="412" y="280" class="lbl">10. ______</text>
</svg>`
        },
        question: "Write the matching formal letter component for each numbered arrow (1-10).",
        columns: ["Arrow", "Component of Formal Letter"],
        rows: [
          ["1", "______"], ["2", "______"], ["3", "______"], ["4", "______"], ["5", "______"],
          ["6", "______"], ["7", "______"], ["8", "______"], ["9", "______"], ["10", "______"]
        ],
        answer: [
          ["1", "**Sender's address**"],
          ["2", "**Date**"],
          ["3", "**Receiver's designation and address**"],
          ["4", "**Subject**"],
          ["5", "**Salutation**"],
          ["6", "**Opening / Purpose**"],
          ["7", "**Body / Details**"],
          ["8", "**Closing line**"],
          ["9", "**Complimentary close**"],
          ["10", "**Sender's name and signature**"]
        ]
      },
      {
        n: 2, type: "activity",
        question: "Write a formal letter to the Principal of your school requesting permission to organise a one-day excursion to a nearby hill station or nature park for Class VII.",
        answer: [
          "*(Sample formal letter.)*",
          "Class VII-B  ",
          "Kendriya Vidyalaya  ",
          "Dehradun  ",
          "",
          "18 October 20XX",
          "",
          "The Principal  ",
          "Kendriya Vidyalaya  ",
          "Dehradun",
          "",
          "**Subject:** Request for a one-day educational excursion to Mussoorie Nature Park",
          "",
          "Respected Ma'am,",
          "",
          "On behalf of the students of Class VII, I humbly request your permission to organise a one-day educational excursion to the Mussoorie Nature Park next Saturday.",
          "",
          "We have recently studied a unit on travel, nature, and mountaineering, and visiting the park will help us observe Himalayan flora, learn basic trail discipline, and build teamwork outdoors. Our class teacher and Physical Education teacher have kindly agreed to accompany us, and we assure you that all students will follow every safety guideline.",
          "",
          "We would be deeply grateful if you could grant approval for this trip.",
          "",
          "Yours obediently,  ",
          "Rohan Verma  ",
          "Monitor, Class VII-B"
        ]
      }
    ]
  }
];
