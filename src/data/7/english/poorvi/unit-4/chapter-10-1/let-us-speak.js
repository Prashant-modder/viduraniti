export const meta = { title: "Let Us Speak", order: 6, tags: ["Solutions", "Speaking"] };

export const sections = [
  {
    roman: "I",
    instruction: "Work in pairs. Role-play a conversation between Anju (a tourist) and a tour manager. Anju is at the Railway Station and wants directions to reach the Trekking Site. Use the map and the direction phrases given in the box, and mark the route on the map.",
    items: [
      {
        n: 1, type: "activity",
        wordBox: [
          "Go straight along...",
          "Turn left / Turn right at...",
          "Walk past...",
          "Cross the...",
          "It is right opposite / next to...",
          "Continue until you reach..."
        ],
        figure: {
          alt: "Town map showing Railway Station, Bus Stand, Market, Park, Hospital, Bridge, Museum, and Trekking Site",
          svg: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map from Railway Station to Trekking Site">
  <style>
    .rd { stroke: #cbd5e1; stroke-width: 18; stroke-linecap: round; fill: none; }
    .cl { stroke: #94a3b8; stroke-width: 1.5; stroke-dasharray: 6 5; fill: none; }
    .plc { fill: #f1f5f9; stroke: #334155; stroke-width: 1.5; rx: 6; }
    .hi { fill: #dcfce7; stroke: #15803d; stroke-width: 2; rx: 6; }
    .txt { font: 600 12px system-ui, sans-serif; fill: #0f172a; text-anchor: middle; }
  </style>
  <rect x="10" y="10" width="620" height="320" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
  <!-- Roads -->
  <path d="M90 270 L90 120 L530 120 L530 70" class="rd" />
  <path d="M90 200 L360 200 L360 120" class="rd" />
  <path d="M360 200 L530 200 L530 270" class="rd" />
  <path d="M90 270 L90 120 L530 120 L530 70" class="cl" />
  <path d="M90 200 L360 200 L360 120" class="cl" />
  <path d="M360 200 L530 200 L530 270" class="cl" />
  <!-- Landmarks -->
  <rect x="30" y="275" width="120" height="36" class="hi" />
  <text x="90" y="297" class="txt">Railway Station</text>
  <rect x="140" y="148" width="95" height="34" class="plc" />
  <text x="187" y="169" class="txt">Market</text>
  <rect x="140" y="68" width="95" height="34" class="plc" />
  <text x="187" y="89" class="txt">City Park</text>
  <rect x="285" y="68" width="100" height="34" class="plc" />
  <text x="335" y="89" class="txt">Hospital</text>
  <rect x="415" y="145" width="85" height="34" class="plc" />
  <text x="457" y="166" class="txt">Bridge</text>
  <rect x="470" y="270" width="115" height="34" class="plc" />
  <text x="527" y="291" class="txt">Museum</text>
  <rect x="465" y="28" width="130" height="38" class="hi" />
  <text x="530" y="51" class="txt">Trekking Site</text>
</svg>`
        },
        answerFigure: {
          alt: "Town map with marked route from Railway Station past City Park and Hospital to Trekking Site",
          svg: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Marked route to Trekking Site">
  <style>
    .rd { stroke: #cbd5e1; stroke-width: 18; stroke-linecap: round; fill: none; }
    .plc { fill: #f1f5f9; stroke: #334155; stroke-width: 1.5; rx: 6; }
    .hi { fill: #dcfce7; stroke: #15803d; stroke-width: 2; rx: 6; }
    .txt { font: 600 12px system-ui, sans-serif; fill: #0f172a; text-anchor: middle; }
    .rt { fill: none; stroke: #2563eb; stroke-width: 4; stroke-dasharray: 8 4; marker-end: url(#tah); }
  </style>
  <defs>
    <marker id="tah" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#2563eb" />
    </marker>
  </defs>
  <rect x="10" y="10" width="620" height="320" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
  <path d="M90 270 L90 120 L530 120 L530 70" class="rd" />
  <path d="M90 200 L360 200 L360 120" class="rd" />
  <path d="M360 200 L530 200 L530 270" class="rd" />
  <rect x="30" y="275" width="120" height="36" class="hi" />
  <text x="90" y="297" class="txt">Railway Station</text>
  <rect x="140" y="148" width="95" height="34" class="plc" />
  <text x="187" y="169" class="txt">Market</text>
  <rect x="140" y="68" width="95" height="34" class="plc" />
  <text x="187" y="89" class="txt">City Park</text>
  <rect x="285" y="68" width="100" height="34" class="plc" />
  <text x="335" y="89" class="txt">Hospital</text>
  <rect x="415" y="145" width="85" height="34" class="plc" />
  <text x="457" y="166" class="txt">Bridge</text>
  <rect x="470" y="270" width="115" height="34" class="plc" />
  <text x="527" y="291" class="txt">Museum</text>
  <rect x="465" y="28" width="130" height="38" class="hi" />
  <text x="530" y="51" class="txt">Trekking Site</text>
  <path d="M90 270 L90 120 L530 120 L530 72" class="rt" />
</svg>`
        },
        question: "Role-play giving directions from the Railway Station to the Trekking Site.",
        answer: [
          "*(Pair role-play — sample dialogue.)*",
          "**Anju:** Excuse me, I am at the Railway Station. Could you tell me how to reach the Trekking Site?",
          "**Tour Manager:** Certainly! Go straight along the main road from the Railway Station until you reach the junction near the City Park. Turn right there and walk past the City Park and the Hospital on your left. Continue straight along that road past the Bridge until you reach the corner. Then turn left, and you will see the Trekking Site straight ahead.",
          "**Anju:** Thank you so much! That is very clear."
        ]
      }
    ]
  }
];
