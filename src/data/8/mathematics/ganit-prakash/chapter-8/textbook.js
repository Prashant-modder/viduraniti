import { barModel, groupedBars } from "@/lib/mathsvg";
export const meta = { title: "Fractions in Disguise", status: "draft", tags: ["Percentages", "Interest", "Ganita Prakash Part 2"] };

export const intro =
  "Every percentage is a fraction in disguise: a fraction whose denominator is 100. This chapter shows how to move between fractions, decimals and percentages, and how to use them for change, discounts and interest.";

export const parts = [
  {
    heading: "Fractions as percentages",
    explain: [
      "**Per cent** means *per hundred*. So $35\\% = \\dfrac{35}{100} = 0.35$.",
      "**Converting**",
      "- Fraction to percentage: multiply by 100. $\\dfrac{3}{4} = \\dfrac{3}{4} \\times 100\\% = 75\\%$.",
      "- Decimal to percentage: $0.07 = 7\\%$.",
      "- Percentage to fraction: put it over 100 and simplify. $12.5\\% = \\dfrac{125}{1000} = \\dfrac{1}{8}$.",
      "**Percentage of a quantity.** $p\\%$ of $Q$ is $\\dfrac{p}{100} \\times Q$. For example, $7\\%$ of 10 kg is $0.7$ kg, which is 700 g.",
    ].join("\n"),
    glossary: [{ word: "Per cent", meaning: "Out of 100." }],
  },
  {
    heading: "Bar models",
    figure: { svg: barModel({ parts: 5, shaded: 4, whole: 75 }), alt: "A bar split into 5 equal parts of 20 percent each, with 4 parts shaded", caption: "If the whole bar is 75, each part is 15 and 4 parts make 60." },
    explain: [
      "A **bar model** is a bar cut into equal parts. The whole bar is 100%.",
      "If a bar has 5 equal parts, each part is $100\\% \\div 5 = 20\\%$. If the whole bar stands for 75, then each part is $75 \\div 5 = 15$. So 4 parts are $4 \\times 15 = 60$.",
      "Bar models help you find the whole when only a part is known, and compare two quantities.",
    ].join("\n\n"),
  },
  {
    heading: "More than 100%",
    explain: [
      "A percentage can be greater than 100%. It means the quantity is larger than the one you compare it with.",
      "If a plant is now 150% of its earlier height, it has grown to $1.5$ times that height. A value of 200% means exactly double.",
    ].join("\n\n"),
  },
  {
    heading: "Increase and decrease",
    explain: [
      "$$\\text{Percentage change} = \\frac{\\text{change}}{\\text{original value}} \\times 100\\%$$",
      "Always divide by the **original** value.",
      "**Example.** A price rises from 80 to 100. The change is 20, so the increase is $\\dfrac{20}{80} \\times 100\\% = 25\\%$.",
      "**Successive changes.** A 20% rise followed by a 20% fall does not bring you back. Start with 100. After the rise it is 120. A 20% fall takes off 24, leaving 96. The net change is a 4% fall.",
      "**Discount** is a percentage taken off the marked price: selling price $=$ marked price $\\times \\left(1 - \\dfrac{d}{100}\\right)$.",
    ].join("\n\n"),
    glossary: [{ word: "Marked price", meaning: "The price printed on an item before any discount." }],
  },
  {
    heading: "Simple interest",
    explain: [
      "When you borrow or save money, the extra amount paid is **interest**. The money itself is the **principal** ($P$). The yearly rate is $R\\%$ and the time is $T$ years.",
      "$$SI = \\frac{P \\times R \\times T}{100}, \\qquad A = P + SI$$",
      "In simple interest the interest is the same every year, because it is always worked out on the original principal.",
      "**Example.** On ₹5000 at 8% a year for 3 years, $SI = \\dfrac{5000 \\times 8 \\times 3}{100} = ₹1200$.",
    ].join("\n\n"),
    glossary: [
      { word: "Principal", meaning: "The money borrowed or saved at the start." },
      { word: "Interest", meaning: "The extra money paid for using someone else's money." },
    ],
  },
  {
    heading: "Compound interest",
    figure: { svg: groupedBars({ labels: ["Year 1", "Year 2", "Year 3"], series: [{ name: "Simple", values: [11000, 12000, 13000] }, { name: "Compound", values: [11000, 12100, 13310] }], unit: "₹" }), alt: "Bars comparing the amount under simple and compound interest on 10000 rupees at 10 percent over 3 years", caption: "₹10000 at 10% a year. The gap grows each year." },
    explain: [
      "In **compound interest**, each year's interest is added to the principal. The next year's interest is then worked out on this larger amount, so you earn interest on interest.",
      "$$A = P\\left(1 + \\frac{R}{100}\\right)^n, \\qquad CI = A - P$$",
      "Here $n$ is the number of years.",
      "**Example.** ₹10000 at 10% a year for 2 years. $A = 10000 \\times 1.1 \\times 1.1 = ₹12100$, so $CI = ₹2100$. Simple interest would give only ₹2000.",
    ].join("\n\n"),
    glossary: [{ word: "Compound interest", meaning: "Interest worked out on the principal plus the interest already added." }],
  },
  {
    heading: "Depreciation",
    explain: [
      "Many things lose value as they age, such as a phone or a scooter. This fall in value is **depreciation**. If the value drops by $R\\%$ each year, it behaves like compound interest in reverse.",
      "$$V = P\\left(1 - \\frac{R}{100}\\right)^n$$",
      "**Example.** A scooter worth ₹50000 loses 10% of its value each year. After 2 years: $V = 50000 \\times 0.9 \\times 0.9 = ₹40500$.",
    ].join("\n\n"),
    glossary: [{ word: "Depreciation", meaning: "The fall in the value of something over time." }],
  },
]; 