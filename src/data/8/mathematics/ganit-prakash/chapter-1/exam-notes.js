export const meta = { title: "Exam notes", status: "draft" };

export const blocks = [
  {
    type: "keypoints",
    title: "Remember",
    items: [
      "Squares end in 0, 1, 4, 5, 6 or 9 only.",
      "$(n+1)^2 - n^2 = 2n+1$.",
      "Sum of first $n$ odd numbers $= n^2$.",
      "Perfect square: every prime factor appears an even number of times.",
      "Perfect cube: every prime factor appears a multiple of 3 times.",
      "Pythagorean triplet: $2m,\\ m^2-1,\\ m^2+1$.",
      "$1729 = 1^3 + 12^3 = 9^3 + 10^3$.",
    ],
  },
  {
    type: "terms",
    title: "Key terms",
    items: [
      { term: "Perfect square", meaning: "Square of a whole number." },
      { term: "Perfect cube", meaning: "Cube of a whole number." },
      { term: "Square root", meaning: "Number whose square is the given number." },
      { term: "Cube root", meaning: "Number whose cube is the given number." },
    ],
  },
  {
    type: "likely",
    title: "Likely questions",
    items: [
      { q: "Is 1352 a perfect square? Give a reason.", marks: 1, a: "No. Its units digit is 2, and a square never ends in 2." },
      { q: "Find $\\sqrt{1296}$ by prime factorisation.", marks: 2, a: "$1296 = 2^4 \\times 3^4$, so $\\sqrt{1296} = 2^2 \\times 3^2 = 36$." },
      { q: "Find the smallest number to multiply 108 by to get a perfect cube.", marks: 3, a: "$108 = 2^2 \\times 3^3$. The factor 2 appears twice, so multiply by $2$ to get $2^3 \\times 3^3 = 216 = 6^3$." },
      { q: "Write a Pythagorean triplet whose smallest member is 8.", marks: 2, a: "Take $2m = 8$, so $m = 4$. The triplet is $8,\\ 15,\\ 17$." },
    ],
  },
];