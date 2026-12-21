"use client";

import { Kicker } from "@/components/Kicker";
import { controlStates } from "@/lib/interaction-states";
import { MECHANISM_SOURCES } from "@/lib/mechanism-sources";
import { comparisonTargets, RECEPTOR_AFFINITIES } from "@/lib/receptor-affinities";
import { documentedAction, sourceForAction } from "@/lib/receptor-sources";
import { ACTION_LABELS, comparedReceptors, RECEPTORS } from "@/lib/receptor-actions";
import { CompareTable } from "./CompareTable";
import Link from "next/link";
import { track } from "@vercel/analytics";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ShareableToolControls } from "@/components/ShareableToolControls";
import { HORMONES, getHormone, type Hormone } from "@/lib/hormones";
// Lineage presets, derived from the data: every endogenous hormone that has at
// least one engineered analog, shown native-first so the contrast reads left→right.
const LINEAGES = HORMONES.filter((h) => h.type !== "analog" && h.type !== "research")
  .map((parent) => {
    const analogs = HORMONES.filter((h) => h.parent === parent.slug);
    return { parent, slugs: [parent.slug, ...analogs.map((a) => a.slug)] };
  })
  .filter((l) => l.slugs.length > 1)
  .sort((a, b) => b.slugs.length - a.slugs.length);

const MAX = 8;

const SelectedGuide = createContext<string | undefined>(undefined);

export function OtherComparison({ href, children }: { href: string; children: ReactNode }) {
  return useContext(SelectedGuide) === href ? null : <li>{children}</li>;
}

export default function AnalogComparer({ initialSlugs, pairGuides, children }: { children: ReactNode; initialSlugs?: string[]; pairGuides: [string, string][] }) {
  const validInitial = Array.from(new Set(initialSlugs ?? [])).filter((s) => getHormone(s)).slice(0, MAX);
  const [slugs, setSlugs] = useState<string[]>(
    validInitial.length > 0 ? validInitial : ["semaglutide", "tirzepatide"],
  );

  const selected = slugs.map((s) => getHormone(s)).filter(Boolean) as Hormone[];

  const pairGuide = selected.length === 2
    ? pairGuides.find(([a, b]) => slugs.includes(a) && slugs.includes(b))
    : undefined;

  const guideHref = pairGuide && `/compare/${[...pairGuide].sort().join("-vs-")}`;

  const addable = useMemo(
    () =>
      HORMONES.filter((h) => !slugs.includes(h.slug)).sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    [slugs],
  );

  useEffect(() => {
    const url = new URL(window.location.href);
    if (slugs.length) url.searchParams.set("ids", slugs.join(","));
    else url.searchParams.delete("ids");
    window.history.replaceState(window.history.state, "", url);
  }, [slugs]);

  function select(next: string[]) {
    if (next.join(",") === slugs.join(",")) return;
    setSlugs(next);
    if (next.length >= 2) track("analog_comparison_changed");
  }

  const add = (slug: string) => {
    if (slug && slugs.length < MAX && !slugs.includes(slug)) select([...slugs, slug]);
  };
  const remove = (slug: string) => select(slugs.filter((s) => s !== slug));

  return (
    <SelectedGuide value={guideHref}>
    <div className="mt-5 space-y-8">
      {selected.length === 2 && (
        <section aria-label="Selected pair" className="reference-card bg-panel/40 p-4 sm:p-5">
          <Kicker>Selected pair</Kicker>
          <h2 className="font-display text-xl font-semibold">{selected[0].name} and {selected[1].name}</h2>
          <dl className="my-3 grid gap-3 text-sm sm:grid-cols-2">
            {selected.map(h => <div key={h.slug}>
              <dt className="font-medium">{h.name} half-life</dt>
              <dd className="text-secondary">{h.halfLife ?? h.pkNote ?? "Unknown"}</dd>
            </div>)}
          </dl>
          {guideHref && <Link href={guideHref}
            className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline sm:min-h-0"
            onClick={() => track("comparison_guide_opened")}>
            Read the evidence for this pair
          </Link>}
        </section>
      )}
      <div className="comparison-controls">
      <details className="lineage-presets">
        <summary>Choose a lineage</summary>
        <div className="flex flex-wrap gap-2">
          {LINEAGES.map((l) => (
            <button
              key={l.parent.slug}
              type="button"
              onClick={() => select(l.slugs.slice(0, MAX))}
              className="rounded-full border border-ink/12 bg-panel/40 px-3 py-1.5 text-xs text-ink/65 transition-colors hover:border-accent/50 hover:text-ink"
            >
              {l.parent.abbr ?? l.parent.name}
              <span className="ml-1.5 text-ink/35">+{l.slugs.length - 1}</span>
            </button>
          ))}
        </div>
      </details>

      {/* Add / picker */}
      <div className="flex flex-wrap items-center gap-3">
        <span id="selection-count" role="status" className="text-xs text-muted">
          {selected.length} of {MAX} selected
        </span>{" "}
        <label className="grid w-full min-w-0 gap-1 text-sm text-secondary sm:flex sm:w-auto sm:items-center sm:gap-2">
          Add molecule{" "}
          <select data-compare-picker aria-describedby="selection-count"
            value=""
            onChange={(e) => add(e.target.value)}
            disabled={slugs.length >= MAX}
            className="w-full min-w-0 rounded-xl border border-ink/15 bg-panel/40 px-3 py-2 text-sm text-ink outline-none focus:border-accent/60 disabled:opacity-40 sm:w-auto"
          >
            <option value="" disabled>
              {slugs.length >= MAX ? `Max ${MAX} reached` : "Choose…"}
            </option>
            {addable.map((h) => (
              <option key={h.slug} value={h.slug}>
                {h.name}
                {h.abbr ? ` (${h.abbr})` : ""}
              </option>
            ))}
          </select>
        </label>

      </div>

      </div>


      {/* Comparison table */}
      {selected.length < 2 ? (
        <div data-compare-empty className="rounded-2xl border border-ink/10 bg-panel/30 p-10 text-center text-ink/50">
          {selected.length === 1
            ? `${selected[0].abbr ?? selected[0].name} selected. Add a second molecule to compare.`
            : "Pick a lineage above, or add two molecules to compare."}
        </div>
      ) : (
        <CompareTable hormones={selected} onRemove={remove} />
      )}

      <ShareableToolControls
        dataText={[
          ...selected.map(h => `${h.name}\t${h.receptor}\t${h.evidence ?? "Established"}\t${h.halfLife ?? ""}`),
          "",
          ["Direct receptor actions", ...selected.map(h => h.name)].join("\t"),
          ...comparisonTargets(selected).map(id =>
            [RECEPTORS[id], ...selected.map(h => ACTION_LABELS[documentedAction(h, id)])].join("\t")),
          ["Receptor affinity", ...selected.map(h => h.name)].join("\t"),
          ...comparisonTargets(selected).map(id => [RECEPTORS[id], ...selected.map(h => {
            const binding = RECEPTOR_AFFINITIES[h.slug]?.[id];
            return binding ? [binding.value, binding.assay, binding.url].join(" · ") : "Unknown";
          })].join("\t")),
          ...selected.flatMap(h => comparedReceptors([h.receptorActions]).flatMap(id => {
            const source = sourceForAction(h, id);
            return source ? [[h.name, RECEPTORS[id], ACTION_LABELS[documentedAction(h, id)], source.url].join("\t")] : [];
          })),
          ...selected.flatMap(h => {
            const context = MECHANISM_SOURCES[h.slug];
            return context ? [[h.name, "Mechanism evidence", context.finding, context.url].join("\t")] : [];
          }),
          "Unknown = no documented direction for this pairing in the catalog.",
        ].join("\n")}
      />
      <p className="text-xs leading-5 text-ink/40">
        Half-life bars are on a logarithmic scale across the molecules shown, so a
        minutes-long native peptide and a once-weekly analog stay legible together.
        Reference values for the native or representative form.
      </p>
    </div>
    {children}
    </SelectedGuide>
  );
}

AnalogComparer.states = controlStates("[data-compare-picker]", "[data-compare-empty]");
