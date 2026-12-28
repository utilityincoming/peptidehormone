"use client";

import { searchText } from "@/lib/search-text";
import { controlStates } from "@/lib/interaction-states";
import { useMemo, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { InsightCard } from "@/components/InsightCard";
import { SearchIcon } from "@/components/SearchPresentation";
import { INDEX_ESSAYS as INSIGHTS, featuredInsights, type Insight } from "@/lib/insights";
import { FAMILIES, getFamily } from "@/lib/families";

const RECENT = INSIGHTS.slice(0,4);
const recentSlugs = new Set(RECENT.map((post) => post.slug));
const FEATURED = featuredInsights().filter((post) => INSIGHTS.includes(post) && !recentSlugs.has(post.slug));
const FEATURED_SLUGS = new Set(FEATURED.map((i) => i.slug));

// Only the families that actually carry a deep-dive, in canonical FAMILIES order,
// so the filter never offers an empty bucket.
const PRESENT_FAMILIES = FAMILIES.filter((f) =>
  INSIGHTS.some((i) => i.family === f.slug),
);

// Unfiltered view lists the featured picks in their own band; the archive grid
// holds everything else so nothing is shown twice.
const ARCHIVE = INSIGHTS.filter((i) => !recentSlugs.has(i.slug) && !FEATURED_SLUGS.has(i.slug));

const FILTERS_CHANGED = "insights-filters-changed";

function subscribeToFilters(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(FILTERS_CHANGED, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(FILTERS_CHANGED, onChange);
  };
}

function getFilterSnapshot() {
  return window.location.search;
}

type Subjects = Record<string, string>;

export default function InsightsBrowser({ subjects, terms, children }: { subjects: Subjects; terms: Subjects; children: React.ReactNode }) {
  const routeParams = useSearchParams();
  // Read browser edits synchronously so fast typing does not wait for a router transition.
  const search = useSyncExternalStore(subscribeToFilters, getFilterSnapshot, () => routeParams.toString());
  const params = new URLSearchParams(search);
  const requestedFamily = params.get("family");
  const family = PRESENT_FAMILIES.find((item) => item.slug === requestedFamily)?.slug ?? "all";
  const query = params.get("q") ?? "";

  const q = query.trim().toLowerCase();
  const hasFilter = family !== "all" || q !== "";

  const filtered = useMemo(() => {
    return INSIGHTS.filter((i) => {
      if (family !== "all" && i.family !== family) return false;
      if (!q) return true;
      const text = searchText(`${i.title} ${i.summary} ${i.dek} ${subjects[i.slug]} ${terms[i.slug]}`);
      return searchText(q).split(/\s+/).every(token => text.includes(token));
    });
  }, [family, q, subjects, terms]);

  return (
    <div>
      <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,auto)]">
        <div className="flex items-center gap-3 rounded-lg border border-ink/20 bg-surface px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15">
          <SearchIcon className="size-5 shrink-0 text-accent" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilters({ q: event.target.value })}
            placeholder="Search Insights"
            aria-label="Search deep-dives"
            className="search-field-input min-w-0 flex-1 bg-transparent py-2.5 text-base text-ink placeholder:text-muted"
          />
        </div>
        <select
          value={family}
          onChange={(event) => updateFilters({ family: event.target.value === "all" ? "" : event.target.value })}
          disabled={PRESENT_FAMILIES.length === 0}
          aria-label="Filter by signaling family"
          className="w-full min-w-0 rounded-lg border border-ink/20 bg-surface px-3 py-2.5 text-base text-ink"
        >
          <option value="all">All signaling families</option>
          {PRESENT_FAMILIES.map((item) => (
            <option key={item.slug} value={item.slug}>{item.name}</option>
          ))}
        </select>
      </div>

      {hasFilter ? (
        <>
          <p className="mt-5 wrap-break-word text-sm text-ink/45" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "deep-dive" : "deep-dives"}
            {family !== "all" && ` in ${getFamily(family)?.name}`}
            {q && ` matching “${query}”`}
          </p>
          {filtered.length === 0 ? (
            <EmptyState onClear={() => updateFilters({ q: "", family: "" })} />
          ) : (
            <ArchiveGrid subjects={subjects} items={filtered} className="mt-4" />
          )}
        </>
      ) : (
        <>
          {children}
          <section className="mt-6">
            <SectionLabel>Recently added</SectionLabel>
            <ul className="insight-grid mt-3">
              {RECENT.map((item) => (
                <li key={item.slug}>
                  <InsightCard post={item} subject={subjects[item.slug]} />
                </li>
              ))}
            </ul>
          </section>
          {FEATURED.length > 0 && (
            <section className="mt-10">
              <SectionLabel>Featured — start here</SectionLabel>
              <div className="insight-grid mt-3">
                {FEATURED.map((post) => (
                  <InsightCard key={post.slug} post={post} subject={subjects[post.slug]} />
                ))}
              </div>
            </section>
          )}

          <section className="mt-14">
            <SectionLabel>More deep-dives <span className="tabular-nums">· {ARCHIVE.length}</span></SectionLabel>
            <ArchiveGrid subjects={subjects} items={ARCHIVE} className="mt-4" />
          </section>
        </>
      )}
    </div>
  );
}

function updateFilters(filters: Partial<Record<"q" | "family", string>>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(filters)) {
    if (value === "") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }

  // Keep the filtered URL for Back from an article without adding a step per keystroke.
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(FILTERS_CHANGED));
}

/* ── Cards ─────────────────────────────────────────────────────────────── */

function ArchiveGrid({ items, subjects, className = "" }: { items: Insight[]; subjects: Subjects; className?: string }) {
  return (
    <div
      className={`insight-grid ${className}`}
    >
      {items.map((post) => (
        <InsightCard key={post.slug} post={post} subject={subjects[post.slug]} />
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink/40">
      {children}
    </h2>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div data-insights-empty className="mt-6 reference-card bg-panel/30 p-10 text-center text-ink/55">
      No essays match. Try a molecule name such as secretin, or change the family.{" "}
      <button type="button" onClick={onClear} className="font-medium text-accent hover:underline">
        Clear filters
      </button>
    </div>
  );
}

InsightsBrowser.states = controlStates('select[aria-label="Filter by signaling family"]', "[data-insights-empty]");
