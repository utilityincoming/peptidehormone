"use client";

import { Inline } from "./Inline";
import { controlStates } from "@/lib/interaction-states";
import { useMemo, useState } from "react";
import Link from "next/link";
import { TierPill } from "./TierPill";
import { compoundHue } from "@/lib/evidence/compound";

export interface GlanceRow {
  slug: string;
  name: string;
  abbr?: string;
  receptor: string;
  evidence: string;
  evidenceClass: string;
  mw?: number;
  mwApprox?: boolean;
  halfLife?: string;
  halfLifeMin?: number;
}

type Key = "name" | "mw" | "halflife" | "evidence";

export function GlanceTable({ rows }: { rows: GlanceRow[] }) {
  const [sort, setSort] = useState<Key>("name");
  const ordered = useMemo(() => {
    return [...rows].sort((a, b) => {
      if (sort === "mw") return (a.mw ?? Infinity) - (b.mw ?? Infinity);
      if (sort === "halflife") return (a.halfLifeMin ?? Infinity) - (b.halfLifeMin ?? Infinity);
      if (sort === "evidence") return a.evidence.localeCompare(b.evidence);
      return a.name.localeCompare(b.name);
    });
  }, [rows, sort]);

  return (
    <div data-glance-table className="overflow-x-auto reference-card">
      <table className="glance-table w-full border-collapse text-left text-sm [&_:is(td,th)]:px-3">
        <thead>
          <tr className="bg-panel text-xs uppercase tracking-wide text-muted">
            <Th disabled={rows.length < 2} onClick={() => setSort("name")} active={sort === "name"}>Molecule</Th>
            <th scope="col" data-cell="receptor" className="p-4 font-medium">Receptor</th>
            <Th disabled={rows.length < 2} onClick={() => setSort("evidence")} active={sort === "evidence"}>Evidence</Th>
            <Th align="right" disabled={rows.length < 2} onClick={() => setSort("mw")} active={sort === "mw"}>MW</Th>
            <Th disabled={rows.length < 2} onClick={() => setSort("halflife")} active={sort === "halflife"}>Half-life</Th>
          </tr>
        </thead>
        <tbody>
          {!rows.length && <tr data-glance-empty><td colSpan={5}>No molecules match. Clear a filter to see more records.</td></tr>}
          {ordered.map((row) => (
            <tr key={row.slug} className="border-t border-ink/[0.06] transition-colors hover:bg-panel/60">
              <td data-cell="name" className="p-4 align-top">
                <Link href={`/hormones/${row.slug}`} className="tap font-medium text-ink hover:text-accent">
                  {row.name}
                </Link>{" "}
                {row.abbr && <span className="ml-2 font-mono text-xs text-ink/40">{row.abbr}</span>}
              </td>
              <td data-cell="receptor" data-label="Receptor" className="max-w-xs p-4 align-top leading-6 text-ink/65">{row.receptor}</td>
              <td data-cell="evidence" className={`tier-rule tier-${compoundHue(row.evidence)} p-4 align-top`}>
                <span className="inline-flex items-center gap-2">
                  <i className="evidence-ramp" data-tier={row.evidence} aria-hidden />
                  <TierPill tier={row.evidence} />
                </span>
              </td>
              <td data-cell="mw" data-label="Mass (Da)" className="whitespace-nowrap p-4 align-top text-right text-ink/70">
                {row.mw ? (
                  <>
                    <span className="numeral">{row.mwApprox ? "≈" : "~"}{row.mw.toLocaleString()}</span>
                    <span className="unit"> Da</span>
                  </>
                ) : "—"}
              </td>
              <td data-cell="halflife" data-label="Half-life" className="min-w-[6rem] p-4 align-top leading-6 text-ink/70">
                <HalfLife value={row.halfLife} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HalfLife({ value }: { value?: string }) {
  if (!value) return "—";
  const split = value.match(/^([^()]*)(\([^)]*\))?\s*$/);
  const main = (split?.[1] ?? value).trim();
  const note = split?.[2]?.trim();
  return (
    <Inline>
      <span className="numeral">{main}</span>
      {note && <span className="halflife-note">{note}</span>}
    </Inline>
  );
}

function Th({ children, onClick, active, disabled, align }: { disabled?: boolean; children: string; onClick: () => void; active: boolean; align?: "right" }) {
  return (
    <th scope="col" aria-sort={active ? "ascending" : undefined} className={`p-4 font-medium ${align === "right" ? "text-right" : ""}`}>
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={`inline-flex items-center gap-1 uppercase tracking-wide underline-offset-4 ${active ? "text-accent underline decoration-2" : "hover:text-ink"}`}
      >
        {children}
        <span aria-hidden="true" className={active ? "" : "opacity-0"}>↑</span>
      </button>
    </th>
  );
}

GlanceTable.states = controlStates("[data-glance-table] th button", "[data-glance-empty]");
