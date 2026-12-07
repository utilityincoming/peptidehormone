"use client";

import { controlStates } from "@/lib/interaction-states";
import { MECHANISM_SOURCES } from "@/lib/mechanism-sources";
import { comparisonTargets, RECEPTOR_AFFINITIES } from "@/lib/receptor-affinities";
import { documentedAction, sourceForAction } from "@/lib/receptor-sources";
import { ACTION_LABELS, comparedReceptors, RECEPTORS } from "@/lib/receptor-actions";
import { CompareTable } from "./CompareTable";
import { track } from "@vercel/analytics";

import { useEffect, useMemo, useState } from "react";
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

export default function AnalogComparer({ initialSlugs }: { initialSlugs?: string[] }) {
  const validInitial = Array.from(new Set(initialSlugs ?? [])).filter((s) => getHormone(s)).slice(0, MAX);
  const defaultLineage = LINEAGES[0]?.slugs.slice(0, 4) ?? [];
  const [slugs, setSlugs] = useState<string[]>(
    validInitial.length > 0 ? validInitial : defaultLineage,
  );

  const selected = slugs.map((s) => getHormone(s)).filter(Boolean) as Hormone[];

  const addable = useMemo(
    () =>
      HORMONES.filter((h) => !slugs.includes(h.slug)).sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    [slugs],
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (slugs.length) params.set("ids", slugs.join(","));
    window.history.replaceState(null, "", `?${params.toString()}`);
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
    <div className="space-y-8">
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
        <label className="grid w-full min-w-0 gap-1 text-sm text-secondary sm:flex sm:w-auto sm:items-center sm:gap-2">
          Add molecule
          <select data-compare-picker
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
        <span className="text-xs text-muted">
          {selected.length} of {MAX} selected
        </span>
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
        Reference values for the native or representative form — educational only,
        not medical or dosing advice.
      </p>
    </div>
  );
}

AnalogComparer.states = controlStates("[data-compare-picker]", "[data-compare-empty]");
