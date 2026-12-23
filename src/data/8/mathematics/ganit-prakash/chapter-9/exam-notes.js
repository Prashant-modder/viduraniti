export const meta = { title: "Exam notes", status: "draft" };

export const blocks = [
  {
    type: "keypoints",
    title: "Remember",
    items: [
      "The hypotenuse is opposite the right angle and is the longest side.",
      "$a^2 + b^2 = c^2$ for a right triangle, where $c$ is the hypotenuse.",
      "Converse: if $a^2 + b^2 = c^2$, the triangle is right-angled.",
      "To test a triangle, square the longest side first.",
      "Baudhayana stated the rule in the Sulba Sutras, over 2500 years ago.",
    ],
  },
  {
    type: "formulas",
    title: "Formulas",
    items: [
      { name: "Theorem", formula: "a^2 + b^2 = c^2" },
      { name: "Hypotenuse", formula: "c = \\sqrt{a^2 + b^2}", when: "Both legs known." },
      { name: "A leg", formula: "a = \\sqrt{c^2 - b^2}", when: "Hypotenuse and one leg known." },
      { name: "Rectangle diagonal", formula: "d = \\sqrt{l^2 + b^2}" },
    ],
  },
  {
    type: "steps",
    title: "Method for a missing side",
    items: [
      "Draw the triangle and mark the right angle.",
      "Name the hypotenuse $c$.",
      "Write $a^2 + b^2 = c^2$ with the known values.",
      "Solve for the unknown square, then take the square root.",
      "Write the unit.",
    ],
  },
  {
    type: "terms",
    title: "Key terms",
    items: [
      { term: "Hypotenuse", meaning: "Side opposite the right angle." },
      { term: "Legs", meaning: "The two sides that meet at the right angle." },
      { term: "Pythagorean triplet", meaning: "Three whole numbers $a, b, c$ with $a^2 + b^2 = c^2$." },
      { term: "Converse", meaning: "The statement turned around." },
    ],
  },
  {
    type: "likely",
    title: "Likely questions",
    items: [
      { q: "The legs of a right triangle are 6 cm and 8 cm. Find the hypotenuse.", marks: 2, a: "$c^2 = 36 + 64 = 100$, so $c = 10$ cm." },
      { q: "Is a triangle with sides 8, 15 and 17 right-angled?", marks: 2, a: "$8^2 + 15^2 = 64 + 225 = 289 = 17^2$. Yes, the right angle is opposite the side 17." },
      { q: "A ladder 25 m long reaches a window 24 m high. How far is its foot from the wall?", marks: 3, a: "Distance$^2 = 25^2 - 24^2 = 625 - 576 = 49$. Distance $= 7$ m." },
      { q: "Prove $a^2 + b^2 = c^2$ using four right triangles in a square of side $a + b$.", marks: 4, a: "Area of the big square $= (a+b)^2 = a^2 + 2ab + b^2$. It also equals $4 \\times \\tfrac{1}{2}ab + c^2 = 2ab + c^2$. Equate and cancel $2ab$ to get $a^2 + b^2 = c^2$." },
    ],
  },
];