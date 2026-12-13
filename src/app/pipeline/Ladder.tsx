"use client";
import { controlStates } from "@/lib/interaction-states";
import { useState, type ReactNode } from "react";
import { stages, groups } from "@/lib/pipeline-labels";
import { COMPOUND_TIERS } from "@/lib/evidence/compound";
import styles from "./pipeline.module.css";

type Row = {
  slug: string;
  name: string;
  family: string;
  tier: string;
  stage: number | null;
  group: number;
  note: ReactNode;
  matches: string;
  record: ReactNode;
  readout: ReactNode;
  year: number | null;
  url?: string;
};

export function Ladder({ rows }: { rows: Row[] }) {
  const [family, setFamily] = useState("");
  const [sort, setSort] = useState("Molecule");
  const tierRank = (r: Row) => COMPOUND_TIERS.findIndex((t) => t === r.tier);
  const visible = rows
    .filter((r) => !family || r.family === family)
    .sort(
      (a, b) =>
        (sort === "Tier"
          ? tierRank(a) - tierRank(b)
          : sort === "Readout"
            ? (a.year ?? 9999) - (b.year ?? 9999)
            : 0) || a.name.localeCompare(b.name),
    );
  const positions = [...stages, "Unconfirmed"].filter((_, n) =>
    rows.some((r) => (r.stage ?? stages.length) === n),
  );
  const columns = ["Molecule", ...positions, "Next expected readout", "Links"];
  return (
    <>
      <div className={styles.filters}>
        <label>
          Family
          <select id="pipeline-family" value={family} onChange={(e) => setFamily(e.target.value)}>
            <option value="">All families</option>
            {Array.from(new Set(rows.map((r) => r.family)))
              .sort()
              .map((f) => (
                <option key={f}>{f}</option>
              ))}
          </select>
        </label>
        <label>
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {["Molecule", "Tier", "Readout"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <span role="status" data-pipeline-empty={visible.length === 0 || undefined}>
          {visible.length} {visible.length === 1 ? "molecule" : "molecules"}
        </span>
      </div>
      <div
        className={styles.scroll}
        role="region"
        tabIndex={0}
        aria-labelledby="phase-ladder"
        aria-describedby="phase-key"
      >
        <table className={styles.table}>
          <caption className="sr-only">Trial registrations and regulatory milestones by molecule</caption>
          <thead>
            <tr>
              {columns.map((c) => (
                <th scope="col" key={c}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group, i) => {
            const members = visible.filter((r) => r.group === i);
            return (
              members.length > 0 && (
                <tbody key={group}>
                  <tr>
                    <th scope="rowgroup" className={styles.group} colSpan={columns.length}>
                      {group} · {members.length}
                    </th>
                  </tr>
                  {members.map((r) => {
                    const profile = "/hormones/" + r.slug;
                    return (
                      <tr key={r.slug} data-molecule={r.slug}>
                        <th scope="row">
                          <a href={profile}>{r.name}</a>
                          <span className={styles.meta}>registry matches: {r.matches}</span>
                          <span className={styles.tier}>{r.tier}</span>
                          {r.note && <span className={styles.meta}>{r.note}</span>}
                        </th>
                        {positions.map((label) => {
                          const active = label === (r.stage === null ? "Unconfirmed" : stages[r.stage]);
                          return (
                            <td
                              key={label}
                              data-position={active ? label : undefined}
                              className={active ? styles.milestone : styles.empty}
                            >
                              {active &&
                                (r.record && r.stage !== null && r.stage !== 0 && r.stage !== 5 ? (
                                  <details>
                                    <summary>{label}</summary>
                                    {r.record}
                                  </details>
                                ) : (
                                  label
                                ))}
                            </td>
                          );
                        })}
                        <td>{r.readout}</td>
                        <td>
                          <a href={profile + "#research-outlook"}>Where this is going</a>
                          {r.url && <a href={r.url}>{r.stage === 5 ? "FDA record" : "Registry search"}</a>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              )
            );
          })}
        </table>
      </div>
    </>
  );
}

Ladder.states = controlStates("#pipeline-family", "[data-pipeline-empty]");
