"use client";

import { controlStates } from "@/lib/interaction-states";
import { useEffect, useMemo, useRef, useState } from "react";
import { SequenceAnchor } from "./SequenceAnchor";
import Link from "next/link";
import { HORMONES, EVIDENCE_TIERS } from "@/lib/hormones";
import { ACTION_LABELS, comparedReceptors, RECEPTORS, type ReceptorId } from "@/lib/receptor-actions";
import { documentedAction } from "@/lib/receptor-sources";
import { SearchIcon } from "./SearchPresentation";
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

const receptorOptions = comparedReceptors(HORMONES.map(h => h.receptorActions))
  .sort((a, b) => RECEPTORS[a].localeCompare(RECEPTORS[b]));
const catalogTargets = new Map(HORMONES.map(h => [h.slug, comparedReceptors([h.receptorActions])]));

export default function CatalogBrowser() {
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<string>("all");
  const [evidence, setEvidence] = useState<string>("all");
  const [receptor, setReceptor] = useState("all");
  const [action, setAction] = useState("all");
  const [availability, setAvailability] = useState("all");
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
      const targets = catalogTargets.get(h.slug) ?? [];
      const target = receptor as ReceptorId;
      // With a receptor selected, evidence and action must describe that exact pair.
      if (receptor !== "all" && !targets.includes(target) && action !== "unknown" && availability !== "missing") return false;
      const actions = (receptor === "all" ? targets : [target]).map(id => documentedAction(h, id));
      if (!actions.length) actions.push("unknown");
      if (!actions.some(value =>
        (action === "all" || value === action) &&
        (availability === "all" || (availability === "documented") === (value !== "unknown"))
      )) return false;
      if (!q) return true;
      return Boolean(catalogNameMatch(h, q)) || [h.name, h.abbr ?? "", h.card, h.summary, h.class, h.source, h.receptor]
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
  }, [query, family, evidence, sort, sourced, receptor, action, availability]);

  return (
    <div>
      {/* Controls */}
      <div className="catalog-controls flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="catalog-search"><SearchIcon className="size-5 shrink-0" /><input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search the catalog"
            placeholder="Search names, aliases, codes, receptors, or sources"
            className="flex-1 rounded-xl border border-ink/15 bg-panel/40 px-4 py-2.5 text-[15px] text-ink outline-none placeholder:text-ink/35 focus:border-accent/60"
          /></div>
          <div className="flex shrink-0 overflow-hidden rounded-xl border border-ink/15 text-sm">
            {(["family", "name", "mw", "halflife"] as Sort[]).map((s) => (
              <button
                key={s}
                disabled={results.length < 2}
                type="button"
                onClick={() => setSort(s)}
                aria-pressed={sort === s}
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

        <div className="catalog-facets">
          <Facet label="Receptor" value={receptor} change={setReceptor} options={receptorOptions.map(id => [id, RECEPTORS[id]])} />
          <Facet label="Action" value={action} change={setAction} options={Object.entries(ACTION_LABELS)} />
          <Facet label="Receptor evidence" value={availability} change={setAvailability} options={[["documented", "Source available"], ["missing", "Undocumented"]]} />
          <Facet label="Family" value={family} change={setFamily} options={FAMILIES.map(f => [f.slug, f.name])} />
          <Facet label="Evidence tier" value={evidence} change={setEvidence} options={PRESENT_TIERS.map(t => [t, t])} />
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={sourced} onChange={e => setSourced(e.target.checked)} /> Reachable through the network</label>
      </div>
      <div className="mt-6 flex items-center justify-between gap-2">
        <p role="status" className="text-sm text-secondary">{results.length} {results.length === 1 ? "molecule" : "molecules"}</p>
        {(query || sourced || [family, evidence, receptor, action, availability].some(v => v !== "all")) &&
          <button className="text-sm font-medium text-accent underline" onClick={() => {
            setQuery(""); setFamily("all"); setEvidence("all"); setReceptor("all"); setAction("all"); setAvailability("all"); setSourced(false);
            searchRef.current?.focus();
          }}>Clear filters</button>}
      </div>

      {/* Grid */}
      {results.length === 0 ? (
        <div data-catalog-empty className="mt-6 reference-card bg-panel/30 p-10 text-center text-ink/50">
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
        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden reference-card bg-ink/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((h) => {
            const fam = FAMILY_MAP[h.family];
            const match = catalogNameMatch(h, query);
            const targets = receptor === "all" ? catalogTargets.get(h.slug) ?? [] : [receptor as ReceptorId];
            return (
              <Link
                key={h.slug}
                href={`/hormones/${h.slug}`}
                className="catalog-card group row-span-5 grid min-w-0 grid-rows-subgrid gap-y-0 bg-surface focus-visible:-outline-offset-4 transition-colors hover:bg-panel"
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
                <div>
                <h3 className="mt-2 font-display text-base font-semibold leading-tight group-hover:underline group-focus-visible:underline">
                  {h.name}
                  {h.abbr && <span className="font-mono text-sm font-normal text-ink/40"> · {h.abbr}</span>}
                </h3>
                {match && (
                  <p className="mt-1 text-xs text-ink/60">
                    Matched {match.label}{match.note && ` · ${match.note}`}
                  </p>
                )}
                </div>
                <p className="mt-2 text-sm leading-5 text-secondary">{h.card}</p>
                <div className="mt-3 flex flex-wrap content-start gap-1.5 text-xs">
                  {targets.length ? targets.map(id => {
                    const value = documentedAction(h, id);
                    return <span key={id} className="action-label" data-action={value}>{RECEPTORS[id]} · {ACTION_LABELS[value]}</span>;
                  }) : <span className="action-label" data-action="unknown">Direct receptor action · Unknown</span>}
                </div>
                <div className="mt-3 self-start border-t border-ink/[0.06] pt-2">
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

function Facet({ label, value, change, options }: {
  label: string;
  value: string;
  change: (value: string) => void;
  options: [string, string][];
}) {
  const selected = options.find(([id]) => id === value);
  return <label>{label}
    <span className="catalog-facet-value">
      <select value={value} onChange={event => change(event.target.value)}>
        <option value="all">Any</option>
        {options.map(([id, name]) => <option value={id} key={id}>{name}</option>)}
      </select>
      {selected && <span className="catalog-facet-selection" aria-hidden="true">{selected[1]}</span>}
    </span>
  </label>;
}

CatalogBrowser.states = controlStates(".catalog-controls button[aria-pressed]", "[data-catalog-empty]");
