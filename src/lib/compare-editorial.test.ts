import assert from "node:assert/strict";
import { test } from "node:test";
import { getHormone } from "./hormones";
import { compareFaq, compareMetaTitle, compareMetaDescription, comparisonSummary, uniqueComparePairs } from "./compare";

const bpc = getHormone("bpc-157")!;
const tb = getHormone("tb-500")!;

test("BPC/TB comparison supplies evidence-specific FAQs and metadata in both directions", () => {
  for (const [a, b] of [[bpc, tb], [tb, bpc]]) {
    const faqs = compareFaq(a, b);
    assert.ok(faqs.some((f) => /stack|together/i.test(f.q)), "must address combination claims");
    assert.ok(faqs.some((f) => /thymosin/i.test(f.q)), "must distinguish fragment from parent");
    assert.ok(faqs.some((f) => /safer|side effects/i.test(f.q)), "must explain safety uncertainty");
    assert.ok(!faqs.some((f) => /signals at/.test(f.a)));
    assert.match(compareMetaTitle(a, b), /evidence/i);
    assert.match(compareMetaDescription(a, b), /human/i);
  }
  assert.deepEqual(compareFaq(bpc, tb), compareFaq(tb, bpc));
});

const sema = getHormone("semaglutide")!;
const tirz = getHormone("tirzepatide")!;

test("semaglutide/tirzepatide comparison supplies GI-specific FAQs and metadata in both directions", () => {
  for (const [a, b] of [[sema, tirz], [tirz, sema]]) {
    const faqs = compareFaq(a, b);
    assert.ok(faqs.some((f) => /digestion|stomach|gastric/i.test(f.q)), "must address gastric slowing");
    assert.ok(faqs.some((f) => /constipation|diarrhea/i.test(f.q)), "must address the bowel experience");
    assert.ok(faqs.some((f) => /GLP-3|retatrutide|next/i.test(f.q)), "must address the next generation");
    assert.ok(!faqs.some((f) => /signals at/.test(f.a)), "must not fall back to the generic FAQ");
    assert.match(compareMetaDescription(a, b), /gastric|gut/i);
  }
  assert.deepEqual(compareFaq(sema, tirz), compareFaq(tirz, sema));
});

test("the sitemap includes each registered comparison once in its canonical direction", async () => {
  const { default: sitemap } = await import("../app/sitemap");
  const { comparePairPath } = await import("./compare");
  const published = sitemap().map(entry => new URL(entry.url).pathname)
    .filter(path => path.startsWith("/compare/")).sort();
  const canonical = uniqueComparePairs().map(pair => `/compare/${comparePairPath(...pair)}`).sort();
  assert.deepEqual(published, canonical);
});

test("comparison summaries identify the approved populations", () => {
  assert.match(comparisonSummary(getHormone("tesamorelin")!), /adults with HIV-associated lipodystrophy/);
  assert.match(comparisonSummary(getHormone("pt-141")!), /acquired, generalized .* in premenopausal women/);
});

test("comparison citations include PK links and both mechanisms when reading lists are empty", async () => {
  const { compareLd } = await import("./jsonld");
  for (const [left, right] of uniqueComparePairs()) {
    const a = getHormone(left)!;
    const b = getHormone(right)!;
    const graph = JSON.stringify(compareLd(a, b, left + "-vs-" + right, compareFaq(a, b)));
    for (const h of [a, b]) {
      for (const record of h.pkSources ?? []) assert.ok(graph.includes(record.url), h.slug);
      if (h.slug === "brenipatide" || h.slug === "survodutide") {
        for (const record of h.factSources.flat()) assert.ok(graph.includes(record.url), h.slug);
      }
    }
  }
});

test("dedicated comparisons preserve source types in either order", async () => {
  const { compareLd } = await import("./jsonld");
  const { BPC_TB_SOURCES, SEMA_TIRZ_SOURCES } = await import("./compare-editorials");
  for (const [a, b, sources] of [
    [bpc, tb, BPC_TB_SOURCES], [tb, bpc, BPC_TB_SOURCES],
    [sema, tirz, SEMA_TIRZ_SOURCES], [tirz, sema, SEMA_TIRZ_SOURCES],
  ] as const) {
    const ld = compareLd(a, b, [a.slug, b.slug].sort().join("-vs-"), compareFaq(a, b));
    const graph = ld["@graph"] as { "@type": string; citation: { url: string; "@type": string; name: string }[] }[];
    const citations = graph.find(node => node["@type"] === "MedicalWebPage")!.citation;
    const byUrl = new Map(citations.map(item => [item.url, item]));
    assert.equal(byUrl.size, citations.length);
    for (const source of Object.values(sources)) {
      assert.equal(byUrl.get(source.url)?.["@type"], source.type);
      assert.equal(byUrl.get(source.url)?.name, source.title);
    }
    assert.equal(byUrl.has(SEMA_TIRZ_SOURCES.surmount5.url), sources === SEMA_TIRZ_SOURCES);
    assert.equal(byUrl.has(BPC_TB_SOURCES.knee.url), sources === BPC_TB_SOURCES);
  }
});

test("both orders share a complete, unique description for every comparison", async () => {
  const { compareLd } = await import("./jsonld");
  const descriptions = new Set<string>();
  for (const [left, right] of uniqueComparePairs()) {
    const a = getHormone(left)!;
    const b = getHormone(right)!;
    const pair = left + "-vs-" + right;
    const description = compareMetaDescription(a, b);
    assert.equal(compareMetaDescription(b, a), description, pair);
    assert.match(description, /^[^…]+[.?]$/);
    assert.ok(description.length <= 158, description);
    assert.ok(!descriptions.has(description), pair);
    descriptions.add(description);
    const ld = compareLd(a, b, pair, compareFaq(a, b));
    const graph = ld["@graph"] as { "@type": string; description: string }[];
    assert.equal(graph.find(n => n["@type"] === "MedicalWebPage")?.description, description, pair);
  }
});

test("brand questions stay on the corresponding molecule profiles", async () => {
  const { aliasFaq, aliasesFor } = await import("./aliases");
  const { hormoneFaq } = await import("./hormones");
  for (const [left, right] of uniqueComparePairs()) {
    const a = getHormone(left)!;
    const b = getHormone(right)!;
    for (const h of [a, b]) {
      const alias = aliasFaq(h);
      if (!alias) continue;
      assert.deepEqual(hormoneFaq(h).filter(f => f.q === alias.q), [alias]);
      const oldQuestion = `Is ${h.name} the same as ${aliasesFor(h.slug)[0]}?`;
      assert.ok(!compareFaq(a, b).some(f => f.q === alias.q || f.q === oldQuestion));
    }
  }
});
