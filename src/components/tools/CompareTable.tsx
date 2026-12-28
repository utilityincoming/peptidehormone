"use client";

import { figureRegistry } from "@/lib/figure-registry";
import { Kicker } from "@/components/Kicker";
import { controlStates } from "@/lib/interaction-states";
import { useSyncExternalStore } from "react";
import { HalfLifeOverlay } from "./HalfLifeOverlay";
import { regulatoryFor, regulatoryMeta } from "@/lib/regulatory";
import { regulatoryClasses } from "@/components/evidence";
import { MolecularComparison } from "../MolecularComparison";
import { ComparisonInstructions, ComparisonScroll } from "../ComparisonScroll";
import Link from "next/link";
import type { ReactNode } from "react";
import { getHormone, halfLifeForLink, type Hormone } from "@/lib/hormones";
import { FAMILIES } from "@/lib/families";
import { compoundTierClasses } from "@/components/evidence";
import { aliasesFor } from "@/lib/aliases";

const FAMILY_MAP = Object.fromEntries(
  FAMILIES.map((f) => [f.slug, { name: f.name, accent: f.accent }]),
);

function typeLabel(t?: Hormone["type"]): string {
  return t === "analog" ? "Analog" : t === "research" ? "Research" : "Endogenous";
}

function LogBar({ minutes, low, high }: { minutes: number; low: number; high: number }) {
  const ticks = Array.from({ length: high - low + 1 }, (_, i) => low + i);
  const percent = 100 * (Math.log10(minutes) - low) / (high - low);
  return <div className="log-axis mt-2 font-mono text-xs">
    <div>Log scale (min)</div>
    <div className="mt-1 h-1.5 bg-ink/10">
      <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
    </div>
    <div className="relative h-7" data-ticks={ticks.length}>
      {ticks.map(power => <span key={power} className="absolute top-0 w-0 whitespace-nowrap pt-2" style={{ left: `${100 * (power - low) / (high - low)}%` }}>
        <i aria-hidden className="absolute left-0 top-0 h-1 border-l border-current" />
        <span className={`block w-max ${power === low ? "" : power === high ? "-translate-x-full" : "-translate-x-1/2"}`}>10<sup>{power}</sup></span>
      </span>)}
    </div>
  </div>;
}

// Keep article HTML static. Restore the optional view after hydration and on Back.
const diffChanged = "comparison-differences-changed";
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(diffChanged, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(diffChanged, notify);
  };
}

function setDiffOnly(enabled: boolean) {
  const url = new URL(window.location.href);
  if (enabled) url.searchParams.set("diff", "1");
  else url.searchParams.delete("diff");
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(diffChanged));
}

export function CompareTable({ hormones, toolbar }: { hormones: Hormone[]; toolbar?: ReactNode }) {
  const nextFigure = figureRegistry();
  const diffOnly = useSyncExternalStore(subscribe,
    () => new URLSearchParams(window.location.search).get("diff") === "1", () => false);
  const hlValues = hormones.map((h) => h.halfLifeMin).filter((v): v is number => v != null);
  const hlLo = hlValues.length ? Math.min(...hlValues) : 1;
  const hlHi = hlValues.length ? Math.max(...hlValues) : 1;

  const low = Math.ceil(Math.log10(hlLo)) - 1;
  const high = Math.max(low + 1, Math.ceil(Math.log10(hlHi)));

  const rows: { label: string; value: (h: Hormone) => unknown; render: (h: Hormone) => ReactNode }[] = [
    {
      label: "Also known as", value: h => aliasesFor(h.slug).join(", "),
      render: (h) => {
        const aliases = aliasesFor(h.slug);
        return aliases.length ? (
          <span className="text-sm leading-6 text-ink/75">{aliases.join(", ")}</span>
        ) : (
          <span className="text-sm text-ink/30">—</span>
        );
      },
    },
    {
      label: "Type", value: h => typeLabel(h.type),
      render: (h) => (
        <span className="rounded-full border border-ink/15 bg-panel/50 px-2.5 py-0.5 text-xs font-medium text-ink/70">
          {typeLabel(h.type)}
        </span>
      ),
    },
    {
      label: "Evidence", value: h => h.evidence ?? "Established",
      render: (h) => (
        <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${compoundTierClasses(h.evidence ?? "Established")}`}>
          {h.evidence ?? "Established"}
        </span>
      ),
    },
    {
      label: "Family", value: h => h.family,
      render: (h) => (
        <Link href={`/families/${h.family}`} className={`tap text-sm hover:underline ${FAMILY_MAP[h.family]?.accent ?? "text-accent"}`}>
          {FAMILY_MAP[h.family]?.name ?? h.family}
        </Link>
      ),
    },
    { label: "Class", value: h => h.class, render: (h) => <span className="text-sm leading-6 text-ink/75">{h.class}</span> },
    {
      label: "Molecular weight", value: h => [h.mw,h.mwApprox].join("/"),
      render: (h) =>
        h.mw ? (
          <span className="font-mono text-sm text-ink/80">
            {h.mwApprox ? "≈" : "~"}
            {h.mw.toLocaleString()} Da
          </span>
        ) : (
          <span className="text-sm text-ink/30">—</span>
        ),
    },
    {
      label: "Half-life", value: h => [h.halfLife,h.halfLifeMin].join("/"),
      render: (h) =>
        h.halfLifeMin != null ? (
          <div>
            <div className="font-mono text-sm text-ink/85">{h.halfLife}</div>
            <LogBar minutes={h.halfLifeMin} low={low} high={high} />
            {(() => {
              const { value, unit } = halfLifeForLink(h.halfLifeMin);
              return (
                <Link
                  href={`/tools?molecule=${h.slug}&t12=${value}&unit=${unit}#half-life`}
                  className="tap mt-2 inline-flex items-center gap-1 text-xs text-accent transition-transform hover:translate-x-0.5"
                >
                  Model dosing <span aria-hidden>→</span>
                </Link>
              );
            })()}
          </div>
        ) : (
          <span className="text-sm text-ink/30">{h.halfLife ?? h.pkNote ?? "—"}</span>
        ),
    },
    {
      label: "Related molecule", value: h => h.parent ?? typeLabel(h.type === "analog" ? "research" : h.type),
      render: (h) => {
        const parent = h.parent ? getHormone(h.parent) : undefined;
        return parent ? (
          <Link href={`/hormones/${parent.slug}`} className="tap text-sm text-accent hover:underline">
            {parent.name}
          </Link>
        ) : (
          <span className="text-sm text-ink/40">{!h.type || h.type === "endogenous" ? "Native hormone" : "No related profile assigned"}</span>
        );
      },
    },
  ];

  const filter = (
    <label className={`flex min-h-11 cursor-pointer items-center gap-3 font-medium${toolbar ? "" : " my-4"}`}>
      <input data-compare-differences disabled={hormones.length < 2} type="checkbox" className="h-5 w-5 accent-[var(--accent)]" checked={diffOnly} onChange={e => setDiffOnly(e.target.checked)} /> Show differing rows only
    </label>
  );

  return (
    <>
    {toolbar && (
      <div className="comparison-toolbar">
        {filter}
        {toolbar}
        <nav aria-label="Comparison sections">
          <a href="#comparison-profiles">Profiles</a>
          {hormones.length === 2 && <a href="#half-life-model">Half-life</a>}
          <a href="#molecular-comparison">Receptors &amp; sequence</a>
          <a href="#comparison-fields">Properties</a>
        </nav>
      </div>
    )}
    <div id={toolbar ? "comparison-profiles" : undefined} className="grid grid-cols-2 gap-2 sm:gap-4">
      {hormones.map(h => {
        const row = regulatoryFor(h.slug);
        const status = row && regulatoryMeta(row.status);
        return <section className="reference-card min-w-0 p-3 sm:p-5" key={h.slug}>
          <Kicker>Molecule profile</Kicker>
          <h2 className="font-display text-lg font-semibold"><Link href={`/hormones/${h.slug}`} className="tap hover:underline">{h.name}</Link></h2>
          <Link href={`/families/${h.family}`} className="inline-flex min-h-11 items-center text-xs text-secondary underline sm:min-h-0">{FAMILY_MAP[h.family]?.name}</Link>
          <div className="my-3 flex flex-wrap gap-2 text-xs">
            <span className={`rounded-lg border px-2 py-1 ${compoundTierClasses(h.evidence ?? "Established")}`}>{h.evidence ?? "Established"}</span>{" "}
            <span className={`rounded-lg border px-2 py-1 ${status ? regulatoryClasses(status.hue) : ""}`}>{status?.label ?? "Unknown"}</span>
          </div>
          <Link className="inline-flex min-h-11 items-center text-sm text-accent underline sm:min-h-0" href={`/tools?molecule=${h.slug}#half-life`}>Model half-life</Link>
        </section>;
      })}
    </div>
    {hormones.length === 2 && <HalfLifeOverlay hormones={hormones} n={nextFigure()} />}
    {!toolbar && filter}
    {!hormones.length && <p data-compare-empty>Choose a molecule to inspect its comparison fields.</p>}
    <ComparisonInstructions />
    <MolecularComparison hormones={hormones} diffOnly={diffOnly} n={nextFigure()} />
    <ComparisonScroll id={toolbar ? "comparison-fields" : undefined} label="Molecule comparison fields" className="mt-4 overflow-x-auto reference-card">
      <table className="pair-fields w-full border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th scope="col" data-corner className="sticky left-0 z-10 w-32 bg-surface p-4 align-bottom"><span className="sr-only">Molecule</span></th>
            {hormones.map((h) => (
              <th scope="col" key={h.slug} className="min-w-[200px] border-l border-ink/[0.06] bg-surface p-4 align-bottom">
                <Link href={`/hormones/${h.slug}`} className="tap group block">
                  <div className="font-display text-base font-semibold leading-snug text-ink group-hover:text-accent">
                    {h.name}
                  </div>
                  {h.abbr && <div className="font-mono text-xs text-ink/40">{h.abbr}</div>}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.filter(row => !diffOnly || new Set(hormones.map(row.value)).size > 1).map((row) => (
            <tr key={row.label} className="border-t border-ink/[0.06]">
              <th scope="row" className="sticky left-0 z-10 bg-surface p-4 align-top text-xs font-medium uppercase tracking-wide text-muted">
                {row.label}
              </th>
              {hormones.map((h) => (
                <td key={h.slug} data-label={h.abbr ?? h.name} className="border-l border-ink/[0.06] p-4 align-top">
                  {row.render(h)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ComparisonScroll>
    </>
  );
}

CompareTable.states = controlStates("[data-compare-differences]", "[data-compare-empty]");
