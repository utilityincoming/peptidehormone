import { referenceSchemaDates } from "./reference-dates";
// Structured-data (schema.org / JSON-LD) builders. One source of truth for
// every node the site emits, derived entirely from the existing catalog data —
// no new content, no fabricated facts. Render with <JsonLd data={...} />.
//
// Site-wide Organization + WebSite live in the root layout; page builders here
// reference them by @id and add only page-specific nodes (Google merges all
// JSON-LD blocks on a page and resolves @id across them).

import type { atlasDataset } from "./atlas-export";
import { atlasPath, receptorClass, type AtlasEntry } from "./atlas";
import type { Hormone } from "@/lib/hormones";
import { hormoneFaq } from "@/lib/hormones";
import type { Family } from "@/lib/families";
import type { Insight } from "@/lib/insights";
import { regulatoryFor } from "./regulatory";
import { comparisonEditorial } from "./compare-editorials";
import { comparisonTrials } from "./comparison-trials";
import { compareMetaDescription, comparisonFacts } from "./compare";
import { referencesFor } from "@/lib/references";
import { sameAsUrls, identifierProps } from "@/lib/identifiers";
import { ALL_TERMS, termSameAs, type GlossaryTerm } from "@/lib/glossary";
import { aliasesFor } from "@/lib/aliases";

export const SITE_URL = "https://peptidehormone.com";
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const LOGO = `${SITE_URL}/apple-icon.png`;

type Node = Record<string, unknown>;

const ORG_REF = { "@id": ORG_ID };
const SITE_REF = { "@id": SITE_ID };

// Inlined publisher with logo, so Article-type nodes satisfy rich-result
// requirements without relying on cross-block @id resolution for the logo.
const PUBLISHER = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Peptide Hormone",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO },
};

function graph(nodes: Node[]): Node {
  return { "@context": "https://schema.org", "@graph": nodes };
}

function abs(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path}`;
}

export function breadcrumbLd(items: { name: string; path: string }[], id?: string): Node {
  const node: Node = {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
  if (id) node["@id"] = id;
  return node;
}

// Breadcrumbs describe the containing WebPage, even when its main entity
// is an article or application. A root page has no ancestor trail.
function webPage(url: string, name: string, entityId?: string): Node {
  return {
    "@type": "WebPage",
    "@id": url,
    url, name,
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    ...(url !== abs("/") ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(entityId ? { mainEntity: { "@id": entityId } } : {}),
  };
}

export function standalonePageLd(path: string, name: string): Node {
  const url = abs(path);
  const nodes = [webPage(url, name)];
  if (path !== "/") {
    nodes.push(breadcrumbLd([{ name: "Home", path: "/" }, { name, path }], `${url}#breadcrumb`));
  }
  return graph(nodes);
}

// The frozen registry sample is part of the pipeline, separate from the filterable ladder.
export function pipelineLd(trialCount: number): Node {
  const path = "/pipeline";
  const url = abs(path);
  const name = "Clinical pipeline";
  const dataset = { "@id": url + "#q4-2026" };
  const csv = (name: string, file: string) => ({
    "@type": "DataDownload",
    name,
    encodingFormat: "text/csv",
    contentUrl: abs("/landscape/2026-q4/" + file),
  });

  return graph([
    { ...webPage(url, name), hasPart: dataset },
    breadcrumbLd([{ name: "Home", path: "/" }, { name, path }], url + "#breadcrumb"),
    {
      "@type": "Dataset",
      ...dataset,
      url: dataset["@id"],
      name: "Q4 2026 Peptide Development Landscape",
      description: `Quarter-to-date sample of ${trialCount} distinct interventional trials on ClinicalTrials.gov. The sample covers new registrations, first results postings and updates to terminated or withdrawn trials. Matching includes drug and biological interventions in comparator arms.`,
      creator: ORG_REF,
      publisher: ORG_REF,
      datePublished: "2026-12-14",
      temporalCoverage: "2026-10-01/2026-12-14",
      inLanguage: "en",
      isBasedOn: "https://clinicaltrials.gov/",
      measurementTechnique: "Case-insensitive whole-name matching against 80 catalog entries, counting each ClinicalTrials.gov identifier once.",
      variableMeasured: ["Trial phase", "Recruitment status", "Study location", "First posting date", "First results posting date", "Last update date"],
      distribution: [
        csv("ClinicalTrials.gov trial records", "trials.csv"),
        csv("Catalog intervention matching terms", "terms.csv"),
      ],
    },
  ]);
}

// ── Site-wide: Organization + WebSite (rendered once, in the layout) ──
export function siteLd(): Node {
  return graph([
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Peptide Hormone",
      url: SITE_URL,
      description:
        "A reference on peptide hormones with sources and evidence grades.",
      logo: { "@type": "ImageObject", url: LOGO },
      image: `${SITE_URL}/opengraph-image`,
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: "Peptide Hormone",
      url: SITE_URL,
      inLanguage: "en",
      publisher: ORG_REF,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]);
}

// ── Hormone monograph: MedicalWebPage + ChemicalSubstance + breadcrumb ──
export function hormoneLd(h: Hormone, family?: Family): Node {
  const url = `${SITE_URL}/hormones/${h.slug}`;

  const substance: Node = {
    "@type": "ChemicalSubstance",
    "@id": `${url}#substance`,
    name: h.name,
    description: h.summary,
    url,
  };
  const altNames = [h.abbr, ...aliasesFor(h.slug)].filter((n): n is string => Boolean(n));
  if (altNames.length === 1) substance.alternateName = altNames[0];
  else if (altNames.length > 1) substance.alternateName = altNames;
  if (h.class) substance.disambiguatingDescription = h.class;
  if (h.mw) {
    // Keep the substance ID used by comparison pages. The mass belongs
    // to the constituent molecule, not the bulk substance.
    substance.hasBioChemEntityPart = {
      "@type": "MolecularEntity",
      name: h.name,
      molecularWeight: { "@type": "QuantitativeValue", value: h.mw, unitText: "Da" },
    };
  }
  // Knowledge-graph anchors: sameAs entity URLs + typed identifiers, so answer
  // engines can resolve this molecule to its record in Wikidata, PubChem,
  // DrugBank, ChEBI, UniProt, and ChEMBL. Verified, never fabricated.
  const sameAs = sameAsUrls(h.slug);
  if (sameAs.length) substance.sameAs = sameAs;
  const identifiers = identifierProps(h.slug);
  if (identifiers.length) substance.identifier = identifiers;
  // Editorial assessments and reported half-lives are values discussed
  // in the article. ChemicalSubstance does not support additionalProperty.
  const mentions: Node[] = [{
    "@type": "PropertyValue",
    name: "evidence tier",
    value: h.evidence ?? "Established",
    description: "The evidence grade assigned to this molecule by Peptide Hormone.",
  }];
  if (h.halfLife) {
    mentions.push({ "@type": "PropertyValue", name: "half-life", value: h.halfLife });
  }

  const refs = referencesFor(h.slug);
  const papers = refs.map((r) => ({
    "@type": "ScholarlyArticle",
    headline: r.title,
    url: `https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`,
    ...(r.source ? { isPartOf: { "@type": "Periodical", name: r.source } } : {}),
    ...(r.year ? { datePublished: r.year } : {}),
    identifier: { "@type": "PropertyValue", propertyID: "PMID", value: r.pmid },
  }));

  const citedUrls = new Set(papers.map(record => record.url));
  const supportingRecords = [...h.factSources.flat(), ...(h.pkSources ?? [])]
    .filter(({ url }) => {
      if (citedUrls.has(url)) return false;
      citedUrls.add(url);
      return true;
    })
    .map(({ label, url }) => ({ "@type": "CreativeWork", name: label, url }));
  const citation = [...papers, ...supportingRecords];
  const page: Node = {
    ...referenceSchemaDates("/hormones/" + h.slug),
    "@type": "MedicalWebPage",
    "@id": url,
    url,
    name: h.abbr ? `${h.name} (${h.abbr})` : h.name,
    description: h.summary,
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    primaryImageOfPage: { "@type": "ImageObject", url: `${url}/opengraph-image` },
    about: { "@id": `${url}#substance` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    ...(citation.length ? { citation } : {}),
    ...(family ? { significantLink: `${SITE_URL}/families/${family.slug}` } : {}),
  };

  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: "Catalog", path: "/catalog" },
      ...(family ? [{ name: family.name, path: `/families/${family.slug}` }] : []),
      { name: h.abbr ?? h.name, path: `/hormones/${h.slug}` },
    ],
    `${url}#breadcrumb`,
  );

  // FAQPage from the molecule's own fields (same source the page renders), so
  // the long-tail "what is / how does / evidence / half-life" queries have a
  // structured answer that matches the visible content exactly.
  const faqPage: Node = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: hormoneFaq(h).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const article: Node = {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    mentions,
    url, headline: h.name, description: h.lead ?? h.summary,
    mainEntityOfPage: { "@id": url },
    about: { "@id": `${url}#substance` },
    author: ORG_REF, publisher: ORG_REF, image: `${url}/opengraph-image`,
    ...(citation.length ? { citation } : {}),
  };
  const nodes = [page, article, substance, crumbs];
  if (faqPage.mainEntity instanceof Array && faqPage.mainEntity.length) nodes.push(faqPage);
  if (regulatoryFor(h.slug)?.status === "approved") {
    nodes.push({ "@type": "Drug", "@id": url + "#drug", name: h.name, url, activeIngredient: h.name });
    page.mainEntity = { "@id": url + "#drug" };
  }
  return graph(nodes);
}

// ── Family hub: CollectionPage + ItemList of members + breadcrumb ──
export function familyLd(family: Family, members: Hormone[]): Node {
  const url = `${SITE_URL}/families/${family.slug}`;
  const page: Node = {
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: family.name,
    description: family.tagline,
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: itemList(members.map((m) => ({ name: m.name, path: `/hormones/${m.slug}` }))),
  };
  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: "Families", path: "/families" },
      { name: family.name, path: `/families/${family.slug}` },
    ],
    `${url}#breadcrumb`,
  );
  return graph([page, crumbs]);
}

// Use the same rows as the visible atlas, including negative assays.
// A mention does not imply that the molecule binds or activates the target.
export function receptorLd(entry: AtlasEntry, family: Family, rows: readonly {
  h: Pick<Hormone, "slug" | "name">;
  source: { title: string; url: string; targetAccession?: string };
  binding?: { url: string };
}[]): Node {
  const path = atlasPath(entry.id);
  const url = abs(path);
  const citations = new Map<string, string>();
  for (const { source, binding } of rows) {
    citations.set(source.url, source.title);
    if (binding && !citations.has(binding.url)) citations.set(binding.url, "Binding assay record");
  }
  const accession = rows.find(row => row.source.targetAccession)?.source.targetAccession;
  const term = entry.id === "AMY" || entry.id === "IRR" || entry.id === "HN_COMPLEX";
  const about: Node = {
    "@type": term ? "DefinedTerm" : accession ? "Protein" : "BioChemEntity",
    "@id": url + "#receptor",
    name: entry.name,
    description: receptorClass(entry.id),
    // Humanin is the ligand, not an alias of its proposed receptor.
    ...(entry.id !== "HN_COMPLEX" && { alternateName: entry.symbol }),
    ...(accession && {
      identifier: { "@type": "PropertyValue", propertyID: "UniProtKB", value: accession },
      sameAs: `https://www.uniprot.org/uniprotkb/${accession}/entry`,
    }),
  };
  const page = {
    ...webPage(url, entry.name),
    "@type": "CollectionPage",
    description: entry.lead,
    about,
    mainEntity: itemList(rows.map(({ h }) => ({ name: h.name, path: `/hormones/${h.slug}` }))),
    mentions: rows.map(({ h }) => ({
      "@type": "ChemicalSubstance", "@id": abs(`/hormones/${h.slug}#substance`), name: h.name,
    })),
    citation: Array.from(citations, ([url, name]) => ({ "@type": "CreativeWork", name, url })),
  };
  return graph([page, breadcrumbLd([
    { name: "Home", path: "/" }, { name: "Families", path: "/families" },
    { name: family.name, path: `/families/${family.slug}` }, { name: entry.name, path },
  ], url + "#breadcrumb")]);
}

// ── Generic collection page (catalog, insights index, tools index) ──
export function collectionLd(opts: {
  path: string;
  name: string;
  description: string;
  items: { name: string; path: string }[];
  crumbs: { name: string; path: string }[];
  /** optional FAQPage node — the questions readers type before they act */
  faqs?: { q: string; a: string }[];
}): Node {
  const url = `${SITE_URL}${opts.path}`;
  const page: Node = {
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: itemList(opts.items),
  };
  const nodes: Node[] = [page, breadcrumbLd(opts.crumbs, `${url}#breadcrumb`)];
  if (opts.faqs && opts.faqs.length) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: opts.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return graph(nodes);
}

// ── Insight article: Article + breadcrumb ──
export function insightLd(
  insight: Insight,
  family?: Family,
  faqs?: { q: string; a: string }[],
): Node {
  const url = `${SITE_URL}/insights/${insight.slug}`;
  const modified = insight.updated && insight.updated > insight.published ? insight.updated : undefined;
  const article: Node = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: insight.title,
    datePublished: insight.published,
    description: insight.summary,
    url,
    inLanguage: "en",
    image: `${url}/opengraph-image`,
    timeRequired: `PT${insight.readingMinutes}M`,
    author: PUBLISHER,
    publisher: PUBLISHER,
    isPartOf: SITE_REF,
    mainEntityOfPage: { "@id": url },
    ...(modified ? { dateModified: modified } : {}),
    ...(family ? { about: { "@type": "Thing", name: family.name, url: abs(`/families/${family.slug}`) } } : {}),
  };
  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
      { name: insight.title, path: `/insights/${insight.slug}` },
    ],
    `${url}#breadcrumb`,
  );
  const nodes: Node[] = [webPage(url, insight.title, `${url}#article`), article, crumbs];
  if (faqs && faqs.length) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return graph(nodes);
}

// ── Methodology / About: AboutPage + breadcrumb ──
/** AboutPage + breadcrumb — pages that describe the reference itself. */
export function aboutPageLd(opts: {
  path: string;
  name: string;
  crumb: string;
  description: string;
  part?: Node;
}): Node {
  const url = `${SITE_URL}${opts.path}`;
  const page: Node = {
    "@type": "AboutPage",
    "@id": url,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    about: ORG_REF,
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };
  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: opts.crumb, path: opts.path },
    ],
    `${url}#breadcrumb`,
  );
  if (opts.part) {
    page.hasPart = { "@id": opts.part["@id"] };
    return graph([page, crumbs, opts.part]);
  }
  return graph([page, crumbs]);
}

// ── Topic primer: Article about an entity + FAQPage + breadcrumb ──
/**
 * A definitional explainer keyed to a public entity. `about.sameAs` anchors the
 * page to the canonical concept (Wikipedia / Wikidata) so answer engines resolve
 * it as the topic, not just a string; the FAQPage carries the questions readers
 * actually type. Entity URLs are caller-supplied and must be verified, never
 * guessed — a wrong sameAs is worse than none.
 */
export function primerLd(opts: {
  datePublished: string;
  dateModified: string;
  path: string;
  name: string;
  description: string;
  topic: { name: string; sameAs: string[] };
  faqs: { q: string; a: string }[];
}): Node {
  const url = `${SITE_URL}${opts.path}`;
  const article: Node = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: opts.name,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    description: opts.description,
    url,
    inLanguage: "en",
    image: `${SITE_URL}${opts.path}/opengraph-image`,
    author: PUBLISHER,
    publisher: PUBLISHER,
    isPartOf: SITE_REF,
    mainEntityOfPage: { "@id": url },
    about: { "@type": "Thing", name: opts.topic.name, sameAs: opts.topic.sameAs },
  };
  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: opts.name, path: opts.path },
    ],
    `${url}#breadcrumb`,
  );
  const nodes: Node[] = [webPage(url, opts.name, `${url}#article`), article, crumbs];
  if (opts.faqs.length) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: opts.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return graph(nodes);
}

// ── Static A-vs-B comparison: WebPage + FAQPage + breadcrumb ──
export function compareLd(
  a: Hormone,
  b: Hormone,
  pair: string,
  faqs: { q: string; a: string }[],
): Node {
  const url = `${SITE_URL}/compare/${pair}`;
  const citations = new Map<string, Node>();
  const editorial = comparisonEditorial(a.slug, b.slug);
  if (editorial) {
    for (const source of Object.values(editorial.sources)) {
      const citation: Node = { "@type": source.type, name: source.title, url: source.url };
      if ("trialId" in source) citation.about = { "@type": "MedicalTrial", identifier: source.trialId };
      citations.set(source.url, citation);
    }
  }
  for (const trial of comparisonTrials(pair)?.trials ?? []) {
    citations.set(trial.url, { "@type": trial.sourceType, name: `${trial.name} · ${trial.publication}`, url: trial.url });
    if (trial.registration) {
      const { id, url } = trial.registration;
      citations.set(url, {
        "@type": "WebPage", name: `${trial.name} · ClinicalTrials.gov`, url,
        about: { "@type": "MedicalTrial", identifier: id },
      });
    }
  }
  for (const h of [a, b]) {
    for (const r of referencesFor(h.slug)) {
      const link = `https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`;
      citations.set(link, {
        ...citations.get(link), "@type": "ScholarlyArticle", headline: r.title, datePublished: r.year, url: link,
      });
    }
    const records = comparisonFacts(h).flatMap(fact => fact.sources);
    for (const record of [...records, ...(h.pkSources ?? [])]) {
      if (!citations.has(record.url)) {
        citations.set(record.url, { "@type": "CreativeWork", name: record.label, url: record.url });
      }
    }
  }
  const page: Node = {
    ...referenceSchemaDates("/compare/" + pair),
    "@type": "MedicalWebPage",
    citation: [...citations.values()],
    "@id": url,
    url,
    name: `${a.name} vs ${b.name}`,
    description: compareMetaDescription(a, b),
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    about: [
      { "@id": `${SITE_URL}/hormones/${a.slug}#substance` },
      { "@id": `${SITE_URL}/hormones/${b.slug}#substance` },
    ],
    significantLink: [
      `${SITE_URL}/hormones/${a.slug}`,
      `${SITE_URL}/hormones/${b.slug}`,
      `${SITE_URL}/tools/compare?ids=${a.slug},${b.slug}`,
    ],
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };
  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: "Comparisons", path: "/compare" },
      { name: `${a.abbr ?? a.name} vs ${b.abbr ?? b.name}`, path: `/compare/${pair}` },
    ],
    `${url}#breadcrumb`,
  );
  const nodes: Node[] = [page, crumbs];
  if (faqs.length) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return graph(nodes);
}

export function methodologyLd(atlas: typeof atlasDataset): Node {
  return aboutPageLd({
    path: "/methodology",
    name: "Methodology & standards",
    crumb: "Methodology",
    part: {
      "@type": "Dataset",
      "@id": abs(atlas.path),
      url: abs(atlas.path),
      name: "Peptide Hormone receptor atlas",
      description: `The atlas covers ${atlas.pairings} molecule–target pairs. The binding file contains ${atlas.measurements} records with reported measurements, units, assay conditions and source links. The full file also includes family-level targets, negative assays and unavailable measurements.`,
      version: atlas.version,
      dateModified: atlas.date,
      creator: ORG_REF,
      publisher: ORG_REF,
      inLanguage: "en",
      isAccessibleForFree: true,
      distribution: atlas.files.map(({ href, name }) => ({
        "@type": "DataDownload",
        name,
        contentUrl: abs(href),
        encodingFormat: "text/csv",
      })),
    },
    description:
      "How Peptide Hormone checks sources, grades evidence, classifies molecules and publishes corrections.",
  });
}

// ── Interactive tool: WebApplication + breadcrumb ──
export function toolLd(opts: { path: string; name: string; description: string }): Node {
  const url = `${SITE_URL}${opts.path}`;
  const app: Node = {
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: opts.name,
    description: opts.description,
    url,
    mainEntityOfPage: { "@id": url },
    applicationCategory: "HealthApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
  };
  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: "Tools", path: "/tools" },
      { name: opts.name, path: opts.path },
    ],
    `${url}#breadcrumb`,
  );
  return graph([webPage(url, opts.name, `${url}#app`), app, crumbs]);
}

// ── Glossary: DefinedTermSet + a DefinedTerm per entry + CollectionPage ──
// The term definitions are the answer-engine payload; each term's verified
// sameAs anchors it to Wikipedia/Wikidata so a definition result can be attributed.
export function glossaryLd(): Node {
  const url = `${SITE_URL}/glossary`;
  const setId = `${url}#termset`;

  const term = (t: GlossaryTerm): Node => {
    const node: Node = {
      "@type": "DefinedTerm",
      "@id": `${url}#${t.slug}`,
      name: t.term,
      description: t.def,
      url: `${url}#${t.slug}`,
      inDefinedTermSet: { "@id": setId },
    };
    if (t.abbr) node.termCode = t.abbr;
    const sa = termSameAs(t);
    if (sa.length) node.sameAs = sa;
    return node;
  };

  const termSet: Node = {
    "@type": "DefinedTermSet",
    "@id": setId,
    name: "Peptide science glossary",
    description:
      "The vocabulary of the peptide hormone system — receptors, pharmacokinetics, and molecule classes — defined in plain language.",
    url,
    inLanguage: "en",
    publisher: ORG_REF,
    hasDefinedTerm: ALL_TERMS.map(term),
  };

  const page: Node = {
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: "Peptide science glossary",
    description: termSet.description,
    inLanguage: "en",
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    mainEntity: { "@id": setId },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const crumbs = breadcrumbLd(
    [
      { name: "Home", path: "/" },
      { name: "Glossary", path: "/glossary" },
    ],
    `${url}#breadcrumb`,
  );

  return graph([page, termSet, crumbs]);
}

function itemList(items: { name: string; path: string }[]): Node {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: abs(it.path),
    })),
  };
}

export function pkDatasetLd(dataset: typeof import("./pk-explorer").pkDataset): Node {
  const url = SITE_URL + dataset.path;
  return {
    "@context": "https://schema.org", "@type": "Dataset", "@id": url, url,
    name: dataset.name, description: dataset.description,
    version: dataset.version, dateModified: dataset.version,
    creator: { "@id": ORG_ID }, variableMeasured: dataset.variables,
    distribution: {
      "@type": "DataDownload", contentUrl: SITE_URL + dataset.file, encodingFormat: "text/csv",
    },
  };
}
