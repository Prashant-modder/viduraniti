export const meta = { title: "Exam notes", status: "draft" };

export const blocks = [
  {
    type: "keypoints",
    title: "Remember",
    items: [
      "$p\\% = \\dfrac{p}{100}$.",
      "$p\\%$ of $Q = \\dfrac{p}{100} \\times Q$.",
      "Percentage change $= \\dfrac{\\text{change}}{\\text{original}} \\times 100$. Divide by the original.",
      "Percentages can exceed 100%.",
      "$SI = \\dfrac{PRT}{100}$, and $A = P + SI$.",
      "$A = P\\left(1 + \\dfrac{R}{100}\\right)^n$, and $CI = A - P$.",
      "Depreciation: $V = P\\left(1 - \\dfrac{R}{100}\\right)^n$.",
      "$CI > SI$ for more than one year at the same rate.",
    ],
  },
  {
    type: "terms",
    title: "Key terms",
    items: [
      { term: "Per cent", meaning: "Out of 100." },
      { term: "Principal", meaning: "Money borrowed or saved at the start." },
      { term: "Amount", meaning: "Principal plus interest." },
      { term: "Depreciation", meaning: "Fall in value over time." },
    ],
  },
  {
    type: "likely",
    title: "Likely questions",
    items: [
      { q: "Express $\\dfrac{7}{20}$ as a percentage.", marks: 1, a: "$\\dfrac{7}{20} \\times 100 = 35\\%$." },
      { q: "A price goes up from ₹250 to ₹300. Find the percentage increase.", marks: 2, a: "Change $= 50$. Increase $= \\dfrac{50}{250} \\times 100 = 20\\%$." },
      { q: "A price is raised by 10% and then lowered by 10%. Is the final price the same as the original?", marks: 3, a: "No. Take 100. After the rise it is 110. A 10% fall takes off 11, leaving 99. The net change is a 1% fall." },
      { q: "Find the compound interest on ₹8000 at 5% a year for 2 years.", marks: 3, a: "$A = 8000 \\times 1.05 \\times 1.05 = ₹8820$. So $CI = 8820 - 8000 = ₹820$." },
      { q: "A machine worth ₹1,00,000 depreciates 10% a year. Find its value after 2 years.", marks: 3, a: "$V = 100000 \\times 0.9 \\times 0.9 = ₹81000$." },
    ],
  },
];