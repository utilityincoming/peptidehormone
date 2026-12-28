import HalfLifeCalculator, { type CompoundPreset } from "./HalfLifeCalculator";
import { HORMONES, halfLifeForLink } from "@/lib/hormones";

export default async function CatalogHalfLife({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const field = (key: string) => typeof query[key] === "string" ? query[key] : undefined;
  const [t12, unit, interval, dose, t12b, scale] = ["t12","unit","interval","dose","t12b","scale"].map(field);
  const initialUnit = unit === "min" || unit === "h" || unit === "d" ? unit : undefined;
  // Catalog-driven presets: include compounds without numeric values,
  // grouped native → analog → research so the picker mirrors the catalog.
  const GROUP_LABEL: Record<string, string> = {
    endogenous: "Native hormones",
    analog: "Engineered analogs",
    research: "Research peptides",
  };
  const GROUP_ORDER = ["endogenous", "analog", "research"];
  const compounds: CompoundPreset[] = HORMONES
    .slice()
    .sort((a, b) => {
      const ga = GROUP_ORDER.indexOf(a.type ?? "endogenous");
      const gb = GROUP_ORDER.indexOf(b.type ?? "endogenous");
      if (ga !== gb) return ga - gb;
      return a.name.localeCompare(b.name);
    })
    .map((h) => {
      const ref = h.halfLifeMin == null ? null : halfLifeForLink(h.halfLifeMin);
      return {
        slug: h.slug,
        label: h.abbr ? `${h.name} (${h.abbr})` : h.name,
        value: ref ? String(ref.value) : "",
        unit: ref?.unit ?? "h",
        family: h.family,
        uncertain: !h.halfLife && !!h.pkNote,
        note: h.halfLife ?? h.pkNote ?? "Unknown",
        group: GROUP_LABEL[h.type ?? "endogenous"] ?? "Other",
      };
    });
  const selected = HORMONES.find(h => h.slug === field("molecule"));
  const preset = selected?.halfLifeMin == null ? null : halfLifeForLink(selected.halfLifeMin, initialUnit);
  const invalidUnit = query.unit !== undefined && !initialUnit;
  const linkedHalfLife = preset ? String(preset.value) : selected ? "" : undefined;
  return (
    <>
    {invalidUnit && <p role="alert" className="figure-note">The linked time unit is unsupported. Select minutes, hours or days and re-enter the time values.</p>}
    <HalfLifeCalculator
      initialHalfLife={invalidUnit ? "" : t12 ?? linkedHalfLife}
      initialLogTime={scale === "log"}
      initialUnit={preset?.unit ?? initialUnit}
      initialCompound={selected?.slug}
      initialInterval={invalidUnit ? "" : interval}
      initialDose={dose}
      initialCompare={invalidUnit ? "" : t12b}
      compounds={compounds}
    />
    </>
  );
}
