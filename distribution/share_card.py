"""Turn monograph key facts into a shareable text card and alt-text.

The card is plain text for X or LinkedIn. It reports catalog values as
recorded: half-life, compound evidence tier, receptor or target, and one
primary citation. Missing half-life stays missing. The function does not
invent a duration, a dose, or a use.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import asdict, dataclass
from typing import Any, Literal, Mapping
from urllib.parse import urlparse

SITE = "https://peptidehormone.com"
PUBLISHER = "Peptide Hormone"
COMPOUND_TIERS = (
    "Established",
    "Clinical",
    "Investigational",
    "Preclinical",
    "Limited",
)
PLATFORMS = ("x", "linkedin")
X_LIMIT = 280
LINKEDIN_LIMIT = 700
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")

Platform = Literal["x", "linkedin"]


@dataclass(frozen=True)
class Citation:
    label: str
    url: str


@dataclass(frozen=True)
class MonographFacts:
    name: str
    slug: str
    evidence_tier: str
    receptors: str
    citation: Citation
    half_life: str | None = None
    pk_note: str | None = None
    species: str | None = None
    route: str | None = None


@dataclass(frozen=True)
class ShareCard:
    platform: Platform
    card: str
    alt_text: str
    monograph_url: str
    character_count: int
    character_limit: int

    def as_dict(self) -> dict[str, Any]:
        return asdict(self)


def monograph_url(slug: str) -> str:
    return f"{SITE}/hormones/{slug}"


def half_life_display(half_life: str | None) -> str:
    text = (half_life or "").strip()
    return text if text else "Not established in the catalog"


def _require_text(value: str | None, field: str) -> str:
    text = (value or "").strip()
    if not text:
        raise ValueError(f"{field} is required")
    return text


def _require_http_url(url: str, field: str) -> str:
    parsed = urlparse(url)
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        raise ValueError(f"{field} must be an http(s) URL")
    return url


def parse_facts(raw: Mapping[str, Any]) -> MonographFacts:
    citation_raw = raw.get("citation")
    if not isinstance(citation_raw, Mapping):
        raise ValueError("citation must include label and url")
    name = _require_text(str(raw.get("name", "")), "name")
    slug = _require_text(str(raw.get("slug", "")), "slug")
    if not SLUG_RE.fullmatch(slug):
        raise ValueError("slug must be lowercase letters, digits and hyphens")
    tier = _require_text(str(raw.get("evidence_tier", "")), "evidence_tier")
    if tier not in COMPOUND_TIERS:
        raise ValueError(
            "evidence_tier must be one of: " + ", ".join(COMPOUND_TIERS)
        )
    receptors = _require_text(str(raw.get("receptors", "")), "receptors")
    label = _require_text(str(citation_raw.get("label", "")), "citation.label")
    url = _require_http_url(
        _require_text(str(citation_raw.get("url", "")), "citation.url"),
        "citation.url",
    )
    half_life = raw.get("half_life")
    pk_note = raw.get("pk_note")
    species = raw.get("species")
    route = raw.get("route")
    return MonographFacts(
        name=name,
        slug=slug,
        evidence_tier=tier,
        receptors=receptors,
        citation=Citation(label=label, url=url),
        half_life=None if half_life is None else str(half_life),
        pk_note=None if pk_note is None else str(pk_note).strip() or None,
        species=None if species is None else str(species).strip() or None,
        route=None if route is None else str(route).strip() or None,
    )


def _context_bits(facts: MonographFacts) -> list[str]:
    bits: list[str] = []
    if facts.species and facts.species.lower() != "unspecified":
        bits.append(facts.species)
    if facts.route and facts.route.lower() != "unspecified":
        bits.append(facts.route)
    return bits


def _x_card(facts: MonographFacts) -> str:
    url = monograph_url(facts.slug)
    half_life = half_life_display(facts.half_life)
    context = _context_bits(facts)
    half_line = f"Half-life: {half_life}"
    if context:
        half_line += " (" + ", ".join(context) + ")"
    lines = [
        facts.name,
        half_line,
        f"Evidence: {facts.evidence_tier}",
        f"Target: {facts.receptors}",
        facts.citation.label,
        url,
    ]
    card = "\n".join(lines)
    if len(card) <= X_LIMIT:
        return card
    # Keep the monograph URL. Drop route context, then shorten the target.
    lines[1] = f"Half-life: {half_life}"
    card = "\n".join(lines)
    if len(card) <= X_LIMIT:
        return card
    overflow = len(card) - X_LIMIT
    target = facts.receptors
    if overflow < len(target) - 1:
        lines[3] = "Target: " + target[: len(target) - overflow - 1].rstrip() + "…"
        card = "\n".join(lines)
    if len(card) > X_LIMIT:
        raise ValueError(
            f"X card is {len(card)} characters; shorten the name, target or citation label"
        )
    return card


def _linkedin_card(facts: MonographFacts) -> str:
    url = monograph_url(facts.slug)
    half_life = half_life_display(facts.half_life)
    context = _context_bits(facts)
    half_line = f"Half-life: {half_life}"
    if context:
        half_line += " (" + ", ".join(context) + ")"
    lines = [
        f"{facts.name} — {PUBLISHER} monograph",
        "",
        half_line,
    ]
    if facts.pk_note:
        lines.append(facts.pk_note)
    lines.extend(
        [
            f"Evidence tier: {facts.evidence_tier}",
            f"Receptor / target: {facts.receptors}",
            f"Primary citation: {facts.citation.label}",
            facts.citation.url,
            "",
            f"Catalog record: {url}",
            f"Half-life comparison: {SITE}/tools/half-life?molecule={facts.slug}",
            "",
            "Educational reference. Not medical advice.",
        ]
    )
    card = "\n".join(lines)
    if len(card) > LINKEDIN_LIMIT and facts.pk_note:
        without_note = MonographFacts(
            name=facts.name,
            slug=facts.slug,
            evidence_tier=facts.evidence_tier,
            receptors=facts.receptors,
            citation=facts.citation,
            half_life=facts.half_life,
            pk_note=None,
            species=facts.species,
            route=facts.route,
        )
        return _linkedin_card(without_note)
    if len(card) > LINKEDIN_LIMIT:
        raise ValueError(
            f"LinkedIn card is {len(card)} characters; shorten the PK note or citation label"
        )
    return card


def alt_text(facts: MonographFacts) -> str:
    half_life = half_life_display(facts.half_life)
    context = _context_bits(facts)
    if facts.half_life and facts.half_life.strip():
        measured = f" Catalog half-life {half_life}."
        if context:
            measured = f" Catalog half-life {half_life}, {', '.join(context)}."
    else:
        measured = " Catalog half-life is not established."
    note = f" {facts.pk_note}" if facts.pk_note else ""
    if note and not note.endswith("."):
        note += "."
    return (
        f"Text card for {facts.name} from {PUBLISHER}."
        f"{measured}"
        f" Compound evidence tier {facts.evidence_tier}."
        f" Receptor or target: {facts.receptors}."
        f" Primary citation: {facts.citation.label}."
        f"{note}"
        f" Full monograph at {monograph_url(facts.slug)}."
    )


def share_card(
    facts: MonographFacts | Mapping[str, Any],
    platform: Platform = "x",
) -> ShareCard:
    """Return a shareable text card and an alt-text description.

    ``facts`` may be a ``MonographFacts`` instance or a mapping with
    name, slug, half_life, evidence_tier, receptors, and citation
    ``{label, url}``. Optional fields: pk_note, species, route.
    """
    if platform not in PLATFORMS:
        raise ValueError("platform must be 'x' or 'linkedin'")
    parsed = facts if isinstance(facts, MonographFacts) else parse_facts(facts)
    card = _x_card(parsed) if platform == "x" else _linkedin_card(parsed)
    limit = X_LIMIT if platform == "x" else LINKEDIN_LIMIT
    return ShareCard(
        platform=platform,
        card=card,
        alt_text=alt_text(parsed),
        monograph_url=monograph_url(parsed.slug),
        character_count=len(card),
        character_limit=limit,
    )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Build a Peptide Hormone share card from monograph facts."
    )
    parser.add_argument(
        "facts_json",
        help="Path to a JSON object of monograph facts, or '-' for stdin",
    )
    parser.add_argument(
        "--platform",
        choices=PLATFORMS,
        default="x",
    )
    args = parser.parse_args(argv)
    raw_text = (
        sys.stdin.read()
        if args.facts_json == "-"
        else open(args.facts_json, encoding="utf-8").read()
    )
    payload = json.loads(raw_text)
    rows = payload if isinstance(payload, list) else [payload]
    results = [share_card(row, platform=args.platform).as_dict() for row in rows]
    output = results if isinstance(payload, list) else results[0]
    print(json.dumps(output, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
