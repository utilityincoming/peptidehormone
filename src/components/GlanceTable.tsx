"use client";

import { controlStates } from "@/lib/interaction-states";
import { useMemo, useState } from "react";
import Link from "next/link";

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
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-ink/10 text-xs uppercase tracking-wide text-muted">
            <Th disabled={rows.length < 2} onClick={() => setSort("name")} active={sort === "name"}>Molecule</Th>
            <th className="p-4 font-medium">Receptor</th>
            <Th disabled={rows.length < 2} onClick={() => setSort("evidence")} active={sort === "evidence"}>Evidence</Th>
            <Th disabled={rows.length < 2} onClick={() => setSort("mw")} active={sort === "mw"}>MW</Th>
            <Th disabled={rows.length < 2} onClick={() => setSort("halflife")} active={sort === "halflife"}>Half-life</Th>
          </tr>
        </thead>
        <tbody>
          {!rows.length && <tr data-glance-empty><td colSpan={5}>No molecules match. Clear a filter to see more records.</td></tr>}
          {ordered.map((row) => (
            <tr key={row.slug} className="border-t border-ink/[0.06]">
              <td className="p-4">
                <Link href={`/hormones/${row.slug}`} className="font-medium text-ink hover:text-accent">
                  {row.name}
                </Link>
                {row.abbr && <span className="ml-2 font-mono text-xs text-ink/40">{row.abbr}</span>}
              </td>
              <td className="max-w-xs p-4 text-ink/65">{row.receptor}</td>
              <td className="p-4">
                <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${row.evidenceClass}`}>{row.evidence}</span>
              </td>
              <td className="p-4 font-mono text-xs text-ink/70">
                {row.mw ? `${row.mwApprox ? "≈" : "~"}${row.mw.toLocaleString()}` : "—"}
              </td>
              <td className="p-4 text-ink/70">{row.halfLife ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Th({ children, onClick, active, disabled }: { disabled?: boolean; children: string; onClick: () => void; active: boolean }) {
  return (
    <th className="p-4 font-medium">
      <button type="button" disabled={disabled} onClick={onClick} className={active ? "text-accent" : "hover:text-ink"}>
        {children}
      </button>
    </th>
  );
}

GlanceTable.states = controlStates("[data-glance-table] th button", "[data-glance-empty]");
