export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook pages 224-225 / PDF pages 46-47).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to the teacher speak about a braveheart. As you listen, complete the bio-table given below. (Transcript for the teacher on pg. 224)",
    items: [
      {
        n: 1, type: "table",
        figure: { src: "images/rani-gaidinliu-stamp-coin.png", alt: "1996 postage stamp and 2015 birth centenary commemorative coin honouring Rani Gaidinliu" },
        question: "Complete the nine blanks in Rani Gaidinliu's bio-table.",
        columns: ["Information", "Details"],
        rows: [
          ["Full Name", "Rani Gaidinliu"],
          ["Date of Birth", "January 1. ______ 1915"],
          ["Place of Birth", "Tamenglong district, 2. ______"],
          ["Tribe", "Rongmei (Kabui)"],
          ["Age when joined the Hereka Movement", "3. ______"],
          ["Main aim of Movement", "Revival of Naga tribal religion and self-rule (Naga Raj)"],
          ["Year of Arrest", "4. ______"],
          ["Age of Arrest", "5. ______"],
          ["Sentence", "Life imprisonment"],
          ["Years of Imprisonment", "1932 - 1947"],
          ["Title Given", "'Daughter of the Hills', 6. '______'"],
          ["Award", "7. ______, Birsa Munda Award"],
          ["Year of Death", "1993"],
          ["Honour in Silchar, Assam", "Park and 8. ______"],
          ["Postal Stamp Issued", "1996"],
          ["Commemorative Coin Issued", "9. ______"]
        ],
        answer: [
          ["Full Name", "Rani Gaidinliu"],
          ["Date of Birth", "January **26**, 1915"],
          ["Place of Birth", "Tamenglong district, **Manipur**"],
          ["Tribe", "Rongmei (Kabui)"],
          ["Age when joined the Hereka Movement", "**13**"],
          ["Main aim of Movement", "Revival of Naga tribal religion and self-rule (Naga Raj)"],
          ["Year of Arrest", "**1932**"],
          ["Age of Arrest", "**16**"],
          ["Sentence", "Life imprisonment"],
          ["Years of Imprisonment", "1932 - 1947"],
          ["Title Given", "'Daughter of the Hills', '**Rani**'"],
          ["Award", "**Padma Bhushan** (1982), Birsa Munda Award"],
          ["Year of Death", "1993"],
          ["Honour in Silchar, Assam", "Park and **statue**"],
          ["Postal Stamp Issued", "1996"],
          ["Commemorative Coin Issued", "**2015**"]
        ]
      }
    ]
  }
];
