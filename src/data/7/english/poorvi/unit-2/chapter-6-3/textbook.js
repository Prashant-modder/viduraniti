export const meta = { title: "Textbook", status: "published", tags: ["Guided reading", "Play"] };
export const originalUrl = "https://solutions.nic.in/textbook.php";

export const author = "G.C. Thornley";

export const cover = {
  image: "image.png",
  alt: "Mrs. Shaw talking to Mary in a sitting room with a coat and clothes lying around",
  caption: "Mrs. Shaw and Mary"
};

export const intro = `A guided reading of the play "Say the Right Thing" by G.C. Thornley. In this funny play, a mother tells her daughter how to talk politely to guests, but the daughter forgets every word of it when they arrive. The play is explained scene by scene, with the margin words listed under each part.`;

export const parts = [
  {
    heading: "Before the Visit (Scene I)",
    image: "images/mrs-shaw-advice.png",
    imageAlt: "Mrs. Shaw talking to Mary in front of a fireplace",
    explain: `Mrs. Shaw is tidying the sitting room and tells Mary to take her coat to her bedroom, because two guests will soon arrive. Mary grumbles that her mother is always telling her to put things away and says she is not a child. She asks who the visitors are. Mrs. Harding is the wife of a rich man, Mr. Harding, who has just bought a big house in Lanfield after living in London, and Mrs. Lee is his sister, who has been staying with them. Mrs. Shaw met Mrs. Harding in a shop and invited her over. Mary says she can talk very well and wants to stay, but her mother says she talks too much and that she may not say the right thing. At last Mrs. Shaw allows it and gives her advice: be kind, say pleasing things, laugh and make the guests laugh, and if the talk stops, say something to start it again. When the visitors want to leave, Mary must look sorry and ask them to stay a little longer. Mary repeats "Must you go? Can't you stay?" and promises to remember.`,
    glossary: [
      { word: "hilariously", meaning: "in a very funny way" },
      { word: "blunders", meaning: "careless mistakes" },
      { word: "embarrasses", meaning: "makes (the guests) uncomfortable" }
    ]
  },
  {
    heading: "The Tea Party Begins (Scene II)",
    image: "images/tea-scene.png",
    imageAlt: "Mrs. Shaw, Mary and two guests sitting around a tea table",
    explain: `After a little general talk about how Mrs. Harding likes Lanfield, a silence falls and Mrs. Shaw looks at Mary. Mary starts by praising Mrs. Harding's lovely children, whom she has often seen on the road. Mrs. Harding says, not very pleased, that she has no children. Mrs. Shaw quickly changes the subject to Mr. Best, a nice man who lives nearby. Mary laughs that Mr. Best spends his life in trains, reads only newspapers and, being a banker, cannot think. Mrs. Lee quietly says that her brother is also a banker who travels to London by train and reads newspapers, and Mary apologises.`,
    glossary: []
  },
  {
    heading: "More Blunders",
    image: "images/window-dog.png",
    imageAlt: "Mrs. Harding and Mary looking out of the window at a brown dog",
    explain: `Mrs. Shaw next mentions Mrs. Best, but Mary jokes about Mrs. Best's blue dress and red coat, and Mrs. Harding says she herself often wears that combination. Mary then talks about Mrs. Cotter, who stays in bed in the morning and always calls the doctor, and Mrs. Harding says she stays in bed in the morning too, while Mrs. Lee says she often visits the doctor. When Mrs. Shaw mentions her friend Mrs. Grantley, Mary calls her too talkative, and Mrs. Lee says her own mother is very talkative. Looking out of the window, Mary says that a dirty dog is always near their house and wonders why anyone keeps dogs, but Mrs. Harding replies that it is Towzer, their dog. Mary also complains about Mr. Pomeroy, a man who rides his horse and practises shooting, and it turns out he is Mrs. Lee's brother. Each time she turns red and says she is sorry.`,
    glossary: []
  },
  {
    heading: "A Wrong Goodbye",
    explain: `At last Mrs. Harding says it is getting late and that they must go. Mrs. Lee agrees, and both look at Mary. Mrs. Shaw politely asks them to stay a little longer, as she was told to do. But Mary, still unable to say the right thing, asks, "Oh, must you stay? Can't you go?" The mixture of Mary's remarks and the silent pauses makes the play funny and shows how carelessly spoken words can hurt people.`,
    glossary: []
  }
];

export const characters = [
  { name: "Mary Shaw", traits: ["talkative", "overconfident", "innocent", "careless with words"] },
  { name: "Mrs. Shaw", traits: ["caring", "anxious", "polite", "quick to save the conversation"] },
  { name: "Mrs. Harding", traits: ["wealthy", "polite", "patient"] },
  { name: "Mrs. Lee", traits: ["calm", "tolerant", "well-mannered"] }
];

export const themes = [
  "Think before you speak: careless words can hurt people.",
  "Politeness means kindness and sensitivity towards others.",
  "Welcoming guests with respect ('Athithi Devo Bhava').",
  "Humour that comes from innocent mistakes and awkward situations."
];
