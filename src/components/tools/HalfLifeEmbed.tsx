"use client";

import { controlStates } from "@/lib/interaction-states";
import { useMemo, useState } from "react";
import type { HalfLifeWidgetMolecule } from "@/lib/half-life-widget";

const TOOL = "https://peptidehormone.com/tools/half-life";
const SCALE_MIN = 1;
const SCALE_MAX = 7 * 1440;

function barWidth(minutes: number | null) {
  if (minutes == null || minutes <= 0) return 0;
  const clamped = Math.min(Math.max(minutes, SCALE_MIN), SCALE_MAX);
  const span = Math.log10(SCALE_MAX) - Math.log10(SCALE_MIN);
  return Math.max(4, ((Math.log10(clamped) - Math.log10(SCALE_MIN)) / span) * 100);
}

export function HalfLifeEmbed({
  molecules,
  defaultA = "semaglutide",
  defaultB = "tirzepatide",
}: {
  molecules: HalfLifeWidgetMolecule[];
  defaultA?: string;
  defaultB?: string;
}) {
  const bySlug = useMemo(
    () => Object.fromEntries(molecules.map((molecule) => [molecule.slug, molecule])),
    [molecules],
  );
  const [slugA, setSlugA] = useState(bySlug[defaultA] ? defaultA : molecules[0]?.slug);
  const [slugB, setSlugB] = useState(bySlug[defaultB] ? defaultB : molecules[1]?.slug);
  const a = bySlug[slugA];
  const b = bySlug[slugB];
  const empty = molecules.length < 2 || !a || !b;

  return (
    <section
      data-half-life-embed
      data-half-life-embed-empty={empty || undefined}
      className="mx-auto max-w-xl border border-ink/15 bg-surface p-4 text-ink"
      aria-labelledby="hl-embed-title"
    >
      <h1 id="hl-embed-title" className="font-display text-xl font-semibold">Half-life comparison</h1>
      <p className="mt-2 text-sm leading-6 text-secondary">
        Catalog durations for two molecules. Bars use one log scale from one minute to seven days. Missing values stay missing.
      </p>
      {empty ? (
        <p className="mt-4 text-sm leading-6 text-secondary">Two catalog records are needed to compare half-lives.</p>
      ) : (
      <>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          First molecule
          <select
            className="mt-1 w-full border border-ink/20 bg-surface px-2 py-2"
            value={slugA}
            disabled={empty}
            onChange={(event) => setSlugA(event.target.value)}
          >
            {molecules.map((molecule) => (
              <option key={molecule.slug} value={molecule.slug}>{molecule.name}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Second molecule
          <select
            className="mt-1 w-full border border-ink/20 bg-surface px-2 py-2"
            value={slugB}
            disabled={empty}
            onChange={(event) => setSlugB(event.target.value)}
          >
            {molecules.map((molecule) => (
              <option key={molecule.slug} value={molecule.slug}>{molecule.name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 grid gap-3" aria-live="polite">
        {[a, b].map((molecule, index) => {
          const href = `${TOOL}?molecule=${encodeURIComponent(molecule.slug)}`;
          if (molecule.minutes == null) {
            return (
              <p key={molecule.slug} className="text-sm leading-6">
                <strong>{molecule.name}</strong> · {molecule.evidence}
                <br />
                Half-life unavailable · <a className="text-accent underline" href={href}>Open {molecule.name} in the half-life tool</a>
              </p>
            );
          }
          return (
            <div key={molecule.slug}>
              <div className="flex justify-between gap-3 text-sm">
                <span>
                  <a className="text-accent underline" href={href}>{molecule.name}</a> · {molecule.evidence}
                </span>
                <span>{molecule.halfLife}</span>
              </div>
              <div
                className="mt-1 h-3 bg-panel"
                role="img"
                aria-label={`${molecule.name} catalog half-life ${molecule.halfLife}`}
              >
                <div
                  className={index ? "h-full bg-accent-blue" : "h-full bg-accent"}
                  style={{ width: `${barWidth(molecule.minutes).toFixed(1)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm leading-6 text-secondary">{a.note} {b.note}</p>
      <p className="mt-3 text-sm leading-6 text-secondary">
        Source: <a className="text-accent underline" href={TOOL}>Peptide Hormone half-life tool</a>.
        Open the full tool for species, route, citations and the washout model.
      </p>
      </>
      )}
    </section>
  );
}

HalfLifeEmbed.states = controlStates("[data-half-life-embed] select", "[data-half-life-embed-empty]");
