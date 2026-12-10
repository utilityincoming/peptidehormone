import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import { getHormone } from "@/lib/hormones";
import { getFamily } from "@/lib/families";
import { NOTED_SLUGS, supplierNote } from "@/lib/supplier-notes";
import { LOT_CHECKS } from "@/lib/lot-checks";

// The research-use status index: catalog molecules that circulate mainly as
// research-use material, each with its evidence/regulatory status line and what
// a lot report would have to show. It lists no suppliers and links to none.

const TITLE = "Research-use status of catalog peptides";
const DESCRIPTION =
  "Evidence and regulatory status for catalog peptides that circulate as research-use material, with what a lot report must show. No suppliers listed.";

export const metadata: Metadata = pageMetadata({ path: "/available", title: TITLE, description: DESCRIPTION });

export default function AvailablePage() {
  const items = NOTED_SLUGS.map((slug) => getHormone(slug))
    .filter((h): h is NonNullable<typeof h> => Boolean(h?.availability))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <JsonLd
        data={collectionLd({
          path: "/available",
          name: TITLE,
          description: DESCRIPTION,
          items: items.map((h) => ({ name: h.name, path: `/hormones/${h.slug}` })),
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Research-use status", path: "/available" },
          ],
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="page-intro">
            <h1 className="page-title">Research-use status</h1>
            <p className="page-summary">
              {items.length} molecules in this catalog circulate mainly as research-use material.
              Each entry gives the evidence and regulatory standing in one line and what a lot
              report would have to show. This page names no suppliers and links to none.
            </p>
          </Container>
        </section>

        <section id="standard" aria-labelledby="standard-title" className="scroll-mt-20 border-b border-ink/[0.06]">
          <Container className="py-12 md:py-14">
            <h2 id="standard-title" className="font-display text-sm font-medium uppercase tracking-wide text-ink/40">
              What a research-use lot has to show
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {LOT_CHECKS.map((c) => (
                <div key={c.title} className="source-utility">
                  <h3 className="font-display text-base font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/60">{c.body}</p>
                </div>
              ))}
            </div>
            <ul className="mt-5 space-y-1.5 text-sm leading-6">
              <li>
                <Link href="/insights/how-to-read-a-peptide-coa" className="text-accent hover:underline">
                  How to read a peptide certificate of analysis
                </Link>
              </li>
              <li>
                <Link href="/insights/what-you-can-actually-get" className="text-accent hover:underline">
                  Cataloged vs. reachable: why availability is its own question
                </Link>
              </li>
              <li>
                <Link href="/insights/the-complexity-ladder" className="text-accent hover:underline">
                  The complexity ladder: why molecule size sorts the research-use shelf
                </Link>
              </li>
              <li>
                <Link href="/insights/how-peptide-compounding-rules-work" className="text-accent hover:underline">
                  How the US peptide compounding rules work
                </Link>
              </li>
            </ul>
          </Container>
        </section>

        <Container className="py-14 md:py-18">
          <h2 className="sr-only">Molecules by name</h2>
          <div className="grid gap-px overflow-hidden reference-card bg-ink/10">
            {items.map((h) => {
              const fam = getFamily(h.family);
              const note = supplierNote(h);
              return (
                <div id={h.slug} key={h.slug} className="scroll-mt-24 bg-surface p-4 sm:p-5">
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    <Link href={`/hormones/${h.slug}`} className="transition-colors hover:text-accent">
                      {h.name}
                      {h.abbr && <span className="text-ink/40"> · {h.abbr}</span>}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm text-ink/55">
                    {fam ? (
                      <Link href={`/families/${fam.slug}`} className={`${fam.accent} hover:underline`}>{fam.name}</Link>
                    ) : (
                      <span className="text-accent">Peptide</span>
                    )}
                    <span className="text-ink/30"> · </span>
                    {h.availability}
                  </p>
                  {note && <p className="mt-2 text-sm leading-6 text-ink/65">{note.check}</p>}
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs leading-5 text-ink/40">
            Not medical advice or an endorsement to obtain or use any compound. Regulatory status
            varies by jurisdiction. Each monograph carries the evidence and references behind its
            status line.{" "}
            <Link href="/methodology" className="underline decoration-ink/20 underline-offset-2 hover:text-ink/60">
              Methodology and independence
            </Link>
            .
          </p>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
