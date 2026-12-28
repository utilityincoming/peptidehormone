import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ATLAS, atlasPath } from "./atlas";
import { atlasEvidence } from "./atlas-evidence";
import { bindingEvidence } from "./comparison-matrix";
import { hormoneLd, insightLd, primerLd, receptorLd, SITE_URL, standalonePageLd, toolLd } from "./jsonld";
import { HORMONES, getHormone } from "./hormones";
import { INSIGHTS } from "./insights";
import { getFamily } from "./families";

type Node = Record<string, unknown>;

function graphOf(data: unknown): Node[] {
  const g = (data as { "@graph"?: Node[] })["@graph"];
  assert.ok(Array.isArray(g), "expected an @graph array");
  return g;
}

it("keeps the comparison target, molecular mass and reported article values distinct", () => {
  for (const h of HORMONES) {
    const nodes = graphOf(hormoneLd(h, getFamily(h.family)));
    const sub = nodes.find(n => n["@type"] === "ChemicalSubstance")!;
    const article = nodes.find(n => n["@type"] === "TechArticle")!;
    assert.equal(sub["@id"], `${sub.url}#substance`);
    assert.deepEqual(article.about, { "@id": sub["@id"] });
    assert.equal(sub.additionalProperty, undefined);
    assert.equal(sub.molecularWeight, undefined);
    assert.deepEqual(sub.hasBioChemEntityPart, h.mw ? {
      "@type": "MolecularEntity",
      name: h.name,
      molecularWeight: { "@type": "QuantitativeValue", value: h.mw, unitText: "Da" },
    } : undefined, h.slug);
    const values = article.mentions as Node[];
    const tier = values.find(v => v.name === "evidence tier")!;
    assert.equal(tier["@type"], "PropertyValue");
    assert.equal(tier.value, h.evidence ?? "Established", h.slug);
    assert.equal(typeof tier.description, "string");
    assert.equal(values.find(v => v.name === "half-life")?.value, h.halfLife, h.slug);
  }
});

it("links each essay, primer and tool to the page carrying its breadcrumb", () => {
  const example = { path: "/example", name: "Example", description: "Example page" };
  for (const data of [
    ...INSIGHTS.map(post => insightLd(post, getFamily(post.family))),
    primerLd({ ...example, datePublished: "2026-10-17", dateModified: "2026-12-23", topic: { name: "Example", sameAs: [] }, faqs: [] }),
    toolLd(example),
  ]) {
    const nodes = graphOf(data);
    const page = nodes.find(n => n["@type"] === "WebPage")!;
    const entity = nodes.find(n => n["@type"] === "Article" || n["@type"] === "WebApplication")!;
    const crumbs = nodes.find(n => n["@type"] === "BreadcrumbList")!;
    assert.equal(page["@id"], entity.url);
    assert.notEqual(entity["@id"], page["@id"]);
    assert.deepEqual(page.mainEntity, { "@id": entity["@id"] });
    assert.deepEqual(entity.mainEntityOfPage, { "@id": page["@id"] });
    assert.deepEqual(page.breadcrumb, { "@id": crumbs["@id"] });
    assert.equal(entity.breadcrumb, undefined);
  }
});

it("omits a single-item home trail and resolves standalone page breadcrumbs", () => {
  const home = graphOf(standalonePageLd("/", "Peptide Hormone"));
  assert.equal(home.length, 1);
  assert.equal(home[0]["@type"], "WebPage");
  assert.equal(home[0].breadcrumb, undefined);
  const [page, trail] = graphOf(standalonePageLd("/corrections", "Corrections"));
  assert.deepEqual(page.breadcrumb, { "@id": trail["@id"] });
  assert.equal((trail.itemListElement as Node[]).length, 2);
});

describe("hormoneLd: scope", () => {
  it("never emits Product or Offer schema (educational, not commercial)", () => {
    for (const h of HORMONES) {
      const json = JSON.stringify(hormoneLd(h, getFamily(h.family)));
      assert.ok(!json.includes('"Product"'), `${h.slug} must not carry Product schema`);
      assert.ok(!json.includes('"Offer"'), `${h.slug} must not carry Offer schema`);
    }
  });
});

it("adds Drug only for approved records", () => {
  const drug = (slug: string) => graphOf(hormoneLd(getHormone(slug)!)).some(n => n["@type"] === "Drug");
  assert.equal(drug("semaglutide"), true);
  assert.equal(drug("retatrutide"), false);
});

it("keeps receptor subjects distinct from the molecules and records listed on each page", () => {
  const proteins = new Set<string>();
  for (const entry of ATLAS) {
    const family = getFamily(entry.family)!;
    const rows = HORMONES.flatMap(h => {
      const source = atlasEvidence(h, entry.id);
      return source ? [{ h, source, ...bindingEvidence(h, entry.id) }] : [];
    });
    const url = SITE_URL + atlasPath(entry.id);
    const [page, crumbs] = graphOf(receptorLd(entry, family, rows));
    assert.equal(page["@type"], "CollectionPage");
    assert.equal(page["@id"], url);
    assert.deepEqual(page.breadcrumb, { "@id": crumbs["@id"] });
    assert.deepEqual((crumbs.itemListElement as Node[]).map(c => c.item),
      [SITE_URL + "/", SITE_URL + "/families", SITE_URL + "/families/" + entry.family, url]);
    const subject = page.about as Node;
    assert.equal(subject["@id"], url + "#receptor");
    assert.equal(subject.name, entry.name);
    if (["AMY", "IRR", "HN_COMPLEX"].includes(entry.id)) {
      assert.equal(subject["@type"], "DefinedTerm");
      assert.equal(subject.sameAs, undefined);
    }
    if (entry.id === "HN_COMPLEX") assert.equal(subject.alternateName, undefined);
    const sources = new Set(rows.flatMap(({ source, binding }) =>
      binding ? [source.url, binding.url] : [source.url]));
    assert.deepEqual((page.citation as Node[]).map(c => c.url), [...sources]);
    if (subject.sameAs) {
      assert.equal(subject["@type"], "Protein");
      const accession = (subject.identifier as Node).value;
      assert.equal(subject.sameAs, `https://www.uniprot.org/uniprotkb/${accession}/entry`);
      assert.ok(sources.has(subject.sameAs + "#function"));
      proteins.add(String(accession));
    }
    const molecules = rows.map(({ h }) => SITE_URL + "/hormones/" + h.slug);
    assert.deepEqual(((page.mainEntity as Node).itemListElement as Node[]).map(item => item.url), molecules);
    assert.deepEqual((page.mentions as Node[]).map(m => m["@id"]), molecules.map(m => m + "#substance"));
  }
  assert.equal(proteins.size, 43);
});
