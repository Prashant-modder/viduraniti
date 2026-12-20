export const meta = { title: "Let Us Listen", order: 5, tags: ["Solutions", "Listening"] };

// Answers are based on the teacher's transcript (textbook page 163).

export const sections = [
  {
    roman: "I",
    instruction: "Listen about the Kite Festival in India. As you listen, circle the words that are not correct. Then, listen again and write the correct words. (refer to page 163 for transcript)",
    items: [
      {
        n: 1, type: "table",
        question: "Identify any incorrect word in statements 1-7 and write the correct word.",
        columns: ["Statement", "Incorrect word -> Correct word"],
        rows: [
          ["1. Kite Festival is celebrated during the month of June.", "______"],
          ["2. The International Kite Festival is named Uttarayan in Eastern India.", "______"],
          ["3. Uttarayan is mainly celebrated in Gujarat, but also in Maharashtra and Telangana.", "______"],
          ["4. During the Kite Festival, we can see kites of different shapes, sizes and colours.", "______"],
          ["5. In Karnataka, the Tourism Department organises the Kite Festival every year.", "______"],
          ["6. The Punjab region celebrates Basant Panchami and Baisakhi by flying kites.", "______"],
          ["7. People of India also enjoy flying kites on Earth Day.", "______"]
        ],
        answer: [
          ["1. Kite Festival is celebrated during the month of June.", "**June** -> **January**"],
          ["2. The International Kite Festival is named Uttarayan in Eastern India.", "**Eastern** -> **Western**"],
          ["3. Uttarayan is mainly celebrated in Gujarat, but also in Maharashtra and Telangana.", "**Maharashtra** -> **Rajasthan**"],
          ["4. During the Kite Festival, we can see kites of different shapes, sizes and colours.", "*(Correct as printed — no change needed)*"],
          ["5. In Karnataka, the Tourism Department organises the Kite Festival every year.", "*(Correct as printed — no change needed)*"],
          ["6. The Punjab region celebrates Basant Panchami and Baisakhi by flying kites.", "*(Correct as printed — no change needed)*"],
          ["7. People of India also enjoy flying kites on Earth Day.", "**Earth Day** -> **Independence Day**"]
        ]
      }
    ]
  }
];
