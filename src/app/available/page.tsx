import { AskResearch } from "@/components/AskResearch";
import { Kicker } from "@/components/Kicker";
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
import { NO_AFFILIATE } from "@/lib/trust";

// The research-use status index: catalog molecules that circulate mainly as
// research-use material, each with its evidence/regulatory status line and what
// a lot report would have to show. It lists no suppliers and links to none, and
// ends on how to find and question a supplier without a link from us.

// Questions a supplier should be able to answer, in the order the COA guide reads
// a certificate: lot, laboratory, content, then what the certificate leaves out.
const SUPPLIER_QUESTIONS = [
  "Is this certificate for the lot in my hand, and does its lot number match the vial?",
  "Which independent laboratory ran the HPLC and mass spectrometry, and will it confirm the report?",
  "How much peptide is in each vial, as distinct from the HPLC purity figure?",
  "Was this lot tested for sterility and endotoxin, and where are those results?",
];

const TITLE = "Research-use status of catalog peptides";
const DESCRIPTION =
  "Evidence and regulatory status for catalog peptides that circulate as research-use material, with what a lot report must show. No suppliers listed.";

export const metadata: Metadata = pageMetadata({ path: "/available", title: TITLE, description: DESCRIPTION });

export default function AvailablePage() {
  const items = NOTED_SLUGS.map((slug) => getHormone(slug))
    .filter((h): h is NonNullable<typeof h> => Boolean(h?.availability))
    .sort((a, b) => a.name.localeCompare(b.name));
  const thin = items.filter((h) => h.evidence === "Preclinical" || h.evidence === "Limited").length;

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
      <main id="main" tabIndex={-1} className="availability-index flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="page-intro">
            <h1 className="page-title">Research-use status</h1>
            <p className="page-summary">
              {items.length} catalog molecules circulate mainly as research-use material, and {thin} of
              them rest on preclinical or limited evidence alone.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-secondary">
              A research-use listing gives no approval for human use. The <Link href="/methodology" className="underline">evidence tiers</Link> describe how much research supports a claim. A laboratory finding alone cannot establish safety in people.
            </p>
          </Container>
        </section>

        <section id="standard" aria-labelledby="standard-title" className="scroll-mt-20 border-b border-ink/[0.06]">
          <Container className="py-12 md:py-14">
            <Kicker>Lot verification</Kicker>
            <h2 id="standard-title" className="font-display text-2xl font-semibold">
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
          <Kicker>Catalog records</Kicker>
          <h2 className="font-display text-2xl font-semibold">Status and lot check, molecule by molecule</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/55">
            The line under each name gives its evidence and regulatory standing; the second, where
            there is one, says what its lot report should show.
          </p>
          <div className="mt-6" />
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
                  {note?.check && <p className="mt-2 text-sm leading-6 text-ink/65">{note.check}</p>}
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs leading-5 text-ink/40">
            Not medical advice or an endorsement to obtain or use any compound. Regulatory status
            varies by jurisdiction.
          </p>
        </Container>

        <section aria-labelledby="ask-evidence" className="border-t border-ink/10 bg-panel/50">
          <Container className="py-8 sm:py-10">
            <h2 id="ask-evidence" className="font-display text-2xl font-semibold">What has been studied in people?</h2>
            <p className="mt-2 max-w-xl text-secondary">Choose a molecule from the list and ask which findings come from human trials, animal studies or laboratory work.</p>
            <AskResearch source="status" />
          </Container>
        </section>

        <section aria-labelledby="without-a-link" className="border-t border-ink/[0.06]">
          <Container className="py-12 md:py-14">
            <Kicker>Source checks</Kicker>
            <h2 id="without-a-link" className="font-display text-2xl font-semibold">Finding a supplier without a link from us</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/65">{NO_AFFILIATE}</p>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold">Search terms that surface a certificate</h3>
                <p className="mt-2 text-sm leading-6 text-ink/65">
                  Search the molecule name with &ldquo;certificate of analysis&rdquo; and &ldquo;lot&rdquo;,
                  then repeat with each alternate name and with the sequence. Sellers that publish
                  lot-level certificates come up this way; sellers that publish only a product page
                  do not.
                </p>
                <p className="mt-3 font-mono text-xs leading-6 text-ink/60">
                  &ldquo;Epitalon&rdquo; &ldquo;certificate of analysis&rdquo; lot
                  <br />
                  &ldquo;Epithalon&rdquo; COA lot
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold">Four questions to put to a supplier</h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-6 text-ink/65">
                  {SUPPLIER_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
                </ol>
              </div>
            </div>

          </Container>
        </section>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}
