import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import Link from "next/link";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { Kicker } from "@/components/Kicker";
import { outlooks } from "@/components/ResearchOutlook";
import { compoundTierClasses } from "@/components/evidence";
import { HORMONES, type Hormone } from "@/lib/hormones";
import { LIVE_EVIDENCE, LIVE_EVIDENCE_RETRIEVED } from "@/lib/evidence-live";
import { regulatoryFor } from "@/lib/regulatory";
import { pageMetadata } from "@/lib/meta";
import styles from "./pipeline.module.css";

export const metadata = pageMetadata({
  path: "/pipeline",
  title: "Peptide trial pipeline",
  description: "Compare registered studies, evidence tiers, regulatory milestones and expected readouts across the peptide catalog.",
});

const columns = ["Molecule", "Discovery", "Preclinical", "Phase 1", "Phase 2", "Phase 3", "Filed", "Approved", "Next expected readout"];
const groups = ["Cataloged trial registrations", "Registry search matches", "No registered trial documented", "Snapshot unavailable"] as const;

function groupFor(slug: string) {
  if (outlooks[slug]?.noTrial || regulatoryFor(slug)?.noRegisteredDrugTrial) return groups[2];
  if (outlooks[slug]?.phase) return groups[0];
  const snapshot = LIVE_EVIDENCE[slug];
  if (!snapshot) return groups[3];
  return snapshot.trials.total ? groups[1] : groups[2];
}

function PipelineRow({ hormone }: { hormone: Hormone }) {
  const { name, slug, evidence } = hormone;
  const profile = `/hormones/${slug}`;
  const outlook = outlooks[slug];
  const snapshot = LIVE_EVIDENCE[slug];
  const regulatory = regulatoryFor(slug);
  const noTrial = groupFor(slug) === groups[2];
  return (
    <tr>
      <th scope="row">
        <Link href={profile}>{name}</Link>
        {evidence && <span className={`my-1 flex w-fit items-center gap-1 rounded border px-1.5 text-xs ${compoundTierClasses(evidence)}`}>{evidence}</span>}
        <a href={`${profile}#research-outlook`} className="block text-xs font-normal">Where this is going</a>
        {snapshot && <a className="text-xs font-normal" href={snapshot.urls.trials}>Registry search</a>}
      </th>
      <td>—</td>
      <td>{regulatory?.milestone === "preclinical" ? regulatory.basis : "—"}</td>
      {([1, 2, 3] as const).map((phase) => {
        const matches = snapshot?.trials[`phase${phase}`];
        if (phase === outlook?.phase) {
          return (
            <td key={phase} className={styles.milestone}>
              <details>
                <summary>Phase {phase}</summary>
                <p>{outlook.record}</p>
              </details>
            </td>
          );
        }
        const count = !noTrial && matches ? `${matches} search ${matches === 1 ? "match" : "matches"}` : "—";
        return <td key={phase}>{count}</td>;
      })}
      <td>{regulatory?.milestone === "combination-filed" ? (
        <details><summary>CagriSema filing</summary><p>{regulatory.basis}</p></details>
      ) : "—"}</td>
      <td>{regulatory?.status === "approved" ? <a href={regulatory.source?.url ?? profile} title={regulatory.basis}>FDA-approved</a> : "—"}</td>
      <td>{outlook?.readout ?? "Unknown"}</td>
    </tr>
  );
}

export default function Pipeline() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbLd([{ name: "Home", path: "/" }, { name: "Clinical pipeline", path: "/pipeline" }]) }} />
      <SiteHeader />
    <main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
      <Container className="page-intro">
        <h1 className="page-title">The peptide trial pipeline</h1>
        <p className="page-summary">Follow catalog molecules from registered studies to US regulatory milestones.</p>
      </Container>
      <Container className="pb-12">
        <Kicker>Clinical development</Kicker>
        <h2 id="phase-ladder" className="font-display text-2xl font-semibold">Trials by phase</h2>
        <p id="phase-key" className="my-4 max-w-prose text-sm leading-6 text-secondary">
          Expand a highlighted phase to read the study record. Search counts come from the {LIVE_EVIDENCE_RETRIEVED} snapshot and may include analogs or related interventions.
          A dash means the catalog documents no milestone in that cell. Readout dates refer to expected results.
        </p>
        <div className={styles.scroll} role="region" tabIndex={0} aria-labelledby="phase-ladder" aria-describedby="phase-key">
          <table className={styles.table}>
            <caption className="sr-only">Trial registrations and regulatory milestones by molecule</caption>
            <colgroup>
              {[16, 7, 8, 8, 8, 11, 11, 11, 20].map((width, i) => <col key={columns[i]} style={{ width: `${width}%` }} />)}
            </colgroup>
            <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
            {groups.map((group) => {
              const members = HORMONES.filter((h) => groupFor(h.slug) === group);
              return members.length > 0 && <tbody key={group}>
                <tr><th scope="rowgroup" colSpan={columns.length} className={styles.group}>{group} · {members.length}</th></tr>
                {members.map((h) => <PipelineRow key={h.slug} hormone={h} />)}
              </tbody>;
            })}
          </table>
        </div>
      </Container>
    </main>
    <SiteFooter />
  </>;
}
