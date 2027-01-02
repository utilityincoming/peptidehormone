export type ResearchPrompt = {
  question: string;
  monograph?: { href: string; label: string };
};

export const RESEARCH_PROMPTS: ResearchPrompt[] = [
  {
    question: "What half-life does the semaglutide monograph record, and which label is cited?",
    monograph: { href: "/hormones/semaglutide", label: "Semaglutide monograph" },
  },
  {
    question: "How does native GLP-1 clearance differ from the catalog half-life for semaglutide?",
    monograph: { href: "/hormones/glp-1", label: "GLP-1 monograph" },
  },
  {
    question: "Which receptors does tirzepatide activate, and what half-life does the Mounjaro label give?",
    monograph: { href: "/hormones/tirzepatide", label: "Tirzepatide monograph" },
  },
  {
    question: "Retatrutide is investigational. What did the phase 2 obesity trial measure at week 48?",
    monograph: { href: "/hormones/retatrutide", label: "Retatrutide monograph" },
  },
  {
    question: "What plasma half-life does the Pitocin label give for oxytocin?",
    monograph: { href: "/hormones/oxytocin", label: "Oxytocin monograph" },
  },
  {
    question: "Why is oxytocin’s obstetric use a different question from intranasal behavioral trials?",
    monograph: { href: "/hormones/oxytocin", label: "Oxytocin monograph" },
  },
  {
    question: "What human evidence does the BPC-157 monograph actually list?",
    monograph: { href: "/hormones/bpc-157", label: "BPC-157 monograph" },
  },
  {
    question: "Does BPC-157 have an established receptor in the catalog?",
    monograph: { href: "/hormones/bpc-157", label: "BPC-157 monograph" },
  },
  {
    question: "Compare the catalog half-lives of semaglutide and tirzepatide. Which sources support each figure?",
    monograph: { href: "/tools/half-life", label: "Half-life tool" },
  },
  {
    question: "What are retatrutide’s receptor targets and current trial status?",
    monograph: { href: "/hormones/retatrutide", label: "Retatrutide monograph" },
  },
];
