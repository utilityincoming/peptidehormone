import { LicencePath } from "@/components/insights/LicencePath";
import { SpecBox } from "@/components/insights/SpecBox";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, CrossLink, AlsoOn, FaqSection } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("bacteriostatic-water-the-water-that-came-back")!;

export const metadata: Metadata = insightMetadata(insight, "Hospira Bacteriostatic Water: Shortage, Labels & Lot Numbers");

const WARNING_LETTERS = "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters";

const REF = {
  mmwr: "https://www.cdc.gov/mmwr/preview/mmwrhtml/00001109.htm",
  label: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=87d6e9dc-fe3b-4593-ac9a-d7493d1959c7",
  cdc: "https://www.cdc.gov/injection-safety/hcp/clinical-safety/index.html",
  fdaShortage: "https://www.accessdata.fda.gov/scripts/drugshortages/dsp_ActiveIngredientDetails.cfm?AI=Bacteriostatic+Water+for+Injection&st=c",
  ashp: "https://www.ashp.org/drug-shortages/current-shortages/drug-shortage-detail.aspx?id=1166",
  gram: `${WARNING_LETTERS}/gram-peptides-721806-03312026`,
  nuscience: `${WARNING_LETTERS}/nuscience-peptides-llc-733652-08242026`,
  txp: `${WARNING_LETTERS}/txp-innovations-llc-dba-tex-peptides-735067-08242026`,
  recall: "https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/hospira-inc-issues-voluntary-nationwide-recall-one-lot-bacteriostatic-water-injection-usp-due",
  aggregation: "https://pubmed.ncbi.nlm.nih.gov/29147559/",
} as const;

const FAQS = [
  {
    q: "Is bacteriostatic water available again?",
    a: "On 22 December 2026, US medical suppliers listed Hospira 30 mL vials as in stock for customers with a medical license on file. FDA still listed the product as Currently in Shortage that day. It is a prescription product, so individuals should ask a pharmacist or clinic.",
  },
  {
    q: "What did a tray of Hospira vials cost?",
    a: "On 22 December 2026, the three US listings we checked ranged from $272.95 to $599 for 25 vials. That works out to $10.92 to $23.96 per vial. A pharmacy’s price for one vial may differ.",
  },
  {
    q: "Can clinics buy in case quantities?",
    a: "Yes. The 30 mL vial is packed in trays of 25, and licensed suppliers sell it by the tray. Expect to verify a medical license first. Ask for the current allocation and ship date in writing.",
  },
  {
    q: "Is preserved water safe for everyone?",
    a: "No. Water preserved with benzyl alcohol must not be used in newborns, who need water without preservative. The label also rules out epidural and spinal anesthesia and fluid replacement. A pharmacist can confirm which diluent a particular medicine calls for.",
  },
];

function Ref({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>{children}</a>;
}

export default function Article() {
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family), FAQS)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/growth-repair" className="text-accent-blue hover:text-ink">
                Growth &amp; repair
              </Link>
            </nav>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {insight.title}
            </h1>
            <EssayAnchor post={insight} />
            <p className="mt-5 text-lg leading-8 text-ink/70">{insight.dek}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink/40">
              {insight.readingMinutes} min read
            </p>
            <p className="mt-4 text-sm text-ink/70">
              <a href="#package-codes" className={LINK}>Vial and tray codes</a> · <a href="#one-vial" className={LINK}>Buying one vial</a> · <a href="#a-case" className={LINK}>Buying a case</a>
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <figure>
              <Image
                src="/editorial/the-last-vial.webp"
                alt="A single red-capped vial stands in a nearly empty cardboard tray."
                width={1672}
                height={941}
                sizes="(max-width: 768px) 90vw, 692px"
                className="h-auto w-full"
                loading="eager"
              />
              <figcaption className="mt-3 text-sm leading-6 text-ink/70">
                The last vial. <i>AI-generated illustration.</i>
              </figcaption>
            </figure>

            <Section title="Two lines on the label">
              <P>
                Near the top of the <Ref href={REF.label}>Hospira label</Ref> are the words “Multiple-dose.” A few lines down comes a warning in capitals. <Em>NOT FOR USE IN NEONATES.</Em> One ingredient explains both.
              </P>
              <P>
                Hospira makes this water for diluting or dissolving certain injectable medicines. Each milliliter in the 30 mL plastic vial contains <Ref href="https://www.bacteriostaticwater.com/pages/what-does-09-mean#answer-1">9 milligrams of benzyl alcohol</Ref>, a concentration of 0.9%. The preservative slows the growth of bacteria that might enter the vial between withdrawals.
              </P>
              <P>
                An unopened vial has an expiration date. Once the stopper has been punctured, a second date matters. The <Ref href={REF.cdc}>CDC advises</Ref> discarding an opened multi-dose vial within 28 days unless the manufacturer specifies a different interval. The printed expiration date still applies if it comes first.
              </P>
              <P>
                The medicine mixed with that water has its own time limit, which may be much shorter. Our <Link href="/insights/how-to-reconstitute-peptides#storage" className={LINK}>reconstitution guide</Link> shows where to find it on the medicine’s label.
              </P>
            </Section>

            <Section title="Where the warning came from">
              <P>
                In June 1982, the <Ref href={REF.mmwr}>CDC reported the deaths of 16 premature infants</Ref> at two hospitals, Southern Baptist Hospital in New Orleans and Oregon Health Sciences University in Portland. Each infant had a central line. Several times a day, staff flushed those lines with saline containing the same 9 milligrams of benzyl alcohol per milliliter.
              </P>
              <P>
                The infants’ labored breathing gave the illness its name, gasping syndrome. From the medical records, investigators estimated that the infants had received 99 to 405 milligrams of benzyl alcohol per kilogram of body weight each day.
              </P>
              <P>
                Both hospitals switched to preservative-free flushes. Investigators at the two hospitals reported the same outcome.
              </P>
              <blockquote className="my-8 border-l-2 border-accent/50 pl-5 text-lg leading-8 text-ink/60">
                “…similar deaths have not occurred since flush solutions without preservatives have been substituted for those with the benzyl alcohol.”
                <cite className="mt-2 block font-mono text-xs not-italic">CDC, MMWR, 11 June 1982</cite>
              </blockquote>
              <P>
                The FDA advised against using benzyl alcohol in either catheter flushes or diluents for newborns. That’s why the warning appears on a vial of water even though the hospitals used saline.
              </P>
            </Section>

            <Section title="When the usual supply ran short">
              <P>
                In July 2025, the <Ref href={REF.ashp}>American Society of Health-System Pharmacists</Ref> reported manufacturing delays at Pfizer, Hospira’s parent company and the sole supplier. Some 30 mL vials were still available, but there weren’t enough to fill routine orders.
              </P>
              <P>
                Online, buyers found repackaged vials and house brands sold as “reconstitution solution.” In the listings, the liquids looked much the same. The differences that mattered were hard to photograph.
              </P>
              <P>
                <Ref href={REF.label}>Hospira’s prescribing information</Ref> lists a pH of 5.7 and a range of 4.5 to 7.0. To find the measured pH for a particular batch, match the lot number on the vial to the one on the certificate of analysis.
              </P>
              <P>
                You won’t see a difference in pH by holding two clear vials up to the light. Yet pH affects <Ref href={REF.aggregation}>how readily some peptides clump together</Ref>.
              </P>
              <P>
                The FDA also looked at how sellers marketed the water. In warning letters to <Ref href={REF.gram}>Gram Peptides</Ref>, <Ref href={REF.nuscience}>NuScience Peptides</Ref> and <Ref href={REF.txp}>TXP Innovations</Ref>, the agency cited the sale of water alongside injectable products as evidence of intended use. It considered the waters in those letters unapproved drugs.
              </P>
            </Section>

            <Section title="In stock during a shortage">
              <P>
                On 22 December 2026, Pfizer listed the 30 mL vial as available through wholesalers and distributors. That same day, the <Ref href={REF.fdaShortage}>FDA listed bacteriostatic water for injection</Ref> as “Currently in Shortage.”
              </P>
              <P>
                The FDA tracks national supply. A distributor with a tray on the shelf might still have enough to fill your order.
              </P>
              <P>
                The label says <Em>Rx only</Em>. Two medical suppliers we checked, Medex Supply and Mountainside Medical, required a medical license on file.
              </P>
              <LicencePath />
              <P>
                For a pack of 25 Hospira 30 mL vials, the prices we found on 22 December ranged from $272.95 at Medex Supply to $599 at Mountainside Medical. A third US seller listed the same pack for $530.50. Divide by 25 and the range is $10.92 to $23.96 per vial. A pharmacy may quote a different price for a single vial.
              </P>
              <P>
                Sterile water, bacteriostatic water and bacteriostatic saline sound similar. <Ref href="https://www.bacteriostaticwater.com/blogs/news/bacteriostatic-water-vs-sterile-water-the-differences-that-can-save-your-life#ingredients">Read across each label</Ref>. Look for sodium chloride and benzyl alcohol. The medicine’s instructions specify which liquid to use.
              </P>
            </Section>

            <Section title="What the lot number tells you">
              <P>
                In September 2019, Hospira <Ref href={REF.recall}>recalled one lot of 30 mL vials</Ref>. The company couldn’t confirm that some of the vials had been sterilized. At the time of the announcement, it had received no reports of related harm.
              </P>
              <P>
                A pharmacist looking at a shelf of identical vials needed just six characters from that notice. The vials to pull were the ones marked <Em>LOT W20308</Em>.
              </P>
              <figure className="my-8">
                <Image
                  src="/editorial/lot-w20308.webp"
                  alt="Close-up of a vial label stamped LOT W20308."
                  width={1672}
                  height={941}
                  sizes="(max-width: 768px) 90vw, 692px"
                  className="h-auto w-full"
                />
                <figcaption className="mt-3 text-sm leading-6 text-ink/70">
                  Hospira’s September 2019 recall covered a single lot, W20308. <i>AI-generated illustration.</i>
                </figcaption>
              </figure>
              <div id="package-codes" className="my-8 scroll-mt-24 space-y-5">
                <P>
                  Two numbers on the same vial answer different questions. The National Drug Code (NDC) identifies the product and package. The lot number identifies the batch.
                </P>
                <table className="w-full text-left text-sm leading-5">
                  <caption className="pb-3 text-left font-display text-xl font-semibold">Vial NDC, tray NDC and lot number</caption>
                  <thead className="border-y border-ink/20">
                    <tr>
                      <th scope="col" className="py-2">Marking</th>
                      <th scope="col" className="px-2">Example</th>
                      <th scope="col">What it identifies</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/15 border-b border-ink/20">
                    {[
                      ["Vial NDC", "0409-3977-01", "One 30 mL plastic vial"],
                      ["Tray NDC", "0409-3977-03", "A tray of 25 vials"],
                      ["Lot number", "W20308", "The batch recalled in September 2019"],
                    ].map(([marking, code, meaning]) => (
                      <tr key={code}>
                        <th scope="row" className="py-3 font-medium">{marking}</th>
                        <td className="px-2 font-mono text-xs whitespace-nowrap sm:text-sm">{code}</td>
                        <td>{meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <P>
                  On <Ref href={REF.label}>Hospira’s label in DailyMed</Ref>, the last two digits change from 01 to 03 when you move from vial to tray. The <Ref href="https://www.bacteriostaticwater.com/pages/bacteriostatic-water-for-injection#numbers">illustrated guide to Hospira’s bacteriostatic water label</Ref> shows where to find each code on the vial and tray.
                </P>
              </div>
              <SpecBox />
              <P>
                Even the size of the container is easy to misread. Hospira fills its 30 mL plastic vial with 30 mL of water preserved with 0.9% benzyl alcohol. Its <Ref href={REF.label}>30 mL glass vial</Ref> holds just 20 mL, with 1.1% benzyl alcohol.
              </P>
              <P>
                The fill volume tells you how much water the vial contains. The <Link href="/tools#concentration" className={LINK}>concentration calculator</Link> uses the final volume of the mixed solution.
              </P>

              <h3 id="one-vial" className="scroll-mt-24 pt-6 font-display text-xl font-semibold">If you’re buying one vial</h3>
              <P>
                Give the pharmacist the name and strength of your medicine. Ask which diluent the manufacturer specifies, whether the pharmacy can order one vial and what it will cost.
              </P>
              <P>
                When you collect it, check the seal and the expiration date. If the liquid is cloudy, the seal is damaged or the label is hard to read, ask the pharmacist to check it before use.
              </P>
            </Section>

            <section aria-labelledby="a-case">
              <h2 id="a-case" className="scroll-mt-24 font-display text-2xl font-semibold sm:text-[1.7rem]">If you’re buying a case</h2>
              <div className="mt-5 space-y-4">
                <P>
                  Pfizer packs 25 vials to a tray and four trays to a case, for a total of 100. Confirm the quantity, ship date and trade terms in writing, and ask whether all four trays will come from the same lot. Keep a certificate for each lot with the invoice so the clinic knows which trays to check in a recall.
                </P>
              </div>
            </section>

            <FaqSection faqs={FAQS} />

            <div>
              <p className="mb-3 text-right font-mono text-xs text-ink/60">Status verified 22 December 2026</p>
            </div>

            <AlsoOn essay={insight.slug} />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/how-to-read-a-peptide-coa" label="How to read a peptide COA" />
                <CrossLink href="/insights/when-the-mix-goes-solid" label="When the mix goes solid — charge, gels, and what the receptor still reads" />
                <CrossLink href="/insights/how-peptide-compounding-rules-work" label="Can a pharmacy compound it?" />
              </ul>
            </div>
          </article>
          <EssayClose post={insight} />
        </Container>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}
