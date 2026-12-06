export const meta = { title: "Let Us Write", order: 7, tags: ["Solutions", "Writing"] };

export const sections = [
  {
    roman: "I",
    instruction: "An acrostic poem is the one in which the first letter of each line spells out a word, name or phrase when read vertically. Read the example given below and compose your own acrostic poem.",
    items: [
      {
        n: 1, type: "table",
        question: "Compose an acrostic poem for the word SOLDIER.",
        columns: ["Example (PATRIOT)", "Your Acrostic (SOLDIER)"],
        rows: [
          ["**P**roud of motherland", "**S**______"],
          ["**A**lways alert I stand", "**O**______"],
          ["**T**ime, my concern never", "**L**______"],
          ["**R**espect to her, forever", "**D**______"],
          ["**I**n worse times or better", "**I**______"],
          ["**O**ur love has no end", "**E**______"],
          ["**T**o me, my country is my friend.", "**R**______"]
        ],
        answer: [
          ["**P**roud of motherland", "**S**tanding firm on snowy height and burning sand,"],
          ["**A**lways alert I stand", "**O**n guard through storm and silent night,"],
          ["**T**ime, my concern never", "**L**oyal forever to our beloved land,"],
          ["**R**espect to her, forever", "**D**efending freedom with courage bright,"],
          ["**I**n worse times or better", "**I**nspiring every heart across the nation,"],
          ["**O**ur love has no end", "**E**nduring hardship without hesitation,"],
          ["**T**o me, my country is my friend.", "**R**espected and remembered with gratitude."]
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "We cannot thank our soldiers enough. To express your admiration, draft a note of gratitude for their selfless service to the nation. (Word limit: 50 words)",
    items: [
      {
        n: 1, type: "activity",
        question: "Draft a 50-word note of gratitude beginning with 'Dear Bravehearts, I would like to...'",
        answer: [
          "*(Sample note — ~48 words.)*",
          "Dear Bravehearts,",
          "",
          "I would like to thank you from the bottom of my heart for guarding our borders day and night through snow, storms, and scorching heat. Because you stay awake, we sleep in peace and chase our dreams freely. We salute your courage and pray for your safety always."
        ]
      }
    ]
  }
];
