export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Vocabulary", "Collocations"] };

export const sections = [
  {
    roman: "I",
    instruction: "The poem mentions a few terrains (physical features of land) — valleys, deserts, and marshes. Identify the terrains from the box given below. There are two that you do not need.",
    items: [
      {
        n: 1, type: "short",
        wordBox: ["ghats", "river", "plateau", "delta", "bay", "peninsula", "mountains"],
        question: "Identify the five terrains (land features) from the box.",
        answer: [
          "**Terrains (land features):** **ghats, plateau, delta, peninsula, mountains**.",
          "**Not needed (water bodies):** *river, bay*."
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Collocations are specific word pairings in English. Fill in the blanks by choosing the words given in the brackets that collocate appropriately.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "fill", question: "The hikers reached the ______ (summit/peak) of the mountain after several days of trekking through challenging conditions.", answer: "**summit** *(also accepted: peak)*" },
          { label: "2", type: "fill", question: "The ______ (empty/barren) landscape of the desert made it nearly impossible to find any water sources.", answer: "**barren**" },
          { label: "3", type: "fill", question: "In the rainforest, the ______ (heavy/dense) forest provides a habitat for a diverse range of wildlife.", answer: "**dense**" },
          { label: "4", type: "fill", question: "Chitra is a very ______ (heroic/adventurous) person and enjoys mountain climbing.", answer: "**adventurous**" },
          { label: "5", type: "fill", question: "I'll try to get back in time, but I'm not ______ (doing/making) any promises.", answer: "**making**" }
        ]
      }
    ]
  }
];
