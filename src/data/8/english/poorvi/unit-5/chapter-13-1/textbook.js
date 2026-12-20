export const meta = { title: "Textbook", status: "published", tags: ["Guided reading", "Story"] };
export const originalUrl = "https://solutions.nic.in/textbook.php";

export const author = "Arthur C. Clarke";

export const cover = {
  image: "image.png",
  alt: "Claribel the yellow canary flying aboard a space station with astronauts",
  caption: "Claribel aboard the space station"
};

export const intro = `A guided reading of "Feathered Friend" by Arthur C. Clarke. The science-fiction story is summarised part by part in fresh third-person prose, with the textbook's margin glossary listed under each section.`;

export const parts = [
  {
    heading: "Sven Olsen and Space Construction",
    image: "images/space-station-work.png",
    imageAlt: "Astronauts assembling girders in zero gravity outside a space station",
    explain: `The narrator notes that no official rule has ever banned pets from a space station — and even if one existed, Sven Olsen would probably have disregarded it. Sven is a lean, agile construction worker who qualifies easily for the station's weight bonus and excels at manoeuvring floating metal girders in zero gravity until they fit together cleanly. Though space suits are awkward to work in, builders in orbit enjoy one big perk over Earth-bound teams: they can step back and admire their work without falling.`,
    glossary: [
      { word: "wiry", meaning: "thin but strong" },
      { word: "assorted", meaning: "consisting of various types mixed together" },
      { word: "girders", meaning: "long, thick piece of steel or concrete that supports a large structure" },
      { word: "precisely", meaning: "exactly" },
      { word: "dovetailed", meaning: "fitted together" },
      { word: "garbs", meaning: "clothing of a special kind" },
      { word: "handiwork", meaning: "creation" },
      { word: "abruptly", meaning: "unexpectedly/suddenly" }
    ]
  },
  {
    heading: "Discovering Claribel Aboard",
    image: "images/claribel-porthole.png",
    imageAlt: "Claribel the yellow canary hovering near a space station porthole",
    explain: `Sven's choice of pet turns out to be remarkably practical: Claribel is tiny, eats almost nothing, and takes weightlessness in her stride. The narrator first learns she is aboard while checking supply lists in his tiny office, when a melodic whistle startles him into bumping his head on an overhead beam. Recovering, he spots a small yellow canary hovering effortlessly with folded wings before gliding away in a graceful backward loop. Sven had smuggled her up after leave out of curiosity about how birds fly without gravity. She quickly becomes the whole crew's favourite pet, carefully hidden inside ducts and compartments whenever important visitors arrive from Earth.`,
    glossary: [
      { word: "aboard", meaning: "on an aircraft" },
      { word: "cubbyhole", meaning: "a small enclosed space or room" },
      { word: "ceased", meaning: "stopped" },
      { word: "canary", meaning: "a popular bird which people love to keep as pets; found in open areas with small trees and shrubs" },
      { word: "wits", meaning: "ability to think quickly" },
      { word: "flicks", meaning: "sudden, quick movements" },
      { word: "concealing", meaning: "hiding" },
      { word: "ventilating shafts", meaning: "passageways or ducts that allow fresh air in a closed space" },
      { word: "bulkheads", meaning: "dividing walls or barriers between separate compartments in an aircraft" }
    ]
  },
  {
    heading: "A Sluggish Morning and an Emergency",
    image: "images/crew-mess-claribel.png",
    imageAlt: "The space station crew gathered anxiously around Sven holding Claribel",
    explain: `During a stretch of twelve-hour watches, the narrator wakes with a persistent headache, hazy dreams, and unusual drowsiness, and joins a quiet breakfast table where Sven is missing. Moments later, Sven enters holding Claribel motionless in his palm. Jock Duncan, the station's cook, doctor, and dietitian, listens carefully but cannot detect a heartbeat. Someone suggests emergency oxygen; tucked inside a face mask, Claribel springs back to life, sings briefly on Sven's finger, and promptly faints again.`,
    glossary: [
      { word: "nagging", meaning: "persistently painful" },
      { word: "retort", meaning: "answer/respond" },
      { word: "clenched", meaning: "pressed together tightly" },
      { word: "hushed", meaning: "quiet" },
      { word: "snugly", meaning: "cosily" },
      { word: "keeled", meaning: "collapsed/fainted" },
      { word: "tugging at", meaning: "causing to remember something" },
      { word: "sluggish", meaning: "inactive" }
    ]
  },
  {
    heading: "Saved by a Canary",
    image: "images/space-shuttle.png",
    imageAlt: "A spacecraft orbiting above Earth",
    explain: `Claribel's second collapse suddenly reminds the narrator that coal miners once carried canaries underground to warn of toxic gas. He alerts Jim, the duty engineer, who scoffs because the station has dual alarm circuits — until his assistant admits the backup alarm is still unconnected. Shaken, Jim hurries off while the crew shares the oxygen tank. Ten minutes later he returns embarrassed: a rare eclipse had frozen part of the air purifier, and the lone active alarm had failed. Expensive engineering had let them down, and Claribel had saved their lives. Since then, birdsong aboard a space station is a welcome reminder of extra safety.`,
    glossary: [
      { word: "sheepish", meaning: "embarrassed" },
      { word: "inexplicable", meaning: "unexplainable" },
      { word: "safeguarded", meaning: "protected" }
    ]
  }
];

export const characters = [
  { name: "Sven Olsen", traits: ["wiry and skilled", "independent", "curious", "caring towards Claribel"] },
  { name: "Claribel", traits: ["adaptable", "melodious", "beloved station pet", "life-saving early warning"] },
  { name: "The Narrator", traits: ["observant", "quick-thinking", "witty"] },
  { name: "Jock Duncan", traits: ["multi-talented cook-doctor-dietitian", "calm and gentle"] },
  { name: "Jim", traits: ["duty engineer", "overconfident in machinery at first", "honest when proven wrong"] }
];

export const themes = [
  "Even the most advanced technology can fail; nature and simple safeguards still matter.",
  "Curiosity, observation, and quick recall of historical knowledge can solve emergencies.",
  "Companionship and humour help astronauts cope with the isolation and risks of space."
];
