export const meta = { title: "Let Us Discuss (Part II)", order: 3, tags: ["Solutions", "Comprehension", "Sequencing"] };

// Part III: the book prints two events as already placed, (i) = event 3 and (ii) = event 6.
// The correct order is 3, 6, 4, 1, 10, 5, 8, 2, 7, 9.

export const sections = [
  {
    roman: "I",
    instruction: "What became a common sight in Puddleby after Doctor Dolittle started treating animals?",
    items: [
      {
        n: 1, type: "mcq",
        options: [
          "1. Humans talking to farm animals",
          "2. Farm animals wearing glasses",
          "3. Farm animals learning bird language",
          "4. Birds riding atop farm animals"
        ],
        answer: "**2. Farm animals wearing glasses** - after the plough horse got green spectacles, many farm animals around Puddleby began to wear glasses."
      }
    ]
  },
  {
    roman: "II",
    instruction: "What challenges do you think Doctor Dolittle might face if more and more animals come to him for help?",
    items: [
      {
        n: 1, type: "long",
        answer: "He may find it hard to treat so many patients on time, to keep different kinds of animals apart so that they do not frighten or fight one another, to find enough space, medicines and helpers, and to avoid becoming exhausted himself."
      },
      {
        n: 2,
        parts: [
          {
            label: "1", type: "long",
            question: "How might he overcome these challenges to ensure that he provides good treatment?",
            answer: "He could give each kind of animal a separate door and waiting area, as he already does, fix appointment days (like Tuesday for the horse), take trusted helpers such as Polynesia, Jip and other animals to keep order, and plan his time and supplies so that every patient gets proper attention."
          }
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: "Arrange the following events in correct order according to the story. Two have been done for you. Share your answers with your classmates and the teacher.",
    items: [
      {
        n: 1, type: "order",
        items: [
          "Doctor Dolittle decides to stop being a doctor for people and becomes a doctor for animals.",
          "Animals from near and far come to Doctor Dolittle for help, crowding his garden.",
          "A man with a stomach-ache visits Doctor Dolittle and suggests he should treat animals instead of people.",
          "Polynesia teaches Doctor Dolittle animal languages, and he starts understanding and communicating with animals.",
          "A plough horse with vision problems visits Doctor Dolittle, who prescribes green spectacles, to improve the horse's eyesight.",
          "The parrot, Polynesia, encourages Doctor Dolittle to become an animal doctor, revealing that animals can talk.",
          "Doctor Dolittle installs special doors for different animals to enter his house for treatment.",
          "Doctor Dolittle's ability to communicate with animals helps him diagnose and treat their illnesses effectively.",
          "Doctor Dolittle gains fame among animals worldwide, and they come to him from various places for his help.",
          "Word spreads, and people start bringing their sick pets and farm animals to Doctor Dolittle for treatment."
        ],
        given: [{ n: 3, mark: "(i)" }, { n: 6, mark: "(ii)" }],
        answer: [3, 6, 4, 1, 10, 5, 8, 2, 7, 9]
      }
    ]
  }
];
