import { insightChains } from "@/lib/insight-cover";
import { FamilyGlyph } from "./FamilyGlyph";

export function InsightCover({ slug, family, accent = "text-accent", className = "", inline = false }: {
  slug: string;
  family: string;
  accent?: string;
  className?: string;
  inline?: boolean;
}) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${accent} ${className}`}>
      {inline ? (
        <svg viewBox="0 0 320 180" className="absolute inset-0 size-full" fill="none" stroke="currentColor" strokeWidth="1.4">
          {insightChains(slug).map(({ pts, opacity, lit, r }, chain) => (
            <g key={chain} opacity={opacity}>
              <path d={`M${pts.map((p) => `${p.x} ${p.y}`).join(" L")}`} opacity=".55" />
              {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={i === lit ? r * 1.2 : r} fill={i === lit ? "currentColor" : "none"} />)}
            </g>
          ))}
        </svg>
      ) : (
        <span className="absolute inset-0 bg-current" style={{ mask: `url("/art/insights/${encodeURIComponent(slug)}") center / cover no-repeat` }} />
      )}
      <FamilyGlyph slug={family} className="absolute bottom-3 right-3 h-9 w-9 opacity-70" />
    </div>
  );
}
