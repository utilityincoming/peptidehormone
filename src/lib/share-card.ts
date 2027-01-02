import type { ShareCardFacts } from "./share-card-facts";

export const SHARE_CARD_SITE = "https://peptidehormone.com";
export const SHARE_CARD_PUBLISHER = "Peptide Hormone";
export const X_LIMIT = 280;
export const LINKEDIN_LIMIT = 700;

export type ShareCardPlatform = "x" | "linkedin";

export type ShareCard = {
  platform: ShareCardPlatform;
  card: string;
  alt_text: string;
  monograph_url: string;
  character_count: number;
  character_limit: number;
};

function charCount(text: string) {
  return [...text].length;
}

export function monographUrl(slug: string) {
  return `${SHARE_CARD_SITE}/hormones/${slug}`;
}

export function halfLifeDisplay(halfLife: string | null | undefined) {
  const text = (halfLife ?? "").trim();
  return text ? text : "Not established in the catalog";
}

function contextBits(facts: ShareCardFacts) {
  const bits: string[] = [];
  if (facts.species && facts.species.toLowerCase() !== "unspecified") bits.push(facts.species);
  if (facts.route && facts.route.toLowerCase() !== "unspecified") bits.push(facts.route);
  return bits;
}

function halfLine(facts: ShareCardFacts, withContext: boolean) {
  const halfLife = halfLifeDisplay(facts.half_life);
  const context = withContext ? contextBits(facts) : [];
  return context.length ? `Half-life: ${halfLife} (${context.join(", ")})` : `Half-life: ${halfLife}`;
}

function xCard(facts: ShareCardFacts) {
  const url = monographUrl(facts.slug);
  const lines = [
    facts.name,
    halfLine(facts, true),
    `Evidence: ${facts.evidence_tier}`,
    `Target: ${facts.receptors}`,
    facts.citation.label,
    url,
  ];
  let card = lines.join("\n");
  if (charCount(card) <= X_LIMIT) return card;
  lines[1] = halfLine(facts, false);
  card = lines.join("\n");
  if (charCount(card) <= X_LIMIT) return card;
  const overflow = charCount(card) - X_LIMIT;
  const target = facts.receptors;
  if (overflow < charCount(target) - 1) {
    const kept = [...target].slice(0, charCount(target) - overflow - 1).join("").trimEnd();
    lines[3] = "Target: " + kept + "…";
    card = lines.join("\n");
  }
  if (charCount(card) > X_LIMIT) {
    throw new Error(`X card is ${charCount(card)} characters; shorten the name, target or citation label`);
  }
  return card;
}

function linkedinLines(facts: ShareCardFacts, includeNote: boolean) {
  const url = monographUrl(facts.slug);
  const lines = [
    `${facts.name} — ${SHARE_CARD_PUBLISHER} monograph`,
    "",
    halfLine(facts, true),
  ];
  if (includeNote && facts.pk_note) lines.push(facts.pk_note);
  lines.push(
    `Evidence tier: ${facts.evidence_tier}`,
    `Receptor / target: ${facts.receptors}`,
    `Primary citation: ${facts.citation.label}`,
    facts.citation.url,
    "",
    `Catalog record: ${url}`,
    `Half-life comparison: ${SHARE_CARD_SITE}/tools/half-life?molecule=${facts.slug}`,
    "",
    "Educational reference. Not medical advice.",
  );
  return lines.join("\n");
}

function linkedinCard(facts: ShareCardFacts) {
  let card = linkedinLines(facts, true);
  if (charCount(card) > LINKEDIN_LIMIT && facts.pk_note) {
    card = linkedinLines(facts, false);
  }
  if (charCount(card) > LINKEDIN_LIMIT) {
    throw new Error(`LinkedIn card is ${charCount(card)} characters; shorten the PK note or citation label`);
  }
  return card;
}

export function shareCardAltText(facts: ShareCardFacts) {
  const halfLife = halfLifeDisplay(facts.half_life);
  const context = contextBits(facts);
  let measured: string;
  if (facts.half_life && facts.half_life.trim()) {
    measured = context.length
      ? ` Catalog half-life ${halfLife}, ${context.join(", ")}.`
      : ` Catalog half-life ${halfLife}.`;
  } else {
    measured = " Catalog half-life is not established.";
  }
  let note = facts.pk_note ? ` ${facts.pk_note}` : "";
  if (note && !note.endsWith(".")) note += ".";
  return (
    `Text card for ${facts.name} from ${SHARE_CARD_PUBLISHER}.`
    + measured
    + ` Compound evidence tier ${facts.evidence_tier}.`
    + ` Receptor or target: ${facts.receptors}.`
    + ` Primary citation: ${facts.citation.label}.`
    + note
    + ` Full monograph at ${monographUrl(facts.slug)}.`
  );
}

export function shareCard(facts: ShareCardFacts, platform: ShareCardPlatform = "x"): ShareCard {
  const card = platform === "x" ? xCard(facts) : linkedinCard(facts);
  const limit = platform === "x" ? X_LIMIT : LINKEDIN_LIMIT;
  return {
    platform,
    card,
    alt_text: shareCardAltText(facts),
    monograph_url: monographUrl(facts.slug),
    character_count: charCount(card),
    character_limit: limit,
  };
}
