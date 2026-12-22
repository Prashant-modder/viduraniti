// src/people/subhas-chandra-bose/index.js
// EXAMPLE PERSON. Written in our own words as a first draft.
// Check every date and fact against a reliable source, then change status to "published".

export const meta = {
    title: "Subhas Chandra Bose",
    status: "published",
    // The first category decides the sidebar group. All of them are used by the filter chips.
    categories: ["freedom-fighters", "Men"],
    tags: ["Freedom fighter", "INA", "Netaji"],
    order: 1,
};

export const person = {
    name: "Subhas Chandra Bose",
    alsoKnownAs: "Netaji",
    years: "1897-1945",
    tagline: "Nationalist leader, Congress President, and commander of the Indian National Army (Azad Hind Fauj).",

    // Put a portrait in this folder and uncomment. Use your own or a properly licensed image, with credit.
    image: "portrait.jpg",
    imageAlt: "Subhas Chandra Bose",
    imageCredit: "Photo: Wikipedia, Public Domain / No copyright restrictions",

    facts: [
        { label: "Born", value: "23 January 1897, Cuttack, Odisha" },
        { label: "Died", value: "18 August 1945, Taihoku (Taipei), Taiwan" },
        { label: "Known as", value: "Netaji" },
        { label: "Known for", value: "Leading the Indian National Army (INA) and establishing the Provisional Government of Free India" },
        { label: "Famous slogans", value: "\"Give me blood, and I shall give you freedom!\" and \"Jai Hind\"" },
    ],

    overview: "Subhas Chandra Bose, popularly known as *Netaji*, was one of India's most influential freedom fighters. Believing that armed struggle was necessary to overthrow British rule, he revived the Indian National Army (Azad Hind Fauj) during World War II and led a military campaign to liberate India.",

    // Shown as a small "Let's remember" box under the overview.
    remember: "In 1939, after differences with Mahatma Gandhi over methods and strategy, Bose resigned as Congress President and formed the **All India Forward Bloc** to unite the radical wing of the freedom movement.",

    early: [
        "Subhas Chandra Bose was born on 23 January 1897 in Cuttack (then in Bengal Presidency, now Odisha) to Janakinath Bose, a prominent lawyer, and Prabhavati Devi. Deeply influenced by the teachings of Swami Vivekananda, he excelled academically at Presidency College and Scottish Church College in Calcutta.",
        "In 1919 he travelled to England to prepare for the Indian Civil Service (ICS) examination, placing fourth in 1920. However, unwilling to serve the British Crown during the nationalist awakening in India, he resigned from the ICS in 1921 and returned home to join the freedom struggle under the mentorship of Chittaranjan Das.",
    ],

    contribution: [
        "**In the Indian National Congress.** Bose rose rapidly through youth and trade union movements, becoming Mayor of Calcutta in 1930 and Congress President in 1938 (Haripura session). Re-elected in 1939 (Tripuri session), he stepped down due to ideological differences with Mahatma Gandhi and formed the All India Forward Bloc.",
        "**The Great Escape (1941).** Placed under house arrest by the British in Calcutta during World War II, Bose escaped in disguise in January 1941, travelling via Kabul and Moscow to Berlin, where he established the Free India Centre and Azad Hind Radio.",
        "**Leading the Indian National Army (INA).** In 1943 Bose travelled by submarine to Southeast Asia, taking command of the Indian National Army (originally organised by Rash Behari Bose and Mohan Singh) and forming the Provisional Government of Free India (*Azad Hind*) in Singapore. He also formed the all-women Rani of Jhansi Regiment.",
        "**Military Campaign and Slogans.** Alongside Japanese forces, the INA advanced to the Indo-Burma border, hoisting the Indian tricolour at Moirang in Manipur in April 1944. His slogans *\"Jai Hind\"* and *\"Dilli Chalo\"* rallied millions across India.",
    ],

    timeline: [
        { date: "1897", title: "Born in Cuttack", text: "Born on 23 January 1897 in Cuttack, Odisha." },
        { date: "1920", title: "Clears the Indian Civil Service exam", text: "Ranks fourth in England, then resigns in 1921 to join India's independence movement." },
        { date: "1930", title: "Becomes Mayor of Calcutta", text: "Elected Mayor while imprisoned for civil disobedience activities." },
        { date: "1938", title: "Elected President of the Indian National Congress", text: "Presides over the Haripura session and sets up the National Planning Committee." },
        { date: "1939", title: "Forms the All India Forward Bloc", text: "Resigns after the Tripuri session and launches a new political faction." },
        { date: "1941", title: "Escapes house arrest in Calcutta", text: "Travels overland to Europe in January 1941 to seek international support against British rule." },
        { date: "1943", title: "Takes command of the INA and forms Azad Hind", text: "Reorganises the Indian National Army in Singapore and establishes the Provisional Government of Free India." },
        { date: "1944", title: "INA hoists the Indian flag at Moirang", text: "INA forces cross into Manipur in April 1944 during the Imphal-Kohima campaign." },
        { date: "1945", title: "Reported plane crash in Taihoku", text: "Sustains fatal burns in a plane crash in Taiwan on 18 August 1945." },
    ],

    legacy: [
        "Even after World War II ended, the 1945–46 INA trials at Delhi's Red Fort sparked nationwide protests and the 1946 Royal Indian Navy mutiny, accelerating the end of British rule.",
        "His birthday, 23 January, is celebrated across India as *Parakram Diwas* (Day of Valour), and his greeting *\"Jai Hind\"* remains an enduring national slogan.",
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