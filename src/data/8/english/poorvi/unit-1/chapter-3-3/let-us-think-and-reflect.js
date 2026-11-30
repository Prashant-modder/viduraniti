export const meta = { title: "Let Us Think and Reflect", order: 4, tags: ["Solutions", "Comprehension", "Inference", "Character"] };

export const sections = [
  {
    roman: "I",
    instruction: `Read the given extracts and answer the questions that follow.`,
    items: [
      {
        n: 1,
        passage: `**Dev Datt:** *Ten days are but a short span in the grand scheme of things. We may still have many more roads to wander before we find employment befitting all four of us.*\n\n**Ram Datt:** *If only we could secure an audience with the King of Ujjain. I am confident he would recognise our talents and appoint us to his service.*\n\n**Shiv Datt:** *I share your belief.*\n\n**Dev Datt:** *Indeed, we ought to be united in this hope. That is why we press on towards Ujjain.*\n\n**Har Datt:** *(Pausing thoughtfully) Gaining an audience with the King is no simple task. We need to devise a strategy.*`,
        parts: [
          { label: "i", type: "short", question: `Identify the false statement from the two given below and rectify it.<br>A. Dev Datt believes that finding employment is an easy task.<br>B. Ram Datt is confident that the King would recognise their talents.`, answer: "**Statement A is false.** Dev Datt does not think that finding work is easy. He says that they may still have to wander many more roads before they find employment that suits all four of them." },
          { label: "ii", type: "short", question: `What does Ram Datt's confidence in gaining the King's recognition tell us about him?`, answer: "It shows that Ram Datt is confident and hopeful. He believes in his own talents and those of his friends, and he is sure that a wise king will notice them." },
          { label: "iii", type: "mcq", question: `Complete the sentence given below with the correct option from those given.<br>In the line, 'That's why we press on towards Ujjain', the phrase 'press on' refers to __________.`, options: [`A. walking with heavy steps`, `B. moving forward with determination`, `C. slowing down frequently for rest`, `D. stopping briefly to save time`], answer: "**B. moving forward with determination.** 'Press on' means to continue in spite of difficulties." },
          { label: "iv", type: "mcq", question: `Har Datt says, "We need to devise a strategy." What can be inferred about Har Datt's character from his statement?`, options: [`A. He is doubtful of their abilities and wants to give up.`, `B. He is eager to rush into the palace without preparation.`, `C. He is cautious and thoughtful, preferring to plan ahead.`, `D. He relies on others to make decisions for the group.`], answer: "**C.** He pauses thoughtfully and wants a plan before meeting the King, so he is cautious and thoughtful." }
        ]
      },
      {
        n: 2,
        passage: `**King:** *(To the four men) You have demonstrated remarkable intelligence and the ability to see beyond the obvious. Such minds are rare and highly valued in my court. I extend to you the honour of becoming my advisers. Your counsel shall guide my decisions, and your wisdom shall be a beacon for my kingdom. What do you say to my offer?*\n\n**Ram Datt:** *(Stepping forward) Your Highness, it is an honour we had not dared to dream of.*`,
        figure: { src: "images/king-of-ujjain.png", alt: "The King of Ujjain in a red turban with a white feather, gold necklaces and a blue kurta" },
        parts: [
          { label: "i", type: "mcq", question: `Select the option that is true for both Assertion (A) and Reason (R).<br>(A): The Merchant left the court feeling humbled and ashamed.<br>(R): The King commanded that the four wise men join his court.`, options: [`A. Both (A) and (R) are true, and (R) is the correct explanation of (A).`, `B. Both (A) and (R) are true, but (R) is not the correct explanation of (A).`, `C. (A) is true, but (R) is false.`, `D. (A) is false, but (R) is true.`], answer: "**C.** The merchant did leave ashamed and embarrassed, so (A) is true. But the King did not command the men; he offered them the honour and asked, 'What do you say to my offer?', so (R) is false." },
          { label: "ii", type: "mcq", question: `Complete the following sentence by choosing the correct option.<br>The line, 'See beyond the obvious' means that the men had the ability to ______.`, options: [`A. challenge common beliefs with reasoning`, `B. interpret information in traditional ways`, `C. notice details that others might overlook`, `D. predict what is going to happen in the future`], answer: "**C. notice details that others might overlook** - they read the camel's condition from small signs on the road." },
          { label: "iii", type: "fill", question: `Complete the following sentence with a suitable reason.<br>Ram Datt described the King's offer as 'an honour we had not dared to dream of' because ___________.`, answer: "...they had come to Ujjain only hoping to get an audience with the King and some work. They never expected to be made the King's advisers." },
          { label: "iv", type: "short", question: `How does the King's offer to the four men reflect his values as a ruler?`, answer: "The King values intelligence, honesty and observation more than wealth or position. He is fair, because he listened to both sides and tested the facts, and he is generous, because he rewarded talent with a post of honour. He wants wise people to guide him for the good of his kingdom." }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: `Answer the following questions.`,
    items: [
      { n: 1, type: "long", question: `What does the dusty road leading to Ujjain tell us about the challenges of the young men's journey?`, answer: "The dusty road shows that the journey was long and tiring. The men were travel-worn after ten days and were walking in the heat of the midday sun, with no work in hand. Still, they were resolute and hopeful, which shows their determination and patience." },
      { n: 2, type: "long", question: `Why did the merchant become suspicious of the four men? What does this tell us about him?`, answer: "The men described every detail of his camel - lame in one leg, blind in the right eye, with a short tail and a pain in the stomach - but said that they had never seen it. The merchant thought that nobody could know so much without having the camel. It shows that he was hasty, worried and quick to blame others without thinking or asking for an explanation." },
      { n: 3, type: "long", question: `How do the four young men's observations about the camel serve as a turning point in the play?`, answer: "Before this, the four men were jobless travellers accused of theft. When they explained how they had read the tracks and the leaves, their innocence was proved and their intelligence was revealed. The King, who was about to judge them as thieves, made them his advisers, so their observations changed the whole course of the play." },
      { n: 4, type: "long", question: `Why did the King believe the four young men and not the merchant?`, answer: "Each young man gave a clear, logical reason for what he knew, based on signs that the King could understand: uneven footprints, leaves eaten on one side, drops of blood and the pattern of the tracks. The merchant had no proof for his accusation, and he only suspected them because they knew too much. The King could see that wisdom, not theft, explained their knowledge." },
      { n: 5, type: "long", question: `How does the capability of the four young men make them suitable to become advisors?`, answer: "An adviser must notice details, think carefully and give sound advice. The four men observed small signs, reasoned correctly from them and stayed calm and polite even when they were accused. They are also modest and united. These qualities of observation, reasoning, patience and honesty make them suitable to guide a king." },
      { n: 6, type: "long", question: `Why does the merchant feel ashamed for accusing the four young men of stealing his camel? Explain in your own words.`, answer: "The merchant had accused the men of theft without any proof, only because they knew facts about the camel. When the King showed that they had arrived at these facts by careful observation, he saw that he had insulted honest and wise people. He felt ashamed because his hasty accusation was wrong, and the King had also advised him to be careful about whom he accuses in the future." }
    ]
  }
];
