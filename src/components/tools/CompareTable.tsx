"use client";

import { Kicker } from "@/components/Kicker";
import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";
import { HalfLifeOverlay } from "./HalfLifeOverlay";
import { regulatoryFor, regulatoryMeta } from "@/lib/regulatory";
import { regulatoryClasses } from "@/components/evidence";
import { MolecularComparison } from "../MolecularComparison";
import { ComparisonScroll } from "../ComparisonScroll";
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

function logBar(min: number, lo: number, hi: number): number {
  if (hi <= lo) return 1;
  const f = (Math.log10(min) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo));
  return 0.06 + 0.94 * Math.max(0, Math.min(1, f));
}

export function CompareTable({ hormones, onRemove }: { hormones: Hormone[]; onRemove?: (slug: string) => void }) {
  const [diffOnly, setDiffOnly] = useState(false);
  const hlValues = hormones.map((h) => h.halfLifeMin).filter((v): v is number => v != null);
  const hlLo = hlValues.length ? Math.min(...hlValues) : 1;
  const hlHi = hlValues.length ? Math.max(...hlValues) : 1;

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
    { label: "Receptor / target", value: h => h.receptor, render: (h) => <span className="text-sm leading-6 text-ink/75">{h.receptor}</span> },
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
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${logBar(h.halfLifeMin, hlLo, hlHi) * 100}%` }}
              />
            </div>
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

  return (
    <>
    <div className="grid grid-cols-2 gap-2 sm:gap-4">
      {hormones.map(h => {
        const row = regulatoryFor(h.slug);
        const status = row && regulatoryMeta(row.status);
        return <section className="reference-card min-w-0 p-3 sm:p-5" key={h.slug}>
          <Kicker>Molecule profile</Kicker>
          <h2 className="font-display text-lg font-semibold"><Link href={`/hormones/${h.slug}`} className="tap hover:underline">{h.name}</Link></h2>
          <Link href={`/families/${h.family}`} className="inline-flex min-h-11 items-center text-xs text-secondary underline sm:min-h-0">{FAMILY_MAP[h.family]?.name}</Link>
          <div className="my-3 flex flex-wrap gap-2 text-xs">
            <span className={`rounded-lg border px-2 py-1 ${compoundTierClasses(h.evidence ?? "Established")}`}>{h.evidence ?? "Established"}</span>
            <span className={`rounded-lg border px-2 py-1 ${status ? regulatoryClasses(status.hue) : ""}`}>{status?.label ?? "Unknown"}</span>
          </div>
          <Link className="inline-flex min-h-11 items-center text-sm text-accent underline sm:min-h-0" href={`/tools?molecule=${h.slug}#half-life`}>Model half-life</Link>
        </section>;
      })}
    </div>
    {hormones.length === 2 && <HalfLifeOverlay hormones={hormones} n="01" />}
    <label className="my-4 flex min-h-11 cursor-pointer items-center gap-3 font-medium">
      <input data-compare-differences disabled={hormones.length < 2} type="checkbox" className="h-5 w-5 accent-[var(--accent)]" checked={diffOnly} onChange={e => setDiffOnly(e.target.checked)} /> Show differing rows only
    </label>
    {!hormones.length && <p data-compare-empty>Choose a molecule to inspect its comparison fields.</p>}
    <MolecularComparison hormones={hormones} diffOnly={diffOnly} n={hormones.length === 2 ? "02" : "01"} />
    <ComparisonScroll label="Molecule comparison fields" className="mt-4 overflow-x-auto reference-card">
      <table className="pair-fields w-full border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th data-corner className="sticky left-0 z-10 w-32 bg-surface p-4 align-bottom" />
            {hormones.map((h) => (
              <th key={h.slug} className="min-w-[200px] border-l border-ink/[0.06] bg-surface p-4 align-bottom">
                <Link href={`/hormones/${h.slug}`} className="tap group block">
                  <div className="font-display text-base font-semibold leading-snug text-ink group-hover:text-accent">
                    {h.name}
                  </div>
                  {h.abbr && <div className="font-mono text-xs text-ink/40">{h.abbr}</div>}
                </Link>
                {onRemove && <button className="mt-1 inline-flex min-h-11 items-center text-xs text-secondary underline sm:mt-2 sm:min-h-0" onClick={() => onRemove(h.slug)} aria-label={`Remove ${h.name}`}>Remove</button>}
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
