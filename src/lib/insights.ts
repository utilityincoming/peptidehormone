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
  /** Human label; mechanisms are reviewed, not dated to a publish cycle. */
  reviewed: string;
  /** Last recorded revision of the essay text or its cited sources, distinct from its review month. */
  updated?: string;
  /**
   * Editor's-pick rank for the homepage rail (lower sorts earlier). Omit to
   * keep a piece out of the featured set. See {@link featuredInsights}.
   */
  featuredRank?: number;
}

export const INSIGHTS: Insight[] = [
  {
    slug: "the-four-letter-peptide",
    updated: "2026-11-29",
    hormones: ["epitalon"],
    title: "The four-letter peptide",
    dek: "Epitalon is four amino acids long — Ala-Glu-Asp-Gly — and it is sold on one of the largest claims in the research-peptide catalog: that it switches on telomerase and slows ageing. It is the synthetic stand-in for epithalamin, a crude extract of calf pineal gland, and nearly everything known about it comes from one St Petersburg group and its collaborators. The proposed mechanisms — telomerase induction in cultured cells, a restored nightly melatonin rhythm, direct binding to DNA — are each interesting and each thin. Why a peptide this short is plausible as a signal but implausible as a hormone, what the cell, mouse and human studies actually measured, why telomerase is a double-edged target, and why a molecule with no receptor, no independent replication and no approval is a research chemical, not a longevity drug.",
    family: "repair",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-residue-argument",
    updated: "2026-11-22",
    title: "The residue argument",
    dek: "A Gila monster's venom, a prostate-cancer drug, and a bed-wetting nasal spray have nothing in common except the trick that made each one work: swap a single amino acid for one the body's enzymes don't recognize. Natural GLP-1 dies in two minutes because an enzyme cuts it after the eighth residue; replace that one residue and it survives. The same move — one substitution, one deletion, one mirror-image amino acid — recurs in family after unrelated family, which is the real argument of peptide drug design: a hormone and a billion-dollar drug can differ by a single letter. Why that letter is usually position two or eight, how to read a residue count on a label, and why one changed residue can mean a different molecule entirely.",
    family: "incretins-metabolic",
    hormones: ["semaglutide", "exenatide", "leuprolide", "vasopressin"],
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "the-clock-under-the-list",
    updated: "2026-11-19",
    hormones: ["cjc-1295", "ipamorelin", "tesamorelin", "bpc-157", "semaglutide"],
    title: "The clock under the list",
    dek: "A seller page sorts peptides by the job you want — energy, recovery, a top five — and then hangs a clock on each name: morning, bedtime, post-workout, a cycle. That clock is a pharmacokinetic claim, and most of the lists never measure one. Half-life decides whether a receptor sees a pulse or a plateau. Two names on the same receptor are one signal, however the menu is written. And a timing instruction for a molecule with no published human half-life is a costume. How to read a stack by the clock underneath it, using the growth-hormone list sellers actually print, and why the repair list cannot be scheduled the same way.",
    family: "growth-repair",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "what-is-apelin",
    updated: "2026-11-19",
    hormones: ["apelin", "elabela"],
    title: "A stronger beat at a lower pressure",
    dek: "Apelin is a peptide hormone that binds one receptor, APJ, and does two things most heart drugs cannot do together: it strengthens the heartbeat and it widens blood vessels, so pressure falls while output rises. The receptor was found five years before the peptide, a second natural ligand (elabela) shares it, and the native peptide lasts only minutes because ACE2 clips it. It is also a fat-cell hormone that rises with insulin, and an acute infusion lowers lung resistance in pulmonary arterial hypertension. What apelin is, why the short forms and the long form are not interchangeable, and why an infusion that works in people has not yet become a drug.",
    family: "cardiovascular",
    readingMinutes: 12,
    reviewed: "November 2026",
  },
  {
    slug: "when-the-mix-goes-solid",
    updated: "2026-11-28",
    hormones: ["glucagon", "insulin", "pramlintide", "amylin"],
    title: "When the mix goes solid",
    dek: "A peptide blend that clouds, strings, or sets into a gel has not “thickened.” It has left solution. Opposite net charge builds an insoluble complex in seconds; a sequence parked near its isoelectric point, or one that wants a β-sheet, gels over hours; the molecules that stay dissolved keep reacting — deamidation, oxidation, disulfide scrambling — and each of those edits changes what a receptor can still read. Why the brick is a missing dose, why a designed precipitate (insulin glargine) is not the same object as an accidental one, and why the clear supernatant is not proof the hormone survived.",
    family: "incretins-metabolic",
    readingMinutes: 12,
    reviewed: "November 2026",
  },
  {
    slug: "how-to-read-peptide-dosing",
    updated: "2026-12-06",
    title: "How to read a peptide dose: four kinds of milligram",
    dek: "A milligram on a label, a milligram in a trial protocol, a milligram in a mouse paper, and a milligram in a group chat are not the same object. Mixing them is how people 10× a compounded GLP-1, or treat a research-chemical range as if it were Wegovy. How to tell the four kinds apart, which number the documented-range box actually reports, and why the start of a titration is not the dose the trial judged.",
    family: "growth-repair",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "one-molecule-five-approvals",
    updated: "2026-12-06",
    title: "One molecule, five approvals",
    dek: "Five selected FDA decisions for Ozempic and Wegovy injections span 2017 to 2025. The molecule never changed. Each approval added one claim to the label, and each claim had to be earned by a trial that measured something different: a blood marker, the scale, counted heart attacks, counted kidney failures, a liver biopsy. What an endpoint is, why the weight bar is only five points, why safe for the heart is not the same as good for it, and what accelerated approval leaves unproven.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "two-numbers-one-trial",
    updated: "2026-11-14",
    title: "Two numbers, one trial",
    dek: "Retatrutide’s pivotal trial reported 25.0% weight loss at the top dose. It also reported 28.3%, for the same people at the same week. Neither is an error: one counts what happened to everyone assigned the drug, the other models what would have happened had nobody stopped. Every modern obesity trial reports both, the label carries the smaller and the headline the larger, and the gap is wide enough to reorder drugs when the two kinds are mixed. What an estimand is, why the gap varies, and which number to use for what.",
    family: "incretins-metabolic",
    readingMinutes: 8,
    reviewed: "November 2026",
  },
  {
    slug: "how-peptide-compounding-rules-work",
    updated: "2026-11-14",
    title: "Can a pharmacy compound it? How the peptide rules work",
    dek: "Every compounding headline leaves the same question open: can a pharmacy lawfully make this today? The answer never depends on the news event. It depends on four tests in federal law, and a molecule must pass all of them. BPC-157 fails at one, semaglutide at a different one, which is why they are different stories. What 503A and 503B are, the three ways an ingredient qualifies, why leaving Category 2 put a peptide nowhere, how a shortage switches the copy rule off, and four questions that sort any future headline.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "permeation-enhancers",
    updated: "2026-11-15",
    title: "Two enhancers, one open safety question",
    dek: "SNAC and sodium caprate (C10) help peptides cross the gastrointestinal barrier, but they are not the same enhancer. What they change, whether the lining recovers, what might cross alongside the drug, and why neither ‘leaky gut’ panic nor food-additive reassurance answers the safety question.",
    family: "incretins-metabolic",
    readingMinutes: 15,
    reviewed: "November 2026",
  },
  {
    slug: "eloratzp",
    updated: "2026-11-14",
    hormones: ["eloralintide", "tirzepatide", "cagrilintide", "amycretin", "amylin"],
    title: "Two families, one syringe",
    dek: "EloraTZP is Lilly’s name for eloralintide given with tirzepatide: a selective amylin agonist stacked on a dual GIP/GLP-1 agonist, two satiety families in one co-formulation. In a 48-week phase 2b trial in obesity with type 2 diabetes, reported at EASD in September 2026, the top combination reached 23.3% mean weight loss versus 14.8% on tirzepatide 15 mg alone. The arithmetic is less than fully additive, discontinuation for adverse events ran as high as 27% on a combination arm, and the result is still a press release, not a paper. Why the stack is a third answer after CagriSema and amycretin, what the numbers actually say, and what phase 3 has to survive. The combination is credible; phase 3 is what it still has to survive.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "glp-3-bull-case",
    updated: "2026-11-14",
    hormones: ["retatrutide", "tirzepatide", "semaglutide", "glucagon"],
    title: "The GLP-3 bull case",
    dek: "The internet named retatrutide “GLP-3” before any phase 3 trial had reported. Now five of them have. This is the strongest evidence-backed version of the bull thesis — and the four honest asterisks it must survive: the two numbers problem, the missing head-to-head against tirzepatide, the unresolved heart question, and the name itself. Bullish on the science; the page is where the risk lives.",
    family: "incretins-metabolic",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "not-two-drugs-in-one",
    updated: "2026-11-28",
    hormones: ["tirzepatide", "gip", "glp-1", "semaglutide"],
    title: "Why tirzepatide isn’t two drugs in one",
    dek: "The usual account of tirzepatide is that semaglutide hits one receptor, tirzepatide hits two, and two beat one — a story the head-to-head weight-loss result seems to confirm. The pharmacology is stranger. Tirzepatide is built on the GIP sequence, leans more on the GIP receptor than the GLP-1 receptor, and at the GLP-1 receptor it signals in a biased way that native GLP-1 does not. An imbalanced, biased single molecule, not a tidy pairing of two drugs. What “imbalanced” and “biased” mean, why the GIP half still earns its place, and the one thing the trial cannot tell you.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "the-fat-hormone-that-falls-as-fat-rises",
    updated: "2026-11-14",
    hormones: ["adiponectin", "leptin"],
    title: "The fat hormone that falls as fat rises",
    dek: "Adiponectin is made almost entirely by fat cells and fills the blood at levels far above most hormones, yet people with more fat have less of it. Low adiponectin predicts type 2 diabetes about as reliably as any blood marker, and in mice adding it reverses insulin resistance. So why is there no adiponectin drug? Partly because the protein is too large and complex to replace, and partly because human genetics suggests it is a readout of unhealthy fat more than a cause of disease. The two adiponectin paradoxes, and what a hormone that never became a medicine has to teach.",
    family: "adipokines",
    readingMinutes: 8,
    reviewed: "November 2026",
  },
  {
    slug: "the-hormone-we-tried-to-block",
    updated: "2026-11-28",
    hormones: ["glucagon", "retatrutide", "survodutide", "insulin"],
    title: "The hormone we tried to block",
    dek: "Glucagon was discovered in 1923 as the impurity in insulin extracts that pushed blood sugar the wrong way, and for most of a century it was understood as insulin’s opposite and a cause of diabetes. Drugs that blocked its receptor did lower blood sugar. They also raised liver fat, blood pressure and body weight, because raising glucose was only one of four things glucagon was telling the liver to do. The same hormone is now designed into survodutide and retatrutide for the calorie burning and liver-fat clearing the blockers took away. What the trials show, and what they cannot yet attribute to glucagon itself.",
    family: "incretins-metabolic",
    readingMinutes: 8,
    reviewed: "November 2026",
  },
  {
    slug: "the-neuron-behind-the-hot-flash",
    updated: "2026-11-14",
    hormones: ["kisspeptin", "gnrh", "lh"],
    title: "The neuron behind the hot flash",
    dek: "In 1979 researchers noticed that menopausal hot flashes arrive in step with pulses of LH, and could not say why. The answer was a single type of hypothalamic neuron that makes three peptides: kisspeptin, neurokinin B and dynorphin. It is the pulse generator of the reproductive axis, estrogen is its brake, and one of its outputs runs to the brain’s thermostat. How a peptide named after a chocolate led to that cell, how the idea was tested in both directions in people, and why the drugs that came out of it are pills that contain no peptide at all.",
    family: "reproductive-gonadal",
    readingMinutes: 8,
    reviewed: "November 2026",
  },
  {
    slug: "the-hormone-found-after-its-drug",
    updated: "2026-11-28",
    hormones: ["ghrelin", "ipamorelin"],
    title: "The hormone found after its drug",
    dek: "Ghrelin’s story runs backwards. The synthetic peptides that imitate it were made in 1984, the receptor they act on was cloned in 1996, and the hormone itself was not found until 1999, in the stomach, carrying a fatty acid no other hormone needs. It turned out to be the body’s one clear hunger signal: it rises before meals, rises when people diet, and makes them eat more. Blocking it looked like an obvious weight-loss drug and never became one. Why the hunger hormone is low in obesity, what it is actually for, and which ghrelin drugs did reach patients.",
    family: "gut-appetite",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "how-to-read-a-peptide-coa",
    updated: "2026-11-14",
    title: "How to read a peptide COA: what the certificate can and can’t prove",
    dek: "“Check the COA” is the standard advice for judging a peptide source, and almost nobody explains how. A certificate of analysis is a report on a sample from one lot, and every line on it answers a narrow question. HPLC purity is one peak’s share of what a detector saw, not how much peptide is in the vial. A matching mass is the right weight, not a confirmed sequence. Content, endotoxin and sterility are usually missing altogether. A line-by-line guide to what each test measures, what it is blind to, and the three things no PDF can show.",
    family: "growth-repair",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "four-ways-to-hear-a-hormone",
    updated: "2026-11-11",
    title: "Four ways to hear a hormone",
    dek: "Seventy-odd molecules sit in this reference and they look bewilderingly unrelated — a gut peptide, a bone hormone, a fat-cell signal, a pituitary burst. But the receptors they talk to are not bewildering at all: almost the entire catalog collapses into four ways a cell can hear a peptide, and which one a hormone uses tells you more about how it behaves than the hormone’s own name does. The overwhelming majority are heard by a G-protein-coupled receptor — a seven-pass membrane coil that, when the peptide binds, switches on an internal G-protein and usually a second messenger, cAMP or calcium: GLP-1, glucagon, PTH, the melanocortins, oxytocin and vasopressin, GnRH and the gonadotropins, somatostatin, ghrelin, the gut peptides, amylin, the whole crowd. The second way is a receptor tyrosine kinase, a receptor that is itself an enzyme: insulin and the IGFs bind and the receptor phosphorylates itself into a signalling scaffold — a fundamentally different, growth-and-metabolism machine. The third is the cytokine receptor, which owns no enzyme of its own and borrows a JAK kinase hooked to a STAT that walks straight to the nucleus: growth hormone, leptin and EPO are heard this way, which is why they read as gene-expression hormones. The fourth is the rarest and tidiest — a receptor that is a guanylyl cyclase, making cGMP directly — and in this catalog it belongs almost entirely to the natriuretic peptides of the heart. Learn the four and the field reorganizes: the receptor class predicts the speed (seconds for a GPCR second messenger, hours for a STAT’s gene programme), the failure mode (GPCRs desensitize, which is the whole reason pulsatility and schedule matter), and the druggability (a GPCR is the most tractable target in pharmacology; an intracellular one barely a target at all). It also sets a limit the page keeps forgetting: a receptor and a second messenger are the bottom rung of the evidence ladder — knowing exactly how a hormone is heard tells you nothing about whether a given molecule helps a person. Bullish on the science — this is biology over benefits at its most unifying.",
    family: "incretins-metabolic",
    readingMinutes: 13,
    reviewed: "October 2026",
  },
  {
    slug: "mechanism-is-not-proof",
    updated: "2026-11-30",
    title: "Mechanism is not proof",
    dek: "Every deep-dive here ends the same way — bullish on the science, sceptical on the page — and it isn’t a hedge. It’s a claim that two things people routinely merge are separate and graded on different evidence: the science is the mechanism (a receptor, a pathway, a plausible chain of cause and effect), and the page is the benefit (what the molecule actually does in a person). A compound can have landmark-grade science and an empty page, and most of the peptide world lives in that gap. This is the map of it: the ladder the whole reference grades against, told as an argument rather than a standard. Evidence comes in rungs — plausible mechanism, cell data, animal efficacy, human surrogate markers, controlled human outcome, independent replication — and each rung up is rarer and more predictive, so a claim’s confidence should track its highest real rung, not its most flattering sentence. Three failures recur: the surrogate trap, where a marker moves but the outcome doesn’t follow or worsens (CAST’s arrhythmia drugs raised mortality; MK-677 lifted IGF-1 and lean mass but not strength); the cross-trial trap, where numbers from separate studies get ranked as if on one ruler (amycretin’s 24%); and the missing replication rung, where a striking single-source result is unaudited, not proven (epitalon) — and below even that, the headlines that confuse a trial that has enrolled with one that has reported. None of this is dismissal: low-rung evidence is real science and where discovery lives; the sin is selling it as proof. One question cuts through every confusing claim — what is the best evidence, and which rung is it on? Bullish on the science, sceptical on the page.",
    family: "incretins-metabolic",
    readingMinutes: 12,
    reviewed: "October 2026",
  },
  {
    slug: "keep-one-clause",
    updated: "2026-11-11",
    hormones: ["alpha-msh", "kpv", "acth", "ara-290", "aod-9604"],
    title: "Keep one clause",
    dek: "A hormone is rarely a single instruction. Growth hormone grows tissue, raises IGF-1, pushes glucose and mobilizes fat; α-MSH colors skin, curbs appetite and calms inflammation; EPO builds red cells and protects tissue; ACTH makes cortisol and is separately neuroactive. One molecule, several clauses — and the side effects of a hormone drug are usually just its other clauses firing when you didn’t ask. So a recurring move in peptide design is to cut the hormone down to the fragment that carries the clause you want and throw the rest away, armored against the enzymes that would destroy it. This site has met that move again and again; here it is as one playbook. Done well it produces real medicine — teriparatide is PTH(1-34), tesamorelin and sermorelin are GRF fragments, cosyntropin is ACTH(1-24). Applied to the research frontier it fans into very different verdicts: KPV keeps α-MSH’s anti-inflammatory clause (real but lightly evidenced), ARA-290 splits EPO’s tissue protection from its red cells (elegant, unproven), semax keeps ACTH’s neuroactivity (registered abroad, thin), and AOD-9604 executed the split perfectly and kept a clause that was empty in humans (failed trials). The design has two halves of unequal trust: the subtraction — you dropped the other activities — is easy and verifiable; the retention — the kept clause still works in people — is the hard, trial-dependent half, and the only one that decides whether you have a drug. ‘None of the side effects’ describes the easy half. Judge the clause you kept, never the elegance of the cut. Bullish on the method, exact about the verdicts.",
    family: "melanocortins",
    readingMinutes: 12,
    reviewed: "October 2026",
  },
  {
    slug: "the-body-keeps-time",
    updated: "2026-11-11",
    hormones: ["gnrh", "pth", "growth-hormone", "insulin"],
    title: "The body keeps time",
    dek: "Most of physiology speaks in amounts — a gland releases more or less, a receptor reads the concentration, the response scales. But a surprising share of the endocrine system, and nearly all of its master controls, speaks a second language the amount model misses: time. The same molecule, at the same total dose, means different and sometimes opposite things depending on its rhythm. This reference has met the idea four times in separate corners — GnRH, growth hormone, PTH, cortisol — and here it is as one principle. It rests on a single mechanism: receptor desensitization. Pulsed with gaps, a receptor recovers between beats and answers each one; bathed in a continuous high level, it downregulates and goes silent — so a steady maximal input is not a louder ‘on’ but the erasure of the pattern, which many systems read as ‘off’. That one fact unifies the paradoxes: why pulsatile GnRH switches the reproductive axis on while continuous GnRH switches it off, why a brief daily PTH spike builds the bone that continuous PTH dissolves, why injected growth hormone is a worse signal than the gland’s own nightly bursts, why even cortisol runs on ultradian pulses and insulin on five-minute portal bursts. Evolution encodes in time because a frequency resists noise an absolute level can’t, carries two messages on one line, and can’t be spoofed by flooding. And modern endocrinology has learned to write to the clock: the drug is often less a molecule than a schedule. Bullish on the science — biology over benefits at its clearest.",
    family: "reproductive-gonadal",
    readingMinutes: 13,
    reviewed: "October 2026",
  },
  {
    slug: "the-half-that-did-nothing",
    updated: "2026-11-15",
    hormones: ["aod-9604", "growth-hormone", "igf-1"],
    title: "The half that did nothing",
    dek: "Growth hormone does several things at once — grow tissue, raise IGF-1, push glucose up, mobilize fat — and AOD-9604 is its tail, the C-terminal fragment hGH(176-191), isolated on a clean and appealing theory: that the fat-burning lives in that fragment and can be cut away from everything else. A fat-loss drug with none of growth hormone’s baggage. It is the same ‘keep one clause’ move that gave KPV and ARA-290 their appeal — and the instructive case where it didn’t pay off. In the narrow sense the separation worked: in obese mice AOD-9604 drove lipolysis through the β3-adrenergic pathway, with no IGF-1 rise and none of the insulin-sensitivity harm chronic GH can cause. The fragment really had been split from the rest of GH biology. But the kept clause was empty in people: controlled human obesity trials showed no significant weight loss over placebo, and development as a weight-loss drug was discontinued. The rodent effect didn’t translate — you had cleanly isolated a clause that, in humans, said almost nothing. And yet it still sells, marketed for fat loss on exactly the mechanism story its own pivotal trial failed to support: the sharpest small case of the gap between a molecule’s mechanism and its proven effect. Bullish on the method, sceptical on this result.",
    family: "growth-repair",
    readingMinutes: 8,
    reviewed: "October 2026",
  },
  {
    slug: "the-gene-the-parents-fight-over",
    updated: "2026-11-11",
    hormones: ["igf-2", "igf-1", "insulin"],
    title: "The gene the parents fight over",
    dek: "IGF-1 has a sibling, nearly identical in shape and name — IGF-2 — and by most measures it is the stranger and in some ways the more important of the two: the dominant growth factor before birth, and the more abundant IGF in adult human blood, yet rarely discussed because it answers to none of the growth-hormone machinery the IGF-1 story runs on. It is governed instead by something older and odder, a genetic tug-of-war between the two parents written into the gene itself. IGF2 is imprinted: in most tissues only the father’s copy is switched on and the mother’s is silenced — proven in mice, where losing the paternal copy stunts growth and losing the silent maternal one does nothing. The leading explanation is a conflict of interest: a father’s genes favor a larger, more demanding offspring, a mother’s favor restraint, and the conflict is literally encoded as two oppositely imprinted genes — the paternally expressed IGF2 accelerator and the maternally expressed IGF2R clearance receptor, a brake whose only job is to destroy IGF-2. It signals growth through a borrowed insulin receptor as well as IGF-1R, and when the balance tips it reads out as overgrowth (Beckwith-Wiedemann), growth restriction (Silver-Russell), or tumor-driven hypoglycemia. The sibling that grew first is the clearest case in the body of growth governed by genetic conflict. Bullish on the science, which here is genuinely strange.",
    family: "growth-repair",
    readingMinutes: 11,
    reviewed: "October 2026",
  },
  {
    slug: "read-by-the-brain",
    updated: "2026-11-11",
    hormones: ["brenipatide", "glp-1", "gip", "tirzepatide", "semaglutide"],
    title: "Read by the brain",
    dek: "For a decade the incretin story was a metabolic one — hold blood sugar, quiet appetite, lower weight. Brenipatide takes the same sentence and asks whether the brain can read it. Mechanically it is close to familiar ground: a single peptide that agonizes both GIP and GLP-1, the same receptor pair as tirzepatide, with a roughly 9–12.5-day half-life supporting weekly dosing in Lilly’s 2026 Phase 1 poster. What is unfamiliar is the direction — Eli Lilly is leading its development not with obesity but with alcohol use disorder and major depression, on the bet that incretin signaling touches the brain’s reward and mood circuitry. The rationale is real: GLP-1 receptors sit in the mesolimbic dopamine pathway, and in animals GLP-1 agonists cut self-administration of alcohol and other drugs. The first human signal is real too, and comes with a built-in asterisk — semaglutide lowered alcohol quantity and craving in a small trial, but drinking days didn’t change and weight fell, leaving the field’s central question open: a specific effect on craving, or general consumption suppression wearing a new label? Brenipatide has sponsor-presented Phase 1 safety and pharmacodynamic data, but no reported efficacy for addiction or depression; its RENEW program goes straight to large Phase 3 trials in psychiatry, reading out around 2028. A well-reasoned, high-conviction, unproven bet — the incretin sentence carried to the clinic on the wager that the brain can read it. A credible mechanism riding a still-unproven bet.",
    family: "incretins-metabolic",
    readingMinutes: 11,
    reviewed: "October 2026",
  },
  {
    slug: "the-chain-of-command",
    updated: "2026-11-11",
    hormones: ["crh", "acth", "trh"],
    title: "The chain of command",
    dek: "The hypothalamus doesn’t run the body’s slow glands by wire — it runs them through a chain. A tiny releasing hormone tells the pituitary to release a tropic hormone, which tells a peripheral gland to do its work: three tiers, each commanding the next. This site has walked two of them, the reproductive axis under GnRH and the growth axis under GHRH; here are the other two, which complete the set. The stress axis: CRH drives ACTH drives adrenal cortisol. The thyroid axis: TRH drives TSH drives the thyroid. The architecture earns its complexity twice over — it amplifies on the way down, so a whisper of CRH becomes a flood of cortisol, and it reports back on the way up, with the output hormone feeding back to silence its own commanders, the governor that holds a setpoint. ACTH turns out to be cut from POMC, the same precursor as α-MSH; TRH is a three-residue tripeptide that runs an entire axis, proof that potency is about fitting a receptor, not size. And because each axis is a feedback cascade, medicine tests it by perturbing the top — dexamethasone suppression flags Cushing’s, cosyntropin stimulation flags Addison’s — turning the releasing and tropic hormones into diagnostic reagents. Amplify down, report up, diagnose by provocation. Bullish on the science, plainly told.",
    family: "neuropeptides",
    readingMinutes: 11,
    reviewed: "October 2026",
  },
  {
    slug: "epo-without-the-blood",
    updated: "2026-11-27",
    hormones: ["ara-290"],
    title: "EPO without the blood",
    dek: "Erythropoietin is famous for one thing — making red blood cells, the property that treats anemia and powers blood doping. But across the 2000s the lab kept seeing EPO protect tissue, brain, heart and nerve from injury in ways the red-cell effect couldn’t explain. The resolution is that EPO does two jobs through two receptors: a homodimeric EPO receptor builds red cells, while a separate ‘innate repair receptor’ — an EPO-receptor joined to the β-common chain that appears only on injured, inflamed tissue — carries a tissue-protective, anti-inflammatory signal. ARA-290 (cibinetide) is what you get when you keep the second job and discard the first: an eleven-residue peptide modeled on EPO’s helix-B face that engages the repair receptor but not the red-cell one, delivering the protection with no rise in hematocrit. The receptor story is genuinely elegant, and the ‘keep one clause’ design echoes KPV. The clinical record is much thinner: the most-cited result is a 22-patient pilot in sarcoidosis small-fiber neuropathy, with later corneal-nerve gains, all small, mostly single-group, and never confirmed in a phase 3 before development stalled. Elegant mechanism, promising pilot, not proven at scale — held honestly. Elegant mechanism, promising pilot, unproven at scale.",
    family: "repair",
    readingMinutes: 10,
    reviewed: "October 2026",
  },
  {
    slug: "two-residues-apart",
    updated: "2026-11-30",
    hormones: ["vasopressin", "oxytocin"],
    title: "Two residues apart",
    dek: "Vincent du Vigneaud synthesized oxytocin in 1953 — the first peptide hormone ever made in a lab, a Nobel-winning feat — and then vasopressin, and the two turned out to be almost the same object: nine amino acids, the same disulfide ring, both released from the posterior pituitary, differing at only two positions out of nine. Yet they share almost nothing in what they do. Oxytocin drives labor, milk let-down and the famous bonding story; vasopressin runs water balance and blood pressure — the cleanest proof in the body that peptide specificity is written in small sequence differences, not size. And here is the twist: the quieter twin became by far the more useful drug. Where oxytocin’s bonding sprays mostly failed the replication record, vasopressin spun off a whole shelf of real medicines, each tuned to one of its receptor subtypes — desmopressin at V2 (diabetes insipidus, bedwetting, and, via clotting-factor release, von Willebrand disease), the vaptans blocking V2 for hyponatremia and polycystic kidney disease, and vasopressin itself as a V1a pressor in shock. Its brain arm is real too — V1a drives vole pair-bonding — but a vole is not a person, and the human behavioral drugs stay thin. Why the molecule that reads less romantic is the one you’re far more likely to be prescribed. The biology is a marvel; the romance is where the evidence thins.",
    family: "neuropeptides",
    readingMinutes: 12,
    reviewed: "October 2026",
  },
  {
    slug: "the-door-swings-both-ways",
    updated: "2026-11-14",
    title: "The door swings both ways",
    dek: "A molecule’s biology is climate — its sequence and receptor don’t change from one quarter to the next. What you can actually get is weather, and in 2026 the weather turned in two opposite directions at once. One door swung shut: semaglutide and tirzepatide came off the FDA shortage list (December 2024 and February 2025), the enforcement grace periods for 503A pharmacies and 503B outsourcing facilities expired through spring 2025, and in April 2026 the agency proposed dropping all three leading incretins from the 503B bulks list outright — the approved blockbusters walled off from the compounding the shortage years had made routine. Another door cracked open: the research peptides the FDA had restricted in 2023 got their day in front of the Pharmacy Compounding Advisory Committee on 23–24 July 2026, which voted 8–6, against the agency’s own review staff, to recommend adding six of them — BPC-157, KPV, TB-500, MOTS-c, epitalon, semax — to the 503A bulk list, rejecting a seventh. Read quickly that sounds like six peptides became legal; read correctly, almost nothing changed, because a committee advises and rulemaking decides. Meanwhile the powder’s source tightens under China’s 2026 drug-law reforms. A delisting is a fact that already bit, a proposed rule a signal that hasn’t, a vote a forecast — three tenses the field keeps reading as one. Bullish on the science, sceptical on the paperwork.",
    family: "incretins-metabolic",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "teriparatide-backwards",
    updated: "2026-11-28",
    hormones: ["pth", "pthrp", "calcitonin"],
    title: "Teriparatide, backwards",
    dek: "Parathyroid hormone is the body’s fast defense against low blood calcium, and its reputation in bone is fearsome: let it run continuously, as a parathyroid tumor does, and it mines the skeleton for calcium — the bone-wasting disease of hyperparathyroidism. So the drug built from it is one of the strangest objects in endocrinology. Teriparatide is PTH(1-34), the hormone’s active fragment, given as a once-daily injection, and it does the opposite of what its parent’s reputation predicts: it builds bone, the first anabolic osteoporosis drug, where every older option only slowed the loss. The whole paradox resolves to one variable — the same one that runs the reproductive axis. Bone reads how long PTH stays, not whether it is present: a brief daily spike switches on the osteoblast formation program and opens an ‘anabolic window’ before resorption catches up, while a permanently high level keeps driving osteoclasts through RANKL. Same PTH1 receptor, opposite outcome, written by the shape of the exposure in time. PTHrP obeys the identical law — intermittent as abaloparatide it builds bone, continuous from a tumor it causes hypercalcemia of malignancy. The drug isn’t a new molecule; it’s a new schedule. No new molecule here — the schedule is the whole drug.",
    family: "calcium-bone",
    readingMinutes: 11,
    reviewed: "October 2026",
  },
  {
    slug: "the-off-switch",
    updated: "2026-11-11",
    hormones: ["somatostatin", "octreotide", "lanreotide", "pasireotide"],
    title: "The off switch",
    dek: "Most hormones say a specific thing to a specific tissue. Somatostatin says one thing to almost everything — stop. It shuts down growth hormone and TSH from the pituitary, insulin and glucagon from the islet, and a long list of gut secretions, through five receptor subtypes, and in the growth-hormone axis it is the brake the accelerators have to overcome. It is also the rare hormone whose entire drug strategy is inverted: you don’t supply it to boost a signal, you rebuild it to last and install it as a brake. Native somatostatin is useless as a drug — a two-minute half-life and rebound hypersecretion — so octreotide and lanreotide were engineered to last weeks and narrowed to grip mainly SSTR2, enough to silence the growth hormone of acromegaly and the hormones of neuroendocrine tumors without flattening every secretion in the body; the CLARINET trial showed they slow the tumors too, not just quiet them. Pasireotide goes broader — SSTR1, 2, 3 and 5 — which unlocks Cushing’s disease through SSTR5, but the same SSTR5 on the beta cell drives hyperglycemia in most patients: the breadth that makes it work is the breadth that costs. Why receptor-subtype selectivity, not strength, is the whole game. Breadth is both the mechanism and the cost; subtype selectivity is the whole game.",
    family: "growth-repair",
    readingMinutes: 11,
    reviewed: "October 2026",
  },
  {
    slug: "the-hormone-discovered-twice",
    updated: "2026-11-11",
    hormones: ["leptin", "adiponectin", "amylin", "pramlintide"],
    title: "The hormone discovered twice",
    dek: "In 1994 a lab cloned the gene a famously fat strain of mouse was missing and found leptin — the hormone fat tissue uses to report its own size to the brain, proof that adipose is an endocrine organ and not inert storage. The logic was irresistible: a hormone that signals fat stores and curbs appetite should, given in excess, melt weight away. It emptied the fat mouse and was licensed as the coming cure for obesity. Then it barely moved ordinary obese humans in trial, and leptin had to be understood a second time — not as a satiety brake but as a starvation alarm, a signal of plenty whose most powerful action is its own absence, in a body that defends the fat it has. Common obesity runs on high leptin the brain has stopped hearing (leptin resistance), which is why more of it does little; replacement works only where leptin is genuinely missing, as in congenital deficiency and lipodystrophy. Its second act is stranger and more current: amylin can partly re-sensitize the brain to it, the thread that runs straight into today’s amylin era. Why the landmark hormone was never the drug. A landmark hormone and a failed drug — both true.",
    family: "adipokines",
    readingMinutes: 12,
    reviewed: "October 2026",
  },
  {
    slug: "the-clock-you-cant-audit",
    updated: "2026-11-11",
    hormones: ["epitalon"],
    title: "The clock you can't audit",
    dek: "Epitalon is four amino acids — Ala-Glu-Asp-Gly — carrying one of the largest claims in peptide science: that so small a molecule can switch on telomerase, the enzyme that rebuilds the caps on our chromosomes, and bend the course of ageing. It is the defined tetrapeptide distilled from epithalamin, a crude pineal-gland extract, by a St. Petersburg school — the same ‘white box from a black box’ move behind cartalax and thymalin. The mechanism is a pleasure to trace, and a cell-culture study really did show telomerase induction and telomere elongation in human fibroblasts. But read honestly, the lifespan data is thinner than the brochure: in mice epitalon left mean lifespan unchanged while nudging maximum lifespan and cutting some tumors, and the striking human mortality claim rests on a single non-randomized report. The weakness isn’t that the mechanism is absurd — it’s that almost every result traces to one research network and none of the lifespan findings has been replicated by an outside lab. Telomerase activation is also a hallmark of cancer, so the hoped-for upside and the feared downside are the same event. Not proven, not debunked — unaudited. Not proven, not debunked — simply unaudited.",
    family: "repair",
    readingMinutes: 11,
    reviewed: "October 2026",
  },
  {
    slug: "the-packet-and-the-peptide",
    updated: "2026-11-19",
    hormones: ["epitalon"],
    title: "The packet and the peptide",
    dek: "In July 2026 the Pharmacy Compounding Advisory Committee recommended Epitalon free base for the 503A bulks list, 7–4 with one abstention, against FDA review staff. The write-ups of that day settled on a tidy line: the nomination failed to capture the record, so a good substance was judged on a bad packet. The line is half the story. A nomination, a literature, and a vote are three different objects, and Epitalon’s day mixed them. The packet named insomnia, longevity, circadian rhythm and cellular ageing, then gave the agency a reviewable question only for insomnia — and the one human study in the briefing was sublingual, twenty days, in seventy-five women, and measured a urinary melatonin metabolite rather than sleep. The literature that commenters said was missing is real and mostly one St. Petersburg network: a fibroblast telomerase assay, a mouse study that moved maximum lifespan and not the mean, a non-randomized mortality report. Completing the packet would not have turned any of those into an insomnia trial or into a carcinogenicity study. The vote applied the four-factor bulks test, a lower bar than drug approval, and it did not audit the science. A committee can find the factors close enough for a patient-specific prescription while the molecule stays on the cell-culture rung. Those are different verdicts. Bullish on reading the meeting; sceptical on treating the tally as the evidence.",
    family: "repair",
    readingMinutes: 12,
    reviewed: "November 2026",
  },
  {
    slug: "written-for-the-brain",
    updated: "2026-11-15",
    hormones: ["semax", "selank", "dsip"],
    title: "Written for the brain",
    dek: "Semax and selank are real registered medicines — just not where most readers live. Both were developed and are prescribed in Russia, both are near-unknown to Western medicine, and both were engineered the same way: take an endogenous human peptide, keep the fragment that does the one thing you want, and armor it against the enzymes that would destroy it. Semax is ACTH(4-10) with the cortisol-releasing activity stripped out and a peptidase-resistant tail added, repointed toward cognition through the BDNF/TrkB system; selank is a modified tuftsin fragment used as an anxiolytic — the same ‘keep one clause’ move as KPV. The biology is plausible and in places elegant, the domestic use is decades deep, and the independent Western-standard evidence is thin to absent: semax’s BDNF mechanism is animal-grade, and selank’s best result is a single home-grown trial calling it comparable to a benzodiazepine without the sedation. DSIP — named for a sleep effect that never reliably replicated — is the standing warning that a brain peptide can be real, named and studied for fifty years and still have no confirmed job. Real mechanism, real use, missing audit, held honestly. Registered abroad, unaudited at home.",
    family: "neuropeptides",
    readingMinutes: 12,
    reviewed: "October 2026",
  },
  {
    slug: "the-molecule-that-is-both-halves",
    updated: "2026-11-11",
    hormones: ["amycretin", "amylin", "cagrilintide", "semaglutide", "eloralintide"],
    title: "The molecule that is both halves",
    dek: "CagriSema proved the GLP-1-plus-amylin bet with two engineered peptides in two pens. Amycretin asks the obvious next question — why two? — and answers it with a single molecule that agonizes the GLP-1 receptor and the amylin receptors at once, the unimolecular version of the same combination. In June 2025 two trials landed together in The Lancet: a subcutaneous phase 1b/2a in which the top dose took off a mean 24.3% of body weight by week 36 with the curve still falling, and a first-in-human study of an oral form — a daily pill — that reached ~13% in twelve weeks. The numbers are large and the biology is sound; the asterisks are the whole point. These are small, short, early-phase studies with no head-to-head arm, so the tempting cross-trial ranking against tirzepatide or retatrutide is exactly the comparison the data cannot support. And writing a combination as one word costs something a two-drug stack keeps free: the GLP-1-to-amylin ratio, welded fixed in a single chain. Why amylin belongs next to GLP-1, why the pill is the real story, and what the unimolecular bet trades away. Sound biology; the unimolecular bet is the gamble.",
    family: "incretins-metabolic",
    readingMinutes: 12,
    reviewed: "October 2026",
  },
  {
    slug: "two-ways-to-ask-for-growth",
    updated: "2026-12-06",
    hormones: ["ghrh", "tesamorelin", "cjc-1295", "sermorelin", "ghrelin", "ipamorelin", "growth-hormone", "igf-1"],
    title: "Two ways to ask for growth",
    dek: "Growth hormone comes out of the pituitary in pulses, and there are exactly two ways to ask for more of it without injecting the hormone itself: push the accelerator the hypothalamus uses — GHRH, and its analogs sermorelin, tesamorelin and CJC-1295 — or press the second button ghrelin discovered, the GHS-R1a receptor the GHRPs and ipamorelin hit. The whole case for secretagogues over straight HGH is that they ask the gland to fire its own pulse instead of flattening it, and leave IGF-1 feedback intact so the loop self-limits. Both halves of that case are real, and both get complicated fast. The only one of these molecules with an approved label and an outcome trial is tesamorelin, for visceral fat in HIV; the oral ghrelin mimetic MK-677 raises IGF-1 and lean mass for a year but moves no strength and nudges glucose up; and the long-acting CJC-1295-with-DAC trick quietly erases the very pulsatility that was the argument. Why you’d press both buttons at once, why the synergy is more than additive, and where the surrogate markers stop and the evidence runs out. Credible synergy — right up to where the surrogate markers stop.",
    family: "growth-repair",
    readingMinutes: 13,
    reviewed: "October 2026",
  },
  {
    slug: "the-week-is-not-flat",
    updated: "2026-11-27",
    hormones: ["cagrilintide", "amylin", "pramlintide", "semaglutide"],
    title: "The week is not flat",
    dek: "A weekly drug teaches people to expect a weekly mood. Cagrilintide’s reported half-life is on the order of a week — 159 to 195 hours — so the level falls by about half before the next injection, and appetite late in the week is the curve, not proof the drug quit. The phase 2 trial spent up to six of its twenty-six weeks escalating, then followed people for six weeks off treatment: the hard part is the ramp, and the effect leaves when the drug does. Gastrointestinal events in that trial were nausea, constipation, and diarrhea together, plus injection-site reactions, which the folk account drops. How to read a single week without turning it into a dose. Investigational. The pharmacokinetics are real; one week is not a protocol. Investigational.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "finished-sooner",
    updated: "2026-11-28",
    hormones: ["cagrilintide", "amylin", "semaglutide", "pramlintide", "eloralintide"],
    title: "Finished sooner",
    dek: "Cagrilintide gets talked about as a stronger GLP-1. It is a different signal. Amylin ends a meal; GLP-1 turns down the wanting of one, and the two live in neighboring circuits, one of which is also the nausea center. On its own, in a 26-week phase 2 trial, once-weekly cagrilintide took off a mean 10.8% of body weight at the top dose — a little past liraglutide, with nausea in up to 47% and discontinuations no worse than placebo. The number people quote, −20.4% at 68 weeks, is CagriSema, the combination with semaglutide, and in that trial gastrointestinal events reached 79.6%. What the experience is likely to be, which result belongs to which vial, and the expectations an approved label would have set if one existed. Investigational. Real signals, no label to read them against. Investigational.",
    family: "incretins-metabolic",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-note-without-the-incretin",
    updated: "2026-12-01",
    hormones: ["eloralintide", "amylin", "cagrilintide", "tirzepatide", "pramlintide"],
    title: "The note without the incretin",
    dek: "In December 2025 The Lancet published a 48-week trial in which a once-weekly injection took off a mean 20% of body weight, and the GLP-1 receptor was nowhere in the molecule. Eloralintide is Lilly’s amylin analog: 37 residues on the hormone insulin is co-secreted with, the native disulfide swapped for a methylene-thioacetal ring that cannot be opened, backbone methyls the ribosome cannot make, and a C20 fatty diacid on an engineered lysine that binds albumin for a fortnight. It was tuned to prefer the amylin-1 receptor twelve-fold over the bare calcitonin receptor it is built from, which is the whole argument for calling it gentler, and the only evidence for that is a rat taste-aversion assay. We read the structure off the public registry record, walk the three monotherapy trials and the EloraTZP combination that reached 23.3% in type 2 diabetes in September 2026, and separate what selectivity has proved from what a press release with a 27% discontinuation rate has not. Selectivity is proven; the press-release efficacy is not.",
    family: "incretins-metabolic",
    readingMinutes: 14,
    reviewed: "October 2026",
    featuredRank: 2,
  },
  {
    slug: "the-trial-that-hasnt-reported",
    updated: "2026-11-24",
    hormones: ["bpc-157", "tb-500"],
    title: "The trial that hasn't reported",
    dek: "In September 2026 the phrase “first human study of BPC-157” went around again. It wasn’t one. We checked the primary record: PubMed for August\u2013September 2026 holds reviews and a critical re-reading of the rodent ischemia-reperfusion literature; ClinicalTrials.gov holds one randomized trial still recruiting and one not yet open. The entire published human record is three uncontrolled reports from a single Florida clinic \u2013 sixteen knee-pain patients surveyed by phone, twelve cystitis patients who all scored 100%, two volunteers infused for three days \u2013 thirty people and no placebo. The first trial that could actually answer the question, 120 hamstring strains randomized and blinded against placebo with MRI endpoints, began in February 2026 and reads out in 2027. And the July FDA advisory vote that gets reported as a verdict was 8\u20136 against the agency’s own scientists, on access grounds, with no new data in the room. What exists, what is still missing, and how to read the next headline. A plausible mechanism, and still no human trial that has reported.",
    family: "repair",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "wrong-end-of-the-hormone",
    updated: "2026-11-11",
    hormones: ["kpv", "pt-141", "alpha-msh"],
    title: "Wrong end of the hormone",
    dek: "Somewhere between the catalog page and the group chat, KPV picked up a claim it never earned: that it does something for low sexual desire. The confusion is understandable, because the melanocortin family really does contain an approved drug for hypoactive sexual desire disorder \u2013 bremelanotide, PT-141 \u2013 and both molecules descend from the same thirteen-residue hormone, \u03b1-MSH. But they were cut from opposite ends of it. Bremelanotide keeps the middle four residues that bind the MC4 receptor and drive the whole desire story; KPV is the last three, which bind no melanocortin receptor at all and were kept precisely because they don’t. There is no study of KPV and sexual function in any species. And the drug that does work is a smaller story than its reputation: a third of a point on a desire scale, no difference in satisfying sexual events, nausea in four of ten. Where the erection in a tanning trial came from, why it can’t be in the tail, and what the record actually says. Real mechanism, invented pedigree.",
    family: "melanocortins",
    readingMinutes: 11,
    reviewed: "September 2026",
  },
  {
    slug: "the-famine-without-the-slowdown",
    updated: "2026-11-11",
    hormones: ["semaglutide", "glp-1"],
    title: "The famine without the slowdown",
    dek: "For ninety years the oldest result in ageing biology came with a tidy explanation: cut an animal's calories and it lives longer because its metabolism slows down. In September 2026 a Berkeley lab put twenty-month-old mice on semaglutide – the age at which rapamycin earned its reputation – and ran calorie restriction beside it. Both arms lived about 12% longer, both aged better on nearly every readout, and only one of them turned the engine down. The GLP-1 mice kept their metabolic rate and got the dividend anyway. That is the interesting finding, not the headline: a controlled experiment in which the famous slowdown is separated from the benefit it was supposed to cause. What the paper actually measured, why the muscle result reads the opposite way in mice and people, the only human mortality number we have, and how much of a female-only, single-lab lifespan claim survives the study design. One striking result — one lab, one sex — and not yet proof.",
    family: "incretins-metabolic",
    readingMinutes: 12,
    reviewed: "September 2026",
  },
  {
    slug: "the-lizard-that-ate-twice-a-year",
    updated: "2026-11-11",
    hormones: ["exenatide", "glp-1", "semaglutide", "tirzepatide", "retatrutide", "cagrilintide"],
    title: "The lizard that ate twice a year",
    dek: "The best-selling molecules in the catalog trace back to a venom. A Gila monster gorges a few times a year and fasts between meals, and in the late 1980s a Bronx VA endocrinologist wondered what kept its pancreas intact through that feast-and-famine — a curiosity that pulled a 39-residue peptide, exendin-4, out of the animal's saliva. It was two-thirds a match for a human gut hormone nobody could yet turn into a drug, and, by an accident of one amino acid, immune to the enzyme that destroyed the human version in two minutes. That single substitution became exenatide, the first GLP-1 drug, and the template for everything after it: liraglutide's fatty-acid tail, semaglutide's weekly dose, tirzepatide's second receptor, retatrutide's third, cagrilintide's borrowed amylin. This is the whole lineage — the incretin idea that took seventy years to pay off, the tangents that didn't, and how a lizard's meal schedule ended up coded on a vendor's shelf as GLP-1, GLP-2, GLP-3. Extraordinary origin, ordinary caveat: the shelf runs ahead of the science.",
    family: "incretins-metabolic",
    readingMinutes: 16,
    reviewed: "September 2026",
  },
  {
    slug: "two-ways-to-bottle-a-gland",
    updated: "2026-11-30",
    hormones: ["thymosin-alpha-1", "thymosin-beta-4"],
    title: "Two ways to bottle a gland",
    dek: "Thymalin is a tissue extract. Thymosin α1 is a defined peptide studied as thymalfasin. Follow the two approaches from the thymus to the evidence, including what a large phase 3 sepsis trial found and why laboratory signals and patient outcomes answer different questions.",
    family: "repair",
    readingMinutes: 12,
    reviewed: "November 2026",
  },
  {
    slug: "distilled-to-three-letters",
    updated: "2026-11-11",
    title: "Distilled to three letters",
    dek: "Cartalax is what you get when a whole-cartilage extract is run through a mass spectrometer and asked what, exactly, is doing the work: a single tripeptide, Ala-Glu-Asp, three letters pulled from a complex of thousands. The St. Petersburg school that isolated it makes the boldest claim in peptide science — that a fragment this small carries tissue-specific instructions and acts by binding the chondrocyte's own DNA, turning the apoptosis trigger p53 down and the proliferation marker PCNA up, so cartilage cells that had stopped dividing start again. The mechanism is a genuine pleasure to follow; the human evidence is open-label capsules, subjective pain scores, and nothing moving on the X-ray, almost all of it from one institute. Both halves are true. Both halves are true: a real signal, and thin proof.",
    family: "calcium-bone",
    readingMinutes: 10,
    reviewed: "September 2026",
  },
  {
    slug: "asking-the-cells-that-didnt-die",
    updated: "2026-11-11",
    hormones: ["humanin"],
    title: "Asking the cells that didn't die",
    dek: "Humanin wasn't designed; it was overheard. In 2001 a lab screened the surviving neurons of an Alzheimer's brain for whatever was keeping them alive and pulled out a 24-residue peptide written not in the nuclear genome but inside mitochondrial DNA — a message from the powerhouse that tells the cell not to kill itself. It reads two ways at once: secreted, it behaves like a hormone, docking a three-part cytokine receptor to switch on STAT3; kept inside, it physically grabs the apoptosis trigger Bax before it can reach the mitochondrion. The blood level falls with age and runs high in the children of centenarians. A reference-grade read of the mitochondrial genome's most surprising export — and an honest account of how little of it has been tested in people. A startling signal from the mitochondrial genome, barely tested in people.",
    family: "mitochondrial",
    readingMinutes: 11,
    reviewed: "September 2026",
  },
  {
    slug: "slu-pp-332-vs-bam15",
    updated: "2026-11-15",
    title: "SLU-PP-332 vs BAM15: burning fuel is not the same as getting fit",
    dek: "One switches on an exercise-associated gene program. The other makes mitochondria spend more fuel for a given amount of ATP. Both have meaningful mouse data; neither has established human benefits or a validated stack. What the studies actually show, why neither compound is a peptide, and why the most revealing human uncoupler trial lost fat without improving exercise capacity. Now including SLU-PP-915, the orally bioavailable successor whose best result came from adding it to training rather than replacing it — and the anti-doping assay built for it before any human trial.",
    family: "mitochondrial",
    readingMinutes: 11,
    reviewed: "September 2026",
  },
  {
    slug: "bigger-not-stronger",
    updated: "2026-12-06",
    hormones: ["follistatin", "myostatin", "activin-a"],
    title: "Bigger, but not stronger",
    dek: "For fifteen years the drugs that release muscle's brake kept failing the same strange way — not by doing nothing, but by working. ACE-083 grew its target muscle by double digits on the scan and left patients no stronger; ACE-031 built lean mass and had to be pulled for nosebleeds. Buried in both is the fact the field kept relearning: making a muscle bigger and making it work are different problems. The same ligand-trap platform that failed in muscle quietly became two approved drugs for the blood and the lung — and in 2026 apitegromab finally moved a functional endpoint in spinal muscular atrophy, but only by being added on top of therapy that had already repaired the nerve. Why size was never the finish line, and what all of it means for the muscle everyone is now racing to save from GLP-1 weight loss.",
    family: "muscle-tgfb",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-rest-of-the-cascade",
    updated: "2026-11-11",
    hormones: ["hcg", "lh", "fsh"],
    title: "The rest of the cascade",
    dek: "Men on testosterone sometimes add hCG and report feeling steadier, clearer, more themselves — benefits the testosterone number alone never predicted. The reason is less exotic than a mood drug and more interesting. Testosterone replacement fixes one hormone while switching off the gland that made it: the pituitary goes quiet, intratesticular testosterone collapses by about 94 percent, and the testis stops producing the whole steroid cascade around testosterone — pregnenolone, progesterone, estradiol, the brain-active ones included. hCG is an LH signal that relights that factory. The honest read of the 'mental benefits' is estradiol you can measure on a lab draw, plus a broader neurosteroid milieu you mostly can't, plus a good deal of reassurance and expectancy. The same lens sorts the hormones and the protocols: hCG stands in for LH and wakes only the Leydig (steroid) arm, while hMG and FSH wake the Sertoli (fertility) arm, and the felt distance from testosterone alone up to a full restart comes down to how much of the gland you keep online. Why the fertility claim is settled and the mood claim is still thinly evidenced — and why this exact molecule has overpromised wellbeing before. Settled endocrinology, unsettled mood claim.",
    family: "reproductive-gonadal",
    readingMinutes: 15,
    reviewed: "September 2026",
  },
  {
    slug: "the-guts-full-report",
    updated: "2026-11-11",
    hormones: ["pyy", "cck", "secretin", "motilin"],
    title: "The gut's full report",
    dek: "The gut is the body's largest endocrine organ, and after every meal it files a report: a timed sequence of peptides that tells the brain what arrived and how digestion should run. CCK fires first from the duodenum. GLP-1 and PYY are released together, further down, from the very same L-cells. Secretin manages acid; motilin runs the housekeeping between meals. The blockbuster GLP-1 drugs are one line of that report, amplified. The proof that the whole report, not any single peptide, governs appetite came from bariatric surgery, which raises the entire post-meal chorus at once. The frontier now is rebuilding that chorus in a vial: PYY analogs, GLP-1 paired with PYY, tri-hormone infusions built to imitate what the gut does after a bypass. A reference-tier read of the enteroendocrine system the incretin era only partly borrowed.",
    family: "gut-appetite",
    readingMinutes: 11,
    reviewed: "September 2026",
  },
  {
    slug: "how-to-reconstitute-peptides",
    updated: "2026-11-11",
    title: "How to reconstitute peptides: the vial is not a recipe",
    dek: "Adding water to a peptide vial looks like the simplest step in the process. It is where four separate systems collide: product identity, sterile technique, concentration, and stability. Get any one wrong and a clear solution can still be contaminated, mismeasured, or chemically compromised. A label-first guide to what reconstitution actually does, why sterile water and bacteriostatic water are not interchangeable, why there is no universal storage clock, and which shortcuts turn a preparation problem into a patient-safety problem.",
    family: "growth-repair",
    readingMinutes: 10,
    reviewed: "September 2026",
  },
  {
    slug: "the-pulse-is-the-message",
    updated: "2026-11-28",
    hormones: ["gnrh", "kisspeptin", "leuprolide", "cetrorelix", "goserelin", "lh", "fsh", "hcg"],
    title: "The pulse is the message",
    dek: "The reproductive axis does not read how much GnRH is present. It reads the rhythm. GnRH leaves the hypothalamus in pulses, and the pituitary decodes their frequency: delivered in pulses the same molecule switches the axis on, delivered continuously it switches the axis off, by desensitizing its own receptor. That one fact explains the strangest drug in endocrinology, a GnRH agonist like leuprolide that suppresses the very system it stimulates, and its cleaner mirror, the antagonists that block without the flare and are now going oral. Upstream sits kisspeptin, the gate that generates the pulse and the gene whose failure hides puberty, now being turned into a gentler fertility tool. A reference read of the one axis where frequency, not concentration, is the signal.",
    family: "reproductive-gonadal",
    readingMinutes: 11,
    reviewed: "September 2026",
  },
  {
    slug: "a-switch-not-a-supply",
    updated: "2026-11-11",
    hormones: ["ghk-cu"],
    title: "A switch, not a supply",
    dek: "GHK-Cu isn't a nutrient you top up — it's a signal that launches a program. Each dose starts the same phased wound-repair sequence a fibroblast runs after injury: activation, then collagen and matrix synthesis, then MMP-driven remodeling, then resolution and quiet. A continuous injected signal never lets that program reach its last phase; it pins the tissue in perpetual build-and-remodel, which is the opposite of what settled, mature matrix looks like. Why the mechanism — not any trial — is the real argument for cycling it, why that logic is different from the receptor-tolerance story behind growth-axis peptides, why an injectable needs the break more than a cosmetic topical does, and why the specific 'weeks on / weeks off' numbers everyone repeats are a reasonable range rather than a settled fact.",
    family: "repair",
    readingMinutes: 8,
    reviewed: "August 2026",
  },
  {
    slug: "the-heart-is-a-gland",
    updated: "2026-11-11",
    hormones: ["anp", "bnp", "cnp"],
    title: "The heart is a gland",
    dek: "The heart is not only a pump. It is a gland. When its walls stretch under too much blood, cardiac muscle secretes hormones, ANP from the atria and BNP from the ventricles, that tell the kidney to shed salt and water and the vessels to relax, unloading the very stretch that released them. That one circuit explains three things at once: why a blood test for BNP is how heart failure is diagnosed, why the best modern heart-failure drug does not supply the hormone but blocks the enzyme that destroys it, and why the third family member, CNP, became a treatment for a form of dwarfism. A reference read of the peptides the heart uses to manage its own load, and of why, in this family, protecting the signal beat replacing it.",
    family: "cardiovascular",
    readingMinutes: 10,
    reviewed: "September 2026",
  },
  {
    slug: "the-touch-deficit",
    updated: "2026-11-11",
    hormones: ["oxytocin", "pt-141"],
    title: "The touch deficit",
    dek: "Oxytocin is the bonding hormone — when it is released where bonding happens. The 'love hormone' industry sells it as a spray or an injection, but the molecule that writes pair-bonds in mammals barely crosses from blood into brain, survives roughly five minutes in plasma, and the famous behavioral studies behind it have largely failed to replicate. What couples-bonding research actually rests on is oxytocin released by touch — the one thing no bottle can substitute for. Why the needle misses the site, what the replication failures mean, where the delivery fixes that genuinely exist — better devices, tuned timing, the RAGE transporter — stop at the replication record, and why the melanocortin agonist bremelanotide — the drive half of the same circuit — is the half of a couples strategy with real clinical evidence.",
    family: "neuropeptides",
    readingMinutes: 12,
    reviewed: "August 2026",
  },
  {
    slug: "igf-1-lr3",
    updated: "2026-11-15",
    hormones: ["igf-1-lr3", "igf-1"],
    title: "The half-life, backwards",
    dek: "IGF-1 LR3 is a well-defined molecule with a poorly-defined human profile. The biochemistry is solid: an 83-residue, ~9,100 Da IGF-1 analog re-engineered to slip past the binding proteins while keeping full IGF-1R activity. Almost nothing downstream in humans is — starting with the half-life, where the most-repeated claim has the mechanism backwards. Evading the binding proteins doesn't lengthen IGF-1's persistence; it shortens it. A reference-tier walk through the structure, the half-life the vendor pages get wrong, the mecasermin label that's the closest thing to human data, the IGF-1/cancer evidence, WADA status, and what a certificate of analysis actually has to prove.",
    family: "growth-repair",
    readingMinutes: 12,
    reviewed: "August 2026",
  },
  {
    slug: "the-peptide-exercise-writes",
    updated: "2026-12-06",
    hormones: ["mots-c", "ss-31", "humanin"],
    title: "The peptide exercise writes",
    dek: "MOTS-c isn't a pre-workout. It's a signal your muscle writes during hard training — an exercise-induced peptide transcribed from the mitochondrial genome that tells the cell to adapt. That reframes the whole timing question: the stimulus comes first, the peptide follows. What the exercise-mimetic data actually shows, why lifestyle is the real dose, where an injected protocol could plausibly fit around training (and why sport has already banned it), and how the cell's other mitochondrial peptides — the cardiolipin-protector SS-31, the cytoprotectant humanin — play a completely different game.",
    family: "mitochondrial",
    readingMinutes: 11,
    reviewed: "September 2026",
  },
  {
    slug: "the-last-three-words",
    updated: "2026-11-11",
    hormones: ["kpv", "alpha-msh"],
    title: "The last three words",
    dek: "α-MSH is a thirteen-residue hormone that says several things at once — colour the skin, curb the appetite, calm the inflammation. Cut it down to its final three residues and you get KPV, which still says exactly one of them: enough. It keeps the anti-inflammatory clause, drops the pigment and the appetite, and — stranger still — delivers it by breaking the rule that a peptide has to knock on a receptor from the outside. The shortest sentence in the melanocortin system, and why it still parses.",
    family: "melanocortins",
    readingMinutes: 8,
    reviewed: "August 2026",
  },
  {
    slug: "the-other-pedal",
    updated: "2026-11-11",
    hormones: ["igf-1", "igf-1-lr3", "mgf", "myostatin"],
    title: "The other pedal",
    dek: "Muscle mass is set by two opposing forces, and this site has only told half the story — the brake, myostatin. The other half is the accelerator: the IGF-1 axis growth hormone works through, the local repair pulse a worked muscle splices for itself, and the research peptides — IGF-1 LR3, MGF — built to push it from outside. Why the accelerator is the older, stronger lever, why it's also the harder and riskier one to pull, and what the honest evidence actually supports.",
    family: "growth-repair",
    readingMinutes: 9,
    reviewed: "August 2026",
  },
  {
    slug: "when-the-drug-works-too-well",
    updated: "2026-11-15",
    hormones: ["semaglutide", "tirzepatide", "liraglutide", "glp-1"],
    title: "Stopping Ozempic: what happens when you stop GLP-1 drugs",
    dek: "The people who struggle most to come off a GLP-1 are usually the ones it helped most - and that is not weakness, it is physiology doing exactly what it evolved to do. The body defends the weight it has lost, the drug holds that defense at bay, and stopping lets it back in. What the withdrawal trials actually show, why 'chronic' is the honest word for obesity, and how to think about time off: maintenance, tapering, and an off-ramp with a return ticket.",
    family: "incretins-metabolic",
    readingMinutes: 11,
    reviewed: "August 2026",
  },
  {
    slug: "born-switched-off",
    updated: "2026-11-11",
    hormones: ["myostatin"],
    title: "Born switched off",
    dek: "Myostatin, the body's brake on muscle, is manufactured pre-disabled: folded shut around its own off-switch and released into the blood inert. Arming it takes two molecular cuts by two different enzymes. That safety-catch design isn't a quirk - it's the exact vulnerability the most selective muscle drugs are built to exploit.",
    family: "muscle-tgfb",
    readingMinutes: 8,
    reviewed: "August 2026",
  },
  {
    slug: "one-receptor-a-whole-family",
    updated: "2026-11-11",
    hormones: ["myostatin", "activin-a"],
    title: "One receptor, a whole family",
    dek: "Myostatin isn't the only brake on muscle. Activin A and GDF-11 sign in through the very same receptor - and GDF-11 is so nearly identical to myostatin that a famous \"rejuvenation\" claim couldn't reliably tell the two apart. Why the muscle brake has a built-in backup, and why that redundancy, not any single molecule, decides how you drug it.",
    family: "muscle-tgfb",
    readingMinutes: 8,
    reviewed: "August 2026",
  },
  {
    slug: "the-complexity-ladder",
    updated: "2026-12-10",
    hormones: ["myostatin", "follistatin"],
    title: "Where trust starts to mean something",
    dek: "Short synthetic peptides are cheap to make and, more to the point, cheap to verify — reversed-phase HPLC and a mass spec settle what they are in an afternoon, and a competitive market keeps them honest. Trust and availability only become live variables higher up the complexity ladder, at the folded biologics — antibodies, ligand traps, the myostatin inhibitors — where correctness lives in the fold, not the sequence, and only a bioassay can confirm it. Why complexity, not fraud, governs what you can actually source.",
    family: "muscle-tgfb",
    readingMinutes: 8,
    reviewed: "November 2026",
  },
  {
    slug: "what-you-can-actually-get",
    updated: "2026-12-10",
    title: "Cataloged vs. reachable",
    dek: "A reference will tell you what a molecule is down to the receptor. None of them tell you the thing you actually act on: whether you can get it, in what form, this month. Availability is the frontier's real bottleneck — and unlike a sequence, it moves. In July 2026 it moved in public: an FDA advisory committee voted, over its own scientists' objections, to recommend six research peptides for pharmacy compounding — and changed nothing yet. Why what's reachable is itself information, what a vote does and doesn't do to it, and how a reference can publish it as data without becoming a store.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "peptide-half-life-engineering",
    updated: "2026-11-28",
    hormones: ["semaglutide", "glp-1"],
    title: "How long does semaglutide last? Two minutes to seven days",
    dek: "Natural GLP-1 is destroyed about two minutes after the gut releases it. Semaglutide — the same signal, essentially the same shape — survives a week. That gap is a five-thousand-fold engineering feat, and it wasn't achieved by making the peptide tougher. It was achieved by attaching it to something the body has already decided to keep. Inside the three tricks that turned a disposable hormone into a weekly drug, and why the next cadence is monthly.",
    family: "incretins-metabolic",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "the-gip-paradox",
    updated: "2026-11-28",
    hormones: ["gip", "tirzepatide", "maridebart-cafraglutide"],
    title: "GIP agonist vs antagonist: why both cause weight loss",
    dek: "Tirzepatide turns the GIP receptor on. Maridebart cafraglutide turns the same receptor off. Both drive weight loss. That should be impossible under a \"more signal is better\" model of pharmacology — and the fact that it isn't is one of the most revealing puzzles on the metabolic frontier. How a receptor can be pushed either way and land in the same place.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "glp-1-in-a-pill",
    updated: "2026-11-15",
    hormones: ["semaglutide", "glp-1"],
    title: "Oral GLP-1: two routes from the needle to the pill",
    featuredRank: 3,
    dek: "A peptide is food — swallow it and your gut digests it before it works, which is why this class has lived on the needle. Yet the pill is arriving, by two philosophically opposite routes: smuggle the fragile peptide across the gut wall, or stop using a peptide at all and rebuild the signal from a rugged small molecule. The second one is the real revolution, and it comes down to a quiet truth about receptors — they read the message, not the messenger.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "insulins-forgotten-twin",
    updated: "2026-11-28",
    hormones: ["amylin", "pramlintide", "cagrilintide", "insulin"],
    title: "What is amylin? Insulin's forgotten twin",
    dek: "Every time the pancreas releases insulin, it releases a second hormone from the same granule — amylin. For a century insulin took all the credit while its partner went unnamed. Amylin runs a receptor it borrowed rather than built, sabotages itself by clumping into the amyloid that scars a diabetic pancreas, and is now the metabolic frontier's newest axis. The story of the twin the body never forgot.",
    family: "incretins-metabolic",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "is-there-a-glp-4",
    updated: "2026-11-28",
    hormones: ["glp-1"],
    title: "There is no GLP-4",
    dek: "Single agonist, then dual, then triple — so the next breakthrough must be a bigger number, right? There is no GLP-4. GLP-1's \"1\" was never a version number, and seeing why reveals where the field is actually going: not up the same axis, but sideways — into amylin, into GIP antagonism, into the pill and the quality of the weight you keep.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "getting-the-molecule-in",
    updated: "2026-11-14",
    title: "Why are peptides injected? The delivery problem",
    dek: "A peptide is, chemically, food — swallow it and your gut digests it; rub it on your skin and it never gets past the surface. The needle isn't a preference, it's physics. Inside the barriers that block every other route, why most \"oral\" peptide claims are marketing, and the narrow cases where a nasal spray genuinely works.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "where-the-powder-comes-from",
    updated: "2026-11-24",
    title: "Where the powder comes from",
    dek: "Most of the world's finished, lyophilized peptide traces back to a handful of Chinese manufacturing lines — and China's 2026 drug law just pushed that supply chain toward real traceability. The strategic read: \"American made\" often marks more hand-offs, not fewer, and in lyophilized peptide every hand-off is an irreversible chance to lose purity. Fewest transfers, finished direct, wins.",
    family: "incretins-metabolic",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "the-triple-agonist",
    updated: "2026-12-01",
    hormones: ["retatrutide", "glucagon"],
    title: "What is retatrutide? The triple agonist explained",
    featuredRank: 4,
    dek: "The newest metabolic peptides don't mimic one hormone — they play three at once. Why glucagon earns a seat, and what phase 3 actually measured: 25% weight loss at the top dose over 80 weeks on the analysis that counts everyone randomized. The 28% headline is the on-treatment figure from the same trial. Still investigational — a U.S. filing is planned, not granted.",
    family: "incretins-metabolic",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-arm-that-points-at-the-liver",
    updated: "2026-11-15",
    hormones: ["survodutide", "glucagon", "tirzepatide", "retatrutide"],
    title: "The arm that points at the liver",
    dek: "Every co-agonist so far added receptors like verses — one, then two, then three. Survodutide adds only one to GLP-1, and picks the strange one: the glucagon receptor, the same hormone a diabetes drug is built to fight. The bet is that glucagon's other job — spending energy and burning the liver's own fat — is worth its cost in glucose, so long as a GLP-1 arm is there to hold the line. It is why survodutide's headline result is not its ~19% weight loss but a class-leading liver-disease signal and a Breakthrough Therapy tag in MASH. Now it is reaching the grey market ahead of its phase 3 verdict, so here is what the near-future buyer is actually reaching for: why glucagon earns a seat, why the liver and not the scale is the story, why the dose has to be crept up rather than started at target, and how far availability has run in front of the evidence. A credible liver bet, with availability running ahead of the evidence.",
    family: "incretins-metabolic",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "early-adopters-catalog",
    updated: "2026-11-12",
    title: "The community found it first",
    dek: "Long before GLP-1 went mainstream, the community running peptide protocols was the field's informal R&D — and their demand shaped the catalogs of synthesis companies and compounding pharmacies. Their core instinct, foundation first, is exactly what the metabolic era is proving right.",
    family: "growth-repair",
    readingMinutes: 9,
    reviewed: "November 2026",
  },
  {
    slug: "glp-1-muscle-preservation",
    updated: "2026-11-28",
    hormones: ["semaglutide", "tirzepatide", "myostatin", "follistatin"],
    title: "Muscle loss on GLP-1: how to keep muscle while losing weight",
    featuredRank: 5,
    dek: "The next leap in weight loss isn't losing more — it's losing better. Pair a GLP-1 drug with myostatin inhibition and you can strip fat while sparing, even building, muscle. Inside the TGF-β biology and the combination therapies engineering it.",
    family: "muscle-tgfb",
    readingMinutes: 11,
    reviewed: "October 2026",
  },
  {
    slug: "insulin-to-the-peptide-boom",
    updated: "2026-11-12",
    hormones: ["insulin"],
    title: "From insulin to the peptide boom",
    dek: "A hundred years of peptide medicine — the first miracle, the families it built, and how the molecules quietly running your body became a 2026 cultural phenomenon.",
    family: "incretins-metabolic",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "glp-1-signaling",
    updated: "2026-11-11",
    hormones: ["glp-1", "semaglutide"],
    title: "What does GLP-1 do? How the hormone actually works",
    featuredRank: 1,
    dek: "From an intestinal cell to a closed potassium channel: the receptor, the second messenger, and why the whole system only fires when glucose is high.",
    family: "incretins-metabolic",
    readingMinutes: 10,
    reviewed: "October 2026",
  },
  {
    slug: "the-active-site-sold-as-the-whole",
    updated: "2026-11-27",
    hormones: ["tb-500", "thymosin-beta-4"],
    title: "The active site, sold as the whole",
    dek: "Thymosin β4 is a real and important molecule: a 43-residue peptide that is the major store of monomeric actin inside the cell, and through that grip on the cytoskeleton a genuine player in cell migration, angiogenesis and tissue repair — the subject of a landmark 2004 Nature paper on cardiac repair. TB-500 is not that molecule. It is seven of its residues: Ac-LKKTETQ, the acetylated 17–23 fragment that happens to be thymosin β4’s actin-binding active site, sold through the research-peptide market as though it carried the whole peptide’s biology. The cut is real and even has some support — the bare seven-mer promoted dermal wound repair in diabetic and aged mice — so this is not fraud; it is the familiar fragment move, keep the active site and drop the rest. What the marketing quietly borrows is the parent’s evidence, and that is where the story turns: there is no controlled human efficacy trial of TB-500, and the pivotal human trial of full-length thymosin β4 itself — RGN-352, intravenous, for acute myocardial infarction — was withdrawn before it enrolled a single patient. The clearest published literature on TB-500 is not clinical at all; it is the anti-doping assays written to detect it, which tells you where it actually circulates. The subtraction is the easy, verifiable half; the claim that the kept site still works in a person is the hard half, and for TB-500 it is unmade. Real biology, borrowed name, missing trial. No dosing.",
    family: "repair",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-receptor-outlived-the-drug",
    updated: "2026-11-27",
    hormones: ["calcitonin", "amylin", "cagrilintide", "pth"],
    title: "The receptor outlived the drug",
    dek: "Calcitonin has the tidiest job description in endocrinology: made by the thyroid’s C-cells, it lowers blood calcium by telling osteoclasts to stop dissolving bone — the mirror image of PTH, which raises it. For a while that clean story made a clean drug: salmon calcitonin, a nasal spray for post-menopausal osteoporosis. Then the drug faded. Its anti-fracture benefit proved modest, and in 2012 a European review found a small but real excess of cancer across long-term use — on the order of 0.7% on the tablets and 2.4% on the nasal spray — and the osteoporosis spray was told it should no longer be used. But a hormone’s drug can fade while the hormone stays interesting, and calcitonin’s second act is the receptor, not the molecule: pair the calcitonin receptor with a RAMP accessory protein and it becomes the amylin receptor — which means the amylin-based obesity drugs the rest of this reference keeps meeting are, in part, signalling through calcitonin’s own receptor. That is the logic behind the dual amylin and calcitonin receptor agonists, and why cagrilintide is described as one. The hormone whose spray was restricted now lends its receptor to the busiest corner of metabolic pharmacology, and its old clinical use survives as a blood test — serum calcitonin remains the marker for medullary thyroid cancer. The receptor outlived the drug. No dosing.",
    family: "calcium-bone",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-first-word",
    updated: "2026-11-27",
    hormones: ["secretin", "glp-1"],
    title: "The first word",
    dek: "Secretin is where the whole idea of a hormone begins. In 1902 Bayliss and Starling dripped acid into a loop of dog duodenum whose nerves they had cut, and the pancreas still answered — proof that a chemical messenger carried in the blood, not an impulse down a nerve, was giving the order. That messenger was secretin, and the word “hormone” was coined for the class it founded. Its own job is unglamorous and exact: when acidic chyme reaches the duodenum, S-cells release secretin and the pancreas floods the gut with bicarbonate to neutralize the acid. The receptor it acts on is the prototype of the “secretin family” of class B receptors — the same class that later hears glucagon, GLP-1, GIP and PTH — so the molecule that named the field also founded a receptor dynasty. Then its reputation took two strange turns. In the late 1990s secretin became a famous false hope for autism, prescribed on an anecdote and then dismantled by more than a dozen randomized trials and a Cochrane review that found nothing. And in 2018 it earned a real second act: evidence that a meal’s own secretin switches on brown fat to make heat, and that the warmth is part of feeling full. The first hormone is still turning up new jobs a century on. Founded a field, survived a fad, earned a second look. No dosing.",
    family: "gut-appetite",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-antibiotic-that-kept-time",
    updated: "2026-11-27",
    hormones: ["motilin", "ghrelin"],
    title: "The antibiotic that kept time",
    dek: "Most gut hormones are about the meal. Motilin is about the gap between meals. Released in cyclic bursts during fasting, it paces the migrating motor complex — the slow “housekeeper” wave that sweeps leftover food, bacteria and debris out of the stomach and small intestine every hour or two when you are not eating. The strangest thing about it was found by accident: erythromycin, an ordinary macrolide antibiotic, turns out to be a motilin-receptor agonist, which is why it famously causes stomach cramps — and why a dose of it is used to force a sluggish stomach to empty in gastroparesis. The side effect was the pharmacology. Purpose-built motilin agonists followed, but turning that jolt into a durable drug has proved hard, and even erythromycin’s own prokinetic benefit is contested. Motilin keeps unexpected company, too: it is a structural cousin of ghrelin, the hunger hormone, a sibling pair of gut peptides on related receptors — one timing the empty gut’s housekeeping, the other asking you to fill it. A hormone most people have never heard of, hiding inside an antibiotic they have. Real motility signal, borrowed by an antibiotic, still hard to drug. No dosing.",
    family: "gut-appetite",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "the-signal-you-cant-turn-up",
    updated: "2026-11-27",
    hormones: ["leptin", "amylin"],
    title: "The signal you can't turn up",
    dek: "Leptin should have been the obvious obesity drug: fat makes it in proportion to fat mass, it tells the brain to stop eating, so give more and the brain should stop. It doesn't work, and the reason is more interesting than “leptin resistance” as a phrase lets on. In common obesity leptin is already high, and turning it higher changes almost nothing — a dose-ranging trial of recombinant leptin produced only modest, scattered weight loss. Two mechanisms explain the deafness. The blood-to-brain transport of leptin is saturable, so past a point more leptin in the blood delivers no more signal to the brain — obese people have high blood leptin but a low spinal-fluid-to-serum ratio. And inside the neurons, leptin switches on its own brakes, feedback inhibitors like SOCS-3 that blunt the next signal. The receptor isn't broken; the system is doing exactly what it evolved to do — defend against starvation, not against plenty. Which is why leptin's real power is at the low end, not the high one. Where leptin is genuinely missing, in the lipodystrophies, replacement is transformative. And in the weight-reduced state, after dieting, when leptin has fallen and the body is fighting to regain, a small dose reverses the metabolic slowdown that drives the weight back on. The lever works when the tank is empty. So the way forward was never more leptin but re-sensitizing the brain to it — which is exactly what pairing it with amylin does, the thread that runs into today's amylin drugs. A one-way signal, loudest in its absence. No dosing.",
    family: "adipokines",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "a-mechanism-in-search-of-a-disease",
    updated: "2026-12-06",
    hormones: ["ss-31"],
    title: "A mechanism in search of a disease",
    dek: "Elamipretide is a four-residue synthetic peptide with an almost too-good mechanism: it concentrates in the inner membrane of the mitochondrion and binds cardiolipin, the signature lipid that shapes the cristae where energy is made, stabilizing that structure and helping the electron transport chain run. A molecule that props up the cell's power plant looks like it should help anywhere mitochondria fail — and for a decade it was tried almost everywhere. The controlled trials did not cooperate. In primary mitochondrial myopathy its phase 3, MMPOWER-3, was flat — no change in walking distance or fatigue against placebo. In dry age-related macular degeneration its phase 2, ReCLAIM-2, missed its primary endpoints too. The broad-spectrum mitochondrial fixer didn't fix the broad indications. Where it finally found a foothold is the one disease whose defect is the exact lipid it targets: Barth syndrome, caused by a mutation in the TAZ gene that breaks cardiolipin remodeling. There, elamipretide is a cardiolipin stabilizer aimed at a cardiolipin disease — and an open-label extension in ten patients showed sustained gains in walking distance and in the cardiolipin ratio. FDA granted Forzinity accelerated approval based on improved knee extensor strength. A confirmatory trial must establish clinical benefit. An elegant mechanism, a drawer of failed indications, and a home that fit its shape. No dosing.",
    family: "mitochondrial",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "the-brake-and-the-alarm",
    updated: "2026-11-27",
    hormones: ["cck"],
    title: "The brake and the alarm",
    dek: "Cholecystokinin is almost two hormones wearing one name. In the gut it is the brake on the meal: released by the duodenum's I-cells when fat and protein arrive, it squeezes the gallbladder, calls out pancreatic enzymes, and — acting through its CCK-1 receptor on the vagus nerve — tells the brain you have eaten enough. It was one of the first satiety signals ever found, and its logic made it an obvious obesity drug: switch the fullness signal on and people should eat less. They didn't. A CCK-1 agonist taken into a clinical trial produced no weight loss at all; the brake is too brief and too easily bypassed to hold a person down. But CCK has a second receptor, CCK-2, in the brain — and there the same peptide does something startling. Its four-residue tail, CCK-4, is one of the most reliable chemical triggers of panic known: given to healthy volunteers it provokes a short, genuine panic attack within seconds. One molecule, two receptors, two worlds — a satiety brake in the gut and a panic alarm in the head. That split is also why CCK resisted becoming a drug at either end: agonists for fullness fizzled, and antagonists for anxiety never became medicines. Vivid biology, uncooperative pharmacology. No dosing.",
    family: "gut-appetite",
    readingMinutes: 10,
    reviewed: "November 2026",
  },
  {
    slug: "the-hormone-built-to-stay-home",
    updated: "2026-11-27",
    hormones: ["pthrp", "pth"],
    title: "The hormone built to stay home",
    dek: "PTH-related protein shares its business end with parathyroid hormone and signals through the very same receptor — yet it is not, in normal life, a calcium hormone at all. It is a local, paracrine, developmental molecule: it is meant to whisper to the cell next door, not travel the bloodstream. Its masterwork is the growth plate, the cartilage disc that lengthens a child's bones. There, PTHrP and a second signal, Indian Hedgehog, run a feedback loop that sets the pace of the whole process — PTHrP keeps cartilage cells dividing, cells that escape its reach mature and release Indian Hedgehog, and Indian Hedgehog tells the top of the plate to make more PTHrP. That loop is, in effect, the clock that times how long bones grow; knock the pathway out and endochondral bone formation fails. The reason most people have heard of PTHrP, if at all, is the one setting where it stops staying home: a tumor that secretes it dumps it into the blood, where it finally does act like PTH and drives the dangerous high calcium of humoral hypercalcemia of malignancy — which is how it was discovered. The pathology is a geography problem. A paracrine signal only becomes a poison when it is forced to circulate — and, dosed briefly and on purpose as the analog abaloparatide, the same sequence builds bone. A developmental hormone, a cancer's weapon, and a drug — decided by where it acts and how long. No dosing.",
    family: "calcium-bone",
    readingMinutes: 11,
    reviewed: "November 2026",
  },
  {
    slug: "why-good-hormones-make-bad-drugs",
    updated: "2026-11-27",
    title: "Why good hormones make bad drugs",
    dek: "Spend enough time in this reference and a pattern repeats across every family: a hormone with a vivid, unmistakable physiological effect turns out to be nearly undruggable, and for reasons that recur. Cholecystokinin ends your meal, yet a CCK agonist produced no weight loss. Leptin tells the brain the fat stores are full, yet giving more barely moves common obesity. Calcitonin lowers calcium cleanly, yet its drug faded. Motilin empties the stomach, yet durable prokinetics never arrived. The biology is real every time; the pharmacology refuses — and this is the taxonomy of that refusal, four recurring ways a good hormone makes a bad drug. Homeostasis compensates: short-term signals like satiety are answered at the next meal, because the body defends a set-point the signal was never in charge of. Continuous exposure desensitizes: flood a receptor and it turns its own gain down, which is why more leptin does nothing and why the body writes its master controls in pulses, not amounts. The lever only works in deficiency: replacing a hormone transforms the patient who lacks it and shrugs at the one who already has plenty. And a real mechanism can simply be aimed at the wrong disease, failing broad trials until it meets the one condition its mechanism was shaped for. None of this says the science is wrong — it says physiology is not a bank of knobs you can turn up, and that a clear mechanism is the start of a drug programme, not the end of one. Vivid biology, uncooperative pharmacology. No dosing.",
    family: "incretins-metabolic",
    readingMinutes: 10,
    reviewed: "November 2026",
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
 * the molecule's other essays; those keep their own canonical URL and a title
 * tag aimed at their own angle, since each is distinct content, not a copy.
 */
export const PRIMARY_ESSAY: Record<string, string> = {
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
  const list = byLeadSubject(slug);
  const primary = primaryEssayFor(slug);
  return [...list.filter((i) => i.slug === primary), ...list.filter((i) => i.slug !== primary)];
}

/**
 * For an essay, the molecules it is primary for, each with up to four of that
 * molecule's other essays. Molecules whose other essays are all the same set
 * are merged so the line does not repeat itself.
 */
export function alsoOnFor(essay: string): { molecules: string[]; essays: Insight[] }[] {
  const groups: { molecules: string[]; essays: Insight[] }[] = [];
  for (const h of new Set(INSIGHTS.flatMap((i) => i.hormones ?? []))) {
    if (primaryEssayFor(h) !== essay) continue;
    const others = insightsForHormone(h).filter((i) => i.slug !== essay).slice(0, 4);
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
  return INSIGHTS.filter((i) => i.family === family);
}
