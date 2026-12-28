import { INDEX_ESSAYS } from "./insights";

// The first essay opens the path. Each subsequent entry explains the transition.
const paths = [
  {
    name: "Discovery",
    question: "How do you find a hormone?",
    first: "the-first-word",
    next: [
      { slug: "the-hormone-discovered-twice", bridge: "An intestinal extract revealed secretin. What did a strain of mice reveal about leptin?" },
      { slug: "the-hormone-found-after-its-drug", bridge: "A mutation led researchers to leptin. In the search for ghrelin, they already had a receptor and a drug." },
    ],
  },
  {
    name: "Mechanisms",
    question: "What changes a signal?",
    first: "two-residues-apart",
    next: [
      { slug: "the-receptor-outlived-the-drug", bridge: "Oxytocin and vasopressin differ at two positions. What changes when the receptor itself gains a partner?" },
      { slug: "the-pulse-is-the-message", bridge: "A partner changes what the calcitonin receptor recognizes. At the GnRH receptor, timing changes the response." },
    ],
  },
  {
    name: "Pharmacokinetics",
    question: "How does a peptide reach the blood and stay there?",
    first: "getting-the-molecule-in",
    next: [
      { slug: "the-lizard-that-ate-twice-a-year", bridge: "Once a peptide reaches the blood, enzymes get a turn. How did exendin-4 escape the cut that inactivates GLP-1?" },
      { slug: "peptide-half-life-engineering", bridge: "Exendin-4 resists cleavage by DPP-4. How does binding to albumin extend semaglutide’s time in circulation?" },
    ],
  },
];

function indexedEssay(slug: string) {
  const post = INDEX_ESSAYS.find(essay => essay.slug === slug);
  if (!post) throw new Error(`Missing indexed essay in reading path: ${slug}`);
  return post;
}

export const readingPaths = paths.map(({ first, next, ...path }) => {
  const essays = [indexedEssay(first), ...next.map(step => indexedEssay(step.slug))];
  return { ...path, essays, next, minutes: essays.reduce((sum, post) => sum + post.readingMinutes, 0) };
});

export function readingStepFor(slug: string) {
  for (const { name, essays, next } of readingPaths) {
    const index = essays.findIndex(post => post.slug === slug);
    if (index < 0) continue;
    if (index === essays.length - 1) return { name, end: true as const };
    return {
      name, end: false as const, post: essays[index + 1],
      bridge: next[index].bridge, position: index + 2, total: essays.length,
    };
  }
}
