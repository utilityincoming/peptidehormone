"use client";

import { useEffect, useMemo, useState } from "react";
import { SequenceAnchor } from "./SequenceAnchor";
import Link from "next/link";
import { HORMONES, EVIDENCE_TIERS } from "@/lib/hormones";
import { catalogNameMatch } from "@/lib/catalog-search";
import { FAMILIES } from "@/lib/families";
import { compoundTierClasses } from "@/components/evidence";
import { GlanceTable } from "@/components/GlanceTable";
import { SOURCED_SLUGS } from "@/lib/affiliate";

const PRESENT_TIERS = EVIDENCE_TIERS.filter((t) =>
  HORMONES.some((h) => (h.evidence ?? "Established") === t),
);

const FAMILY_MAP = Object.fromEntries(
  FAMILIES.map((f) => [f.slug, { name: f.name, accent: f.accent }]),
);

type Sort = "family" | "name" | "mw" | "halflife";
const SORT_LABEL: Record<Sort, string> = { family: "Family", name: "A–Z", mw: "MW", halflife: "t½" };
const FAMILY_ORDER = Object.fromEntries(FAMILIES.map((f, i) => [f.slug, i]));

export default function CatalogBrowser() {
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<string>("all");
  const [evidence, setEvidence] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("family");
  const [sourced, setSourced] = useState(false);
  const [asTable, setAsTable] = useState(false);

  // Seed the search from a ?q= param so the homepage sitelinks-searchbox (and any
  // shared /catalog?q=… deep link) lands pre-filtered. Client-only, read after
  // mount, so /catalog stays statically rendered.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = HORMONES.filter((h) => {
      if (family !== "all" && h.family !== family) return false;
      if (evidence !== "all" && (h.evidence ?? "Established") !== evidence) return false;
      if (sourced && !SOURCED_SLUGS.has(h.slug)) return false;
      if (!q) return true;
      return Boolean(catalogNameMatch(h, q)) || [h.name, h.abbr ?? "", h.summary, h.class, h.source, h.receptor]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    return filtered.sort((a, b) => {
      if (sort === "family") {
        const fd = (FAMILY_ORDER[a.family] ?? 0) - (FAMILY_ORDER[b.family] ?? 0);
        if (fd !== 0) return fd;
      } else if (sort === "mw") {
        const d = (a.mw ?? Infinity) - (b.mw ?? Infinity);
        if (d !== 0) return d;
      } else if (sort === "halflife") {
        const d = (a.halfLifeMin ?? Infinity) - (b.halfLifeMin ?? Infinity);
        if (d !== 0) return d;
      }
      return a.name.localeCompare(b.name);
    });
  }, [query, family, evidence, sort, sourced]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search the catalog"
            placeholder="Search names, aliases, codes, receptors, or sources"
            className="flex-1 rounded-xl border border-ink/15 bg-panel/40 px-4 py-2.5 text-[15px] text-ink outline-none placeholder:text-ink/35 focus:border-accent/60"
          />
          <div className="flex shrink-0 overflow-hidden rounded-xl border border-ink/15 text-sm">
            {(["family", "name", "mw", "halflife"] as Sort[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSort(s)}
                title={`Sort by ${s === "mw" ? "molecular weight" : s === "halflife" ? "half-life" : SORT_LABEL[s]}`}
                className={`px-3.5 py-2.5 transition-colors ${
                  sort === s ? "bg-accent/20 text-accent" : "bg-panel/40 text-ink/50 hover:text-ink/80"
                }`}
              >
                {SORT_LABEL[s]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setAsTable((v) => !v)}
            className="self-start rounded-full border border-ink/15 px-3 py-1.5 text-xs text-ink/60 hover:text-accent"
          >
            {asTable ? "Show cards" : "Show comparison table"}
          </button>
        </div>

        {/* Family chips */}
        <div className="flex flex-wrap gap-2">
          <Chip active={family === "all"} onClick={() => setFamily("all")}>
            All families
          </Chip>
          {FAMILIES.map((f) => (
            <Chip key={f.slug} active={family === f.slug} accent={f.accent} onClick={() => setFamily(f.slug)}>
              {f.name}
            </Chip>
          ))}
        </div>

        {/* Evidence chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium uppercase tracking-wide text-ink/35">Evidence</span>
          <Chip active={evidence === "all"} onClick={() => setEvidence("all")}>
            Any
          </Chip>
          {PRESENT_TIERS.map((t) => (
            <Chip key={t} active={evidence === t} onClick={() => setEvidence(t)}>
              {t}
            </Chip>
          ))}
          <span className="mx-1 hidden h-4 w-px bg-ink/10 sm:block" aria-hidden />
          <Chip active={sourced} accent="text-accent-teal" onClick={() => setSourced((s) => !s)}>
            Reachable · {SOURCED_SLUGS.size}
          </Chip>
        </div>
      </div>

      <p className="mt-6 text-sm text-ink/45">
        {results.length} {results.length === 1 ? "molecule" : "molecules"}
        {family !== "all" && ` in ${FAMILY_MAP[family]?.name}`}
        {query && ` matching “${query}”`}
        {sourced && " · reachable through the network"}
      </p>

      {/* Grid */}
      {results.length === 0 ? (
        <div className="mt-6 reference-card bg-panel/30 p-10 text-center text-ink/50">
          No molecules match. Try a broader search or clear the filters.
        </div>
      ) : asTable ? (
        <div className="mt-4">
          <GlanceTable
            rows={results.map((h) => ({
              slug: h.slug,
              name: h.name,
              abbr: h.abbr,
              receptor: h.receptor,
              evidence: h.evidence ?? "Established",
              evidenceClass: compoundTierClasses(h.evidence ?? "Established"),
              mw: h.mw,
              mwApprox: h.mwApprox,
              halfLife: h.halfLife,
              halfLifeMin: h.halfLifeMin,
            }))}
          />
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden reference-card bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((h) => {
            const fam = FAMILY_MAP[h.family];
            const match = catalogNameMatch(h, query);
            return (
              <Link
                key={h.slug}
                href={`/hormones/${h.slug}`}
                className="group flex min-w-0 flex-col bg-surface p-4 sm:p-5 transition-colors hover:bg-panel"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className={`font-mono text-[11px] uppercase tracking-wide ${fam?.accent ?? "text-accent"}`}>
                    {fam?.name}
                  </span>
                  <span className="flex flex-wrap items-center gap-1.5">
                    {SOURCED_SLUGS.has(h.slug) && (
                      <span
                        title="Reachable at research grade through the network"
                        className="rounded-full border border-ink/15 bg-panel px-2 py-0.5 text-xs font-medium text-secondary"
                      >
                        Reachable
                      </span>
                    )}
                    <span
                      className={`rounded-full border px-2 py-0.5 text-xs font-medium ${compoundTierClasses(h.evidence ?? "Established")}`}
                    >
                      {h.evidence ?? "Established"}
                    </span>
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                  {h.name}
                  {h.abbr && <span className="font-mono text-sm font-normal text-ink/40"> · {h.abbr}</span>}
                </h3>
                {match && (
                  <p className="mt-1 text-xs text-ink/60">
                    Matched {match.label}{match.note && ` · ${match.note}`}
                  </p>
                )}
                <p className="mt-2 flex-1 text-sm leading-6 text-ink/60">{h.summary}</p>
                <div className="mt-4 border-t border-ink/[0.06] pt-3">
                  <SequenceAnchor hormone={h} />
                  <div className="mt-1 text-xs leading-5 text-muted">{h.class}</div>
                  {(h.mw || h.halfLife) && (
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-ink/50">
                      {h.mw && (
                        <span>
                          {h.mwApprox ? "≈" : "~"}
                          {h.mw.toLocaleString()} Da
                        </span>
                      )}
                      {h.halfLife && (
                        <span>t½ {h.halfLife.replace(/\(.*?\)/g, "").replace(/^[~≈]/, "").trim()}</span>
                      )}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  accent,
  onClick,
  children,
}: {
  active: boolean;
  accent?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
        active
          ? `border-accent/50 bg-accent/15 ${accent ?? "text-accent"}`
          : "border-ink/12 bg-panel/40 text-ink/55 hover:text-ink/85"
      }`}
    >
      {children}
    </button>
  );
}
