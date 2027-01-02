import { getHormone, HORMONES, type Hormone } from "./hormones";
import { pkRowFor } from "./pk-explorer";

export const SHARE_CARD_SLUGS = [
  "semaglutide",
  "retatrutide",
  "oxytocin",
  "bpc-157",
  "tirzepatide",
] as const;

export type ShareCardCitation = { label: string; url: string };

export type ShareCardFacts = {
  name: string;
  slug: string;
  half_life: string | null;
  evidence_tier: string;
  receptors: string;
  citation: ShareCardCitation;
  pk_note?: string;
  species?: string;
  route?: string;
};

function primaryCitation(h: Hormone): ShareCardCitation {
  const pk = h.pkSources?.[0];
  if (pk) return { label: pk.label, url: pk.url };
  const fact = h.factSources.flat()[0];
  if (fact) return { label: fact.label, url: fact.url };
  throw new Error(`${h.slug} has no catalog citation`);
}

export function shareCardFactsFor(h: Hormone): ShareCardFacts {
  const pk = pkRowFor(h);
  const facts: ShareCardFacts = {
    name: h.name,
    slug: h.slug,
    half_life: h.halfLife ?? null,
    evidence_tier: h.evidence ?? "Established",
    receptors: h.receptor,
    citation: primaryCitation(h),
  };
  if (h.pkNote) facts.pk_note = h.pkNote;
  if (pk.species && pk.species !== "Unspecified") facts.species = pk.species;
  if (pk.route && pk.route !== "Unspecified") facts.route = pk.route;
  return facts;
}

export function shareCardFacts(slug: string): ShareCardFacts {
  const hormone = getHormone(slug);
  if (!hormone) throw new Error(`Unknown catalog slug: ${slug}`);
  return shareCardFactsFor(hormone);
}

export function allShareCardFacts(): ShareCardFacts[] {
  return HORMONES.map(shareCardFactsFor);
}

export function exampleShareCardFacts(): ShareCardFacts[] {
  return SHARE_CARD_SLUGS.map(shareCardFacts);
}
