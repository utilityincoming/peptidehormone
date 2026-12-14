import { sequenceFor } from "./sequences";
import { relatedMolecules, neighborReasons, physiologyLinks } from "./related";
import assert from "node:assert/strict";
import { test } from "node:test";
import { getHormone, HORMONES, hormoneFaq } from "./hormones";
import { halfLifeTier, monographClaims, monographFloor } from "./hormone-evidence";
import { hormoneLd } from "./jsonld";
import { regulatoryFor, regulatoryFaq } from "./regulatory";
import { staticComparePairs } from "./compare";

test("only explicit estimates get half-life claims and model inputs", () => {
  for (const h of HORMONES) {
    const claim = monographClaims(h).find(c => c.field === "half_life");
    assert.equal(!!claim, !!h.halfLife, h.slug);
    if (h.halfLifeMin) assert.ok(h.halfLife && h.halfLifeMin > 0, h.slug);
    assert.doesNotMatch(JSON.stringify(hormoneLd(h)), /The reported circulating half-life/);
  }
  assert.equal(halfLifeTier({ ...getHormone("insulin")!, slug: "new-entry" }), undefined);
  for (const slug of ["mgf", "igf-1-lr3", "survodutide", "amycretin", "kpv", "epitalon", "ara-290", "ghk-cu", "aod-9604", "bpc-157", "dsip", "selank", "semax"]) {
    const h = getHormone(slug)!;
    assert.ok(h.pkNote);
    assert.equal(halfLifeTier(h), undefined);
    assert.equal(h.halfLifeMin, undefined);
    assert.ok(hormoneFaq(h).some(f => f.a === h.pkNote));
    assert.doesNotMatch(JSON.stringify(hormoneLd(h)), /"name":"half-life"/);
  }
});

test("formulation and cohort limits survive in FAQ and structured data", () => {
  const t = getHormone("tesamorelin")!;
  const c = getHormone("cetrorelix")!;
  assert.equal(t.halfLifeMin, undefined);
  assert.match(t.pkNote!, /8 minutes for Egrifta SV and 11 minutes for Egrifta WR/);
  assert.equal(c.halfLifeMin, 300);
  assert.match(c.halfLife!, /0\.25 mg subcutaneous/);
  assert.match(c.pkNote!, /20\.6 hours.*62\.8 hours/);
  for (const h of [t, c]) {
    const graph = JSON.stringify(hormoneLd(h));
    assert.ok(graph.includes(h.pkNote!));
    for (const link of h.pkSources!) assert.ok(graph.includes(link.url));
  }
  const pairs = staticComparePairs();
  for (const [a, b] of [["tesamorelin", "ghrelin"], ["kisspeptin", "lh"], ["dsip", "trh"]]) {
    assert.ok(pairs.some(([x, y]) => x === a && y === b));
  }
});

test("outcomes and sponsor figures carry the matching record", () => {
  for (const [slug, phrase, record] of [
    ["survodutide", "47%, 62% and 43%", "38847460"],
    ["survodutide", "14.9%", "38330987"],
    ["semaglutide", "SELECT", "37952131"],
    ["tirzepatide", "SURMOUNT-5", "NEJMoa2416394"],
    ["bpc-157", "16 of 17", "34324435"],
    ["eloralintide", "23.3%", "investor.lilly.com"],
    ["pt-141", "unknown", "dailymed.nlm.nih.gov"],
  ]) {
    const h = getHormone(slug)!;
    const index = h.facts.findIndex(f => f.includes(phrase));
    assert.ok(h.factSources[index]?.some(r => r.url.includes(record)), slug);
    assert.ok(JSON.stringify(hormoneLd(h)).includes(record), slug);
  }
});

test("FDA safety history stays separate from recommendations and approval", () => {
  for (const h of HORMONES) {
    const text = [regulatoryFaq(h)?.a, ...h.facts].join(" ");
    assert.doesNotMatch(text, /may not (lawfully )?be compounded|voted \d/i, h.slug);
  }
  assert.match(regulatoryFor("kisspeptin")!.source!.url, /fda.gov\/drugs\/human-drug-compounding/);
  assert.match(regulatoryFor("kisspeptin")!.basis, /specifically for compounded kisspeptin-10/);
});

test("outcomes retain the matching experiment, sponsor or product record", () => {
  for (const [slug, phrase, record] of [
    ["retatrutide", "efficacy estimand", "investor.lilly.com"],
    ["maridebart-cafraglutide", "465-person", "40549887"],
    ["pramlintide", "25, 28 and 29", "4aea30ff"],
    ["kpv", "colitis", "18061177"],
    ["cjc-1295", "nine to eleven days", "16352683"],
    ["aod-9604", "536 people", "PMC3130908"],
    ["ipamorelin", "P = 0.15", "25331030"],
    ["ara-290", "P = 0.157", "28475703"],
    ["ghk-cu", "palmitoylated", "39963574"],
    ["epitalon", "fibroblast", "12937682"],
    ["tb-500", "Ac-LKKTETQ", "22962027"],
    ["lanreotide", "human SSTR2", "6e4a41fd"],
    ["octreotide", "SSTR2", "35210615"],
    ["pasireotide", "SSTR5", "a09a25fc"],
    ["brenipatide", "asthma", "NCT07219173"],
    ["cagrilintide", "nausea", "34798060"],
    ["sermorelin", "determined", "2013-04827"],
    ["ss-31", "open-label extension", "dailymed.nlm.nih.gov"],
    ["lh", "In 2016", "2016-08336"],
    ["oxytocin", "290 participants", "34644471"],
    ["semax", "Three hours", "16635254"],
    ["selank", "84 genes", "26924987"],
    ["dsip", "radioimmunoassay", "6895671"],
    ["mots-c", "CD-1", "PMC7817689"],
    ["goserelin", "4.2 hours", "294b168b"],
    ["igf-2", "P3 and P4", "PMC9221339"],
    ["glutathione", "Cysteine availability", "22995213"],
    ["ghrelin", "28%", "11739476"],
    ["somatostatin", "Veldhuis", "14715838"],
    ["alpha-msh", "Hedley", "9523335"],
    ["calcitonin", "rat osteoclasts", "12632184"],
    ["pth", "Neer", "11346808"],
    ["growth-hormone", "nine adults", "19470622"],
    ["amylin", "Cooper", "10.1073/pnas.84.23.8628"],
    ["humanin", "F11", "PMC33469"],
    ["secretin", "Bayliss", "16992627"],
    ["trh", "pyroglutamate", "16472189"],
    ["exenatide", "Heloderma", "1313797"],
    ["liraglutide", "608 of 4,668", "27295427"],
    ["gip", "six volunteers", "3522621"],
    ["hcg", "29 healthy men", "15713727"],
    ["myostatin", "wild-type mice", "9139826"],
    ["apelin", "intracoronary", "20385929"],
    ["elabela", "zebrafish", "24316148"],
    ["elabela", "gastrulation", "24407481"],
    ["thymosin-beta-4", "in vitro", "1627561"],
    ["thymosin-beta-4", "aged mice", "12581423"],
    ["thymosin-alpha-1", "28 days", "39814420"],
    ["thymosin-alpha-1", "28 days", "40447307"],
  ]) {
    const h = getHormone(slug)!;
    const index = h.facts.findIndex(f => f.includes(phrase));
    assert.ok(h.factSources[index]?.some(r => r.url.includes(record)), slug);
    assert.ok(JSON.stringify(hormoneLd(h)).includes(record), slug);
  }
});

test("depot release, effective half-life and immediate-release models stay distinct", () => {
  const solution = getHormone("goserelin")!;
  assert.match(solution.halfLife!, /solution, normal renal function/);
  assert.equal(solution.halfLifeMin, 252);
  assert.match(regulatoryFor("lh")!.source!.url, /2016-08336/);
  const depot = getHormone("lanreotide")!;
  assert.match(depot.halfLife!, /23–30 days.*Somatuline Depot/);
  assert.equal(halfLifeTier(depot), "clinical");
  assert.equal(depot.halfLifeMin, undefined);
  assert.match(getHormone("pasireotide")!.pkNote!, /accumulation/);
  const injection = getHormone("octreotide")!;
  assert.match(injection.halfLife!, /1.7–1.9 h/);
  assert.equal(injection.halfLifeMin, 108);
  assert.doesNotMatch(getHormone("cjc-1295")!.halfLife!, /without DAC/);
});

test("published cardiovascular, gut and pituitary comparisons survive copy edits", () => {
  const pairs = staticComparePairs();
  for (const [a, b] of [
    ["anp", "apelin"], ["bnp", "apelin"], ["cnp", "apelin"],
    ["pyy", "cck"], ["crh", "oxytocin"],
  ]) {
    assert.ok(pairs.some(([x, y]) => x === a && y === b), a);
  }
});

test("the repair pilot grades experiments without inventing clearance estimates", () => {
  for (const slug of ["epitalon", "bpc-157", "ghk-cu"]) {
    const h = getHormone(slug)!;
    assert.equal(monographFloor(h)?.floor, "preclinical");
    assert.equal(halfLifeTier(h), undefined);
    assert.ok(relatedMolecules(h).every(item => neighborReasons[slug][item.slug]));
  }
});

test("CJC-1295 structure and schema both identify the DAC form", () => {
  const sequence = sequenceFor("cjc-1295")!;
  assert.equal(sequence.residues?.length, 30);
  assert.equal(sequence.residues?.slice(-2), "RK");
  assert.ok(sequence.marks?.some(mark => mark.at === 30 && mark.label.includes("DAC")));
  const schema = JSON.stringify(hormoneLd(getHormone("cjc-1295")!));
  assert.match(schema, /91971820/);
  assert.match(schema, /446262-90-4/);
  assert.doesNotMatch(schema, /56841945|863288-34-0/);
});

test("the TB-500 assay and mouse wound study identify different test articles", () => {
  const h = getHormone("tb-500")!;
  const mouse = h.facts.findIndex(fact => fact.includes("unacetylated LKKTETQ"));
  assert.ok(h.factSources[mouse]?.some(source => source.url.includes("12581423")));
  const cells = h.facts.findIndex(fact => fact.includes("Ac-LKKTE "));
  assert.ok(h.factSources[cells]?.some(source => source.url.includes("38382158")));
  assert.equal(h.halfLife, undefined);
  assert.equal(h.halfLifeMin, undefined);
});

test("ipamorelin selectivity, GH response and meal tolerance retain their own sources", () => {
  const h = getHormone("ipamorelin")!;
  for (const [endpoint, pmid] of [["in swine", "9849822"], ["40 minutes", "10496658"], ["P = 0.15", "25331030"]]) {
    const i = h.facts.findIndex(fact => fact.includes(endpoint));
    assert.ok(h.factSources[i]?.some(source => source.url.includes(pmid)), endpoint);
  }
});

test("metabolic outcomes retain the relevant species, molecule and linked record", () => {
  for (const [slug, finding, source] of [
    ["aod-9604", "randomized 502 adults", "183584"],
    ["mots-c", "high-fat diet", "25738459"],
    ["mots-c", "ten healthy young men", "33473109"],
    ["mots-c", "posts no results", "NCT07505745"],
    ["humanin", "Zucker diabetic fatty rats", "0006334"],
  ]) {
    const h = getHormone(slug)!;
    const i = h.facts.findIndex(fact => fact.includes(finding));
    assert.ok(h.factSources[i]?.some(record => record.url.includes(source)), finding);
    assert.equal(monographFloor(h)?.floor, "preclinical");
    assert.equal(h.halfLife, undefined);
    assert.equal(h.halfLifeMin, undefined);
    assert.ok(relatedMolecules(h).every(item => neighborReasons[slug][item.slug]));
  }
});

test("molecule-specific answers match the FAQ graph and retain the trial context", () => {
  for (const [slug, detail] of [
    ["insulin", /51 amino acids/],
    ["pyy", /PYY3–36/],
    ["somatostatin", /pituitary/],
    ["eloralintide", /EloraTZP/],
  ] as const) {
    const h = getHormone(slug)!;
    const faq = hormoneFaq(h);
    assert.match(faq[0].a, detail);
    const graph = JSON.stringify(hormoneLd(h));
    for (const { q, a } of faq) {
      assert.ok(graph.includes(JSON.stringify(q)));
      assert.ok(graph.includes(JSON.stringify(a)));
    }
  }
  const eloralintide = getHormone("eloralintide")!;
  assert.match(eloralintide.pkNote!, /single-dose phase 1.*terminal half-lives of 310–366 hours/);
  assert.equal(eloralintide.pkSources?.[0].url, "https://pubmed.ncbi.nlm.nih.gov/41109426/");
  assert.match(eloralintide.pkNote!, /0\.04 and 0\.12 mg/);
  assert.match(hormoneFaq(eloralintide)[2].a, /263 adults.*separate trial/);
});

test("physiology links reach distinct monographs without displacing parent or child cards", () => {
  for (const [source, targets] of Object.entries(physiologyLinks)) {
    const h = getHormone(source);
    assert.ok(h, source);
    const cards = relatedMolecules(h).map(item => item.slug);
    assert.ok(cards.length <= 5);
    assert.equal(new Set(cards).size, cards.length);
    assert.ok(!cards.includes(source));
    if (h.parent) assert.equal(cards[0], h.parent);
    for (const child of HORMONES.filter(item => item.parent === source)) {
      assert.ok(cards.includes(child.slug), child.slug);
    }
    for (const target of Object.keys(targets)) {
      assert.ok(cards.includes(target), `${source} → ${target}`);
      assert.notEqual(getHormone(target)?.family, h.family);
      assert.ok(neighborReasons[source][target]?.trim());
    }
  }
});

test("journal citations have venues and the receptor comparison cites its assay", async () => {
  const { referencesFor } = await import("./references");
  const { sourceForAction } = await import("./receptor-sources");
  for (const h of HORMONES) {
    for (const record of referencesFor(h.slug)) {
      assert.ok(record.source.trim(), `${h.slug}: missing journal for PMID ${record.pmid}`);
    }
  }
  const assay = sourceForAction(getHormone("pramlintide")!, "AMY");
  assert.equal(assay?.url, "https://pubmed.ncbi.nlm.nih.gov/33727283/");
  assert.ok(referencesFor("pramlintide").some(r => r.pmid === "33727283"));
  assert.equal(regulatoryFor("lh")?.source?.url,
    "https://www.govinfo.gov/content/pkg/FR-2016-04-12/pdf/2016-08336.pdf");
});
