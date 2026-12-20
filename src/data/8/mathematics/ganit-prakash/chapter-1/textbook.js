import { dotSquare, cube } from "@/lib/mathsvg";
export const meta = { title: "A Square and A Cube", status: "draft", tags: ["Numbers", "Squares", "Cubes"] };

export const intro =
  "Squares and cubes are numbers you get by multiplying a number by itself. Here you will spot patterns in them, find square roots and cube roots, and meet the famous number 1729.";

export const parts = [
  {
    heading: "Square numbers",
    figure: { svg: dotSquare(5), alt: "Twenty-five dots arranged in a 5 by 5 square", caption: "5 × 5 dots make the square number 25." },
    explain: [
      "A **square number** is what you get when a whole number is multiplied by itself: $n^2 = n \\times n$. So $1, 4, 9, 16, 25, \\dots$ are square numbers. They are also called **perfect squares**.",
      "Draw $n^2$ dots and they fill an $n \\times n$ grid. That picture explains the name.",
      "**Patterns to notice**",
      "- The units digit of a square is always $0, 1, 4, 5, 6$ or $9$. It is never $2, 3, 7$ or $8$.",
      "- The square of an even number is even. The square of an odd number is odd.",
      "- $(n+1)^2 - n^2 = 2n + 1$. So the gap between neighbouring squares grows by 2 each time.",
      "- Between $n^2$ and $(n+1)^2$ there are exactly $2n$ non-square numbers.",
      "- The sum of the first $n$ odd numbers is $n^2$. For example, $1 + 3 + 5 + 7 = 16 = 4^2$.",
    ].join("\n"),
    glossary: [{ word: "Perfect square", meaning: "A number that is the square of a whole number." }],
  },
  {
    heading: "Square roots",
    explain: [
      "Finding a **square root** undoes squaring. Since $7^2 = 49$, we write $\\sqrt{49} = 7$.",
      "**Prime factorisation method.** Break the number into prime factors and pair equal factors. Take one factor from each pair.",
      "$$\\sqrt{144} = \\sqrt{2^4 \\times 3^2} = 2^2 \\times 3 = 12$$",
      "A number is a perfect square only if every prime factor appears an even number of times.",
      "**Estimating.** To estimate $\\sqrt{50}$, note $7^2 = 49$ and $8^2 = 64$. So $\\sqrt{50}$ is just above 7.",
      "**Pythagorean triplets.** Three numbers $a, b, c$ with $a^2 + b^2 = c^2$. For any $m > 1$, the numbers $2m,\\ m^2 - 1,\\ m^2 + 1$ form a triplet. With $m = 2$ you get $4, 3, 5$.",
    ].join("\n\n"),
    glossary: [{ word: "Square root", meaning: "A number which, multiplied by itself, gives the given number." }],
  },
  {
    heading: "Cube numbers",
    figure: { svg: cube(3), alt: "A cube made of 3 by 3 by 3 small blocks", caption: "3 × 3 × 3 blocks make the cube number 27." },
    explain: [
      "A **cube number** is a number multiplied by itself three times: $n^3 = n \\times n \\times n$. So $1, 8, 27, 64, 125, \\dots$ are cubes. Think of $n^3$ small blocks that stack into an $n \\times n \\times n$ solid cube.",
      "**Patterns to notice**",
      "- The cube of an even number is even. The cube of an odd number is odd.",
      "- The units digit of $n^3$ depends only on the units digit of $n$: $1 \\to 1,\\ 2 \\to 8,\\ 3 \\to 7,\\ 4 \\to 4,\\ 5 \\to 5,\\ 6 \\to 6,\\ 7 \\to 3,\\ 8 \\to 2,\\ 9 \\to 9$.",
      "- $1^3 + 2^3 + \\dots + n^3 = \\left(\\dfrac{n(n+1)}{2}\\right)^2$.",
    ].join("\n"),
    glossary: [{ word: "Perfect cube", meaning: "A number that is the cube of a whole number." }],
  },
  {
    heading: "Cube roots",
    explain: [
      "A **cube root** undoes cubing. Since $4^3 = 64$, we write $\\sqrt[3]{64} = 4$.",
      "**Prime factorisation method.** Group equal prime factors in triplets. Take one factor from each triplet.",
      "$$\\sqrt[3]{1728} = \\sqrt[3]{2^6 \\times 3^3} = 2^2 \\times 3 = 12$$",
      "A number is a perfect cube only if every prime factor appears a multiple of 3 times.",
    ].join("\n\n"),
    glossary: [{ word: "Cube root", meaning: "A number which, multiplied by itself three times, gives the given number." }],
  },
  {
    heading: "The story of 1729",
    explain: [
      "The mathematician G. H. Hardy once visited the Indian genius Srinivasa Ramanujan and mentioned that his taxi number, 1729, seemed dull. Ramanujan replied at once that it is the smallest number that can be written as a sum of two cubes in two different ways.",
      "$$1729 = 1^3 + 12^3 = 9^3 + 10^3$$",
      "Such numbers are now called **taxicab numbers**.",
    ].join("\n\n"),
  },
];