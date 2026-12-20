export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 177 / PDF page 39).

export const sections = [
  {
    roman: "I",
    instruction: "You will listen to a railway station announcement. As you listen, circle the information that is not correct in each sentence below.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "short", question: "The announcement is being made in the evening.", answer: "Incorrect word to circle: **evening**" },
          { label: "2", type: "short", question: "The train to Pune is arriving at Platform 5.", answer: "Incorrect words to circle: **Pune**, **Platform 5**" },
          { label: "3", type: "short", question: "The train will depart at 8:30 a.m.", answer: "Incorrect time to circle: **8:30 a.m.**" },
          { label: "4", type: "short", question: "Passengers travelling in Coach B2 should board from the back end of the platform.", answer: "Incorrect word to circle: **back**" },
          { label: "5", type: "short", question: "The dining car is located between Coach B3 and Coach B5.", answer: "Incorrect coach to circle: **B5**" },
          { label: "6", type: "short", question: "Refreshments will be served before the train departs.", answer: "Incorrect word to circle: **before**" },
          { label: "7", type: "short", question: "Passengers should keep their luggage ready for inspection.", answer: "Incorrect word to circle: **luggage**" }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Listen to the announcement again and rectify the sentences given in Section I.",
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "rectify", question: "The announcement is being made in the evening.", answer: "The announcement is being made in the **morning**." },
          { label: "2", type: "rectify", question: "The train to Pune is arriving at Platform 5.", answer: "The train to **Mumbai** is arriving at **Platform 4**." },
          { label: "3", type: "rectify", question: "The train will depart at 8:30 a.m.", answer: "The train will depart at **8:00 a.m.**" },
          { label: "4", type: "rectify", question: "Passengers travelling in Coach B2 should board from the back end of the platform.", answer: "Passengers travelling in Coach B2 should board from the **front** end of the platform." },
          { label: "5", type: "rectify", question: "The dining car is located between Coach B3 and Coach B5.", answer: "The dining car is located between Coach B3 and Coach **B4**." },
          { label: "6", type: "rectify", question: "Refreshments will be served before the train departs.", answer: "Refreshments will be served **once** (after) the train departs." },
          { label: "7", type: "rectify", question: "Passengers should keep their luggage ready for inspection.", answer: "Passengers should keep their **tickets** ready for inspection." }
        ]
      }
    ]
  }
];
