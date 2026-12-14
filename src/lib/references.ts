// Selected peer-reviewed references per monograph — primary studies and reviews,
// not exhaustive per-claim citations. Every entry was sourced live from PubMed
// (NCBI E-utilities) and vetted for topical relevance; titles, journals, and
// years are as returned by PubMed. PMIDs resolve at pubmed.ncbi.nlm.nih.gov.

export interface Reference {
  /** PubMed identifier. */
  pmid: string;
  title: string;
  /** Journal (full name). */
  source: string;
  year: string;
}

export const REFERENCES: Record<string, Reference[]> = {
  "glp-1": [
    { pmid: "29617641", title: "Mechanisms of Action and Therapeutic Application of Glucagon-like Peptide-1", source: "Cell metabolism", year: "2018" },
    { pmid: "17928588", title: "The physiology of glucagon-like peptide 1", source: "Physiological reviews", year: "2007" },
    { pmid: "39289339", title: "Glucagon-like peptide-1 receptor: mechanisms and advances in therapy", source: "Signal transduction and targeted therapy", year: "2024" },
  ],
  gip: [
    { pmid: "40024571", title: "Glucose-dependent insulinotropic polypeptide (GIP)", source: "Molecular metabolism", year: "2025" },
    { pmid: "39114288", title: "Mechanisms of action and therapeutic applications of GLP-1 and dual GIP/GLP-1 receptor agonists", source: "Frontiers in endocrinology", year: "2024" },
  ],
  glucagon: [
    { pmid: "28275047", title: "The New Biology and Pharmacology of Glucagon", source: "Physiological reviews", year: "2017" },
    { pmid: "37367959", title: "100 years of glucagon and 100 more", source: "Diabetologia", year: "2023" },
    { pmid: "12626323", title: "Glucagon and regulation of glucose metabolism", source: "American journal of physiology. Endocrinology and metabolism", year: "2003" },
  ],
  amylin: [
    { pmid: "26071095", title: "Amylin: Pharmacology, Physiology, and Clinical Potential", source: "Pharmacological reviews", year: "2015" },
    { pmid: "40360789", title: "Amylin: emergent therapeutic opportunities in overweight, obesity and diabetes mellitus", source: "Nature reviews. Endocrinology", year: "2025" },
  ],
  insulin: [
    { pmid: "34267380", title: "100 years of insulin: celebrating the past, present and future of diabetes therapy", source: "Nature medicine", year: "2021" },
    { pmid: "35066003", title: "Insulin: The master regulator of glucose metabolism", source: "Metabolism: clinical and experimental", year: "2022" },
  ],
  semaglutide: [
    { pmid: "36578889", title: "Efficacy and Safety of Semaglutide for Weight Loss in Obesity Without Diabetes: A Systematic Review and Meta-Analysis", source: "Journal of the ASEAN Federation of Endocrine Societies", year: "2022" },
    { pmid: "31031702", title: "The Discovery and Development of Liraglutide and Semaglutide", source: "Frontiers in endocrinology", year: "2019" },
  ],
  tirzepatide: [
    { pmid: "39632534", title: "Tirzepatide for overweight and obesity management", source: "Expert opinion on pharmacotherapy", year: "2025" },
    { pmid: "38613667", title: "Subcutaneously administered tirzepatide vs semaglutide for adults with type 2 diabetes: a systematic review and network meta-analysis of randomised controlled trials", source: "Diabetologia", year: "2024" },
  ],
  liraglutide: [
    { pmid: "34626851", title: "GLP-1 physiology informs the pharmacotherapy of obesity", source: "Molecular metabolism", year: "2022" },
    { pmid: "39037780", title: "Medications for Obesity: A Review", source: "JAMA", year: "2024" },
  ],
  exenatide: [
    { pmid: "33068776", title: "GLP-1 receptor agonists in the treatment of type 2 diabetes - state-of-the-art", source: "Molecular metabolism", year: "2021" },
    { pmid: "37445623", title: "Emerging Role of GLP-1 Agonists in Obesity: A Comprehensive Review of Randomised Controlled Trials", source: "International journal of molecular sciences", year: "2023" },
  ],
  retatrutide: [
    { pmid: "42814954", title: "Retatrutide, a Triple Hormone Receptor Agonist, for Treatment of Obesity", source: "The New England journal of medicine", year: "2026" },
    { pmid: "42810372", title: "Retatrutide in adults with obesity and type 2 diabetes (TRIUMPH-2): a double-blind, parallel-group, randomised, placebo-controlled, phase 3 trial", source: "Lancet (London, England)", year: "2026" },
    { pmid: "43001755", title: "Retatrutide Once Weekly in Adults with Knee Osteoarthritis Pain and Obesity", source: "The New England journal of medicine", year: "2026" },
    { pmid: "38858523", title: "Triple hormone receptor agonist retatrutide for metabolic dysfunction-associated steatotic liver disease: a randomized phase 2a trial", source: "Nature medicine", year: "2024" },
    { pmid: "37366315", title: "Triple-Hormone-Receptor Agonist Retatrutide for Obesity - A Phase 2 Trial", source: "The New England journal of medicine", year: "2023" },
    { pmid: "35985340", title: "LY3437943, a novel triple glucagon, GIP, and GLP-1 receptor agonist for glycemic control and weight loss: From discovery to clinical proof of concept", source: "Cell metabolism", year: "2022" },
    { pmid: "39318607", title: "Effects of once-weekly subcutaneous retatrutide on weight and metabolic markers: A systematic review and meta-analysis of randomized controlled trials", source: "Metabolism open", year: "2024" },
    { pmid: "38843460", title: "Efficacy and Safety of GLP-1 Medicines for Type 2 Diabetes and Obesity", source: "Diabetes care", year: "2024" },
  ],
  pramlintide: [
    { pmid: "21564002", title: "Pramlintide and the treatment of diabetes: a review of the data since its introduction", source: "Expert opinion on pharmacotherapy", year: "2011" },
    { pmid: "33727283", title: "AM833 Is a Novel Agonist of Calcitonin Family G Protein-Coupled Receptors: Pharmacological Comparison with Six Selective and Nonselective Agonists", source: "The Journal of pharmacology and experimental therapeutics", year: "2021" },
  ],
  cagrilintide: [
    { pmid: "34798060", title: "Once-weekly cagrilintide for weight management in people with overweight and obesity: a multicentre, randomised, double-blind, placebo-controlled and active-controlled, dose-finding phase 2 trial", source: "Lancet (London, England)", year: "2021" },
    { pmid: "40544433", title: "Coadministered Cagrilintide and Semaglutide in Adults with Overweight or Obesity", source: "The New England journal of medicine", year: "2025" },
  ],
  eloralintide: [
    { pmid: "41207310", title: "Eloralintide, a selective amylin receptor agonist for the treatment of obesity: a 48-week phase 2, multicentre, double-blind, randomised, placebo-controlled trial", source: "Lancet (London, England)", year: "2025" },
    { pmid: "41109426", title: "Eloralintide (LY3841136), a novel amylin receptor agonist for the treatment of obesity: From discovery to clinical proof of concept", source: "Molecular metabolism", year: "2025" },
    { pmid: "41559929", title: "Eloralintide, a selective, long-acting amylin receptor agonist for treatment of obesity: Phase 1 proof of concept", source: "Diabetes, obesity & metabolism", year: "2026" },
  ],
  amycretin: [
    { pmid: "40550229", title: "Safety, tolerability, pharmacokinetics, and pharmacodynamics of the first-in-class GLP-1 and amylin receptor agonist, amycretin: a first-in-human, phase 1, double-blind, randomised, placebo-controlled trial", source: "Lancet (London, England)", year: "2025" },
    { pmid: "40550231", title: "Amycretin, a novel, unimolecular GLP-1 and amylin receptor agonist administered subcutaneously: results from a phase 1b/2a randomised controlled study", source: "Lancet (London, England)", year: "2025" },
  ],
  "maridebart-cafraglutide": [
    { pmid: "40549887", title: "Once-Monthly Maridebart Cafraglutide for the Treatment of Obesity - A Phase 2 Trial", source: "The New England journal of medicine", year: "2025" },
    { pmid: "38316982", title: "A GIPR antagonist conjugated to GLP-1 analogues promotes weight loss with improved metabolic parameters in preclinical and phase 1 settings", source: "Nature metabolism", year: "2024" },
  ],
  "growth-hormone": [
    { pmid: "33029711", title: "Growth hormone deficiency and replacement in children", source: "Reviews in endocrine & metabolic disorders", year: "2021" },
    { pmid: "36948778", title: "Growth Hormone and Aging", source: "Endocrinology and metabolism clinics of North America", year: "2023" },
  ],
  "igf-1": [
    { pmid: "39930003", title: "Regulation and function of insulin and insulin-like growth factor receptor signalling", source: "Nature reviews. Molecular cell biology", year: "2025" },
    { pmid: "29163145", title: "Insulin-Like Growth Factor-1 and Neuroinflammation", source: "Frontiers in aging neuroscience", year: "2017" },
  ],
  "igf-2": [
    { pmid: "35741015", title: "IGF2: Development, Genetic and Epigenetic Abnormalities", source: "Cells", year: "2022" },
    { pmid: "23257688", title: "Insulin-like growth factor 2 in development and disease: a mini-review", source: "Gerontology", year: "2013" },
    { pmid: "19251055", title: "Insulin-like growth factor-2/mannose-6 phosphate receptors", source: "Vitamins and hormones", year: "2009" },
  ],
  mgf: [
    { pmid: "20130113", title: "Minireview: Mechano-growth factor: a putative product of IGF-I gene expression involved in tissue repair and regeneration", source: "Endocrinology", year: "2010" },
    { pmid: "10087355", title: "Expression of insulin growth factor-1 splice variants and structural genes in rabbit skeletal muscle induced by stretch and stimulation", source: "The Journal of physiology", year: "1999" },
    { pmid: "19038252", title: "Mechano-growth factor, an IGF-I splice variant, rescues motoneurons and improves muscle function in SOD1(G93A) mice", source: "Experimental neurology", year: "2009" },
  ],
  "igf-1-lr3": [
    { pmid: "29255001", title: "IGF-binding proteins", source: "Journal of molecular endocrinology", year: "2018" },
    { pmid: "26522456", title: "Insulin-like growth factor binding proteins 4-6", source: "Best practice & research. Clinical endocrinology & metabolism", year: "2015" },
    { pmid: "27418865", title: "Implications of Insulin-like Growth Factor 1 Receptor Activation in Lung Cancer", source: "The Malaysian journal of medical sciences : MJMS", year: "2016" },
  ],
  ghrh: [
    { pmid: "2874984", title: "Growth hormone-releasing hormone", source: "Endocrine reviews", year: "1986" },
    { pmid: "39422787", title: "Growth hormone-releasing hormone and cancer", source: "Reviews in endocrine & metabolic disorders", year: "2025" },
  ],
  ghrelin: [
    { pmid: "29576534", title: "The Homeostatic Force of Ghrelin", source: "Cell metabolism", year: "2018" },
    { pmid: "17212793", title: "The role of leptin and ghrelin in the regulation of food intake and body weight in humans: a review", source: "Obesity reviews : an official journal of the International Association for the Study of Obesity", year: "2007" },
  ],
  somatostatin: [
    { pmid: "39116368", title: "Structure and Function of Somatostatin and Its Receptors in Endocrinology", source: "Endocrine reviews", year: "2025" },
    { pmid: "6139753", title: "Somatostatin", source: "The New England journal of medicine", year: "1983" },
  ],
  "alpha-msh": [
    { pmid: "36291616", title: "Ligands for Melanocortin Receptors: Beyond Melanocyte-Stimulating Hormones and Adrenocorticotropin", source: "Biomolecules", year: "2022" },
    { pmid: "6294567", title: "Alpha-melanocyte-stimulating hormone and behavior", source: "Neuroscience and biobehavioral reviews", year: "1982" },
  ],
  acth: [
    { pmid: "32060528", title: "Dynamics of ACTH and Cortisol Secretion and Implications for Disease", source: "Endocrine reviews", year: "2020" },
    { pmid: "27547198", title: "ACTH Antagonists", source: "Frontiers in endocrinology", year: "2016" },
  ],
  oxytocin: [
    { pmid: "38462255", title: "The physiology and pharmacology of oxytocin in labor and in the peripartum period", source: "American journal of obstetrics and gynecology", year: "2024" },
    { pmid: "33823654", title: "Oxytocin, Neural Plasticity, and Social Behavior", source: "Annual review of neuroscience", year: "2021" },
  ],
  vasopressin: [
    { pmid: "11091117", title: "Vasopressin receptors", source: "Trends in endocrinology and metabolism: TEM", year: "2000" },
    { pmid: "7532304", title: "Vasopressin increases water permeability of kidney collecting duct by inducing translocation of aquaporin-CD water channels to plasma membrane", source: "Proceedings of the National Academy of Sciences of the United States of America", year: "1995" },
  ],
  crh: [
    { pmid: "3292914", title: "Corticotropin-releasing hormone", source: "The New England journal of medicine", year: "1988" },
    { pmid: "29719288", title: "The Hypothalamic-Pituitary-Adrenal Axis: A Brief History", source: "Hormone research in paediatrics", year: "2018" },
  ],
  trh: [
    { pmid: "16472189", title: "Thyrotropin-releasing hormone analogs", source: "Mini reviews in medicinal chemistry", year: "2006" },
    { pmid: "6798440", title: "Thyrotropin-releasing hormone", source: "The New England journal of medicine", year: "1982" },
  ],
  pyy: [
    { pmid: "29364588", title: "Incretin hormones: Their role in health and disease", source: "Diabetes, obesity & metabolism", year: "2018" },
    { pmid: "38511400", title: "Gut hormones and appetite regulation", source: "Current opinion in endocrinology, diabetes, and obesity", year: "2024" },
  ],
  cck: [
    { pmid: "35152916", title: "Role of cholecystokinin in satiation: a systematic review and meta-analysis", source: "The British journal of nutrition", year: "2023" },
    { pmid: "17940422", title: "Cholecystokinin", source: "Current opinion in endocrinology, diabetes, and obesity", year: "2007" },
  ],
  secretin: [
    { pmid: "14673718", title: "Secretin, 100 years later", source: "Journal of gastroenterology", year: "2003" },
    { pmid: "38221598", title: "Secretin: a hormone for HCO(3)(-) homeostasis", source: "Pflugers Archiv : European journal of physiology", year: "2024" },
  ],
  motilin: [
    { pmid: "9210180", title: "Motilin and clinical application", source: "Peptides", year: "1997" },
    { pmid: "34153172", title: "The gastrointestinal tract in hunger and satiety signalling", source: "United European gastroenterology journal", year: "2021" },
  ],
  gnrh: [
    { pmid: "17940457", title: "The role of gonadotropin releasing hormone in normal and pathologic endocrine processes", source: "Current opinion in endocrinology, diabetes, and obesity", year: "2007" },
    { pmid: "16650469", title: "Gonadotropin-releasing hormone (GnRH) and its natural analogues: a review", source: "Theriogenology", year: "2006" },
  ],
  lh: [
    { pmid: "34884539", title: "The Roles of Luteinizing Hormone, Follicle-Stimulating Hormone and Testosterone in Spermatogenesis and Folliculogenesis Revisited", source: "International journal of molecular sciences", year: "2021" },
    { pmid: "40247783", title: "A Comprehensive Review of Estradiol, Progesterone, Luteinizing Hormone, and Follicle-Stimulating Hormone in the Context of Laboratory Medicine to Support Women's Health", source: "Clinical chemistry", year: "2025" },
  ],
  fsh: [
    { pmid: "31127275", title: "Follicle-Stimulating Hormone Glycobiology", source: "Endocrinology", year: "2019" },
    { pmid: "34884539", title: "The Roles of Luteinizing Hormone, Follicle-Stimulating Hormone and Testosterone in Spermatogenesis and Folliculogenesis Revisited", source: "International journal of molecular sciences", year: "2021" },
  ],
  kisspeptin: [
    { pmid: "35837314", title: "The Role of Kisspeptin in the Control of the Hypothalamic-Pituitary-Gonadal Axis and Reproduction", source: "Frontiers in endocrinology", year: "2022" },
    { pmid: "26852256", title: "Pubertal development and regulation", source: "The lancet. Diabetes & endocrinology", year: "2016" },
  ],
  hcg: [
    { pmid: "35163303", title: "Human Chorionic Gonadotropin and Early Embryogenesis: Review", source: "International journal of molecular sciences", year: "2022" },
    { pmid: "37572838", title: "The association between human chorionic gonadotropin and adverse pregnancy outcomes: a systematic review and meta-analysis", source: "American journal of obstetrics and gynecology", year: "2024" },
  ],
  leptin: [
    { pmid: "34084149", title: "Leptin and Obesity: Role and Clinical Implication", source: "Frontiers in endocrinology", year: "2021" },
    { pmid: "29357132", title: "Leptin Function and Regulation", source: "Comprehensive Physiology", year: "2017" },
  ],
  adiponectin: [
    { pmid: "29978896", title: "Adiponectin Regulation and Function", source: "Comprehensive Physiology", year: "2018" },
    { pmid: "33411633", title: "Adiponectin, Leptin and Cardiovascular Disorders", source: "Circulation research", year: "2021" },
  ],
  pth: [
    { pmid: "34224692", title: "Parathyroid hormone and its related peptides in bone metabolism", source: "Biochemical pharmacology", year: "2021" },
    { pmid: "16423810", title: "Parathyroid hormone: past and present", source: "The Journal of endocrinology", year: "2005" },
  ],
  calcitonin: [
    { pmid: "12632184", title: "Calcitonin inhibits proton extrusion in resorbing rat osteoclasts via protein kinase A", source: "Pflugers Archiv : European journal of physiology", year: "2003" },
    { pmid: "10519914", title: "Calcitonin", source: "Current medicinal chemistry", year: "1999" },
  ],
  pthrp: [
    { pmid: "35953108", title: "Parathyroid hormone-related protein (PTHrP) and malignancy", source: "Vitamins and hormones", year: "2022" },
    { pmid: "7495499", title: "Parathyroid hormone-related protein", source: "Critical reviews in clinical laboratory sciences", year: "1995" },
  ],
  anp: [
    { pmid: "33530911", title: "Atrial Natriuretic Peptide: Structure, Function, and Physiological Effects: A Narrative Review", source: "Current cardiology reviews", year: "2021" },
    { pmid: "32444692", title: "Cardiac natriuretic peptides", source: "Nature reviews. Cardiology", year: "2020" },
  ],
  bnp: [
    { pmid: "15948107", title: "NT-ProBNP: the mechanism behind the marker", source: "Journal of cardiac failure", year: "2005" },
    { pmid: "32444692", title: "Cardiac natriuretic peptides", source: "Nature reviews. Cardiology", year: "2020" },
  ],
  cnp: [
    { pmid: "8959763", title: "C-type natriuretic peptide", source: "Peptides", year: "1996" },
    { pmid: "33894277", title: "The natriuretic peptide system in heart failure: Diagnostic and therapeutic implications", source: "Pharmacology & therapeutics", year: "2021" },
  ],
  apelin: [
    { pmid: "9792798", title: "Isolation and characterization of a novel endogenous peptide ligand for the human APJ receptor", source: "Biochemical and biophysical research communications", year: "1998" },
    { pmid: "20385929", title: "Acute cardiovascular effects of apelin in humans: potential role in patients with chronic heart failure", source: "Circulation", year: "2010" },
    { pmid: "29876530", title: "Short-Term Hemodynamic Effects of Apelin in Patients With Pulmonary Arterial Hypertension", source: "JACC. Basic to translational science", year: "2018" },
  ],
  elabela: [
    { pmid: "24316148", title: "ELABELA: a hormone essential for heart development signals via the apelin receptor", source: "Developmental cell", year: "2013" },
    { pmid: "24407481", title: "Toddler: an embryonic signal that promotes cell movement via Apelin receptors", source: "Science (New York, N.Y.)", year: "2014" },
  ],
  myostatin: [
    { pmid: "23517348", title: "Mechanisms regulating skeletal muscle growth and atrophy", source: "The FEBS journal", year: "2013" },
    { pmid: "34520530", title: "Myostatin/Activin Receptor Ligands in Muscle and the Development Status of Attenuating Drugs", source: "Endocrine reviews", year: "2022" },
  ],
  "activin-a": [
    { pmid: "33933900", title: "Principles of the activin receptor signaling pathway and its inhibition", source: "Cytokine & growth factor reviews", year: "2021" },
    { pmid: "34520530", title: "Myostatin/Activin Receptor Ligands in Muscle and the Development Status of Attenuating Drugs", source: "Endocrine reviews", year: "2022" },
  ],
  follistatin: [
    { pmid: "9785474", title: "Follistatin", source: "The international journal of biochemistry & cell biology", year: "1998" },
    { pmid: "37739334", title: "Follistatin and follistatin-like 3 in metabolic disorders", source: "Prostaglandins & other lipid mediators", year: "2023" },
  ],
  "thymosin-alpha-1": [
    { pmid: "39814420", title: "The efficacy and safety of thymosin α1 for sepsis (TESTS): multicentre, double blinded, randomised, placebo controlled, phase 3 trial", source: "BMJ", year: "2025" },
    { pmid: "40447307", title: "Correction to the TESTS phase 3 sepsis trial", source: "BMJ", year: "2025" },
    { pmid: "9581695", title: "Efficacy of thymosin alpha1 in patients with chronic hepatitis B: a randomized, controlled trial", source: "Hepatology", year: "1998" },
    { pmid: "14982877", title: "Thymosin alpha 1 activates dendritic cells for antifungal Th1 resistance through toll-like receptor signaling", source: "Blood", year: "2004" },
  ],
  "thymosin-beta-4": [
    { pmid: "17468232", title: "beta-Thymosins", source: "Annals of the New York Academy of Sciences", year: "2007" },
    { pmid: "38994967", title: "Thymosin β(4) and β(10) Expression in Human Organs during Development: A Review", source: "Cells", year: "2024" },
  ],
  glutathione: [
    { pmid: "6137189", title: "Glutathione.", source: "Annual review of biochemistry", year: "1983" },
    { pmid: "18796312", title: "Glutathione: overview of its protective roles, measurement, and biosynthesis.", source: "Molecular aspects of medicine", year: "2009" },
    { pmid: "22995213", title: "Glutathione synthesis.", source: "Biochimica et biophysica acta", year: "2013" },
  ],
  "ghk-cu": [
    { pmid: "29986520", title: "Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of the New Gene Data", source: "International journal of molecular sciences", year: "2018" },
    { pmid: "39963574", title: "Topically applied GHK as an anti-wrinkle peptide: Advantages, problems and prospective", source: "BioImpacts : BI", year: "2025" },
  ],
  "bpc-157": [
    { pmid: "40005999", title: "Multifunctionality and Possible Medical Application of the BPC 157 Peptide-Literature and Patent Review", source: "Pharmaceuticals (Basel, Switzerland)", year: "2025" },
    { pmid: "30915550", title: "Gastric pentadecapeptide body protection compound BPC 157 and its role in accelerating musculoskeletal soft tissue healing", source: "Cell and tissue research", year: "2019" },
    { pmid: "40789979", title: "Regeneration or Risk? A Narrative Review of BPC-157 for Musculoskeletal Healing", source: "Current reviews in musculoskeletal medicine", year: "2025" },
    { pmid: "42794771", title: "BPC 157 in Rodent Ischemia-Reperfusion Injury: A Critical Review of Preclinical Evidence", source: "International journal of molecular sciences", year: "2026" },
  ],
  "tb-500": [
    { pmid: "22962027", title: "Synthesis and characterization of the N-terminal acetylated 17-23 fragment of thymosin beta 4 identified in TB-500, a product suspected to possess doping potential", source: "Drug testing and analysis", year: "2012" },
    { pmid: "12581423", title: "Thymosin beta 4 and a synthetic peptide containing its actin-binding domain promote dermal wound repair in db/db diabetic mice and in aged mice", source: "Wound repair and regeneration : official publication of the Wound Healing Society [and] the European Tissue Repair Society", year: "2003" },
    { pmid: "38382158", title: "Simultaneous quantification of TB-500 and its metabolites in in-vitro experiments and rats by UHPLC-Q-Exactive orbitrap MS/MS and their screening by wound healing activities in-vitro", source: "Journal of chromatography. B, Analytical technologies in the biomedical and life sciences", year: "2024" },
    { pmid: "23084823", title: "Doping control analysis of TB-500, a synthetic version of an active region of thymosin β₄, in equine urine and plasma by liquid chromatography-mass spectrometry", source: "Journal of chromatography. A", year: "2012" },
  ],
  leuprolide: [
    { pmid: "1794035", title: "Leuprorelin. A review of its pharmacology and therapeutic use in prostatic disorders", source: "Drugs & aging", year: "1991" },
    { pmid: "12083977", title: "Clinical pharmacokinetics of depot leuprorelin", source: "Clinical pharmacokinetics", year: "2002" },
  ],
  goserelin: [
    { pmid: "39975513", title: "Efficacy of goserelin in ovarian function suppression and preservation for pre- and perimenopausal breast cancer patients: a systematic review", source: "Therapeutic advances in medical oncology", year: "2025" },
    { pmid: "35123662", title: "Aromatase inhibitors versus tamoxifen in premenopausal women with oestrogen receptor-positive early-stage breast cancer treated with ovarian suppression: a patient-level meta-analysis of 7030 women from four randomised trials", source: "The Lancet. Oncology", year: "2022" },
  ],
  cetrorelix: [
    { pmid: "10972520", title: "The LHRH antagonist cetrorelix: a review", source: "Human reproduction update", year: "2000" },
    { pmid: "9760679", title: "LHRH antagonists", source: "Pharmaceutical biotechnology", year: "1998" },
  ],
  octreotide: [
    { pmid: "37211679", title: "Octreotide and Octreotide-derived delivery systems", source: "Journal of drug targeting", year: "2023" },
    { pmid: "32121432", title: "Somatostatin Analogs in Clinical Practice: a Review", source: "International journal of molecular sciences", year: "2020" },
  ],
  lanreotide: [
    { pmid: "30899019", title: "Acromegaly", source: "Nature reviews. Disease primers", year: "2019" },
    { pmid: "32121432", title: "Somatostatin Analogs in Clinical Practice: a Review", source: "International journal of molecular sciences", year: "2020" },
  ],
  pasireotide: [
    { pmid: "28170483", title: "Diagnosis and Treatment of Pituitary Adenomas: A Review", source: "JAMA", year: "2017" },
    { pmid: "30899019", title: "Acromegaly", source: "Nature reviews. Disease primers", year: "2019" },
  ],
  tesamorelin: [
    { pmid: "18057338", title: "Metabolic effects of a growth hormone-releasing factor in patients with HIV.", source: "The New England Journal of Medicine", year: "2007" },
    { pmid: "22298602", title: "Tesamorelin: a growth hormone-releasing factor analogue for HIV-associated lipodystrophy", source: "The Annals of pharmacotherapy", year: "2012" },
    { pmid: "21668043", title: "Tesamorelin: a review of its use in the management of HIV-associated lipodystrophy", source: "Drugs", year: "2011" },
    { pmid: "38905488", title: "Efficacy and safety of tesamorelin in people with HIV on integrase inhibitors", source: "AIDS (London, England)", year: "2024" },
  ],
  "cjc-1295": [
    { pmid: "16352683", title: "Prolonged stimulation of growth hormone (GH) and insulin-like growth factor I secretion by CJC-1295, a long-acting analog of GH-releasing hormone, in healthy adults", source: "The Journal of clinical endocrinology and metabolism", year: "2006" },
    { pmid: "15817669", title: "Human growth hormone-releasing factor (hGRF)1-29-albumin bioconjugates activate the GRF receptor on the anterior pituitary in rats: identification of CJC-1295 as a long-lasting GRF analog", source: "Endocrinology", year: "2005" },
    { pmid: "17018654", title: "Pulsatile secretion of growth hormone (GH) persists during continuous stimulation by CJC-1295, a long-acting GH-releasing hormone analog", source: "The Journal of clinical endocrinology and metabolism", year: "2006" },
  ],
  sermorelin: [
    { pmid: "18046908", title: "Sermorelin: a better approach to management of adult-onset growth hormone insufficiency?", source: "Clinical interventions in aging", year: "2006" },
    { pmid: "18031173", title: "Sermorelin: a review of its use in the diagnosis and treatment of children with idiopathic growth hormone deficiency", source: "BioDrugs", year: "1999" },
    { pmid: "32257855", title: "Beyond the androgen receptor: the role of growth hormone secretagogues in the modern management of body composition in hypogonadal males", source: "Translational andrology and urology", year: "2020" },
  ],
  ipamorelin: [
    { pmid: "9849822", title: "Ipamorelin, the first selective growth hormone secretagogue", source: "European journal of endocrinology", year: "1998" },
    { pmid: "10496658", title: "Pharmacokinetic-pharmacodynamic modeling of ipamorelin, a growth hormone releasing peptide, in human volunteers", source: "Pharmaceutical research", year: "1999" },
    { pmid: "25331030", title: "Prospective, randomized, controlled, proof-of-concept study of the Ghrelin mimetic ipamorelin for the management of postoperative ileus in bowel resection patients", source: "International journal of colorectal disease", year: "2014" },
  ],
  "pt-141": [
    { pmid: "31429064", title: "Bremelanotide: First Approval", source: "Drugs", year: "2019" },
    { pmid: "35076581", title: "Bremelanotide for Treatment of Female Hypoactive Sexual Desire", source: "Neurology international", year: "2022" },
    { pmid: "31893927", title: "Bremelanotide: New Drug Approved for Treating Hypoactive Sexual Desire Disorder", source: "The Annals of pharmacotherapy", year: "2020" },
  ],
  "mots-c": [
    { pmid: "25738459", title: "The mitochondrial-derived peptide MOTS-c promotes metabolic homeostasis and reduces obesity and insulin resistance", source: "Cell metabolism", year: "2015" },
    { pmid: "29983246", title: "The Mitochondrial-Encoded Peptide MOTS-c Translocates to the Nucleus to Regulate Nuclear Gene Expression in Response to Metabolic Stress", source: "Cell metabolism", year: "2018" },
    { pmid: "33473109", title: "MOTS-c is an exercise-induced mitochondrial-encoded regulator of age-dependent physical decline and muscle homeostasis", source: "Nature communications", year: "2021" },
  ],
  humanin: [
    { pmid: "11371646", title: "A rescue factor abolishing neuronal cell death by a wide spectrum of familial Alzheimer's disease genes and Abeta", source: "Proceedings of the National Academy of Sciences of the United States of America", year: "2001" },
    { pmid: "12732850", title: "Humanin peptide suppresses apoptosis by interfering with Bax activation", source: "Nature", year: "2003" },
    { pmid: "19386761", title: "Humanin inhibits neuronal cell death by interacting with a cytokine receptor complex or complexes involving CNTF receptor alpha/WSX-1/gp130", source: "Molecular biology of the cell", year: "2009" },
    { pmid: "19623253", title: "Humanin: a novel central regulator of peripheral insulin action", source: "PloS one", year: "2009" },
    { pmid: "23836030", title: "Pharmacokinetics and tissue distribution of humanin and its analogues in male rodents", source: "Endocrinology", year: "2013" },
  ],
  epitalon: [
    { pmid: "40141333", title: "Overview of Epitalon-Highly Bioactive Pineal Tetrapeptide with Promising Properties", source: "International journal of molecular sciences", year: "2025" },
    { pmid: "12374906", title: "Peptides and Ageing", source: "Neuro endocrinology letters", year: "2002" },
  ],
  selank: [
    { pmid: "28745220", title: "Tuftsin - Properties and Analogs", source: "Current medicinal chemistry", year: "2017" },
  ],
  "ss-31": [
    { pmid: "39940712", title: "Elamipretide: A Review of Its Structure, Mechanism of Action, and Therapeutic Potential", source: "International journal of molecular sciences", year: "2025" },
    { pmid: "41335372", title: "Elamipretide: First Approval", source: "Drugs", year: "2026" },
    { pmid: "37268435", title: "Efficacy and Safety of Elamipretide in Individuals With Primary Mitochondrial Myopathy: The MMPOWER-3 Randomized Clinical Trial", source: "Neurology", year: "2023" },
  ],
  "aod-9604": [
    { pmid: "11673763", title: "Increase of fat oxidation and weight loss in obese mice caused by chronic treatment with human growth hormone or a modified C-terminal fragment", source: "International journal of obesity and related metabolic disorders : journal of the International Association for the Study of Obesity", year: "2001" },
    { pmid: "11713213", title: "The effects of human GH and its lipolytic fragment (AOD9604) on lipid metabolism following chronic treatment in obese mice and beta(3)-AR knock-out mice", source: "Endocrinology", year: "2001" },
  ],
  kpv: [
    { pmid: "18092346", title: "Melanocortin-derived tripeptide KPV has anti-inflammatory potential in murine models of inflammatory bowel disease", source: "Inflammatory bowel diseases", year: "2008" },
    { pmid: "18061177", title: "PepT1-mediated tripeptide KPV uptake reduces intestinal inflammation", source: "Gastroenterology", year: "2008" },
    { pmid: "16965771", title: "Effects of the COOH-terminal tripeptide alpha-MSH(11-13) on corneal epithelial wound healing: role of nitric oxide", source: "Experimental eye research", year: "2006" },
  ],
  dsip: [
    { pmid: "16539679", title: "Delta sleep-inducing peptide (DSIP): a still unresolved riddle", source: "Journal of neurochemistry", year: "2006" },
    { pmid: "6145137", title: "Delta-sleep-inducing peptide (DSIP): a review", source: "Neuroscience and biobehavioral reviews", year: "1984" },
    { pmid: "11437870", title: "Delta sleep-inducing peptide", source: "European journal of anaesthesiology", year: "2001" },
  ],
  semax: [
    { pmid: "16362768", title: "Semax, an ACTH(4-10) analogue with nootropic properties, activates dopaminergic and serotoninergic brain systems in rodents", source: "Neurochemical research", year: "2005" },
    { pmid: "19633950", title: "Semax and Pro-Gly-Pro activate the transcription of neurotrophins and their receptor genes after cerebral ischemia", source: "Cellular and molecular neurobiology", year: "2010" },
    { pmid: "33418449", title: "Semax, synthetic ACTH(4-10) analogue, attenuates behavioural and neurochemical alterations following early-life fluvoxamine exposure in white rats", source: "Neuropeptides", year: "2021" },
  ],
  "ara-290": [
    { pmid: "28475703", title: "Cibinetide Improves Corneal Nerve Fiber Abundance in Patients With Sarcoidosis-Associated Small Nerve Fiber Loss and Neuropathic Pain", source: "Investigative ophthalmology & visual science", year: "2017" },
    { pmid: "35008482", title: "The Non-Erythropoietic EPO Analogue Cibinetide Inhibits Osteoclastogenesis In Vitro and Increases Bone Mineral Density in Mice", source: "International journal of molecular sciences", year: "2021" },
    { pmid: "32674280", title: "A Phase 2 Clinical Trial on the Use of Cibinetide for the Treatment of Diabetic Macular Edema", source: "Journal of clinical medicine", year: "2020" },
  ],
};

export const readingNotes: Partial<Record<string, string>> = {
  "aod-9604": "These papers report mouse experiments. The weight-loss results in adults come from the sponsor filing linked in the evidence notes.",
  "mots-c": "Lee studied insulin resistance in mice. Reynolds tested running in mice and sampled blood and muscle in men.",
  humanin: "Check the molecule and species in each paper. HNG and HNGF6A are modified forms of humanin.",
  "cjc-1295": "Teichman measured how long the drug circulated. Jetté traced its albumin binding in rats. Ionescu and Frohman tracked the human GH rhythm overnight.",
  ipamorelin: "Read the three experiments in order. The cortisol comparison used swine, the infusion study recruited healthy men and the meal trial enrolled surgical patients.",
  "tb-500": "Check the prefix in each paper. Philp studied LKKTETQ in aged mice. Esposito identified Ac-LKKTETQ in a product sample.",
};

export function referencesFor(slug: string): Reference[] {
  return REFERENCES[slug] ?? [];
}
