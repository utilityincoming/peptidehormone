import { INDEX_ESSAYS } from "./insights";

// The first essay opens the path. Each subsequent entry explains the transition.
const paths = [
  {
    group: "Reading the evidence",
    name: "Evidence interpretation",
    question: "What did the experiment actually test?",
    followUp: { title: "Check the claim-level evidence standard", href: "/methodology#claim-tier-standard" },
    first: "the-four-letter-peptide",
    next: [
      { slug: "the-active-site-sold-as-the-whole", bridge: "Counting cell divisions leaves lifespan open. In the mouse wound study, check which fragment the researchers gave." },
      { slug: "mechanism-is-not-proof", bridge: "Even with the right molecule, the endpoint matters. In the MK-677 trial, lean mass and strength told different stories." },
    ],
  },
  {
    group: "Reading the evidence",
    name: "Clinical trials",
    question: "Which result belongs to which group?",
    followUp: { title: "Find registered trials and readouts", href: "/pipeline#phase-ladder" },
    first: "the-trial-that-hasnt-reported",
    next: [
      { slug: "finished-sooner", bridge: "A registry lists the planned groups. In REDEFINE 1, find the 302 people who received cagrilintide alone." },
      { slug: "two-numbers-one-trial", bridge: "Once you have the right group, check how the analysis handles people who stopped treatment." },
    ],
  },
  {
    group: "Reading the evidence",
    name: "Peptide engineering",
    question: "Which parts of a hormone do you keep?",
    followUp: { title: "Inspect amycretin receptor actions", href: "/hormones/amycretin#receptor-actions" },
    first: "keep-one-clause",
    next: [
      { slug: "epo-without-the-blood", bridge: "Sermorelin keeps a continuous stretch of GHRH. Cibinetide copies a patch on the folded surface of erythropoietin." },
      { slug: "the-molecule-that-is-both-halves", bridge: "Cibinetide isolates one signal. Amycretin brings two signals together in a single molecule." },
    ],
  },
  {
    group: "Foundations",
    name: "Discovery",
    question: "How do you find a hormone?",
    followUp: { title: "Trace ghrelin binding at GHSR", href: "/receptors/ghsr" },
    first: "the-first-word",
    next: [
      { slug: "the-hormone-discovered-twice", bridge: "An intestinal extract revealed secretin. What did a strain of mice reveal about leptin?" },
      { slug: "the-hormone-found-after-its-drug", bridge: "A mutation led researchers to leptin. In the search for ghrelin, they already had a receptor and a drug." },
    ],
  },
  {
    group: "Foundations",
    name: "Mechanisms",
    question: "What changes a signal?",
    followUp: { title: "Inspect the GnRH receptor", href: "/receptors/gnrhr" },
    first: "two-residues-apart",
    next: [
      { slug: "the-receptor-outlived-the-drug", bridge: "Oxytocin and vasopressin differ at two positions. What changes when the receptor itself gains a partner?" },
      { slug: "the-pulse-is-the-message", bridge: "A partner changes what the calcitonin receptor recognizes. At the GnRH receptor, timing changes the response." },
    ],
  },
  {
    group: "Foundations",
    name: "Pharmacokinetics",
    question: "How does a peptide reach the blood and stay there?",
    followUp: { title: "Compare exenatide and semaglutide half-lives", href: "/tools/half-life?picks=exenatide,semaglutide#pk" },
    first: "getting-the-molecule-in",
    next: [
      { slug: "the-lizard-that-ate-twice-a-year", bridge: "Once a peptide reaches the blood, enzymes get a turn. How did exendin-4 escape the cut that inactivates GLP-1?" },
      { slug: "peptide-half-life-engineering", bridge: "Exendin-4 resists cleavage by DPP-4. How does binding to albumin extend semaglutide’s time in circulation?" },
    ],
  },
  {
    group: "Outcomes and translation",
    name: "Clinical endpoints",
    question: "What does a scan miss?",
    followUp: { title: "Check elamipretide outcomes", href: "/hormones/ss-31#evidence" },
    first: "glp-1-muscle-preservation",
    next: [
      { slug: "bigger-not-stronger", bridge: "A DXA scan leaves strength unmeasured. What happened when a myostatin trial tested muscle size and function separately?" },
      { slug: "a-mechanism-in-search-of-a-disease", bridge: "Muscle volume and strength diverged. In Barth syndrome, look for the tests that measured how patients functioned." },
    ],
  },
  {
    group: "Outcomes and translation",
    name: "Animal models",
    question: "Which species supplied the result?",
    followUp: { title: "Compare the source species for humanin and MOTS-c", href: "/tools/half-life?picks=humanin,mots-c#pk" },
    first: "asking-the-cells-that-didnt-die",
    next: [
      { slug: "the-peptide-exercise-writes", bridge: "The humanin glucose experiment used an analog in rats. For MOTS-c, separate the men who exercised from the mice that received peptide." },
      { slug: "the-famine-without-the-slowdown", bridge: "An exercise response lasts hours. To study lifespan, researchers followed calorie-restricted mice for months." },
    ],
  },
  {
    group: "Outcomes and translation",
    name: "Molecular identity",
    question: "Does the evidence follow the fragment?",
    followUp: { title: "Inspect the KPV sequence", href: "/hormones/kpv#mechanism" },
    first: "two-ways-to-bottle-a-gland",
    next: [
      { slug: "distilled-to-three-letters", bridge: "A thymus extract contains a mixture. Which cartilage studies tested the three residues in Cartalax on their own?" },
      { slug: "the-last-three-words", bridge: "KPV also has three residues. Its parent sequence gives researchers a specific comparison to make." },
    ],
  },
  {
    group: "Appetite and metabolism",
    name: "Amylin",
    question: "How does a meal slow the next bite?",
    followUp: { title: "Compare amylin and eloralintide", href: "/tools/compare?ids=amylin,eloralintide" },
    first: "the-guts-full-report",
    next: [
      { slug: "insulins-forgotten-twin", bridge: "The gut tracks a meal as it moves. The pancreas adds a signal of its own when it releases amylin alongside insulin." },
      { slug: "the-note-without-the-incretin", bridge: "Amylin borrows the calcitonin receptor. What did the eloralintide trial measure about tolerability?" },
    ],
  },
  {
    group: "Appetite and metabolism",
    name: "Gut receptors",
    question: "What happens between meals?",
    followUp: { title: "Inspect the motilin receptor", href: "/receptors/mlnr" },
    first: "the-antibiotic-that-kept-time",
    next: [
      { slug: "the-brake-and-the-alarm", bridge: "Motilin helps time movement in the fasting gut. Once food arrives, cholecystokinin helps the gallbladder contract." },
      { slug: "why-good-hormones-make-bad-drugs", bridge: "Ending one meal and sustaining weight loss are different outcomes. A 2008 trial put the second to the test." },
    ],
  },
  {
    group: "Appetite and metabolism",
    name: "Dual agonists",
    question: "How much does each receptor contribute?",
    followUp: { title: "Compare tirzepatide and survodutide targets", href: "/tools/compare?ids=tirzepatide,survodutide" },
    first: "the-gip-paradox",
    next: [
      { slug: "not-two-drugs-in-one", bridge: "Opposite actions at GIP receptors complicate the story. What does a direct comparison of tirzepatide and semaglutide settle?" },
      { slug: "the-arm-that-points-at-the-liver", bridge: "Survodutide pairs GLP-1 with glucagon activity. The challenge shifts to separating liver effects from weight loss." },
    ],
  },
  {
    group: "Signals and targets",
    name: "Muscle signaling",
    question: "How many signals share a receptor?",
    followUp: { title: "Explore shared targets at ActRIIB", href: "/receptors/acvr2b" },
    first: "four-ways-to-hear-a-hormone",
    next: [
      { slug: "born-switched-off", bridge: "The receptor is only part of the story. Myostatin first has to break free of its own propeptide." },
      { slug: "one-receptor-a-whole-family", bridge: "Once released, myostatin shares receptor machinery with other ligands. Which ones does a blocker reach?" },
    ],
  },
  {
    group: "Signals and targets",
    name: "Growth signals",
    question: "What happens after a growth hormone pulse?",
    followUp: { title: "Inspect the IGF-1 receptor", href: "/receptors/igf1r" },
    first: "two-ways-to-ask-for-growth",
    next: [
      { slug: "the-other-pedal", bridge: "Growth hormone measurements capture the pulse. Follow its downstream messenger, IGF-1, into a muscle cell." },
      { slug: "igf-1-lr3", bridge: "IGF-1 also binds proteins in circulation. What changes when arginine occupies position three?" },
    ],
  },
  {
    group: "Signals and targets",
    name: "Triple agonists",
    question: "Why add glucagon to a glucose treatment?",
    followUp: { title: "Compare GLP-1, glucagon and retatrutide", href: "/tools/compare?ids=glp-1,glucagon,retatrutide" },
    first: "the-hormone-we-tried-to-block",
    next: [
      { slug: "is-there-a-glp-4", bridge: "Glucagon became one target in a three-receptor design. Where did the name GLP-4 come from?" },
      { slug: "the-triple-agonist", bridge: "With the three targets identified, turn to the two weight estimates reported for retatrutide in TRIUMPH-1." },
    ],
  },
  {
    group: "Products and public records",
    name: "Batch records",
    question: "Which vial does the record cover?",
    followUp: { title: "Check what a lot report covers", href: "/available#without-a-link" },
    first: "where-the-powder-comes-from",
    next: [
      { slug: "how-to-read-a-peptide-coa", bridge: "A filling run leaves a lot number. Match it to the certificate before reading the purity result." },
      { slug: "bacteriostatic-water-the-water-that-came-back", bridge: "The same identifier matters after distribution. Follow a lot number through a recall of bacteriostatic water." },
    ],
  },
  {
    group: "Products and public records",
    name: "Compounding",
    question: "Which decision changes availability?",
    followUp: { title: "Check the lot verification standard", href: "/available#standard" },
    first: "how-peptide-compounding-rules-work",
    next: [
      { slug: "the-door-swings-both-ways", bridge: "Sections 503A and 503B set different conditions. What changes when the FDA removes a drug from its shortage list?" },
      { slug: "what-you-can-actually-get", bridge: "A shortage decision and an advisory vote carry different weight. Check what remained pending after the July 2026 vote." },
    ],
  },
  {
    group: "Products and public records",
    name: "Formulation",
    question: "What changes when a peptide dissolves?",
    followUp: { title: "Inspect glucagon properties", href: "/hormones/glucagon#pharmacokinetics" },
    first: "how-to-reconstitute-peptides",
    next: [
      { slug: "when-the-mix-goes-solid", bridge: "Water introduces a risk of hydrolysis. Cloudiness raises a separate question about molecules gathering together." },
      { slug: "permeation-enhancers", bridge: "Keeping a peptide dissolved solves only one problem. Where do SNAC and sodium caprate act along the digestive tract?" },
    ],
  },
  {
    group: "Hormones in context",
    name: "Bone signaling",
    question: "Why does timing matter to bone?",
    followUp: { title: "Inspect the shared PTH1 receptor", href: "/receptors/pth1r" },
    first: "the-hormone-built-to-stay-home",
    next: [
      { slug: "teriparatide-backwards", bridge: "PTHrP and parathyroid hormone share a receptor. What happens when teriparatide activates it in short pulses?" },
      { slug: "how-to-read-peptide-dosing", bridge: "A pulse has a duration. Look at the Forteo label to see how a dose and its interval fit together." },
    ],
  },
  {
    group: "Hormones in context",
    name: "Hormone feedback",
    question: "What does a hormone pulse set in motion?",
    followUp: { title: "Trace hCG signaling at LHCGR", href: "/receptors/lhcgr" },
    first: "the-chain-of-command",
    next: [
      { slug: "the-neuron-behind-the-hot-flash", bridge: "Cortisol feeds back on the glands that control its release. In the reproductive system, what happens when estrogen feedback weakens?" },
      { slug: "the-rest-of-the-cascade", bridge: "Follow an LH pulse from the pituitary to the testis. How much of the response shows up in a blood testosterone test?" },
    ],
  },
  {
    group: "Hormones in context",
    name: "Heart and circulation",
    question: "What does a blood level tell us about the heart?",
    followUp: { title: "Inspect adiponectin receptor evidence", href: "/receptors/adipor1" },
    first: "the-heart-is-a-gland",
    next: [
      { slug: "what-is-apelin", bridge: "A stretched heart releases natriuretic peptides. When researchers infused apelin, what changed in the heart and arteries?" },
      { slug: "the-fat-hormone-that-falls-as-fat-rises", bridge: "An infusion tests what happens when a signal changes. Why is a high adiponectin reading in heart failure harder to interpret?" },
    ],
  },
  {
    group: "From claims to clinical questions",
    name: "GLP-1 treatment",
    question: "What happens when treatment stops?",
    followUp: { title: "Check semaglutide outcomes", href: "/hormones/semaglutide#evidence" },
    first: "glp-1-signaling",
    next: [
      { slug: "one-molecule-five-approvals", bridge: "GLP-1 changes how beta cells respond to glucose. Which clinical outcomes did the FDA review for semaglutide?" },
      { slug: "when-the-drug-works-too-well", bridge: "An approval describes outcomes during treatment. The STEP 1 extension followed participants for a year after semaglutide stopped." },
    ],
  },
  {
    group: "From claims to clinical questions",
    name: "Control groups",
    question: "What makes a comparison fair?",
    followUp: { title: "Read the AOD-9604 evidence record", href: "/hormones/aod-9604#evidence" },
    first: "early-adopters-catalog",
    next: [
      { slug: "a-switch-not-a-supply", bridge: "A forum post leaves the comparison open. In a proposed test of a copper peptide cream, the other cheek would supply the control." },
      { slug: "the-half-that-did-nothing", bridge: "The cream experiment is a proposal. In the AOD-9604 trial, both groups received diet and exercise support. What did the placebo comparison show?" },
    ],
  },
  {
    group: "From claims to clinical questions",
    name: "Brain and behavior",
    question: "Which measurements support a behavioral claim?",
    followUp: { title: "Inspect the oxytocin receptor", href: "/receptors/oxtr" },
    first: "the-touch-deficit",
    next: [
      { slug: "written-for-the-brain", bridge: "A blood sample leaves brain exposure uncertain. Compare what researchers measured in a rat hippocampus with what patients reported about anxiety." },
      { slug: "read-by-the-brain", bridge: "An anxiety score measures one outcome. In alcohol research, how does counting drinks differ from counting drinking days?" },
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
  return { ...path, id: `path-${first}`, essays, next, minutes: essays.reduce((sum, post) => sum + post.readingMinutes, 0) };
});

export function readingStepFor(slug: string) {
  for (const { name, essays, next, followUp } of readingPaths) {
    const index = essays.findIndex(post => post.slug === slug);
    if (index < 0) continue;
    if (index === essays.length - 1) return { name, end: true as const, followUp };
    return {
      name, end: false as const, post: essays[index + 1],
      bridge: next[index].bridge, position: index + 2, total: essays.length,
    };
  }
}

export function pathsForFamily(family: string) {
  return readingPaths.filter(path => path.essays.filter(post => post.family === family).length >= 2);
}
