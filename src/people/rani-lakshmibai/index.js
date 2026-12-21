// src/people/rani-lakshmibai/index.js
// EXAMPLE PERSON. Written in our own words as a first draft.
// Check every date and fact against a reliable source, then change status to "published".

export const meta = {
    title: "Rani Lakshmibai",
    status: "published",
    // The first category decides the sidebar group. All of them are used by the filter chips.
    categories: ["freedom-fighters", "women"],
    tags: ["Warrior queen", "Revolt of 1857", "Jhansi"],
    order: 1,
};

export const person = {
    name: "Rani Lakshmibai",
    alsoKnownAs: "Jhansi Ki Rani (Manikarnika Tambe)",
    years: "1828-1858",
    tagline: "Queen of Jhansi and a central figure of the Indian Revolt of 1857.",

    // Put a portrait in this folder and uncomment. Use your own or a properly licensed image, with credit.
    image: "portrait.jpg",
    imageAlt: "Rani Lakshmibai",
    imageCredit: "Photo: Wikipedia, Public Domain / No copyright restrictions",

    facts: [
        { label: "Born", value: "19 November 1828, Varanasi (Kashi)" },
        { label: "Died", value: "18 June 1858, Kotah-ki-Serai, near Gwalior" },
        { label: "Known as", value: "Jhansi Ki Rani, Manu, Chhabili" },
        { label: "Known for", value: "Leading armed resistance against British rule in Jhansi during the Revolt of 1857" },
        { label: "Famous quote", value: "\"Main apni Jhansi nahin doongi\" (I shall not give away my Jhansi)" },
    ],

    overview: "Rani Lakshmibai was the queen of Jhansi and one of the most prominent leaders of the Indian Revolt of 1857. When the British East India Company annexed her kingdom under the Doctrine of Lapse, she defended Jhansi against British forces and became an enduring symbol of resistance to colonial rule.",

    // Shown as a small "Let's remember" box under the overview.
    remember: "Under Lord Dalhousie's *Doctrine of Lapse*, any princely state without a direct natural male heir was annexed by the British East India Company—even if the ruler had legally adopted a son.",

    early: [
        "Rani Lakshmibai was born Manikarnika Tambe in Varanasi in 1828 to Moropant Tambe and Bhagirathi Sapre. After her mother's early death, she grew up at the court of Peshwa Baji Rao II in Bithoor alongside Nana Sahib and Tatya Tope.",
        "Unlike most girls of her time, she was trained in horse riding, sword fighting, archery, and shooting. In 1842 she married Maharaja Gangadhar Rao Newalkar, the ruler of Jhansi, and took the name Lakshmibai.",
    ],

    contribution: [
        "**Challenging the Doctrine of Lapse.** In 1851 she gave birth to a son, Damodar Rao, who died after four months. Before Maharaja Gangadhar Rao died in November 1853, the couple adopted a cousin's child, also named Damodar Rao, as heir. Governor-General Lord Dalhousie rejected the adoption and annexed Jhansi in 1854, to which Lakshmibai famously replied, *\"Main apni Jhansi nahin doongi\"* (I shall not give away my Jhansi).",
        "**Defending Jhansi in 1857.** When the uprising broke out in 1857, Lakshmibai strengthened Jhansi's defences, assembled an army that included a women's regiment (Durga Dal), and ruled as regent. In March 1858, British forces led by Sir Hugh Rose besieged Jhansi; she defended the fort for two weeks before escaping on horseback with her young adopted son tied to her back.",
        "**Final battles at Kalpi and Gwalior.** After escaping Jhansi, she joined forces with Tatya Tope and other rebel leaders at Kalpi and later captured the fortress of Gwalior. On 18 June 1858, she died fighting British cavalry at Kotah-ki-Serai near Gwalior.",
    ],

    timeline: [
        { date: "1828", title: "Born in Varanasi", text: "Born as Manikarnika Tambe on 19 November 1828." },
        { date: "1842", title: "Marries Maharaja Gangadhar Rao", text: "Becomes the Queen of Jhansi and takes the name Lakshmibai." },
        { date: "1853", title: "Adopts Damodar Rao; Maharaja dies", text: "Gangadhar Rao dies in November, leaving Lakshmibai as regent." },
        { date: "1854", title: "British annex Jhansi", text: "Lord Dalhousie applies the Doctrine of Lapse and refuses to recognise her adopted heir." },
        { date: "1857", title: "Revolt of 1857 reaches Jhansi", text: "She organises troops and fortifies the city against British rule." },
        { date: "1858", title: "Siege of Jhansi (March–April)", text: "Defends Jhansi against Sir Hugh Rose's forces for two weeks before escaping to Kalpi." },
        { date: "1858", title: "Dies in battle near Gwalior (June)", text: "Killed in action at Kotah-ki-Serai on 18 June 1858 at the age of 29." },
    ],

    legacy: [
        "Even British commanders acknowledged her courage—Sir Hugh Rose described her as the most dangerous of all the rebel leaders. Subhadra Kumari Chauhan's famous Hindi poem *Jhansi Ki Rani* immortalised her bravery for generations of students.",
        "Her life remains a cornerstone of India's freedom struggle narrative, inspiring later movements including Subhas Chandra Bose's all-women Rani of Jhansi Regiment in the Indian National Army.",
    ],

    // Any extra section. It gets its own place in the sidebar and the page automatically.
    // extra: [
    //   { title: "Did you know?", body: "..." },
    // ],

    // Links to chapters where she appears. Fill in real chapter URLs.
    // related: [
    //   { label: "Ch 5 - Chapter title", href: "/ncert/class-8/..." },
    // ],
};