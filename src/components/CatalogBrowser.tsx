"use client";

import { controlStates } from "@/lib/interaction-states";
import { useMemo, useRef, useSyncExternalStore, type FocusEvent } from "react";
import Link from "next/link";
import { FamilyEmblem } from "./FamilyEmblem";
import { TierPill } from "./TierPill";
import { HORMONES, EVIDENCE_TIERS } from "@/lib/hormones";
import { ACTION_LABELS, comparedReceptors, RECEPTORS, type ReceptorId } from "@/lib/receptor-actions";
import { documentedAction } from "@/lib/receptor-sources";
import { SearchIcon } from "./SearchPresentation";
import { catalogRank } from "@/lib/catalog-search";
import { FAMILIES } from "@/lib/families";

const PRESENT_TIERS = EVIDENCE_TIERS.filter((t) =>
  HORMONES.some((h) => (h.evidence ?? "Established") === t),
);

const FAMILY_MAP = Object.fromEntries(
  FAMILIES.map((f) => [f.slug, { name: f.name, accent: f.accent }]),
);

type Sort = "family" | "name" | "mw" | "halflife";
const SORT_LABEL: Record<Sort, string> = { family: "Family", name: "A–Z", mw: "MW", halflife: "t½" };
const daltons = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const empty = <span className="text-secondary"><span aria-hidden="true">—</span><span className="sr-only">Unknown</span></span>;
const FAMILY_ORDER = Object.fromEntries(FAMILIES.map((f, i) => [f.slug, i]));

const receptorOptions = comparedReceptors(HORMONES.map(h => h.receptorActions))
  .sort((a, b) => RECEPTORS[a].localeCompare(RECEPTORS[b]));
const catalogTargets = new Map(HORMONES.map(h => [h.slug, comparedReceptors([h.receptorActions])]));

const changed = "catalog-filters-changed";
const getSearch = () => window.location.search;
const serverSearch = () => "";

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(changed, notify);
  };
}

const facets: Record<string, readonly string[]> = {
  family: FAMILIES.map(f => f.slug),
  evidence: PRESENT_TIERS,
  receptor: receptorOptions,
  action: Object.keys(ACTION_LABELS),
  availability: ["documented", "missing"],
};

function update(values: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(values)) {
    if (!value || (key in facets && value === "all")) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(changed));
}

// The page scrolls smoothly, and each new focus cancels the scroll before it.
// Quick tabbing could stop the page short of the focused control, so jump.
// Native focus scrolling also treats the area under the pinned name as visible.
function revealFocus({ currentTarget: frame, target }: FocusEvent<HTMLDivElement>) {
  if (!target.matches(":focus-visible")) return;
  target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  const pinned = frame.querySelector("thead th:first-child");
  if (!pinned || target.closest("td:first-child, th:first-child")) return;
  const left = pinned.getBoundingClientRect().right + 6;
  const right = frame.getBoundingClientRect().left + frame.clientWidth - 6;
  const box = target.getBoundingClientRect();
  if (box.left < left) frame.scrollLeft += box.left - left;
  else if (box.right > right) frame.scrollLeft += box.right - right;
}

export default function CatalogBrowser() {
  const searchRef = useRef<HTMLInputElement>(null);
  const params = new URLSearchParams(useSyncExternalStore(subscribe, getSearch, serverSearch));
  const query = params.get("q") ?? "";
  const facet = (key: string) => {
    const value = params.get(key);
    return value && facets[key].includes(value) ? value : "all";
  };
  const family = facet("family");
  const evidence = facet("evidence");
  const receptor = facet("receptor");
  const action = facet("action");
  const availability = facet("availability");
  const selectedSort = params.get("sort");
  const sort = selectedSort && Object.hasOwn(SORT_LABEL, selectedSort)
    ? selectedSort : query.trim() ? "relevance" : "family";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ranks = new Map<string, number>();
    const filtered = HORMONES.filter((h) => {
      if (family !== "all" && h.family !== family) return false;
      if (evidence !== "all" && (h.evidence ?? "Established") !== evidence) return false;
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
      const rank = catalogRank(h, q);
      if (rank === undefined) return false;
      ranks.set(h.slug, rank);
      return true;
    });
    return filtered.sort((a, b) => {
      if (sort === "relevance") {
        const difference = ranks.get(a.slug)! - ranks.get(b.slug)!;
        if (difference) return difference;
      }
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
  }, [query, family, evidence, sort, receptor, action, availability]);

  const unknown = receptor === "all" ? results.filter(h => !catalogTargets.get(h.slug)?.length).length : 0;

  return (
    <div>
      {/* Controls */}
      <div className="catalog-controls flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="catalog-search"><SearchIcon className="size-5 shrink-0" /><input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => update({ q: e.target.value })}
            aria-label="Search the catalog"
            placeholder="Search names, aliases, codes, receptors, or sources"
            className="flex-1 rounded-xl border border-ink/15 bg-panel/40 px-4 py-2.5 text-[15px] text-ink outline-none placeholder:text-ink/35 focus:border-accent/60"
          /></div>
        </div>

        <div className="catalog-facets">
          <Facet label="Receptor" value={receptor} change={value => update({ receptor: value })} options={receptorOptions.map(id => [id, RECEPTORS[id]])} />
          <Facet label="Action" value={action} change={value => update({ action: value })} options={Object.entries(ACTION_LABELS)} />
          <Facet label="Receptor evidence" value={availability} change={value => update({ availability: value })} options={[["documented", "Source available"], ["missing", "Undocumented"]]} />
          <Facet label="Family" value={family} change={value => update({ family: value })} options={FAMILIES.map(f => [f.slug, f.name])} />
          <Facet label="Evidence tier" value={evidence} change={value => update({ evidence: value })} options={PRESENT_TIERS.map(t => [t, t])} />
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-2">
        <p role="status" className="text-sm text-secondary">{results.length} {results.length === 1 ? "molecule" : "molecules"}
          {unknown > 0 && ` · Direct receptor action · Unknown (${unknown})`}
        </p>
        {(query || [family, evidence, receptor, action, availability].some(v => v !== "all")) &&
          <button className="text-sm font-medium text-accent underline" onClick={() => {
            update({ q: "", family: "", evidence: "", receptor: "", action: "", availability: "", sort: "" });
            searchRef.current?.focus();
          }}>Clear filters</button>}
      </div>

      {/* Grid */}
      <h2 className="sr-only">Matching molecules</h2>
      <div onFocus={revealFocus} className="catalog-index relative mt-4">
          <table>
            <thead>
              <tr>
                {(["name", "evidence", "family", "halflife", "mw", "receptor"] as const).map((key) =>
                  key === "evidence" || key === "receptor" ? (
                    <th key={key} scope="col">{key === "evidence" ? "Evidence" : "Receptor"}</th>
                  ) : (
                    <th key={key} scope="col" aria-sort={sort === key ? "ascending" : undefined}>
                      <button type="button" aria-pressed={sort === key} onClick={() => update({ sort: key })} disabled={results.length < 2}>
                        <span className="sr-only">{key === "name" ? "Molecule " : key === "mw" ? "Molecular weight " : key === "halflife" ? "Half-life " : ""}</span>{SORT_LABEL[key]}
                      </button>
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {results.length === 0 && (
                <tr data-catalog-empty>
                  <td colSpan={6} className="p-10 text-center text-ink/50">
                    No molecules match. Try a broader search or clear the filters.
                  </td>
                </tr>
              )}
              {results.map((h) => {
                const fam = FAMILY_MAP[h.family];
                const targets = receptor === "all" ? catalogTargets.get(h.slug) ?? [] : [receptor as ReceptorId];
                const shown = targets.slice(0, 2);
                const extra = targets.length - shown.length;
                const tier = h.evidence ?? "Established";
                const receptorLine = shown.length
                  ? shown.map((id) => `${RECEPTORS[id]} · ${ACTION_LABELS[documentedAction(h, id)]}`).join(" · ")
                  : null;
                return (
                  <tr key={h.slug} className="catalog-card">
                    <td>
                      <Link href={`/hormones/${h.slug}`} title={h.abbr ? `${h.name} · ${h.abbr}` : h.name}>
                        {h.name}
                        {h.abbr ? <span className="numeral"> · {h.abbr}</span> : null}
                        <span className="sr-only"> {receptorLine}</span>
                      </Link>
                    </td>
                    <td>
                      <span className="inline-flex items-center gap-2">
                        <i className="evidence-ramp" data-tier={tier} title={tier} />
                        <TierPill tier={tier} familyAccent={fam?.accent} />
                      </span>
                    </td>
                    <td>
                      <span className="inline-flex items-center gap-2">
                        <FamilyEmblem slug={h.family} size={16} />
                        {fam?.name}
                      </span>
                    </td>
                    <td className="numeral">{h.halfLife ?? empty}</td>
                    <td className="numeral">{h.mw != null ? `${h.mwApprox ? "≈" : ""}${daltons.format(h.mw)}` : empty}</td>
                    <td>
                      {receptorLine ?? empty}
                      {extra > 0 && (
                        <details className="receptor-more">
                          <summary onFocus={event => {
                            const details = event.currentTarget.closest("details");
                            // Opening moves the summary to its own line. revealFocus runs next and keeps it in view.
                            if (details && event.currentTarget.matches(":focus-visible")) details.open = true;
                          }}>+{extra} more</summary>
                          <ul>
                            {targets.slice(2).map((id) => (
                              <li key={id}>{RECEPTORS[id]} · {ACTION_LABELS[documentedAction(h, id)]}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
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

CatalogBrowser.states = controlStates(".catalog-index th button[aria-pressed]", "[data-catalog-empty]");
