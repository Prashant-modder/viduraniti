export const meta = { title: "Let Us Learn", order: 4, tags: ["Solutions", "Idioms", "Sound words", "Compound words", "If clauses", "Modals"] };

export const sections = [
  {
    roman: "I",
    instruction: `Fill in the blanks and complete the paragraph by choosing suitable expressions from the box given below.`,
    items: [
      {
        n: 1, type: "blanks",
        wordBox: ["cast a shadow", "murmur swept through the room", "hush fell over", "mind raced back", "stormed off", "rippled through"],
        passage: `My mother is quite witty, and her sense of humour always lightens stressful moments. Once, at a family dinner, an argument began over a minor issue, and 1. ______ , making everyone feel uncomfortable. Just as things were getting serious, she made a clever remark and laughter 2. ______ the gathering, making everyone relaxed. The person who started the argument 3. ______. Everyone disapproved of the action and a 4. ______. My 5. ______ to how my mother had saved other situations like this. Without her, such moments would have 6. ______ over the gatherings. I hope that I grow up to be as witty as my mother.`,
        answer: ["**hush fell over**", "**rippled through**", "**stormed off**", "**murmur swept through the room**", "**mind raced back**", "**cast a shadow**"]
      }
    ]
  },
  {
    roman: "II",
    instruction: `The writer uses words like 'roared' , 'murmur' in the text to indicate the sound produced. Fill in the blanks with suitable sound words from the box given below. You may refer to a dictionary.`,
    items: [
      {
        n: 1,
        wordBox: ["murmur", "sighed", "mumble", "gasped", "snickers", "thud", "groan", "rattle", "roared", "whispered"],
        parts: [
          { label: "1", type: "fill", question: `As the teacher began the riddle challenge, a __________ of excitement spread through the classroom.`, answer: "**murmur**" },
          { label: "2", type: "fill", question: `Anaya __________ in relief—she loved riddles more than solving Mathematics problems.`, answer: "**sighed**" },
          { label: "3", type: "fill", question: `'Think carefully,' the teacher began to ___________ , as she wrote a riddle on the board.`, answer: "**mumble**" },
          { label: "4", type: "fill", question: `When the question was revealed, a few students __________ , realising it wasn't as easy as they had expected.`, answer: "**gasped**" },
          { label: "5", type: "fill", question: `Some exchanged ____________ , wondering if anyone at all would be able to solve it.`, answer: "**snickers**" },
          { label: "6", type: "fill", question: `Just then, Anaya tapped her book on the desk with a small ___________ , deep in thought.`, answer: "**thud**" },
          { label: "7", type: "fill", question: `'Ah, I see it now!' she said stretching with a ___________ , as if it had taken her great effort.`, answer: "**groan**" },
          { label: "8", type: "fill", question: `A small breeze made the windows __________ , adding to the suspense of the moment.`, answer: "**rattle**" },
          { label: "9", type: "fill", question: `'So, what's the answer?' the students ___________ , their voices filled with playful enthusiasm.`, answer: "**roared**" },
          { label: "10", type: "fill", question: `Leaning forward with a smile, Anaya __________ , 'Sometimes, the trickiest questions have the simplest answers.'`, answer: "**whispered**" }
        ]
      }
    ]
  },
  {
    roman: "III",
    instruction: `As you have learnt, a compound word is formed when two or more words are combined to create a new word with a distinct meaning. These are of three types: closed compounds (sunlight, courtroom), hyphenated compounds (well-planned), and open compounds (paddy seeds).`,
    items: [
      {
        n: 1, type: "match",
        question: `Create new compound words by matching words in Column 1 with those in Column 2.`,
        left: ["quick", "soft", "common", "house", "book", "ill", "sky", "dance"],
        right: ["hall", "tempered", "spoken", "blue", "store", "sense", "witted", "hold"],
        answer: ["G", "C", "F", "H", "E", "B", "D", "A"]
      },
      {
        n: 2, type: "blanks",
        question: `Fill in the blanks with the words created in the previous question.`,
        passage: `Ravi was (i) __________, always speaking calmly even in arguments. He grew up in a lively (ii) __________, where he learned to handle different personalities. His friend Arun, however, was (iii) __________ and often lost his patience. Despite this, Arun admired Ravi's (iv) __________ thinking. One evening, as they passed a (v) __________, they saw some performers rushing out. Ravi noticed that one of them dropped a (vi) __________ book on the ground. "Is this yours?" he asked. "Oh thank you, young man!" the performer smiled. "It's a recent purchase from the (vii) ________ round the corner." True to his nature Arun promptly said to Ravi, " It's (viii) ________ that it's not from a bakery but bookshop!" Ravi smiled and they walked on.`,
        answer: ["(i) **soft-spoken**", "(ii) **household**", "(iii) **ill-tempered**", "(iv) **quick-witted**", "(v) **dance hall**", "(vi) **sky blue**", "(vii) **bookstore**", "(viii) **common sense**"]
      }
    ]
  },
  {
    roman: "IV",
    instruction: `Read the sentences from the text and their explanation given in the table below.`,
    items: [
      {
        n: 1, type: "short",
        reference: {
          title: "Sentences from the text, their tenses and explanation",
          body: `| Sentences from the Text | Tenses | Explanation |\n|---|---|---|\n| 1. If you **like**, I **will** try my best to resolve this matter. | Simple Present + Present Modal | The condition in the 'if' clause may or may not be fulfilled. The present tense refers only to a possible future action. |\n| 2. If, by chance something **were** to go wrong, our farmers **would** suffer. | Simple Past + Past Modal | The condition in the 'if' clause expresses a hypothetical or imaginary situation. |\n| 3. If I **had known** this would happen, I **would have chosen** another day. | Past Perfect + would have + Past Participle | The condition in the 'if' clause describes what the speaker would have done (differently) if the past situation had been different and it is impossible to rectify it in the present. |\n\nIn sentence 1 'if you like' is the **subordinate clause** (if clause) and 'I will try my best to resolve this matter' is the **main clause**.`
        },
        question: `Identify the subordinate and main clauses in sentences 2 and 3.`,
        answer: [
          "**Sentence 2**",
          "- Subordinate clause (if clause): *If, by chance something were to go wrong*",
          "- Main clause: *our farmers would suffer*",
          "**Sentence 3**",
          "- Subordinate clause (if clause): *If I had known this would happen*",
          "- Main clause: *I would have chosen another day*"
        ]
      },
      {
        n: 2, type: "match",
        question: `Now, match the subordinate clauses (if clauses) in Column 1 with the appropriate main clauses in Column 2 to make complete sentences.`,
        left: ["If I had a magic wand,", "If it rains tomorrow,", "If you had listened carefully,", "If you finish your homework,", "If I were invisible,", "If the alarm had rung,"],
        right: ["We will go to the theatre.", "I would sneak into the secret room.", "I would give myself wings.", "The boys would have woken up on time.", "We will stay indoors and play board games.", "You would have solved the puzzle."],
        answer: ["C", "E", "F", "A", "B", "D"]
      }
    ]
  },
  {
    roman: "V",
    instruction: `Complete the following sentences appropriately with either the main clause or the subordinate clause (if clause).`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "activity", question: `Your teacher will be unhappy if _______________________.`, answer: "*(Personal answer - sample.)* ...you do not complete your homework on time." },
          { label: "2", type: "activity", question: `They would have caught the train if _______________________.`, answer: "*(Personal answer - sample.)* ...they had left home a little earlier." },
          { label: "3", type: "activity", question: `_______________________ if you continue to stay up late every night.`, answer: "*(Personal answer - sample.)* You will feel tired and fall ill..." },
          { label: "4", type: "activity", question: `If she knew the answer, _______________________.`, answer: "*(Personal answer - sample.)* ...she would raise her hand and tell the class." },
          { label: "5", type: "activity", question: `_______________________ if she had studied harder.`, answer: "*(Personal answer - sample.)* She would have scored better marks..." },
          { label: "6", type: "activity", question: `If I had a million rupees, _______________________.`, answer: "*(Personal answer - sample.)* ...I would build a library for the children of my village." }
        ]
      }
    ]
  },
  {
    roman: "VI",
    instruction: `Complete the following sentences. One example has been done for you.`,
    items: [
      {
        n: 1,
        parts: [
          { label: "1", type: "activity", question: `If I were a tree, I would play with the wind and talk to the birds.`, answer: "*(Example given in the book.)*" },
          { label: "2", type: "activity", question: `If I were the Head Teacher of my school, _______.`, answer: "*(Personal answer - sample.)* ...I would start a quiet reading hour every day." },
          { label: "3", type: "activity", question: `If I were a bird, _______.`, answer: "*(Personal answer - sample.)* ...I would fly over the mountains and see the whole country." },
          { label: "4", type: "activity", question: `If I were a magician, _______.`, answer: "*(Personal answer - sample.)* ...I would make sure that no child ever slept hungry." },
          { label: "5", type: "activity", question: `If I had studied harder, _______.`, answer: "*(Personal answer - sample.)* ...I would have scored better in the test." }
        ]
      }
    ]
  }
];
