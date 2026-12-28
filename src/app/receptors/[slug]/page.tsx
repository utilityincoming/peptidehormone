import { AtlasEngagement } from "@/components/atlas/AtlasEngagement";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { AskResearch } from "@/components/AskResearch";
import { AtlasDownloads } from "@/components/atlas/AtlasDownloads";
import { BindingPlate } from "@/components/atlas/BindingPlate";
import { ReceptorPathway } from "@/components/atlas/ReceptorPathway";
import { JsonLd } from "@/components/JsonLd";
import { ATLAS, atlasEntry, atlasPath, ligandRowId, receptorClass, receptorRowId } from "@/lib/atlas";
import { receptorLd } from "@/lib/jsonld";
import { getFamily } from "@/lib/families";
import { HORMONES } from "@/lib/hormones";
import { figureRegistry } from "@/lib/figure-registry";
import { pageMetadata } from "@/lib/meta";
import { atlasEvidence } from "@/lib/atlas-evidence";
import { bindingEvidence, COMPARISON_LIMIT } from "@/lib/comparison-matrix";
import styles from "@/components/atlas/atlas.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ATLAS.map(({ id }) => ({ slug: id.toLowerCase() }));
}

export async function generateMetadata({ params }: Props) {
  const entry = atlasEntry((await params).slug);
  if (!entry) notFound();
  const path = atlasPath(entry.id);
  return pageMetadata({ path, title: `${entry.name} (${entry.symbol})`, description: entry.lead, image: path + "/opengraph-image" });
}

export default async function ReceptorPage({ params }: Props) {
  const entry = atlasEntry((await params).slug);
  if (!entry) notFound();
  const family = getFamily(entry.family)!;
  const ligands = HORMONES.flatMap(h => {
    const source = atlasEvidence(h, entry.id);
    return source ? [{ h, source, action: source.action, ...bindingEvidence(h, entry.id) } as const] : [];
  });
  // Keep the first profile as a common reference across larger sets.
  const groups = [];
  for (let i = 1; i < ligands.length; i += COMPARISON_LIMIT - 1) {
    groups.push([ligands[0], ...ligands.slice(i, i + COMPARISON_LIMIT - 1)].map(l => l.h));
  }
  const next = figureRegistry();
  const binding = ligands.some(l => l.action === "binding");
  const proposed = entry.id === "IRR" || entry.id === "HN_COMPLEX";
  const assayNote = "Check the tested form and assay before comparing values. Ki, Kd and IC50 are not interchangeable.";
  const caveat = binding ? "Binding alone cannot establish receptor activation." :
    proposed ? "The proposed mechanism depends on the experimental model." : null;
  const includesInactive = ligands.some(l => l.action === "inactive");

  return <>
    <JsonLd data={receptorLd(entry, family, ligands)} />
    <SiteHeader />
    <AtlasEngagement receptor={entry.id} className={styles.page}>
      <section className={styles.hero}>
        <Container>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/families">Families</Link><span aria-hidden>/</span>
            <Link href={`/families/${family.slug}`}>{family.name}</Link><span aria-hidden>/</span>{entry.symbol}
          </nav>
          <div className={styles.spread}>
            <div className={styles.heading}>
              <p className={styles.kicker}>Receptor atlas · {entry.symbol}</p>
              <h1>{entry.name}</h1>
              <p className={styles.lead}>{entry.lead}</p>
            </div>
            <div className={styles.context}>
              <p>{receptorClass(entry.id)}</p>
              <nav aria-label="On this page">
                <a href="#signaling">Signaling</a>
                <a href="#ligands">{ligands.length} {includesInactive ? "profiles" : ligands.length === 1 ? "ligand" : "ligands"}</a>
                <Link href={`/families/${entry.family}`}>Family map</Link>
              </nav>
            </div>
            <BindingPlate n={next()} entry={entry} />
          </div>
        </Container>
      </section>
      <nav className={styles.strip} aria-label="Receptor atlas">
        <Container>
          <details className={styles.directory}>
            <summary>Browse {ATLAS.length} receptors <span>{entry.symbol}</span></summary>
            <div>
              {ATLAS.map(r => <Link key={r.id} href={atlasPath(r.id)}
                aria-current={r.id === entry.id ? "page" : undefined}>{r.symbol}</Link>)}
            </div>
          </details>
        </Container>
      </nav>
      <Container className={styles.body}>
        <ReceptorPathway entry={entry} n={next()} />
        <section id="ligands">
          <h2>{binding ? "Measured binding" : proposed ? "Evidence for the proposed complex" : includesInactive ? "Peptides tested at " + entry.symbol : "Ligands in the catalog"}</h2>
          {caveat ? <p>{caveat}</p> : <p>Each entry links to the evidence for its action at {entry.symbol}. The list covers documented pairings in this reference.</p>}
          {/* Native fragment navigation targets and focuses the server-rendered row. */}
          {groups.map(group => (
            <a data-atlas-compare key={group[1].slug} className={styles.compare}
              href={`/tools/compare?ids=${group.map(h => h.slug).join(",")}#${receptorRowId(entry.id)}`}>
              {groups.length === 1
                ? `Compare ${group.length} profiles at ${entry.symbol}`
                : `Compare ${group[0].abbr ?? group[0].name} with ${group.slice(1).map(h => h.name).join(", ")}`}
              <span aria-hidden="true"> →</span>
            </a>
          ))}
          {ligands.some(l => l.binding) && (
            <div className={styles.affinityNote}>{assayNote}</div>
          )}
          <ul className={styles.ligands}>
            {ligands.map(({ h, source, action, binding, affinity }) => <li key={h.slug} id={ligandRowId(h.slug)} tabIndex={-1}>
              <header className={styles.landing}>
                <a href="#main">{entry.symbol} overview ↑</a>
                {caveat && <p>{caveat}</p>}
              </header>
              <div>
                <Link href={`/hormones/${h.slug}`}>{h.name}</Link>
                <span className="action-label" data-action={action}>{source.label}</span>
              </div>
              {action !== "binding" && <p>{source.finding}</p>}
              <a href={source.url}>{source.title}</a>
              {binding ? (
                <details data-binding-assay className={styles.assay}>
                  <summary>Affinity · <strong>{affinity}</strong> · Assay details<span className="sr-only"> for {h.name}</span></summary>
                  <p>{binding.assay}</p>
                  <div className={styles.landing}>{assayNote}</div>
                  {binding.url !== source.url && <a href={binding.url}>Binding assay record</a>}
                </details>
              ) : <div className={styles.affinityNote}>Affinity · {affinity}</div>}
              <span className={styles.landing}>
                <a href={`/hormones/${h.slug}#${receptorRowId(entry.id)}`}>
                  {entry.symbol} in the {h.name} monograph →
                </a>
              </span>
            </li>)}
          </ul>
          <AtlasDownloads />
          <AskResearch source="receptor" topic={entry.symbol}
            question={`Which effects of ${entry.symbol} (${entry.name}) have been shown in humans, and which come only from cell or animal studies? Cite the primary studies.`} />
        </section>
      </Container>
    </AtlasEngagement>
    <SiteFooter agent={false} />
  </>;
}
