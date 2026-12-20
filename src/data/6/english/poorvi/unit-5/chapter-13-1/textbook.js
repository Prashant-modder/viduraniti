export const meta = { title: "Textbook", status: "published", tags: ["Guided reading", "Culture"] };
export const originalUrl = "https://solutions.nic.in/textbook.php";

export const cover = {
  image: "image.png",
  alt: "Illustrated collage of Bharat's diverse people, monuments, rivers, mountains, and green landscapes",
  caption: "Hamara Bharat — Unity in Diversity"
};

export const intro = `A guided reading of "Hamara Bharat — Incredible India!" and "Kalakritiyon ka Bharat". The opening passage and the four regional craft presentations are explained part by part in simple words, with the printed margin glossary listed under each part.`;

export const parts = [
  {
    heading: "Hamara Bharat & Ek Bharat, Shreshtha Bharat",
    explain: `The opening passage praises Bharat as an ancient land of wisdom, heroism, and rich cultural diversity that has drawn travellers from around the globe. Its people live together harmoniously, showing unity in diversity, surrounded by rivers, lakes, towering mountains, and wildlife-rich forests — and every citizen shares the duty to work hard for its prosperity. In *Kalakritiyon ka Bharat*, students gather in a hall for an *Ek Bharat, Shreshtha Bharat* session. Renu explains that the programme reminds everyone that they belong to one nation united in diversity. Then a live video screen opens with smiling children from different states sharing their local crafts.`,
    glossary: []
  },
  {
    heading: "Aipan (Uttarakhand) & Dhokra (Odisha)",
    image: "images/aipan.png",
    imageAlt: "Traditional red-and-white geometric Aipan folk art design from Uttarakhand",
    explain: `Aakansha from Uttarakhand introduces *Aipan*, a festive folk art created by women using white rice flour paste on brick-red walls or floors coated with *geru*. Its neat mathematical patterns reflect local traditions and nature. Next, Priyaranjan from Odisha describes *Dhokra*, a 4,000-year-old tribal metal craft: artisans mould a clay core, coat it in wax, carve delicate details, cover it with clay again, and heat it in fire so the wax melts out through tiny holes. Melted brass scrap is then poured into the hollow mould, taking the exact shape of the carved wax before the outer clay is broken away.`,
    glossary: [
      { word: "geru", meaning: "red clay used as colour" },
      { word: "carve", meaning: "to make design with sharp tool" },
      { word: "scrap", meaning: "small unwanted pieces" }
    ]
  },
  {
    heading: "Dhokra Craftwork",
    image: "images/dhokra.png",
    imageAlt: "An intricately detailed brass Dhokra elephant figurine from Odisha",
    explain: `Once the outer layer of baked clay is gently removed, the craftsman polishes and finishes the gleaming brass Dhokra figurine, preserving an ancient tribal technique passed down for four millennia.`,
    glossary: []
  },
  {
    heading: "Coconut Shell Craft (Kerala)",
    image: "images/coconut-shell-craft.png",
    imageAlt: "A polished brown coconut shell teacup and saucer from Kerala",
    explain: `Chitra from Kerala introduces coconut shell craft. Artisans first clean brown coconut shells inside and out, smooth them with sandpaper or a machine, shape them carefully, attach a sturdy base so they stay steady, and buff them with wood polish until glossy. From everyday bowls to elegant jewellery, everything made is completely eco-friendly and biodegradable.`,
    glossary: [
      { word: "stable", meaning: "not able to move" },
      { word: "biodegradable", meaning: "something that will not harm the environment" }
    ]
  },
  {
    heading: "Kondapalli Toys (Andhra Pradesh)",
    image: "images/kondapalli.png",
    imageAlt: "A brightly painted traditional wooden Kondapalli bullock cart toy from Andhra Pradesh",
    explain: `Balamurali from Kondapalli village in Andhra Pradesh shares his region's 400-year-old wooden toy tradition. Craftspeople gather lightweight soft wood from nearby hills, carve each component separately, and join pieces together with *makku* — a natural paste made of tamarind seed powder and sawdust. After fine detailing, the toys depicting folk stories, birds, animals, bullock carts, and village scenes are painted with watercolours, oil colours, vegetable dyes, or enamel paints.`,
    glossary: [
      { word: "tamarind", meaning: "an edible sour fruit" },
      { word: "sawdust", meaning: "dust of wood" },
      { word: "dyes", meaning: "colours" },
      { word: "enamel", meaning: "paints that form a protective layer" }
    ]
  }
];

export const characters = [
  { name: "Renu & Bala", traits: ["enthusiastic students", "proud of India's unity in diversity"] },
  { name: "Aakansha, Priyaranjan, Chitra, Balamurali", traits: ["proud young ambassadors of their states' traditional crafts"] }
];

export const themes = [
  "Unity in diversity — every Indian region adds unique beauty to our shared culture.",
  "Traditional Indian handicrafts combine artistic skill with eco-friendly, natural materials."
];
