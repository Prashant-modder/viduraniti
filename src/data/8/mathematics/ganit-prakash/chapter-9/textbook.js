import { pythagorasSquares, rightTriangle, polygon } from "@/lib/mathsvg";

export const meta = { title: "The Baudhayana-Pythagoras Theorem", status: "draft", tags: ["Geometry", "Right triangles", "Ganita Prakash Part 2"] };

export const intro =
  "In a right triangle, the three sides are linked by a simple rule. It was known in India more than 2500 years ago, and it lets you find a length without measuring it.";

export const parts = [
  {
    heading: "Parts of a right triangle",
    explain: "A right triangle has one angle of $90^\\circ$. The side opposite that angle is the **hypotenuse**, and it is the longest side. The other two sides are the **legs**.",
    glossary: [
      { word: "Hypotenuse", meaning: "The side opposite the right angle." },
      { word: "Legs", meaning: "The two sides that meet at the right angle." },
    ],
    blocks: [{ type: "definition", term: "Right triangle", text: "A triangle with one angle equal to $90^\\circ$." }],
  },
  {
    heading: "The theorem",
    explain: "Draw a square on each side of a right triangle. The two smaller squares together cover exactly as much area as the big square on the hypotenuse.",
    figure: { svg: pythagorasSquares({ a: 3, b: 4 }), alt: "A right triangle with squares of area 9, 16 and 25 drawn on its three sides", caption: "9 + 16 = 25." },
    blocks: [
      {
        type: "theorem",
        title: "Baudhayana-Pythagoras",
        text: "In a right triangle with legs $a$, $b$ and hypotenuse $c$:\n\n$$a^2 + b^2 = c^2$$",
        proof: [
          "Take four copies of the triangle. Place them inside a big square of side $a + b$ so that the four hypotenuses form a tilted square in the middle. That middle shape is a square, because the two acute angles of a right triangle add up to $90^\\circ$.",
          "The big square has area $(a+b)^2 = a^2 + 2ab + b^2$.",
          "It is also four triangles plus the middle square: $4 \\times \\tfrac{1}{2}ab + c^2 = 2ab + c^2$.",
          "So $a^2 + 2ab + b^2 = 2ab + c^2$. Take away $2ab$ from both sides: $a^2 + b^2 = c^2$.",
        ],
      },
      { type: "formula", title: "Find a side", formula: "c = \\sqrt{a^2 + b^2}, \\qquad a = \\sqrt{c^2 - b^2}", when: "Use when two sides of a right triangle are known." },
    ],
  },
  {
    heading: "Baudhayana and the Sulba Sutras",
    explain: [
      "The Sulba Sutras are old Indian texts on measuring and building altars. The sage **Baudhayana** stated this rule in them, more than 2500 years ago. The Greek thinker Pythagoras came later, so the theorem carries both names in this book.",
      "Builders used it to make exact right angles with ropes. A rope with knots at the right places, laid out as a 3-4-5 triangle, gives a perfect corner.",
    ].join("\n\n"),
  },
  {
    heading: "Using the theorem",
    explain: "Follow the same steps each time: draw the triangle, name the hypotenuse, write the equation, then solve.",
    blocks: [
      {
        type: "example",
        problem: "A 13 m ladder leans on a wall. Its foot is 5 m from the wall. How high up the wall does it reach?",
        figure: { svg: rightTriangle({ a: 5, b: 12, c: 13, unit: " m" }), alt: "A right triangle with sides 5 m, 12 m and 13 m", caption: "The ladder is the hypotenuse." },
        steps: [
          "The ladder is the hypotenuse, so $c = 13$. One leg is $5$.",
          "Height$^2 = 13^2 - 5^2 = 169 - 25 = 144$.",
          "Height $= \\sqrt{144} = 12$.",
        ],
        answer: "12 m",
      },
      {
        type: "example",
        problem: "A rectangle is 12 cm long and 9 cm wide. Find its diagonal.",
        figure: { svg: polygon({ pts: [[0, 0, "A"], [1, 0, "B"], [1, 0.75, "C"], [0, 0.75, "D"]], diagonals: [[0, 2]], right: [1] }), alt: "Rectangle ABCD with diagonal AC", caption: "The diagonal AC cuts the rectangle into two right triangles." },
        steps: [
          "Triangle $ABC$ has a right angle at $B$, with $AB = 12$ and $BC = 9$.",
          "$AC^2 = 12^2 + 9^2 = 144 + 81 = 225$.",
          "$AC = \\sqrt{225} = 15$.",
        ],
        answer: "15 cm",
      },
    ],
  },
  {
    heading: "The converse",
    explain: "The rule also works backwards. If the sides of a triangle satisfy $a^2 + b^2 = c^2$, the triangle has a right angle opposite the side $c$.",
    blocks: [
      { type: "theorem", title: "Converse", text: "If the sides $a$, $b$, $c$ of a triangle satisfy $a^2 + b^2 = c^2$, then the angle opposite $c$ is a right angle." },
      {
        type: "example",
        problem: "Is a triangle with sides 7, 24 and 25 a right triangle?",
        steps: ["The longest side is 25, so test $7^2 + 24^2$.", "$49 + 576 = 625$.", "$25^2 = 625$, so the two sides match."],
        answer: "Yes, the right angle is opposite the side 25.",
      },
      {
        type: "table",
        caption: "Some Pythagorean triplets",
        columns: ["$a$", "$b$", "$c$", "Check"],
        rows: [
          ["3", "4", "5", "$9 + 16 = 25$"],
          ["5", "12", "13", "$25 + 144 = 169$"],
          ["8", "15", "17", "$64 + 225 = 289$"],
          ["7", "24", "25", "$49 + 576 = 625$"],
        ],
      },
    ],
  },
  {
    heading: "Try these",
    blocks: [
      { type: "try", text: "The sides of a triangle are 9, 12 and 16. Is it a right triangle?", hint: "Square the longest side and compare it with the sum of the other two squares." },
      { type: "try", text: "A 10 m pole is held by a wire from its top to a point 6 m from its foot. How long is the wire?", hint: "The wire is the hypotenuse of a right triangle with legs 10 and 6." },
    ],
  },
];