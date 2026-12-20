export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 176 / PDF page 38).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to an audio guide giving directions inside the City Museum to find a hidden treasure. As you listen, label the rooms 1-5 on the map using the words from the box and mark the route to the treasure.",
    items: [
      {
        n: 1,
        wordBox: ["library", "auditorium", "weapon room", "art gallery", "musical instruments hall"],
        figure: {
          alt: "City Museum floor map with Entrance, Main Hall, Science Exhibition, Closed for Renovation, and five numbered rooms 1 to 5",
          svg: `<svg viewBox="0 0 640 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="City Museum Map">
  <style>
    .wall { fill: #f8fafc; stroke: #334155; stroke-width: 2; }
    .hall { fill: #e2e8f0; stroke: #475569; stroke-width: 1.5; }
    .num { fill: #fef9c3; stroke: #ca8a04; stroke-width: 1.5; }
    .txt { font: 600 13px system-ui, sans-serif; fill: #0f172a; text-anchor: middle; }
    .sm { font: 600 11px system-ui, sans-serif; fill: #334155; text-anchor: middle; }
  </style>
  <rect x="20" y="20" width="600" height="340" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
  <text x="320" y="44" class="txt">CITY MUSEUM</text>
  <!-- Entrance & vertical corridor -->
  <rect x="135" y="160" width="50" height="165" class="hall" />
  <rect x="115" y="325" width="90" height="26" fill="#dcfce7" stroke="#15803d" stroke-width="1.5" />
  <text x="160" y="343" class="sm">ENTRANCE</text>
  <!-- Room 1 (left) & Room 2 (right) -->
  <rect x="40" y="220" width="95" height="75" class="num" />
  <text x="87" y="262" class="txt">1. ______</text>
  <rect x="185" y="220" width="95" height="75" class="num" />
  <text x="232" y="262" class="txt">2. ______</text>
  <!-- Main Hall & Science Exhibition -->
  <rect x="120" y="110" width="120" height="55" class="hall" />
  <text x="180" y="142" class="txt">MAIN HALL</text>
  <rect x="35" y="110" width="85" height="55" class="wall" />
  <text x="77" y="135" class="sm">SCIENCE</text>
  <text x="77" y="150" class="sm">EXHIBITION</text>
  <!-- Horizontal corridor right from Main Hall -->
  <rect x="240" y="165" width="220" height="40" class="hall" />
  <!-- Room 3 (right side when walking east = south side) -->
  <rect x="295" y="205" width="125" height="65" class="num" />
  <text x="357" y="242" class="txt">3. ______</text>
  <!-- Vertical corridor turning left (north) -->
  <rect x="460" y="95" width="45" height="110" class="hall" />
  <!-- Room 4 (left/west) & Room 5 (right/east) -->
  <rect x="360" y="100" width="100" height="60" class="num" />
  <text x="410" y="134" class="txt">4. ______</text>
  <rect x="505" y="100" width="100" height="60" class="num" />
  <text x="555" y="134" class="txt">5. ______</text>
  <!-- Closed for Renovation -->
  <rect x="420" y="55" width="135" height="38" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5" />
  <text x="487" y="78" class="sm">Closed for Renovation</text>
</svg>`
        },
        answerFigure: {
          alt: "Completed City Museum map showing labelled rooms 1-5 and the route from Entrance to Closed for Renovation",
          svg: `<svg viewBox="0 0 640 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Completed City Museum Map with Route">
  <style>
    .wall { fill: #f8fafc; stroke: #334155; stroke-width: 2; }
    .hall { fill: #e2e8f0; stroke: #475569; stroke-width: 1.5; }
    .ans { fill: #dcfce7; stroke: #15803d; stroke-width: 1.5; }
    .txt { font: 600 12px system-ui, sans-serif; fill: #0f172a; text-anchor: middle; }
    .sm { font: 600 11px system-ui, sans-serif; fill: #334155; text-anchor: middle; }
    .route { fill: none; stroke: #dc2626; stroke-width: 3.5; stroke-dasharray: 7 4; marker-end: url(#rah); }
  </style>
  <defs>
    <marker id="rah" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#dc2626" />
    </marker>
  </defs>
  <rect x="20" y="20" width="600" height="340" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
  <text x="320" y="44" class="txt">CITY MUSEUM — ANSWER ROUTE</text>
  <rect x="135" y="160" width="50" height="165" class="hall" />
  <rect x="115" y="325" width="90" height="26" fill="#dcfce7" stroke="#15803d" stroke-width="1.5" />
  <text x="160" y="343" class="sm">ENTRANCE</text>
  <rect x="40" y="220" width="95" height="75" class="ans" />
  <text x="87" y="260" class="txt">1. Art Gallery</text>
  <rect x="185" y="220" width="95" height="75" class="ans" />
  <text x="232" y="260" class="txt">2. Weapon Room</text>
  <rect x="120" y="110" width="120" height="55" class="hall" />
  <text x="180" y="142" class="txt">MAIN HALL</text>
  <rect x="35" y="110" width="85" height="55" class="wall" />
  <text x="77" y="135" class="sm">SCIENCE</text>
  <text x="77" y="150" class="sm">EXHIBITION</text>
  <rect x="240" y="165" width="220" height="40" class="hall" />
  <rect x="295" y="205" width="125" height="65" class="ans" />
  <text x="357" y="240" class="txt">3. Auditorium</text>
  <rect x="460" y="95" width="45" height="110" class="hall" />
  <rect x="360" y="100" width="100" height="60" class="ans" />
  <text x="410" y="126" class="sm">4. Musical</text>
  <text x="410" y="141" class="sm">Instruments Hall</text>
  <rect x="505" y="100" width="100" height="60" class="ans" />
  <text x="555" y="134" class="txt">5. Library</text>
  <rect x="420" y="55" width="135" height="38" fill="#fef08a" stroke="#b91c1c" stroke-width="2" />
  <text x="487" y="78" class="sm">Treasure (Renovation)</text>
  <path d="M160 325 L160 185 L482 185 L482 96" class="route" />
</svg>`
        },
        question: "Label rooms 1-5 on the City Museum map and describe the route to the hidden treasure.",
        parts: [
          { label: "1", type: "fill", question: "Room 1", answer: "**art gallery** (first room on the left along the main corridor)" },
          { label: "2", type: "fill", question: "Room 2", answer: "**weapon room** (right across from the art gallery)" },
          { label: "3", type: "fill", question: "Room 3", answer: "**auditorium** (on your right after turning right from the Main Hall)" },
          { label: "4", type: "fill", question: "Room 4", answer: "**musical instruments hall** (on your left after turning left at the end of the corridor)" },
          { label: "5", type: "fill", question: "Room 5", answer: "**library** (on your right after turning left at the end of the corridor)" },
          { label: "Route", type: "activity", question: "Mark the route to find the treasure.", answer: "Start at the **Entrance** -> walk straight past the **Art Gallery** (left) and **Weapon Room** (right) to the **Main Hall** -> turn **right** and walk past the **Auditorium** (right) -> turn **left** at the end of the corridor -> walk past the **Library** (right) and **Musical Instruments Hall** (left) -> reach **Closed for Renovation** at the end, where the secret treasure is hidden." }
        ]
      }
    ]
  }
];
