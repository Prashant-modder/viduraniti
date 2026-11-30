export const meta = { title: "Let Us Write", order: 7, tags: ["Solutions", "Narrative essay", "Writing"] };

export const sections = [
  {
    roman: "I",
    instruction: `Read the narrative essay given below.`,
    items: [
      {
        n: 1, type: "activity",
        reference: { title: "From the book", body: `A narrative essay is written on a personal experience or an imagined experience.` },
        passage: `**A Lesson in Responsibility**\n\nOne bright Monday morning, I woke up to the sounds of birds chirping loudly. For once, I wasn't late for school. My uniform was neatly laid out, and my homework was already packed in my bag. I felt proud of myself for being so organised. But little did I know, the day would still teach me an important lesson.\n\nDuring the morning assembly, our teacher, Mrs. Rao, announced a surprise Science quiz. My heart skipped a beat. I had studied the chapter a week ago, but I had forgotten to revise it over the weekend. As I sat at my desk with the question paper in front of me, I froze. The questions looked familiar, yet I couldn't recall the answers clearly. I tried my best to focus, but it wasn't enough. Later, when the results were announced, I scored much lower than I expected. Disappointed, I spoke to Mrs. Rao after the class. She smiled and said, "It's not about how much you know but how consistently you prepare. Small efforts add up every day."\n\nHer words stayed with me. From that day on, I made it a habit to revise my lessons regularly, even if there wasn't an immediate test. Responsibility isn't just about being on time or finishing tasks—it's about being ready for what's unexpected.`,
        answer: ["*(Reading task - no written answer is needed.)*", "Read the essay carefully, and then check its features in the next question."]
      },
      {
        n: 2, type: "table",
        question: `Now, work in pairs and check (✓) if the following features are present in the narrative essay.`,
        columns: ["Part of the essay", "Feature", "Present (✓)"],
        rows: [
          [{ text: "1. Introduction", rowspan: 3 }, "The essay begins with a clear and engaging opening.", "______"],
          ["The introduction sets the context for the narrative.", "______"],
          ["The central idea or purpose is clear.", "______"],
          [{ text: "2. Body of the essay", rowspan: 5 }, "Events are narrated in a logical sequence.", "______"],
          ["Descriptive details are used.", "______"],
          ["Characters and settings are clearly described.", "______"],
          ["The narrator's emotions or thoughts are shared.", "______"],
          ["The essay includes a challenge or a problem or a turning point.", "______"],
          [{ text: "3. Conclusion", rowspan: 2 }, "The essay ends with an outcome.", "______"],
          ["A lesson or a message is clearly stated.", "______"],
          [{ text: "4. Writing Style", rowspan: 2 }, "The tone is personal and engaging.", "______"],
          ["First person narration is used (for example, 'I,' 'my').", "______"],
          [{ text: "5. Language", rowspan: 2 }, "The essay uses simple and clear language.", "______"],
          ["Grammar, punctuation, and spellings are correctly used.", "______"]
        ],
        answer: [
          [{ text: "1. Introduction", rowspan: 3 }, "The essay begins with a clear and engaging opening.", "✓"],
          ["The introduction sets the context for the narrative.", "✓"],
          ["The central idea or purpose is clear.", "✓"],
          [{ text: "2. Body of the essay", rowspan: 5 }, "Events are narrated in a logical sequence.", "✓"],
          ["Descriptive details are used.", "✓"],
          ["Characters and settings are clearly described.", "✓"],
          ["The narrator's emotions or thoughts are shared.", "✓"],
          ["The essay includes a challenge or a problem or a turning point.", "✓"],
          [{ text: "3. Conclusion", rowspan: 2 }, "The essay ends with an outcome.", "✓"],
          ["A lesson or a message is clearly stated.", "✓"],
          [{ text: "4. Writing Style", rowspan: 2 }, "The tone is personal and engaging.", "✓"],
          ["First person narration is used (for example, 'I,' 'my').", "✓"],
          [{ text: "5. Language", rowspan: 2 }, "The essay uses simple and clear language.", "✓"],
          ["Grammar, punctuation, and spellings are correctly used.", "✓"]
        ]
      },
      {
        n: 3, type: "activity",
        reference: { title: "Note from the book", body: `A narrative essay focuses on sharing a personal experience to convey a specific lesson, a reflection, or an idea. It has an introduction, a body, and a conclusion.` },
        question: `Now, write a narrative essay based on any one of the situations given below.<br>• The Day I Learnt the Value of Teamwork<br>• A Small Act of Kindness that Made a Difference`,
        answer: [
          "*(Personal answer - sample.)*",
          "**The Day I Learnt the Value of Teamwork**",
          "It was the morning of our school's Annual Day, and our class had to put up a skit in only two days. At first, everyone wanted the main role, and we argued so much that nothing got done. I felt worried and a little angry.",
          "Our teacher, Mrs. Sharma, then asked us to sit in a circle. She told us that a play is like a machine in which every part matters. We decided that each of us would take the work that we did best. Meera wrote the dialogues, Arjun made the props, I took charge of the music and the others rehearsed. Whenever someone forgot a line, another child gently helped.",
          "On the day of the show, the hall echoed with applause. We won the first prize. I realised that none of us could have done it alone. Teamwork means listening to each other, sharing the work and celebrating the success together."
        ]
      }
    ]
  }
];
