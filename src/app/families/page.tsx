import { Kicker } from "@/components/Kicker";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { FamilyEmblem } from "@/components/FamilyEmblem";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import { ATLAS, ATLAS_METHOD, atlasPath } from "@/lib/atlas";
import { FAMILIES } from "@/lib/families";
import { hormonesByFamily } from "@/lib/hormones";
import { referenceCounts } from "@/lib/reference-counts";

// The families index: the parent of every /families/[slug] hub, and the one page
// that links each family to each of its molecules by name.

const TITLE = "Peptide hormone signaling families";
const DESCRIPTION = `All ${referenceCounts.families} peptide hormone signaling families in this reference, from incretins to natriuretic peptides, with every cataloged molecule in each.`;

export const metadata: Metadata = pageMetadata({ path: "/families", title: TITLE, description: DESCRIPTION });

export default function FamiliesPage() {
  return (
    <>
      <JsonLd
        data={collectionLd({
          path: "/families",
          name: TITLE,
          description: DESCRIPTION,
          items: FAMILIES.map((f) => ({ name: f.name, path: `/families/${f.slug}` })),
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Families", path: "/families" },
          ],
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="page-intro">
            <h1 className="page-title">Signaling families</h1>
            <p className="page-summary">
              {referenceCounts.molecules} molecules grouped into {referenceCounts.families} families by the
              signal they carry and the receptors they share. Each family hub explains the system; each
              molecule links to its monograph.
            </p>
          </Container>
        </section>

        <Container className="py-12 md:py-14">
          <div className="grid gap-px overflow-hidden reference-card bg-ink/10 md:grid-cols-2">
            {FAMILIES.map((f, index) => {
              const members = hormonesByFamily(f.slug);
              return (
                <section key={f.slug} id={f.slug} aria-labelledby={`${f.slug}-title`} className="scroll-mt-24 bg-surface p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex shrink-0 ${f.accent}`}>
                      <FamilyEmblem slug={f.slug} size={48} />
                    </span>
                    <div>
                      {(index === 0 || index === FAMILIES.length - 1) && <Kicker>Signaling family</Kicker>}
                      <h2 id={`${f.slug}-title`} className={`font-display text-xl font-semibold ${f.accent}`}>
                        <Link href={`/families/${f.slug}`} className="hover:underline">{f.name}</Link>
                      </h2>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-secondary">{f.blurb}</p>
                  {members.length > 0 && (
                    <>
                      <h3 className="mt-4 font-mono text-[11px] uppercase tracking-wide text-muted">
                        {members.length} {members.length === 1 ? "molecule" : "molecules"}
                      </h3>
                      <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
                        {members.map((h) => (
                          <li key={h.slug}>
                            <Link href={`/hormones/${h.slug}`} className="text-ink/75 underline decoration-ink/20 underline-offset-2 hover:text-accent">
                              {h.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  <Link href={`/families/${f.slug}`} className="mt-5 inline-block text-sm font-medium text-accent hover:underline">
                    {f.name} family hub <span aria-hidden>→</span>
                  </Link>
                </section>
              );
            })}
          </div>
        </Container>
        <Container className="border-t border-ink/10 py-10">
          <nav id="receptors" aria-label="Receptor atlas" className="scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-x-6">
              <h2 className="font-display text-2xl">Receptor atlas</h2>
              <Link href={ATLAS_METHOD} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                Binding data, CSVs and methods
              </Link>
            </div>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {ATLAS.map(r => <li key={r.id}>
                <Link href={atlasPath(r.id)} className="text-accent underline underline-offset-4">{r.name} ({r.symbol})</Link>
              </li>)}
            </ul>
          </nav>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
