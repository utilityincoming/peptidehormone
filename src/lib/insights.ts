// Long-form editorial deep-dives — the "depth over benefits" layer. Metadata
// lives here for the index + cross-links; each article body is a hand-authored
// page under src/app/insights/[slug] for full control over diagrams and layout.
//
// Adding an essay: create src/app/insights/<slug>/page.tsx (and an
// opengraph-image if you want a card), then append an Insight here. Title,
// dek, and canonical come from that page's metadata; `hormones` is what
// links the essay onto molecule pages and molecule pages back to the essay.
// Put the entry at the top of INSIGHTS so recentInsights() treats it as new.
// Set featuredRank only when it should lead the homepage rail.

export interface Insight {
  slug: string;
  title: string;
  dek: string;
  summary: string;
  published: string;
  writer?: string;
  draftTopic?: string;
  /** Family slug this piece anchors to (for accent + cross-links). */
  family: string;
  /**
   * Catalog molecules this piece genuinely treats, most-central first. Drives
   * the "Go deeper" cross-link surfaced in each hormone monograph's sidebar —
   * the first slug is the primary subject. Omit for site-level essays
   * (delivery, sourcing, availability) that don't sit on any one molecule.
   */
  hormones?: string[];
  readingMinutes: number;
  /** Documented change to a finding or its source. Omit for bulk maintenance. */
  updated?: string;
  /**
   * Editor's-pick rank for the homepage rail (lower sorts earlier). Omit to
   * keep a piece out of the featured set. See {@link featuredInsights}.
   */
  featuredRank?: number;
}

export const INSIGHTS: Insight[] = [
  {
    slug: "thymosin-alpha-1-during-a-cold",
    published: "2026-12-29",
    title: "The immune system was already making it",
    dek: "Five days after exposure to a cold virus, two groups of volunteers had higher thymosin alpha-1 levels. Cortisol rose too. Did the two move together in each person?",
    summary: "Thymosin alpha-1 rose during experimental colds. Individual blood tests told a different story from the group averages.",
    family: "repair",
    hormones: ["thymosin-alpha-1"],
    readingMinutes: 3,
  },
  {
    slug: "thymosin-alpha-1-dosing-whole-vial-protocols",
    published: "2026-12-29",
    title: "How much is a whole vial?",
    dek: "A vial of Zadaxin contains 1.6 mg of thymosin alpha-1. A second vial says 10 mg. What would it take to call either one a dose for a cold?",
    summary: "A 10 mg thymosin alpha-1 label lists 6.25 times the amount in Zadaxin. Neither sepsis trial tested cold treatment.",
    family: "repair",
    hormones: ["thymosin-alpha-1"],
    readingMinutes: 4,
  },
  {
    slug: "thymosin-alpha-1-formulations-and-exposure",
    published: "2026-12-29",
    title: "The same peptide, a different exposure",
    dek: "Nine volunteers each received three formulations of thymosin alpha-1. All three peaked within a similar window. One reached a higher concentration.",
    summary: "Nine volunteers received three thymosin alpha-1 formulations. One produced a higher peak concentration and greater total exposure.",
    family: "repair",
    hormones: ["thymosin-alpha-1"],
    readingMinutes: 3,
  },
  {
    slug: "the-rail-that-kept-dying",
    published: "2026-12-23",
    summary: "Crypto replaced a payment rail regulators kept killing. The rail scaled and the testing did not.",
    title: "The rail that kept dying",
    dek: "Every enforcement action moved the supply route, and the payment rail followed it. Growth hormone is the purest case, and the first to run out of routes.",
    family: "growth-repair",
    hormones: ["growth-hormone"],
    readingMinutes: 11,
  },
  {
    slug: "bacteriostatic-water-the-water-that-came-back",
    published: "2026-12-22",
    updated: "2026-12-29",
    draftTopic: "benzyl alcohol exposure in premature infants",
    summary: "Hospira’s 30 mL bacteriostatic water vial returned during a shortage. Years earlier, six characters singled out the recalled batch.",
    title: "The water that came back",
    dek: "How did Hospira’s 30 mL vial of bacteriostatic water come back into stock while the FDA still listed a shortage?",
    family: "growth-repair",
    readingMinutes: 6,
  },
  {
    slug: "the-four-letter-peptide",
    published: "2026-11-29",
    summary: "Epitalon’s developers counted how often human fibroblasts divided in a dish. Nobody measured a lifespan in that experiment.",
    updated: "2026-12-13",
    hormones: ["epitalon"],
    title: "The four-letter peptide",
    dek: "At passage 34 the control fibroblasts stopped dividing. Ten passages later the cells exposed to Epitalon were still growing.",
    family: "repair",
    readingMinutes: 5,
  },
  {
    slug: "the-residue-argument",
    published: "2026-11-22",
    summary: "One change near the tip of GLP-1 frustrates DPP-4. The enzyme usually cuts there within minutes.",
    title: "The residue argument",
    dek: "The enzyme DPP-4 cuts GLP-1 near one end. Change the residue at the cut and the enzyme loses its grip. A similar economy of changes runs through drugs for prostate cancer and bed-wetting.",
    family: "incretins-metabolic",
    hormones: ["semaglutide", "exenatide", "leuprolide", "vasopressin"],
    readingMinutes: 9,
  },
  {
    slug: "the-clock-under-the-list",
    published: "2026-11-19",
    updated: "2026-12-13",
    summary: "Growth hormone stayed elevated for six days or more after CJC-1295. IGF-1 stayed up for nine to eleven.",
    hormones: ["cjc-1295", "ipamorelin", "tesamorelin", "bpc-157", "semaglutide"],
    title: "The clock under the list",
    dek: "A modified lysine at position 30 ties CJC-1295 to albumin. Leave it off and the human half-life estimate goes with it.",
    family: "growth-repair",
    readingMinutes: 4,
  },
  {
    slug: "what-is-apelin",
    published: "2026-11-18",
    summary: "Apelin makes the heart contract harder while arteries relax. Its brief life in blood complicates both effects.",
    hormones: ["apelin", "elabela"],
    title: "A stronger beat at a lower pressure",
    dek: "During an infusion of apelin, the heart pumps more blood while resistance in the arteries falls. Stop the drip and the short life of the peptide becomes the problem.",
    family: "cardiovascular",
    readingMinutes: 12,
  },
  {
    slug: "when-the-mix-goes-solid",
    published: "2026-11-16",
    summary: "Glucagon molecules sometimes gather into fibrils. Opposite charges also draw dissolved peptides together until the mixture clouds.",
    updated: "2026-12-13",
    hormones: ["glucagon", "insulin", "pramlintide", "amylin"],
    title: "When the mix goes solid",
    dek: "A clear mixture turns cloudy. A few minutes later it pulls into threads. The peptides in the vial have started to leave solution, and the concentration on the label no longer tells you what remains dissolved.",
    family: "incretins-metabolic",
    readingMinutes: 12,
  },
  {
    slug: "how-to-read-peptide-dosing",
    published: "2026-11-15",
    draftTopic: "A dose means different things in a mouse experiment, clinical protocol, and product label. Learn which comparisons the underlying evidence can support.",
    summary: "Compare milligrams per kilogram in a mouse study with milligrams per dose on a prescription label. The denominator changes the comparison.",
    title: "How to read a peptide dose: four kinds of milligram",
    dek: "A milligram on a label, a milligram in a trial protocol, a milligram in a mouse paper, and a milligram in a group chat are not the same object. Mixing them is how people 10× a compounded GLP-1, or treat a research-chemical range as if it were Wegovy. How to tell the four kinds apart, which number the documented-range box actually reports, and why the start of a titration is not the dose the trial judged.",
    family: "growth-repair",
    readingMinutes: 10,
  },
  {
    slug: "one-molecule-five-approvals",
    published: "2026-11-14",
    draftTopic: "Five FDA decisions expanded selected uses of injectable semaglutide. Each approval linked a particular product and population to evidence from specific trials.",
    summary: "Five FDA decisions changed what doctors could prescribe semaglutide for. Each rested on a different patient population.",
    title: "One molecule, five approvals",
    dek: "Five FDA decisions cover the same molecule. One rests on a change in weight, another on cardiovascular events, another on a liver biopsy.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "two-numbers-one-trial",
    published: "2026-11-14",
    draftTopic: "One retatrutide trial reported two weight-loss estimates. Their difference turns on how each analysis handles participants who interrupted treatment or stopped altogether.",
    summary: "One retatrutide trial yielded two weight-loss estimates. The difference starts with participants who stopped treatment.",
    title: "Two numbers, one trial",
    dek: "Retatrutide’s pivotal trial reported 25.0% weight loss at the top dose. It also reported 28.3%, for the same people at the same week. Neither is an error: one counts what happened to everyone assigned the drug, the other models what would have happened had nobody stopped. Every modern obesity trial reports both, the label carries the smaller and the headline the larger, and the gap is wide enough to reorder drugs when the two kinds are mixed. What an estimand is, why the gap varies, and which number to use for what.",
    family: "incretins-metabolic",
    readingMinutes: 8,
  },
  {
    slug: "how-peptide-compounding-rules-work",
    published: "2026-11-14",
    draftTopic: "US peptide compounding rules depend on the substance, the pharmacy, and the current regulatory record. Follow the distinctions behind the changing headlines.",
    summary: "Section 503A starts with a patient’s prescription. Section 503B starts with an outsourcing facility.",
    title: "Can a pharmacy compound it? How the peptide rules work",
    dek: "An FDA committee vote, a shortage listing and a pharmacy’s authority to fill a prescription each have a different paper trail. Start with the pharmacy and the date.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "permeation-enhancers",
    published: "2026-11-14",
    draftTopic: "SNAC and sodium caprate help peptides cross the gut barrier through different mechanisms. Compare the evidence behind two approaches to oral delivery.",
    summary: "SNAC acts in the stomach. Sodium caprate takes a different route across the gut lining.",
    title: "Two enhancers, one open safety question",
    dek: "SNAC and sodium caprate (C10) help peptides cross the gastrointestinal barrier, but they are not the same enhancer. What they change, whether the lining recovers, what might cross alongside the drug, and why neither ‘leaky gut’ panic nor food-additive reassurance answers the safety question.",
    family: "incretins-metabolic",
    readingMinutes: 15,
  },
  {
    slug: "eloratzp",
    published: "2026-11-14",
    summary: "EloraTZP pairs eloralintide with tirzepatide. The combination adds an amylin signal to two incretin signals.",
    hormones: ["eloralintide", "tirzepatide", "cagrilintide", "amycretin", "amylin"],
    title: "Two families, one syringe",
    dek: "At EASD in September 2026, Lilly reported 48-week results for eloralintide added to tirzepatide. The comparator that matters here is tirzepatide alone.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "glp-3-bull-case",
    published: "2026-11-14",
    updated: "2026-12-31",
    summary: "Six phase 3 reports put retatrutide to different tests. The choice of comparator changes what each result means.",
    hormones: ["retatrutide", "tirzepatide", "semaglutide", "glucagon"],
    title: "The GLP-3 bull case",
    dek: "Lilly reported 25.7% weight loss with retatrutide and 20.3% with tirzepatide in TRIUMPH-5. Those sponsor figures use a different analysis from TRIUMPH-1.",
    family: "incretins-metabolic",
    readingMinutes: 10,
  },
  {
    slug: "not-two-drugs-in-one",
    published: "2026-11-14",
    updated: "2026-12-13",
    summary: "SURMOUNT-5 put 6.5 percentage points between tirzepatide and semaglutide. How much came from the GIP receptor remains unresolved.",
    hormones: ["tirzepatide", "gip", "glp-1", "semaglutide"],
    title: "Why tirzepatide isn’t two drugs in one",
    dek: "At 72 weeks the difference in mean weight loss was 6.5 percentage points. The tempting next step is to credit all six and a half to the second receptor.",
    family: "incretins-metabolic",
    readingMinutes: 7,
  },
  {
    slug: "the-fat-hormone-that-falls-as-fat-rises",
    published: "2026-11-14",
    summary: "Fat cells release adiponectin. As fat accumulates, the concentration of that hormone in blood often falls.",
    hormones: ["adiponectin", "leptin"],
    title: "The fat hormone that falls as fat rises",
    dek: "Adiponectin is made almost entirely by fat cells and fills the blood at levels far above most hormones, yet people with more fat have less of it. Low adiponectin predicts type 2 diabetes about as reliably as any blood marker, and in mice adding it reverses insulin resistance. So why is there no adiponectin drug? Partly because the protein is too large and complex to replace, and partly because human genetics suggests it is a readout of unhealthy fat more than a cause of disease. The two adiponectin paradoxes, and what a hormone that never became a medicine has to teach.",
    family: "adipokines",
    readingMinutes: 8,
  },
  {
    slug: "the-hormone-we-tried-to-block",
    published: "2026-11-14",
    summary: "Glucagon tells the liver to release glucose. Drug designers put that same signal into a treatment aimed at metabolic disease.",
    hormones: ["glucagon", "retatrutide", "survodutide", "insulin"],
    title: "The hormone we tried to block",
    dek: "Glucagon was discovered in 1923 as the impurity in insulin extracts that pushed blood sugar the wrong way, and for most of a century it was understood as insulin’s opposite and a cause of diabetes. Drugs that blocked its receptor did lower blood sugar. They also raised liver fat, blood pressure and body weight, because raising glucose was only one of four things glucagon was telling the liver to do. The same hormone is now designed into survodutide and retatrutide for the calorie burning and liver-fat clearing the blockers took away. What the trials show, and what they cannot yet attribute to glucagon itself.",
    family: "incretins-metabolic",
    readingMinutes: 8,
  },
  {
    slug: "the-neuron-behind-the-hot-flash",
    published: "2026-11-14",
    summary: "Kisspeptin neurons in the hypothalamus helped trace hot flashes to a circuit that responds to neurokinin B.",
    hormones: ["kisspeptin", "gnrh", "lh"],
    title: "The neuron behind the hot flash",
    dek: "In 1979 researchers noticed that menopausal hot flashes arrive in step with pulses of LH, and could not say why. The answer was a single type of hypothalamic neuron that makes three peptides: kisspeptin, neurokinin B and dynorphin. It is the pulse generator of the reproductive axis, estrogen is its brake, and one of its outputs runs to the brain’s thermostat. How a peptide named after a chocolate led to that cell, how the idea was tested in both directions in people, and why the drugs that came out of it are pills that contain no peptide at all.",
    family: "reproductive-gonadal",
    readingMinutes: 8,
  },
  {
    slug: "the-hormone-found-after-its-drug",
    published: "2026-11-14",
    summary: "The ghrelin receptor had a drug before it had a known natural ligand. In 1999 researchers found that ligand in the stomach.",
    hormones: ["ghrelin", "ipamorelin"],
    title: "The hormone found after its drug",
    dek: "Ghrelin’s story runs backwards. The synthetic peptides that imitate it were made in 1984, the receptor they act on was cloned in 1996, and the hormone itself was not found until 1999, in the stomach, carrying a fatty acid no other hormone needs. It turned out to be the body’s one clear hunger signal: it rises before meals, rises when people diet, and makes them eat more. Blocking it looked like an obvious weight-loss drug and never became one. Why the hunger hormone is low in obesity, what it is actually for, and which ghrelin drugs did reach patients.",
    family: "gut-appetite",
    readingMinutes: 9,
  },
  {
    slug: "how-to-read-a-peptide-coa",
    published: "2026-11-14",
    draftTopic: "A peptide certificate of analysis covers specific tests on a particular sample. Learn how identity, purity, and lot traceability affect its interpretation.",
    summary: "Start with the lot number. A certificate for the next batch tells you nothing about the vial in your hand.",
    title: "How to read a peptide COA: what the certificate can and can’t prove",
    dek: "A laboratory tests the sample it receives. Before you read the purity figure on a certificate of analysis, match its lot number to the vial.",
    family: "growth-repair",
    readingMinutes: 9,
  },
  {
    slug: "four-ways-to-hear-a-hormone",
    published: "2026-10-25",
    draftTopic: "Peptide hormones use a limited set of receptor systems. Following the signal inside the cell reveals relationships across otherwise unfamiliar molecule families.",
    summary: "GLP-1 and insulin both act on cells. One receptor calls on a G protein, the other carries its own kinase.",
    updated: "2026-12-13",
    title: "Four ways to hear a hormone",
    dek: "A gut hormone and a bone hormone arrive at different cells. Follow each signal across the cell membrane and four recurring receptor systems come into view.",
    family: "incretins-metabolic",
    readingMinutes: 13,
  },
  {
    slug: "mechanism-is-not-proof",
    published: "2026-10-18",
    draftTopic: "A plausible receptor mechanism supports a different claim from clinical benefit. Follow the steps between molecular experiments and measured outcomes in people.",
    summary: "Older adults on MK-677 gained lean mass but not strength. Why a plausible receptor mechanism falls short of proof of clinical benefit.",
    title: "Mechanism is not proof",
    dek: "In a randomized trial of MK-677, older adults gained lean mass. Their strength did not improve. Both findings belong to the same experiment.",
    family: "incretins-metabolic",
    readingMinutes: 12,
  },
  {
    slug: "keep-one-clause",
    published: "2026-10-18",
    updated: "2026-12-13",
    summary: "Sermorelin keeps 29 residues of a 44-residue hormone. That fragment once tested how much growth hormone the pituitary released.",
    hormones: ["alpha-msh", "kpv", "acth", "ara-290", "aod-9604", "sermorelin"],
    title: "Keep one clause",
    dek: "Sermorelin ends at arginine 29. Tesamorelin goes on to leucine 44. A pituitary test put the shorter chain to work.",
    family: "melanocortins",
    readingMinutes: 5,
  },
  {
    slug: "the-body-keeps-time",
    published: "2026-10-18",
    summary: "Give the pituitary GnRH in pulses and it responds. Keep the signal on and the response fades.",
    hormones: ["gnrh", "pth", "growth-hormone", "insulin"],
    title: "The body keeps time",
    dek: "The pituitary reads the pauses between bursts of GnRH. Hold the signal steady and the gland eventually turns down its response.",
    family: "reproductive-gonadal",
    readingMinutes: 13,
  },
  {
    slug: "the-half-that-did-nothing",
    published: "2026-10-12",
    summary: "The obesity trial enrolled 536 adults. At 12 weeks, no oral AOD-9604 dose showed a significant weight-loss advantage over placebo.",
    updated: "2026-12-13",
    hormones: ["aod-9604", "growth-hormone", "igf-1"],
    title: "The half that did nothing",
    dek: "One account of the AOD-9604 trial counts 536 people. Another counts 502. Four weeks of diet, exercise and placebo separated enrollment from randomization.",
    family: "growth-repair",
    readingMinutes: 4,
  },
  {
    slug: "the-gene-the-parents-fight-over",
    published: "2026-10-12",
    summary: "Usually the paternal copy of IGF2 speaks. In some tissues the normally silent maternal copy joins in.",
    hormones: ["igf-2", "igf-1", "insulin"],
    title: "The gene the parents fight over",
    dek: "Most cells carry two copies of IGF2. In many tissues the copy inherited from the father does nearly all the work.",
    family: "growth-repair",
    readingMinutes: 11,
  },
  {
    slug: "read-by-the-brain",
    published: "2026-10-12",
    summary: "Two psychiatric indications bring brenipatide beyond weight loss. One trial endpoint counts a return to drinking.",
    hormones: ["brenipatide", "glp-1", "gip", "tirzepatide", "semaglutide"],
    title: "Read by the brain",
    dek: "One brenipatide trial tracks drinking patterns. Another counts days to a depressive relapse. Neither question has an answer in a semaglutide trial.",
    family: "incretins-metabolic",
    readingMinutes: 11,
  },
  {
    slug: "the-chain-of-command",
    published: "2026-10-12",
    summary: "The hypothalamus signals the pituitary, which signals the adrenal cortex. Cortisol then feeds back on the first two glands.",
    hormones: ["crh", "acth", "trh"],
    title: "The chain of command",
    dek: "A short pulse from the hypothalamus reaches the pituitary. By the time the adrenal cortex releases cortisol, the message has changed molecules twice.",
    family: "neuropeptides",
    readingMinutes: 11,
  },
  {
    slug: "epo-without-the-blood",
    published: "2026-10-12",
    summary: "Cibinetide copies a patch of erythropoietin. Researchers tested its effects on nerves separately from red blood cell production.",
    hormones: ["ara-290"],
    title: "EPO without the blood",
    dek: "In a four-week trial of ARA-290 in 22 people with sarcoidosis, the neuropathy questionnaire and the pain inventory gave different answers.",
    family: "repair",
    readingMinutes: 10,
  },
  {
    slug: "two-residues-apart",
    published: "2026-10-12",
    summary: "Oxytocin and vasopressin each have nine residues. Only two positions differ.",
    hormones: ["vasopressin", "oxytocin"],
    title: "Two residues apart",
    dek: "In 1953 Vincent du Vigneaud and colleagues synthesized oxytocin. Vasopressin shares its nine-residue ring-and-tail structure. Two substitutions separate them.",
    family: "neuropeptides",
    readingMinutes: 12,
  },
  {
    slug: "the-door-swings-both-ways",
    published: "2026-10-12",
    draftTopic: "A molecule’s sequence stays fixed as its regulatory status changes. Follow how public records alter what readers can establish about current access.",
    summary: "Semaglutide left the FDA shortage list in February 2025. Why does a delisting carry more weight than a committee vote?",
    title: "The door swings both ways",
    dek: "Tirzepatide left the US shortage list in December 2024. A committee recommendation on bulk substances in July 2026 answered a separate legal question.",
    family: "incretins-metabolic",
    readingMinutes: 10,
  },
  {
    slug: "teriparatide-backwards",
    published: "2026-10-12",
    summary: "The first 34 residues of parathyroid hormone form teriparatide. Short pulses favor bone formation.",
    hormones: ["pth", "pthrp", "calcitonin"],
    title: "Teriparatide, backwards",
    dek: "Daily injections of the first 34 residues of parathyroid hormone reduced fracture risk in a clinical trial. Continuous exposure shifts the balance of bone remodeling.",
    family: "calcium-bone",
    readingMinutes: 11,
  },
  {
    slug: "the-off-switch",
    published: "2026-10-12",
    summary: "Somatostatin acts through five receptor subtypes. Longer-lived analogs favor particular members of that family.",
    hormones: ["somatostatin", "octreotide", "lanreotide", "pasireotide"],
    title: "The off switch",
    dek: "Somatostatin suppresses growth hormone in the pituitary and insulin in the pancreas. Five receptor subtypes help explain where the analogs act.",
    family: "growth-repair",
    readingMinutes: 11,
  },
  {
    slug: "the-hormone-discovered-twice",
    published: "2026-10-12",
    summary: "Mice with inherited obesity led researchers to leptin. Replacing a missing hormone worked differently from overcoming resistance.",
    hormones: ["leptin", "adiponectin", "amylin", "pramlintide"],
    title: "The hormone discovered twice",
    dek: "In 1994 researchers cloned the gene behind obesity in the ob/ob mouse. The hard part came later, when they tried replacing leptin in people who already had plenty.",
    family: "adipokines",
    readingMinutes: 12,
  },
  {
    slug: "the-clock-you-cant-audit",
    published: "2026-10-12",
    summary: "Epitalon’s developers reported longer telomeres in cultured cells. Independent replication remains scarce.",
    updated: "2026-12-13",
    hormones: ["epitalon"],
    title: "The clock you can't audit",
    dek: "The St Petersburg group that developed Epitalon also reported its effects on telomeres. Follow the citations back to the experiments and count how many independent laboratories appear.",
    family: "repair",
    readingMinutes: 11,
  },
  {
    slug: "the-packet-and-the-peptide",
    published: "2026-11-19",
    summary: "An FDA committee considered Epitalon free base. Its recommendation left a separate regulatory decision ahead.",
    hormones: ["epitalon"],
    title: "The packet and the peptide",
    dek: "In July 2026 an advisory committee recommended Epitalon free base for the 503A bulks list. Read the vote alongside the FDA review and separate the compounding question from the longevity claim.",
    family: "repair",
    readingMinutes: 12,
  },
  {
    slug: "written-for-the-brain",
    published: "2026-10-12",
    summary: "A Semax study measured proteins in rat hippocampus. A Selank study measured anxiety in 62 patients.",
    hormones: ["semax", "selank", "dsip"],
    title: "Written for the brain",
    dek: "One paper follows a signal in a rat hippocampus. The other compares anxiety scores in patients taking Selank or medazepam. The two experiments travel together under the word nootropic.",
    family: "neuropeptides",
    readingMinutes: 12,
  },
  {
    slug: "the-molecule-that-is-both-halves",
    published: "2026-10-12",
    summary: "Amycretin puts GLP-1 and amylin activity in one molecule. Its trials test both tablets and injections.",
    hormones: ["amycretin", "amylin", "cagrilintide", "semaglutide", "eloralintide"],
    title: "The molecule that is both halves",
    dek: "CagriSema puts two molecules in the same treatment. Amycretin puts both signals on a single chain. That change leaves less room to adjust one signal at a time.",
    family: "incretins-metabolic",
    readingMinutes: 12,
  },
  {
    slug: "two-ways-to-ask-for-growth",
    published: "2026-10-12",
    updated: "2026-12-13",
    summary: "A week after albumin-binding CJC-1295, growth hormone rose 7.5-fold between pulses. Pulse frequency and magnitude held steady.",
    hormones: ["ghrh", "tesamorelin", "cjc-1295", "sermorelin", "ghrelin", "ipamorelin", "growth-hormone", "igf-1"],
    title: "Two ways to ask for growth",
    dek: "Every 20 minutes through the night, researchers measured growth hormone. A week after CJC-1295, the largest change appeared between pulses.",
    family: "growth-repair",
    readingMinutes: 6,
  },
  {
    slug: "the-week-is-not-flat",
    published: "2026-11-15",
    summary: "Seven days separate weekly injections. Cagrilintide concentrations still rise and fall between them.",
    hormones: ["cagrilintide", "amylin", "pramlintide", "semaglutide"],
    title: "The week is not flat",
    dek: "A calendar gives each injection a date. Blood samples show how much cagrilintide remains between doses. The trial measured weight at 26 weeks.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "finished-sooner",
    published: "2026-11-15",
    updated: "2026-12-13",
    summary: "In REDEFINE 1, 302 participants received cagrilintide alone. The widely quoted 20.4% weight loss came from the combination group.",
    hormones: ["cagrilintide", "amylin", "semaglutide", "pramlintide", "eloralintide"],
    title: "Finished sooner",
    dek: "In a trial of 3,417 people, only 302 were assigned to cagrilintide alone. To understand when a meal ends, start with who received what.",
    family: "incretins-metabolic",
    readingMinutes: 5,
  },
  {
    slug: "the-note-without-the-incretin",
    published: "2026-10-04",
    summary: "A 48-week trial tested eloralintide for weight loss. Does sparing the calcitonin receptor change tolerability?",
    hormones: ["eloralintide", "amylin", "cagrilintide", "tirzepatide", "pramlintide"],
    title: "The note without the incretin",
    dek: "In December 2025 The Lancet published a 48-week trial in which a once-weekly injection took off a mean 20% of body weight, and the GLP-1 receptor was nowhere in the molecule. Eloralintide is Lilly’s amylin analog: 37 residues on the hormone insulin is co-secreted with, the native disulfide swapped for a methylene-thioacetal ring that cannot be opened, backbone methyls the ribosome cannot make, and a C20 fatty diacid on an engineered lysine that binds albumin for a fortnight. It was tuned to prefer the amylin-1 receptor twelve-fold over the bare calcitonin receptor it is built from, which is the whole argument for calling it gentler, and the only evidence for that is a rat taste-aversion assay. We read the structure off the public registry record, walk the three monotherapy trials and the EloraTZP combination that reached 23.3% in type 2 diabetes in September 2026, and separate what selectivity has proved from what a press release with a 27% discontinuation rate has not. Selectivity is proven; the press-release efficacy is not.",
    family: "incretins-metabolic",
    readingMinutes: 14,
    featuredRank: 2,
  },
  {
    slug: "the-trial-that-hasnt-reported",
    published: "2026-10-03",
    summary: "BPC-HAMSTR aims to enroll 120 people with hamstring injuries. The registry gives the target before the first result arrives.",
    updated: "2026-12-13",
    hormones: ["bpc-157", "tb-500"],
    title: "The trial that hasn't reported",
    dek: "A knee series, a bladder study and an infusion pilot account for 30 enrollments. The registered hamstring trial adds something each of those reports lacked, a placebo arm.",
    family: "repair",
    readingMinutes: 5,
  },
  {
    slug: "wrong-end-of-the-hormone",
    published: "2026-09-29",
    summary: "RECONNECT tested bremelanotide for sexual desire. The KPV experiments measured inflammatory signals in cells and mice.",
    hormones: ["kpv", "pt-141", "alpha-msh"],
    title: "Wrong end of the hormone",
    dek: "Bremelanotide and KPV share a parent hormone. Only one appeared in the RECONNECT trials of sexual desire.",
    family: "melanocortins",
    readingMinutes: 11,
  },
  {
    slug: "the-famine-without-the-slowdown",
    published: "2026-09-25",
    summary: "Some calorie-restricted mice live longer. The link between a slower metabolism and those extra months is harder to pin down.",
    hormones: ["semaglutide", "glp-1"],
    title: "The famine without the slowdown",
    dek: "Calorie restriction often slows a mouse’s metabolism. What happens when a drug changes how much the animal eats and researchers measure energy expenditure too?",
    family: "incretins-metabolic",
    readingMinutes: 12,
  },
  {
    slug: "the-lizard-that-ate-twice-a-year",
    published: "2026-09-24",
    summary: "A Gila monster eats meals weighing up to a third of its body mass. Its venom contains exendin-4.",
    hormones: ["exenatide", "glp-1", "semaglutide", "tirzepatide", "retatrutide", "cagrilintide"],
    title: "The Gila monster and exendin-4",
    dek: "A Gila monster eats meals weighing up to a third of its body mass. In its venom, John Eng and colleagues found a peptide that resists the enzyme that breaks down human GLP-1.",
    family: "incretins-metabolic",
    readingMinutes: 16,
  },
  {
    slug: "two-ways-to-bottle-a-gland",
    published: "2026-09-23",
    summary: "Thymalfasin has 28 amino acids. A thymus extract contains a mixture whose identity depends on its preparation.",
    hormones: ["thymosin-alpha-1", "thymosin-beta-4"],
    title: "Two ways to bottle a gland",
    dek: "Two preparations began in the thymus. One is a tissue extract whose composition depends on its preparation. The other has a sequence you could write down in 28 letters.",
    family: "repair",
    readingMinutes: 12,
  },
  {
    slug: "distilled-to-three-letters",
    published: "2026-09-19",
    draftTopic: "Cartalax traces its origins to cartilage extracts. Isolating a short sequence changes what can be identified chemically and what requires biological evidence.",
    summary: "Cartalax distills a cartilage extract into three amino acids. Evidence for the extract belongs to the mixture.",
    title: "Distilled to three letters",
    dek: "Researchers started with a cartilage extract and ended with three amino acids. Check which preparation actually went into each experiment before crediting Cartalax with the result.",
    family: "calcium-bone",
    readingMinutes: 10,
  },
  {
    slug: "asking-the-cells-that-didnt-die",
    published: "2026-09-18",
    updated: "2026-12-13",
    summary: "A library from one brain yielded humanin. The glucose result came eight years later, with a different peptide in diabetic rats.",
    hormones: ["humanin"],
    title: "Asking the cells that didn't die",
    dek: "In 2001, researchers looked for a sequence that kept F11 cells alive. Eight years later, a humanin analog lowered blood glucose in rats.",
    family: "mitochondrial",
    readingMinutes: 5,
  },
  {
    slug: "slu-pp-332-vs-bam15",
    published: "2026-09-15",
    draftTopic: "SLU-PP-332 and BAM15 change energy metabolism through different mechanisms. Preclinical research distinguishes altered gene expression from less efficient ATP production in mitochondria.",
    summary: "BAM15 uncouples mitochondrial respiration. SLU-PP-332 alters gene expression instead.",
    title: "SLU-PP-332 vs BAM15: burning fuel is not the same as getting fit",
    dek: "One switches on an exercise-associated gene program. The other makes mitochondria spend more fuel for a given amount of ATP. Both have meaningful mouse data; neither has established human benefits or a validated stack. What the studies actually show, why neither compound is a peptide, and why the most revealing human uncoupler trial lost fat without improving exercise capacity. Now including SLU-PP-915, the orally bioavailable successor whose best result came from adding it to training rather than replacing it — and the anti-doping assay built for it before any human trial.",
    family: "mitochondrial",
    readingMinutes: 11,
  },
  {
    slug: "bigger-not-stronger",
    published: "2026-09-13",
    summary: "After myostatin blockade, a scan showed more muscle. The extra tissue failed to deliver a matching gain in strength.",
    hormones: ["follistatin", "myostatin", "activin-a"],
    title: "Bigger, but not stronger",
    dek: "ACE-083 increased muscle volume on MRI in a trial of people with FSHD. The functional tests told a different story.",
    family: "muscle-tgfb",
    readingMinutes: 11,
  },
  {
    slug: "the-rest-of-the-cascade",
    published: "2026-09-13",
    summary: "In the testis, hCG stimulates Leydig cells. A blood testosterone reading leaves much of their activity out of view.",
    updated: "2026-12-13",
    hormones: ["hcg", "lh", "fsh"],
    title: "The rest of the cascade",
    dek: "Some men on testosterone report a change in mood after adding hCG. The studies measuring hormone concentrations leave that part of the account unresolved.",
    family: "reproductive-gonadal",
    readingMinutes: 15,
  },
  {
    slug: "the-guts-full-report",
    published: "2026-09-10",
    summary: "The duodenum and ileum respond to different moments in a meal. Their signals coordinate digestion and appetite.",
    hormones: ["pyy", "cck", "secretin", "motilin"],
    title: "The gut's full report",
    dek: "After gastric bypass, the same meal produces a different pattern of gut hormones. Infusion and blockade experiments help separate the signals.",
    family: "gut-appetite",
    readingMinutes: 11,
  },
  {
    slug: "how-to-reconstitute-peptides",
    published: "2026-09-08",
    draftTopic: "Reconstitution changes the conditions around a peptide. Product identity, formulation, sterility, and stability determine which claims can be supported about the solution.",
    summary: "Water splits peptide bonds by hydrolysis. The product label gives a stability window for one formulation.",
    title: "How to reconstitute peptides: the vial is not a recipe",
    dek: "A manufacturer tests a dried drug with a particular liquid, concentration and storage temperature. Change one of the three and the published stability window needs a fresh look.",
    family: "growth-repair",
    readingMinutes: 10,
  },
  {
    slug: "the-pulse-is-the-message",
    published: "2026-09-10",
    summary: "GnRH pulses stimulate the pituitary. A continuous signal eventually suppresses the same reproductive hormones.",
    hormones: ["gnrh", "kisspeptin", "leuprolide", "cetrorelix", "goserelin", "lh", "fsh", "hcg"],
    title: "The pulse is the message",
    dek: "Give the pituitary GnRH in pulses and it keeps releasing LH and FSH. Continuous exposure produces a surge followed by suppression.",
    family: "reproductive-gonadal",
    readingMinutes: 11,
  },
  {
    slug: "a-switch-not-a-supply",
    published: "2026-08-31",
    summary: "In cultured fibroblasts, GHK-Cu increased expression of MMP-2, an enzyme that helps remodel tissue.",
    updated: "2026-12-13",
    hormones: ["ghk-cu"],
    title: "A switch, not a supply",
    dek: "Copper ions alone reproduced the rise in MMP-2 that researchers saw with GHK-Cu. The peptide alone did not.",
    family: "repair",
    readingMinutes: 3,
  },
  {
    slug: "the-heart-is-a-gland",
    published: "2026-09-10",
    summary: "Stretching the atria releases ANP. The kidneys respond by changing how much sodium leaves the body.",
    hormones: ["anp", "bnp", "cnp"],
    title: "The heart is a gland",
    dek: "In ASCEND-HF, researchers gave patients a recombinant version of BNP, a hormone made by the heart. At 30 days they counted deaths and hospital readmissions.",
    family: "cardiovascular",
    readingMinutes: 10,
  },
  {
    slug: "the-touch-deficit",
    published: "2026-08-31",
    summary: "Oxytocin in the bloodstream faces the blood–brain barrier. What do delivery studies actually show about brain exposure?",
    updated: "2026-12-13",
    hormones: ["oxytocin", "pt-141"],
    title: "The touch deficit",
    dek: "A blood sample tells you how much oxytocin reached the circulation. Measuring what crossed into the brain takes a different experiment.",
    family: "neuropeptides",
    readingMinutes: 12,
  },
  {
    slug: "igf-1-lr3",
    published: "2026-08-30",
    summary: "Arginine at position three changes how IGF-1 LR3 interacts with binding proteins. Human outcome data remain scarce.",
    hormones: ["igf-1-lr3", "igf-1"],
    title: "The half-life, backwards",
    dek: "IGF-1 LR3 carries an arginine at position three. The change affects binding proteins, which makes the claim about a longer human half-life worth a closer look.",
    family: "growth-repair",
    readingMinutes: 12,
  },
  {
    slug: "the-peptide-exercise-writes",
    published: "2026-08-27",
    updated: "2026-12-13",
    summary: "Ten men rode stationary bicycles. Four hours later, MOTS-c remained elevated in muscle after blood levels returned to baseline.",
    hormones: ["mots-c", "ss-31", "humanin"],
    title: "The peptide exercise writes",
    dek: "Men rode bicycles and mice ran on treadmills. Only the mice received MOTS-c. That difference decides what the study tells us about endurance.",
    family: "mitochondrial",
    readingMinutes: 5,
  },
  {
    slug: "the-last-three-words",
    published: "2026-08-26",
    summary: "KPV keeps the last three letters of α-MSH. Inflammation experiments test what survives the loss of the other ten.",
    hormones: ["kpv", "alpha-msh"],
    title: "The last three words",
    dek: "Cut the last three residues from α-MSH and you have Lys-Pro-Val. Researchers tracked the fragment into intestinal cells and measured inflammatory signaling.",
    family: "melanocortins",
    readingMinutes: 8,
  },
  {
    slug: "the-other-pedal",
    published: "2026-08-24",
    summary: "IGF-1 signals through a receptor tyrosine kinase. How does that signal reach the machinery that builds muscle?",
    hormones: ["igf-1", "igf-1-lr3", "mgf", "myostatin"],
    title: "The other pedal",
    dek: "One route to bigger muscle starts by lifting the restraint imposed by myostatin. Another starts with a growth signal, IGF-1, that reaches well beyond muscle.",
    family: "growth-repair",
    readingMinutes: 9,
  },
  {
    slug: "when-the-drug-works-too-well",
    published: "2026-08-22",
    summary: "A year after semaglutide withdrawal, STEP 1 extension participants had regained much of the weight they lost.",
    updated: "2026-12-13",
    hormones: ["semaglutide", "tirzepatide", "liraglutide", "glp-1"],
    title: "Stopping Ozempic: what happens when you stop GLP-1 drugs",
    dek: "In STEP 4, everyone started on semaglutide. After 20 weeks, some participants switched to placebo. The two groups’ weight curves began to diverge.",
    family: "incretins-metabolic",
    readingMinutes: 5,
  },
  {
    slug: "born-switched-off",
    published: "2026-08-21",
    summary: "Myostatin starts life bound to its own propeptide. Releasing that brake exposes a target for muscle research.",
    hormones: ["myostatin"],
    title: "Born switched off",
    dek: "Muscle cells release myostatin in an inactive form. An antibody that binds the precursor meets a different target from one that binds the mature protein.",
    family: "muscle-tgfb",
    readingMinutes: 8,
  },
  {
    slug: "one-receptor-a-whole-family",
    published: "2026-08-21",
    summary: "Three ligands share activin receptor machinery. Which signal accounts for a change measured in muscle?",
    hormones: ["myostatin", "activin-a"],
    title: "One receptor, a whole family",
    dek: "Myostatin isn't the only brake on muscle. Activin A and GDF-11 sign in through the very same receptor - and GDF-11 is so nearly identical to myostatin that a famous \"rejuvenation\" claim couldn't reliably tell the two apart. Why the muscle brake has a built-in backup, and why that redundancy, not any single molecule, decides how you drug it.",
    family: "muscle-tgfb",
    readingMinutes: 8,
  },
  {
    slug: "the-complexity-ladder",
    published: "2026-08-02",
    summary: "A four-chain antibody has to fold and assemble. A purity percentage alone leaves both questions open.",
    updated: "2026-12-13",
    hormones: ["myostatin", "follistatin"],
    title: "Where trust starts to mean something",
    dek: "A short peptide fits on one line of a laboratory report. A four-chain antibody adds questions about folding and assembly that a single purity figure leaves open.",
    family: "muscle-tgfb",
    readingMinutes: 6,
  },
  {
    slug: "what-you-can-actually-get",
    published: "2026-08-01",
    draftTopic: "Molecule identity alone says little about availability. Product approvals, research-use listings, and lot-specific documentation support different conclusions about what readers can obtain.",
    summary: "In July 2026 an FDA committee backed six peptides for compounding. The vote left the final decision with the agency.",
    title: "Cataloged vs. reachable",
    dek: "The sequence of a peptide stays the same when a regulator changes its status. The route from a catalog entry to a dispensed medicine sometimes changes overnight.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "peptide-half-life-engineering",
    published: "2026-07-25",
    updated: "2026-12-13",
    summary: "Intravenous semaglutide had a 46.1-hour half-life in mini-pigs. The human label puts its half-life at about a week.",
    hormones: ["semaglutide", "glp-1"],
    title: "How long does semaglutide last? Two minutes to seven days",
    dek: "The semaglutide discovery paper reports a half-life of 46.1 hours. The Ozempic label says about a week. Start with the species.",
    family: "incretins-metabolic",
    readingMinutes: 6,
  },
  {
    slug: "the-gip-paradox",
    published: "2026-07-21",
    summary: "Tirzepatide activates the GIP receptor. Maridebart cafraglutide blocks it. Weight fell in trials of both drugs.",
    hormones: ["gip", "tirzepatide", "maridebart-cafraglutide"],
    title: "GIP agonist vs antagonist: why both cause weight loss",
    dek: "Tirzepatide switches the GIP receptor on. Maridebart cafraglutide blocks it. Trial participants lost weight with both, leaving the contribution of that receptor open.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "glp-1-in-a-pill",
    published: "2026-07-21",
    summary: "Two oral drugs reach the GLP-1 receptor by different routes. Only one needs protection from peptide digestion.",
    hormones: ["semaglutide", "glp-1"],
    title: "Oral GLP-1: two routes from the needle to the pill",
    featuredRank: 3,
    dek: "An oral semaglutide tablet delivers a peptide with an absorption enhancer. Orforglipron reaches the same receptor with a small molecule.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "insulins-forgotten-twin",
    published: "2026-07-21",
    summary: "Pancreatic beta cells release amylin alongside insulin. One of its jobs is to slow stomach emptying.",
    hormones: ["amylin", "pramlintide", "cagrilintide", "insulin"],
    title: "What is amylin? Insulin's forgotten twin",
    dek: "Every time the pancreas releases insulin, it releases a second hormone from the same granule — amylin. For a century insulin took all the credit while its partner went unnamed. Amylin runs a receptor it borrowed rather than built, sabotages itself by clumping into the amyloid that scars a diabetic pancreas, and is now the metabolic frontier's newest axis. The story of the twin the body never forgot.",
    family: "incretins-metabolic",
    readingMinutes: 10,
  },
  {
    slug: "is-there-a-glp-4",
    published: "2026-07-21",
    summary: "Count the receptors on retatrutide’s target list. You’ll find three, and none goes by GLP-4.",
    hormones: ["glp-1"],
    title: "There is no GLP-4",
    dek: "Retatrutide activates three receptors. Two other candidates take opposite approaches to the GIP receptor. Counting targets misses that distinction.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "getting-the-molecule-in",
    published: "2026-07-12",
    draftTopic: "Peptide delivery depends on reaching the target intact. Digestive enzymes, skin barriers, and absorption each impose different limits on routes of administration.",
    summary: "Tight junctions seal the gaps between intestinal cells. Some formulations briefly loosen that seal to let a peptide through.",
    title: "Why are peptides injected? The delivery problem",
    dek: "A semaglutide tablet dissolves against the stomach lining. An injection bypasses that barrier. The difference shows up in the fraction of each dose that reaches the blood.",
    family: "incretins-metabolic",
    readingMinutes: 9,
  },
  {
    slug: "where-the-powder-comes-from",
    published: "2026-07-11",
    draftTopic: "A finished peptide vial reflects a longer manufacturing chain. Following the material from synthesis to labeling reveals what a supplier can document.",
    summary: "One lot number sometimes covers thousands of vials. Follow the batch record back from the filling line to the synthesis.",
    updated: "2026-12-13",
    title: "Where the powder comes from",
    dek: "The address on a vial might belong to the distributor. The record connecting a finished lot to the bulk material tells you where to look next.",
    family: "incretins-metabolic",
    readingMinutes: 2,
  },
  {
    slug: "the-triple-agonist",
    published: "2026-07-06",
    updated: "2026-12-31",
    summary: "TRIUMPH-1 reported 25.0% weight loss. Lilly reported 28.3% for the same group. The difference starts with treatment interruptions.",
    hormones: ["retatrutide", "glucagon"],
    title: "What is retatrutide? The triple agonist explained",
    featuredRank: 4,
    dek: "Lilly reported 28.3% weight loss. The paper puts 25.0% beside the same 12 mg assignment. Follow what happened when someone stopped treatment.",
    family: "incretins-metabolic",
    readingMinutes: 7,
  },
  {
    slug: "the-arm-that-points-at-the-liver",
    published: "2026-09-29",
    summary: "Survodutide activates glucagon and GLP-1 receptors. Weight loss complicates efforts to isolate a direct effect on the liver.",
    hormones: ["survodutide", "glucagon", "tirzepatide", "retatrutide"],
    title: "The arm that points at the liver",
    dek: "Survodutide activates two receptors. A pathologist scoring a liver biopsy sees the effect of the whole molecule. Separating the contribution of glucagon takes another comparison.",
    family: "incretins-metabolic",
    readingMinutes: 10,
  },
  {
    slug: "early-adopters-catalog",
    published: "2026-07-05",
    draftTopic: "Early peptide communities shaped demand before incretin medicines became known. Their experience raises questions that require controlled comparisons and reliable product identification.",
    summary: "A forum post describes one experience. SURMOUNT-1 followed people assigned to tirzepatide or placebo for 72 weeks.",
    title: "From a forum post to a trial",
    dek: "A forum post describes what happened after someone added a peptide. A catalog gives it a name. In SURMOUNT-1, a placebo arm supplied a comparison over 72 weeks.",
    family: "growth-repair",
    readingMinutes: 2,
  },
  {
    slug: "glp-1-muscle-preservation",
    published: "2026-07-05",
    summary: "A DXA scan divides weight into fat, lean tissue and bone. It leaves grip strength to a different test.",
    hormones: ["semaglutide", "tirzepatide", "myostatin", "follistatin"],
    title: "Muscle loss on GLP-1: how to keep muscle while losing weight",
    featuredRank: 5,
    dek: "In trials pairing a GLP-1 drug with myostatin or activin blockade, a scan divides the weight lost into fat and lean tissue. Strength takes a separate test.",
    family: "muscle-tgfb",
    readingMinutes: 11,
  },
  {
    slug: "insulin-to-the-peptide-boom",
    published: "2026-06-27",
    summary: "In 1922 insulin reached its first patient. A century of peptide medicines followed.",
    hormones: ["insulin"],
    title: "From insulin to the peptide boom",
    dek: "In 1922 a pancreatic extract lowered Leonard Thompson’s blood glucose. A century later, changes to peptide sequences and formulations occupy an entire drug catalog.",
    family: "incretins-metabolic",
    readingMinutes: 11,
  },
  {
    slug: "glp-1-signaling",
    published: "2026-06-24",
    summary: "GLP-1 raises cyclic AMP in pancreatic beta cells. The glucose level helps determine how much insulin follows.",
    hormones: ["glp-1", "semaglutide"],
    title: "What does GLP-1 do? How the hormone actually works",
    featuredRank: 1,
    dek: "From an intestinal cell to a closed potassium channel: the receptor, the second messenger, and why the whole system only fires when glucose is high.",
    family: "incretins-metabolic",
    readingMinutes: 10,
  },
  {
    slug: "the-active-site-sold-as-the-whole",
    published: "2026-11-27",
    updated: "2026-12-13",
    summary: "The mice were 26 months old. The fragment that helped their wounds close lacked the acetyl group found in TB-500.",
    hormones: ["tb-500", "thymosin-beta-4"],
    title: "The active site, sold as the whole",
    dek: "Seven letters from thymosin β4 appear in a mouse wound paper and a TB-500 analysis. The difference sits just before the first letter.",
    family: "repair",
    readingMinutes: 5,
  },
  {
    slug: "the-receptor-outlived-the-drug",
    published: "2026-11-27",
    summary: "The calcitonin receptor changes partners. Adding a receptor activity-modifying protein lets it respond to amylin.",
    hormones: ["calcitonin", "amylin", "cagrilintide", "pth"],
    title: "The receptor outlived the drug",
    dek: "Thyroid C cells release calcitonin as blood calcium rises. Give its receptor a different molecular partner and it starts listening to amylin.",
    family: "calcium-bone",
    readingMinutes: 11,
  },
  {
    slug: "the-first-word",
    published: "2026-11-27",
    summary: "In 1902 an intestinal extract made the pancreas secrete. The signal traveled through blood.",
    hormones: ["secretin", "glp-1"],
    title: "The first word",
    dek: "In 1902 Bayliss and Starling cut the nerves to a loop of intestine. Acid in the loop still made the pancreas secrete.",
    family: "gut-appetite",
    readingMinutes: 11,
  },
  {
    slug: "the-antibiotic-that-kept-time",
    published: "2026-11-27",
    summary: "Erythromycin activates the motilin receptor. An antibiotic exposed the mechanism behind waves of movement in the fasting gut.",
    hormones: ["motilin", "ghrelin"],
    title: "The antibiotic that kept time",
    dek: "Most gut hormones are about the meal. Motilin is about the gap between meals. Released in cyclic bursts during fasting, it paces the migrating motor complex — the slow “housekeeper” wave that sweeps leftover food, bacteria and debris out of the stomach and small intestine every hour or two when you are not eating. The strangest thing about it was found by accident: erythromycin, an ordinary macrolide antibiotic, turns out to be a motilin-receptor agonist, which is why it famously causes stomach cramps — and why a dose of it is used to force a sluggish stomach to empty in gastroparesis. The side effect was the pharmacology. Purpose-built motilin agonists followed, but turning that jolt into a durable drug has proved hard, and even erythromycin’s own prokinetic benefit is contested. Motilin keeps unexpected company, too: it is a structural cousin of ghrelin, the hunger hormone, a sibling pair of gut peptides on related receptors — one timing the empty gut’s housekeeping, the other asking you to fill it. A hormone most people have never heard of, hiding inside an antibiotic they have. Real motility signal, borrowed by an antibiotic, still hard to drug. No dosing.",
    family: "gut-appetite",
    readingMinutes: 10,
  },
  {
    slug: "the-signal-you-cant-turn-up",
    published: "2026-11-27",
    summary: "Fat cells send leptin to the hypothalamus. When the brain resists that signal, adding more hormone does little.",
    hormones: ["leptin", "amylin"],
    title: "The signal you can't turn up",
    dek: "In congenital leptin deficiency, the blood carries very little leptin. In common obesity it often carries plenty. The same injection starts from different baselines.",
    family: "adipokines",
    readingMinutes: 11,
  },
  {
    slug: "a-mechanism-in-search-of-a-disease",
    published: "2026-11-27",
    summary: "Elamipretide binds cardiolipin in the inner mitochondrial membrane. What changed for patients with Barth syndrome?",
    hormones: ["ss-31"],
    title: "A mechanism in search of a disease",
    dek: "In September 2025 a measure of knee strength supported accelerated approval of elamipretide for Barth syndrome. A second trial must confirm clinical benefit.",
    family: "mitochondrial",
    readingMinutes: 11,
  },
  {
    slug: "the-brake-and-the-alarm",
    published: "2026-11-27",
    summary: "Cholecystokinin contracts the gallbladder through one receptor. A second receptor figures in experiments on panic.",
    hormones: ["cck"],
    title: "The brake and the alarm",
    dek: "CCK helps end a meal. A 24-week placebo-controlled trial tested whether activating its receptor also changes body weight. A second receptor figures in experiments on panic.",
    family: "gut-appetite",
    readingMinutes: 10,
  },
  {
    slug: "the-hormone-built-to-stay-home",
    published: "2026-11-27",
    summary: "PTHrP and parathyroid hormone share the PTH1 receptor. One often acts close to the cell that released it.",
    hormones: ["pthrp", "pth"],
    title: "The hormone built to stay home",
    dek: "In the growth plate, PTHrP acts on nearby cells. In some cancers the same signal enters the circulation and raises blood calcium.",
    family: "calcium-bone",
    readingMinutes: 11,
  },
  {
    slug: "why-good-hormones-make-bad-drugs",
    published: "2026-11-27",
    draftTopic: "A hormone’s physiological role can be clear while its therapeutic value remains uncertain. Delivery, timing, and receptor distribution can change the outcome.",
    summary: "Cholecystokinin helps end a meal. In a 2008 trial, a drug targeting its receptor failed to sustain weight loss.",
    title: "Why good hormones make bad drugs",
    dek: "Cholecystokinin helps bring a meal to an end. In 2008 Jordan and colleagues reported what happened when they tried to turn that brief signal into lasting weight loss.",
    family: "incretins-metabolic",
    readingMinutes: 10,
  },
];

export function getInsight(slug: string): Insight | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}

/**
 * Editor's-pick deep-dives for the homepage rail, in curated order
 * (`featuredRank`, lowest first). Kept data-driven so the homepage rotates
 * without a code change — set or clear `featuredRank` on any insight.
 */
/** Newest entries, assuming new essays are inserted at the front of INSIGHTS. */
export function recentInsights(limit = 4): Insight[] {
  return INSIGHTS.slice(0, limit);
}

export function featuredInsights(): Insight[] {
  return INSIGHTS.filter((i) => i.featuredRank != null).sort(
    (a, b) => (a.featuredRank ?? 0) - (b.featuredRank ?? 0),
  );
}

/**
 * Deep-dives that genuinely treat a given molecule, most-relevant first. A
 * piece is ranked ahead when this hormone is its *primary* subject (the first
 * entry in `hormones`) rather than a supporting mention; ties keep the array's
 * newest-first order. Powers the "Go deeper" cross-link in each monograph.
 */
/**
 * The one essay each molecule designates as its primary treatment. A molecule
 * not listed takes the first essay that names it as lead subject, else the
 * first that names it at all. The primary essay carries an "Also on" line to
 * the molecule's other essays.
 */
export const PRIMARY_ESSAY: Record<string, string> = {
  "thymosin-alpha-1": "two-ways-to-bottle-a-gland",
  "glp-1": "glp-1-signaling",
  "gip": "the-gip-paradox",
  "glucagon": "the-hormone-we-tried-to-block",
  "amylin": "insulins-forgotten-twin",
  "pramlintide": "insulins-forgotten-twin",
  "insulin": "insulin-to-the-peptide-boom",
  "semaglutide": "peptide-half-life-engineering",
  "tirzepatide": "not-two-drugs-in-one",
  "exenatide": "the-lizard-that-ate-twice-a-year",
  "retatrutide": "the-triple-agonist",
  "survodutide": "the-arm-that-points-at-the-liver",
  "cagrilintide": "finished-sooner",
  "eloralintide": "the-note-without-the-incretin",
  "amycretin": "the-molecule-that-is-both-halves",
  "growth-hormone": "two-ways-to-ask-for-growth",
  "tesamorelin": "two-ways-to-ask-for-growth",
  "sermorelin": "two-ways-to-ask-for-growth",
  "cjc-1295": "two-ways-to-ask-for-growth",
  "ipamorelin": "two-ways-to-ask-for-growth",
  "igf-1": "the-other-pedal",
  "igf-1-lr3": "igf-1-lr3",
  "ghrelin": "the-hormone-found-after-its-drug",
  "alpha-msh": "keep-one-clause",
  "acth": "the-chain-of-command",
  "oxytocin": "the-touch-deficit",
  "vasopressin": "two-residues-apart",
  "cck": "the-brake-and-the-alarm",
  "secretin": "the-first-word",
  "motilin": "the-antibiotic-that-kept-time",
  "gnrh": "the-pulse-is-the-message",
  "lh": "the-pulse-is-the-message",
  "fsh": "the-pulse-is-the-message",
  "leuprolide": "the-pulse-is-the-message",
  "kisspeptin": "the-neuron-behind-the-hot-flash",
  "hcg": "the-rest-of-the-cascade",
  "leptin": "the-hormone-discovered-twice",
  "adiponectin": "the-fat-hormone-that-falls-as-fat-rises",
  "pth": "teriparatide-backwards",
  "calcitonin": "the-receptor-outlived-the-drug",
  "pthrp": "the-hormone-built-to-stay-home",
  "myostatin": "born-switched-off",
  "activin-a": "one-receptor-a-whole-family",
  "follistatin": "bigger-not-stronger",
  "thymosin-beta-4": "the-active-site-sold-as-the-whole",
  "tb-500": "the-active-site-sold-as-the-whole",
  "bpc-157": "the-trial-that-hasnt-reported",
  "pt-141": "wrong-end-of-the-hormone",
  "humanin": "asking-the-cells-that-didnt-die",
  "ss-31": "a-mechanism-in-search-of-a-disease",
  "epitalon": "the-four-letter-peptide",
  "aod-9604": "the-half-that-did-nothing",
  "kpv": "the-last-three-words",
  "ara-290": "epo-without-the-blood",
};

function byLeadSubject(slug: string): Insight[] {
  return INSIGHTS.filter((i) => i.hormones?.includes(slug)).sort((a, b) => {
    const aPrimary = a.hormones?.[0] === slug ? 0 : 1;
    const bPrimary = b.hormones?.[0] === slug ? 0 : 1;
    return aPrimary - bPrimary;
  });
}

/** Slug of the molecule's primary essay, if any essay treats it. */
export function primaryEssayFor(slug: string): string | undefined {
  return PRIMARY_ESSAY[slug] ?? byLeadSubject(slug)[0]?.slug;
}

/** Essays that treat a molecule: the primary essay first, then lead-subject pieces. */
export function insightsForHormone(slug: string): Insight[] {
  const list = byLeadSubject(slug).filter(post => canonicalEssay(post) === post.slug);
  const primary = primaryEssayFor(slug);
  return [...list.filter((i) => i.slug === primary), ...list.filter((i) => i.slug !== primary)];
}

/**
 * For an essay, the molecules it is primary for, each with all of that
 * molecule's other essays. Molecules whose other essays are all the same set
 * are merged so the line does not repeat itself.
 */
export function alsoOnFor(essay: string): { molecules: string[]; essays: Insight[] }[] {
  const groups: { molecules: string[]; essays: Insight[] }[] = [];
  for (const h of new Set(INSIGHTS.flatMap((i) => i.hormones ?? []))) {
    if (primaryEssayFor(h) !== essay) continue;
    const others = byLeadSubject(h).filter((i) => i.slug !== essay && collectionLead(i) === essay);
    if (!others.length) continue;
    const key = others.map((i) => i.slug).join();
    const same = groups.find((g) => g.essays.map((i) => i.slug).join() === key);
    if (same) same.molecules.push(h);
    else groups.push({ molecules: [h], essays: others });
  }
  return groups;
}

/**
 * Deep-dives anchored to a given family, for the family hub's "Deep-dives"
 * rail. This closes the family ↔ insights loop: every insight breadcrumbs up
 * to its family, and the family links back down to its insights.
 */
export function insightsForFamily(family: string): Insight[] {
  return INDEX_ESSAYS.filter(i => i.family === family);
}

// A cross-topic essay can lead another molecule's collection. Keep those
// destinations canonical to prevent chains and preserve every primary.
const primaries = new Set(INSIGHTS.flatMap(i => i.hormones ?? []).map(primaryEssayFor));
function collectionLead(i: Insight) {
  const lead = i.hormones?.[0];
  return lead && !primaries.has(i.slug) ? primaryEssayFor(lead) ?? i.slug : i.slug;
}

// These essays answer distinct questions and keep their collection’s “Also on” links.
const standaloneEssays = new Set([
  "thymosin-alpha-1-during-a-cold",
  "thymosin-alpha-1-dosing-whole-vial-protocols",
  "thymosin-alpha-1-formulations-and-exposure",
  "is-there-a-glp-4",
  "glp-1-muscle-preservation",
  "the-famine-without-the-slowdown",
  "when-the-mix-goes-solid",
  "the-rail-that-kept-dying",
]);

export function canonicalEssay(i: Insight) {
  return standaloneEssays.has(i.slug) ? i.slug : collectionLead(i);
}

export const INDEX_ESSAYS = INSIGHTS.filter(i => canonicalEssay(i) === i.slug)
  .sort((a,b) => b.published.localeCompare(a.published));

// Entries are prepended. Number from the oldest end so new essays leave existing covers intact.
const essayNumbers = new Map(INSIGHTS.map(({ slug }, index) => [slug, INSIGHTS.length - index]));
export function essayNumber(slug: string) {
  const number = essayNumbers.get(slug);
  if (!number) throw new Error(`Missing essay number for ${slug}`);
  return number;
}
