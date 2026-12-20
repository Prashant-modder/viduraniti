export const meta = { title: "Let Us Write", order: 7, tags: ["Solutions", "Writing", "Limerick"] };

// Limerick 1 is by Edward Lear (public domain) and is kept as printed.
// Limerick 2 in the book is replaced by an original limerick on the same theme (two friends, books and planes).

export const sections = [
  {
    roman: "I",
    instruction: "A limerick is a nonsensical and funny verse consisting of five lines. Study the limerick given below and identify the rhyme scheme.",
    items: [
      {
        n: 1, type: "short",
        figure: { src: "images/limerick-old-man.png", alt: "An old man with a long beard in which birds have built nests" },
        passage: `1. There was an Old Man with a beard,<br>Who said, "It is just as I feared!<br>Two Owls and a Hen,<br>Four Larks and a Wren,<br>Have all built their nests in my beard!"<br>*Edward Lear*`,
        answer: "**AABBA** - lines 1, 2 and 5 (beard, feared, beard) rhyme with each other, and lines 3 and 4 (Hen, Wren) rhyme with each other."
      },
      {
        n: 2, type: "short",
        figure: { src: "images/two-friends.png", alt: "Two friends: one boy reading a book in a chair and another throwing a paper plane" },
        question: "Now, read another limerick<br>Remember all limericks have the same rhyme scheme AABBA.",
        passage: `2. There were two pals from a town by the sea,<br>One read books, one flew planes, full of glee.<br>They would swap tales and then race,<br>Paper wings through the space,<br>Writing dreams in the sky for all to see.`,
        answer: "**AABBA** - lines 1, 2 and 5 (sea, glee, see) rhyme, and lines 3 and 4 (race, space) rhyme."
      }
    ]
  },
  {
    roman: "II",
    instruction: "Follow the structure given below and write a limerick on your own.",
    items: [
      {
        n: 1, type: "table",
        columns: ["Structure", "Limerick"],
        rows: [
          ["Line 1: Introduction of a person or place", "There was a child from ______"],
          ["Lines 2–4: A silly story", "Who ______<br>______<br>She/He ______"],
          ["Line 5: An unexpected ending", "______"]
        ],
        answer: [
          ["Line 1: Introduction of a person or place", "There was a child from Kanpur"],
          ["Lines 2–4: A silly story", "Who wore her shoes on her head for a tour,<br>She tripped on a hen,<br>Then she bowed to a wren,"],
          ["Line 5: An unexpected ending", "And the hen took a bow, to be sure!"]
        ]
      }
    ]
  }
];
