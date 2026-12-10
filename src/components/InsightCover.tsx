import { FamilyGlyph } from "./FamilyGlyph";

export function InsightCover({ slug, family, accent = "text-accent", className = "" }: {
  slug: string;
  family: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${accent} ${className}`}>
      <span className="absolute inset-0 bg-current" style={{ mask: `url("/art/insights/${encodeURIComponent(slug)}") center / cover no-repeat` }} />
      <FamilyGlyph slug={family} className="absolute bottom-3 right-3 h-9 w-9 opacity-70" />
    </div>
  );
}
