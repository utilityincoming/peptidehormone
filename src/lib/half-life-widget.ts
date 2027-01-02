import { HORMONES } from "./hormones";
import { pkRowFor } from "./pk-explorer";

export type HalfLifeWidgetMolecule = {
  slug: string;
  name: string;
  halfLife: string | null;
  minutes: number | null;
  evidence: string;
  note: string;
};

export function halfLifeWidgetMolecules(): HalfLifeWidgetMolecule[] {
  return HORMONES.map((h) => {
    const pk = pkRowFor(h);
    const minutes = h.halfLifeMin
      ?? (pk.times.length ? (pk.times[0] + pk.times[1]) / 2 : null);
    return {
      slug: h.slug,
      name: h.name,
      halfLife: h.halfLife ?? null,
      minutes,
      evidence: h.evidence ?? "Established",
      note: [pk.basis === "Unavailable" ? null : pk.basis, pk.note || h.pkNote]
        .filter(Boolean)
        .join(". ") || "No catalog half-life note.",
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
}
