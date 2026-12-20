export const meta = { title: "Let Us Speak", order: 6, tags: ["Solutions", "Speaking", "Pronunciation"] };

export const sections = [
  {
    roman: "I",
    instruction: "Notice how the letter 'c' has a soft /s/ sound before e, i, or y (as in 'cinders') and a hard /k/ sound elsewhere (as in 'track'). Practise saying the words in the box aloud and sort them into Soft 'c' (/s/) and Hard 'c' (/k/).",
    items: [
      {
        n: 1, type: "table",
        wordBox: ["cinders", "carriage", "city", "camp", "cycle", "coach", "celebrate", "cabin", "cinema", "compass", "centre"],
        question: "Sort the words into Soft 'c' (/s/) and Hard 'c' (/k/) and pronounce them aloud.",
        columns: ["Soft 'c' (/s/)", "Hard 'c' (/k/)"],
        rows: [["______", "______"]],
        answer: [[
          "cinders, city, cycle *(first c)*, celebrate, cinema, centre",
          "carriage, camp, cycle *(second c)*, coach, cabin, compass"
        ]]
      }
    ]
  }
];
