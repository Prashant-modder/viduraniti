export const meta = { title: "Let Us Think and Reflect", order: 4, tags: ["Solutions", "Comprehension", "Play"] };

// I, extract 1 (iv): Mary = eager and inexperienced; Mrs. Shaw = cautious.

export const sections = [
  {
    roman: "I",
    instruction: "Read the extracts given below and answer the questions that follow.",
    items: [
      {
        n: 1,
        figure: { src: "images/mrs-shaw.png", alt: "Mrs. Shaw in a yellow flowered dress" },
        passage: `*Mary:* What are you going to talk about?

*Mrs. Shaw:* I don't know. All kinds of things. One day you'll have to go to some of these houses yourself and talk to the people there.

*Mary:* I can talk now. I've been able to talk for a long time.

*Mrs. Shaw:* Yes, that's true. You always talk too much. But does anyone want to hear the things that you say?

*Mary:* I can talk very well when I like. I'll stay with you today and talk to them when they come.

*Mrs. Shaw:* Oh, I don't think so. You can go out for a walk. It will be better if you do that.`,
        parts: [
          {
            label: "i", type: "mcq",
            question: "What does Mrs. Shaw imply when she says, \"One day you'll have to go to some of these houses yourself and talk to the people there\"?",
            options: [
              "A. She believes Mary should start learning about hosting guests then.",
              "B. She thinks Mary is ready to visit these houses independently.",
              "C. She wants Mary to develop social skills for the future.",
              "D. She hopes Mary will avoid these social interactions entirely."
            ],
            answer: "**C. She wants Mary to develop social skills for the future.**"
          },
          {
            label: "ii", type: "fill",
            question: "Complete the following sentence with the correct option from the brackets.<br>Mrs. Shaw and Mary are discussing how to _____________________. (have a polite conversation/ get to know people better)",
            answer: "**have a polite conversation**"
          },
          {
            label: "iii", type: "short",
            question: "Why did Mary insist on staying with her mother when the guests arrived?",
            answer: "Mary was sure she could talk very well and wanted to prove it to her mother. She felt that talking was easy and that she did not need anyone's help."
          },
          {
            label: "iv", type: "short",
            question: "Match the following character traits to the characters in the extract:<br>A. eager&nbsp;&nbsp;&nbsp;B. inexperienced&nbsp;&nbsp;&nbsp;C. cautious<br>Mary&nbsp;&nbsp;&nbsp;&nbsp;Mrs. Shaw",
            answer: [
              "- **Mary:** A (eager) and B (inexperienced)",
              "- **Mrs. Shaw:** C (cautious)"
            ]
          }
        ]
      },
      {
        n: 2,
        figure: { src: "images/mary.png", alt: "Mary, a girl with long hair and a hair clip, looking thoughtful" },
        passage: `*Mary:* I saw Mrs. Cotter this afternoon. I met her in the street. No one sees her in the morning because she always stays in bed then. And she's always asking the doctor to go to see her. I can't understand women who stay in bed in the morning. And why must she always ask for the doctor? I've never been to a doctor in my life.

*Mrs. Harding:* I stay in bed in the morning myself.`,
        parts: [
          {
            label: "i", type: "fill",
            question: "Complete the following sentence suitably.<br>Mary could spot Mrs. Cotter in the street because _________.",
            answer: "...she went out in the afternoon and met her in the street; Mrs. Cotter is never seen in the morning because she stays in bed then."
          },
          {
            label: "ii", type: "mcq",
            question: "What does Mary's comment about Mrs. Cotter staying in bed and calling the doctor suggest about her understanding?",
            options: [
              "A. She is worried about why Mrs. Cotter stays in bed all morning.",
              "B. She is unable to understand why people need medical help.",
              "C. She thinks Mrs. Cotter is scared and lonely for staying in bed.",
              "D. She believes Mrs. Cotter is right to rest and take care of herself."
            ],
            answer: "**B. She is unable to understand why people need medical help.** She says she cannot understand why Mrs. Cotter must always ask for the doctor."
          },
          {
            label: "iii", type: "short",
            question: "How can we say that Mary enjoyed good health?",
            answer: "Mary says she has never been to a doctor in her life, which shows that she has always been healthy."
          },
          {
            label: "iv", type: "short",
            question: "Identify whether the following statement is **true** or **false**.<br>Mary might have unintentionally offended Mrs. Harding.",
            answer: "**True.** Mrs. Harding herself stays in bed in the morning, so Mary's remark about women who stay in bed might have hurt her feelings."
          }
        ]
      }
    ]
  },
  {
    roman: "II",
    instruction: "Answer the following questions.",
    items: [
      {
        n: 1, type: "long",
        question: "What does Mary's comment about Mr. Best's routine and profession reveal about her viewpoint on bankers and their way of life?",
        answer: "Mary thinks that a banker's way of life is dull and strange: he spends his life travelling in trains, reads only newspapers and never a book. By saying 'bankers can't think', she shows that she judges people by their jobs and routines without understanding them, and that she speaks without thinking."
      },
      {
        n: 2, type: "long",
        question: "What can we infer about Mary's understanding of polite conversation based on her interactions with the guests?",
        answer: "Mary does not understand that polite conversation means being kind and sensitive to others. She thinks it means talking a lot. She criticises people, asks questions that embarrass, and does not notice when she offends them, even though her mother has told her to say pleasing things."
      },
      {
        n: 3, type: "long",
        question: "What do you think the repeated stage direction 'no one speaks' indicates about the atmosphere in the room when Mary speaks?",
        answer: "It shows an awkward, tense and uncomfortable atmosphere. The guests are embarrassed and offended by Mary's remarks, and Mrs. Shaw is anxious, so everyone is left silent."
      },
      {
        n: 4, type: "long",
        question: "How does Mary's attitude towards the guests change throughout the play?",
        answer: "At first Mary is confident and eager to talk and thinks that anyone can do it. As her remarks keep offending the guests, she becomes embarrassed and apologetic, saying 'Oh, I'm sorry. I didn't know.' Even so, she does not learn her lesson and ends by asking the guests, 'Must you stay? Can't you go?'"
      },
      {
        n: 5, type: "long",
        question: "What do Mrs. Harding's and Mrs. Lee's responses to Mary's blunders during their visit reveal about their characters?",
        answer: "Mrs. Harding and Mrs. Lee remain polite and calm. They answer Mary's remarks gently, correct her mistakes (such as 'I haven't any children' and 'My brother's a banker'), and do not shout or leave rudely until it is late. This shows that they are patient, well-mannered and tolerant."
      },
      {
        n: 6, type: "long",
        question: "In what way does the play show the importance of knowing how to engage in polite conversation?",
        answer: "The play shows that careless words can hurt people and spoil a friendship. Mary's remarks embarrass the guests and her mother and spoil Mrs. Shaw's wish to make friends in Lanfield. Polite conversation, based on kindness and thinking before speaking, helps us to make friends and be respected."
      }
    ]
  }
];
