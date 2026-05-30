export const ANALYSIS_RESULT = {
  documentName: "HDFC_HomeLoan_Agreement_2024.pdf",
  healthScore: 34,
  verdict: "NEGOTIATE" as const,
  verdictSubtext: "3 clauses could cost you ₹6.8L extra",
  totalExposure: "₹6.8L",
  confidence: 74,

  risks: [
    {
      id: "r1",
      title: "Prepayment lock-in for 3 years",
      impact: "₹1.2L loss",
      impactRaw: 120000,
      severity: "HIGH" as const,
      explanation:
        "You cannot close the loan or make bulk payments for 36 months. If your income improves, you're trapped. SBI and ICICI charge zero prepayment on floating-rate loans.",
      pageRef: "Page 4, Section 7.2",
    },
    {
      id: "r2",
      title: "Floating rate with no cap clause",
      impact: "+₹4,300/mo risk",
      impactRaw: 51600,
      severity: "HIGH" as const,
      explanation:
        "The rate can rise to any level with 30 days notice. At peak RBI rates in 2023, borrowers with similar loans paid ₹4,300 more every month — for years.",
      pageRef: "Page 6, Section 9.1",
    },
    {
      id: "r3",
      title: "Non-refundable processing fee",
      impact: "₹18,000 upfront",
      impactRaw: 18000,
      severity: "MEDIUM" as const,
      explanation:
        "₹18,000 is charged before verification. If the loan is rejected post-assessment, you lose it all. SBI refunds this on rejection — this lender doesn't.",
      pageRef: "Page 2, Section 3.4",
    },
  ],

  recommendation: {
    title: "Add a rate cap clause — or walk away",
    explanation:
      "A floating rate without a ceiling has cost Indian borrowers 40–60% more than projected over 7-year tenures. Negotiate a 2% cap above the current rate, or choose a fixed-rate option. This single clause is worth ₹6–8L over the loan term.",
    impact: "Saves up to ₹6.8L",
  },

  negotiationScript: {
    targetClause: "Prepayment penalty + rate cap",
    bankScript:
      '"I\'d like to proceed, but I need two changes: (1) rate cap at 10.5% regardless of RBI movement, and (2) prepayment lock-in reduced from 3 years to 1 year with no penalty after. I have competing offers from HDFC at 8.9% — I\'d prefer to stay with you if we can match on these terms."',
    emailTemplate:
      "Subject: Home Loan Application — Clause Amendment Request\n\nDear [Loan Officer],\n\nThank you for the loan offer. I wish to proceed, subject to two amendments to the agreement:\n\n1. Rate cap of 10.5% p.a. regardless of MCLR movement\n2. Prepayment allowed from Month 12 with no penalty\n\nI have competing offers at 8.9% from other lenders. Please confirm if these terms are acceptable.\n\nRegards,\n[Your Name]",
    whatsappText:
      "Hi, I have a query about my home loan offer. I need two changes before I can proceed: (1) add a 10.5% rate cap clause, and (2) reduce prepayment lock-in to 12 months. Can we discuss this? Thank you.",
  },

  shareText:
    "This loan could cost me ₹6.8L extra 😳 Found 3 hidden clauses in my home loan agreement. Check yours free at",
};

export const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer, Pune",
    avatar: "RS",
    text: "Found a prepayment trap on page 9 that my CA completely missed. Negotiated it out and saved ₹2.4L over the tenure.",
    saving: "₹2.4L saved",
  },
  {
    name: "Priya Nair",
    role: "Product Manager, Bangalore",
    avatar: "PN",
    text: "The rate cap clause advice was gold. Bank agreed within 2 emails. I almost signed without reading it properly.",
    saving: "₹3.8L saved",
  },
  {
    name: "Amit Joshi",
    role: "CA, Mumbai",
    avatar: "AJ",
    text: "I use this for my clients now. Faster than manual review, and it catches things I sometimes skim over in long documents.",
    saving: "Recommends to clients",
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Upload your loan document",
    description: "PDF from your bank, NBFC, or housing finance company",
  },
  {
    number: "02",
    title: "AI reads every clause",
    description: "Checks 47 risk signals against RBI norms and market rates",
  },
  {
    number: "03",
    title: "Get your decision report",
    description: "Accept, negotiate, or walk away — with exact ₹ numbers",
  },
];
