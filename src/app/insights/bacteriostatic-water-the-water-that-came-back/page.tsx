import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, CrossLink, AlsoOn, FaqSection } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("bacteriostatic-water-the-water-that-came-back")!;

export const metadata: Metadata = insightMetadata(insight, "Bacteriostatic Water Is Back: Why the Hospira Vial Still Wins on Value");

const WARNING_LETTERS = "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters";

const REF = {
  mmwr: "https://www.cdc.gov/mmwr/preview/mmwrhtml/00001109.htm",
  label: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=87d6e9dc-fe3b-4593-ac9a-d7493d1959c7",
  cdc: "https://www.cdc.gov/injection-safety/hcp/clinical-safety/index.html",
  fdaShortage: "https://www.accessdata.fda.gov/scripts/drugshortages/dsp_ActiveIngredientDetails.cfm?AI=Bacteriostatic+Water+for+Injection&st=c",
  ashp: "https://www.ashp.org/drug-shortages/current-shortages/drug-shortage-detail.aspx?id=1166",
  pfizer: "https://www.pfizerhospitalus.com/my-reports?page=3",
  gram: `${WARNING_LETTERS}/gram-peptides-721806-03312026`,
  nuscience: `${WARNING_LETTERS}/nuscience-peptides-llc-733652-08242026`,
  txp: `${WARNING_LETTERS}/txp-innovations-llc-dba-tex-peptides-735067-08242026`,
  testing: "https://derekpruski.substack.com/p/bac-water-amazon-testing-march-2026",
  recall: "https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/hospira-inc-issues-voluntary-nationwide-recall-one-lot-bacteriostatic-water-injection-usp-due",
  guide: "https://www.bacteriostaticwater.com/",
} as const;

const FAQS = [
  {
    q: "Is bacteriostatic water available again?",
    a: "Yes, for licensed buyers. On 22 December 2026, US medical suppliers listed Hospira 30 mL vials as in stock for customers with a medical license on file. FDA still listed the product as Currently in Shortage on the same day. It is a prescription product, so a pharmacist or clinic is the route for everyone else.",
  },
  {
    q: "Why does Hospira cost more than marketplace water?",
    a: "The Hospira vial is an FDA-approved prescription drug with a public label, a National Drug Code and a traceable lot number. House-brand marketplace solutions reportedly sold for less, without that approval or the record that comes with it.",
  },
  {
    q: "Is preserved water safe for everyone?",
    a: "No. Water preserved with benzyl alcohol must not be used in newborns, who need water without preservative. The label also rules out epidural and spinal anesthesia and fluid replacement. A pharmacist can confirm which diluent a particular medicine calls for.",
  },
];

const CHECKLIST = [
  "Certificate of analysis that matches the lot on the vial",
  "Benzyl alcohol assay against the labeled 0.9% or 1.1%",
  "pH within the labeled 4.5 to 7.0",
  "Sterility tested under USP <71>",
  "Endotoxin at or below 0.5 EU/mL under USP <85>",
  "Manufacturer found in FDA’s registration and NDC listings",
  "Intact seal, printed expiry and the container named on the label",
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
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="The clever little vial">
              <P>
                Nine milligrams of benzyl alcohol go into each milliliter of the familiar Hospira vial. That is 0.9%, and it changes what the container is for.
              </P>
              <P>
                Plain sterile water is usually built for one use. You open it, draw what you need and discard the rest. Benzyl alcohol slows the growth of bacteria that might enter through the stopper. With it, one vial serves many withdrawals. The <Ref href={REF.label}>Hospira label</Ref> says so directly: a multiple-dose container for diluting or dissolving drugs for injection.
              </P>
              <P>
                This is an elegant piece of pharmaceutical engineering. One small ingredient turns a single-use product into a working supply. CDC’s <Ref href={REF.cdc}>injection-safety guidance</Ref> gives an opened multi-dose vial up to 28 days, unless its maker says otherwise.
              </P>
              <P>
                Those 28 days belong to the vial of water. The medicine you mix keeps its own clock, and it is often shorter. One tesamorelin product is supplied with bacteriostatic water and allows seven days after mixing. Our <Link href="/insights/how-to-reconstitute-peptides" className={LINK}>reconstitution guide</Link> walks through that label. The date you need is already printed for you.
              </P>
            </Section>

            <Section title="The problem science solved">
              <P>
                In June 1982, <Ref href={REF.mmwr}>CDC published a short report</Ref> from two American medical centers. Sixteen preterm newborns had died. Each had a central catheter, and staff had flushed those lines through the day with saline preserved with benzyl alcohol.
              </P>
              <P>
                The dose explained the pattern. An adult receives a little preservative in a small injection. These infants took in an estimated 99 to 405 mg per kilogram every day, and their bodies could not clear it. Doctors named the illness gasping syndrome, after the breathing it caused. Once it had a name and a cause, it had a remedy.
              </P>
              <P>
                Both hospitals switched to flushes without preservative. Investigators at both then reported the outcome that matters most:
              </P>
              <blockquote className="my-8 border-l-2 border-accent/50 pl-5 text-lg leading-8 text-ink/60">
                “…similar deaths have not occurred since flush solutions without preservatives have been substituted for those with the benzyl alcohol.”
                <cite className="mt-2 block font-mono text-xs not-italic">CDC, MMWR, 11 June 1982</cite>
              </blockquote>
              <P>
                FDA recommended against preserved flushes and preserved diluents for newborns. The finding became a line in capital letters on the vial: NOT FOR USE IN NEONATES. Clinicians noticed, investigators traced the cause and the label carried the answer forward. More than forty years later, it still protects newborns.
              </P>
            </Section>

            <Section title="The improvisation era">
              <P>
                Then demand arrived. Interest in GLP-1 medicines and other peptides grew, and so did the need for a liquid to dissolve the powdered ones. Pfizer, which owns Hospira, was the only supplier named in the <Ref href={REF.ashp}>ASHP shortage bulletin</Ref> of July 2025. The bulletin cited manufacturing delays. It also carried the useful clause: 30 mL vials available in limited supply.
              </P>
              <P>
                The market improvised. Repackaged vials and house-brand “reconstitution solutions” appeared on Amazon and filled the space quickly. By community accounts, the era taught a generation of buyers to ask for a certificate of analysis. It also showed that the demand was real.
              </P>
              <P>
                Quality was uneven. In March 2026, independent testing <Ref href={REF.testing}>reportedly found</Ref> 9 of 11 marketplace products outside its limits for pH or benzyl alcohol. The highest pH was 8.8, against a ceiling of 7.0 on the Hospira label. A peptide company shared the results, which did not cover sterility. Even so, it gave buyers two numbers worth asking about.
              </P>
              <P>
                Marketplace listings reportedly thinned through 2025 and 2026. FDA, meanwhile, made its own position clear. Letters to <Ref href={REF.gram}>Gram Peptides</Ref>, <Ref href={REF.nuscience}>NuScience</Ref> and <Ref href={REF.txp}>TXP Innovations</Ref> treated bacteriostatic water sold beside injectable peptides as an unapproved drug. The Gram letter put it this way: “The sale of these products together demonstrates that you intend for your ‘Bacteriostatic Water for Injection’ to be used in combination for injection.” A research-use label did not change that. The lesson is a handy one: look for the approved product, and the question answers itself.
              </P>
            </Section>

            <Section title="The reference product is back">
              <P>
                Here is the good part. You can stop improvising. On 22 December 2026, US medical suppliers listed the Hospira 30 mL vial as in stock. <Ref href={REF.pfizer}>Pfizer’s own availability page</Ref> listed it through wholesalers and distributors, with no depletion notice.
              </P>
              <P>
                The <Ref href={REF.fdaShortage}>FDA database</Ref> still shows the product as Currently in Shortage. That is a listing status, and product is shipping while it stands.
              </P>
              <P>
                One practical detail will save you time. The vial is <Em>Rx only</Em>. The medical suppliers we checked ship it only to customers with a medical license on file. If that is you, order as usual. If it is not, your pharmacist or clinic is the way in, and they can confirm that this is the right liquid for your medicine.
              </P>
              <P>
                It does cost more. Vendors report that prices sit above the marketplace era and above where they used to be. On 22 December 2026, four US sellers listed the 25-vial pack at $272.95, $499.95, $530.50 and $599. That works out at about $11 to $24 a vial. The lowest and the highest price both came from suppliers that check licenses, so comparing two or three is worth ten minutes.
              </P>
              <P>
                Now weigh the price against the job. This liquid touches every dose drawn from the medicine it dissolves. If it is wrong, you replace the medicine too. Set $11 to $24 against a spoiled vial, a repeat order or a source nobody can trace, and it is cheap insurance.
              </P>
              <P>
                The record behind the vial is part of what you buy. In 2019 Hospira <Ref href={REF.recall}>recalled one lot</Ref>, W20308, because it could not confirm sterilization for some vials. It had received no reports of related harm. The company could name the lot, the shipping dates and the reason. A quality system that can find its own gap and act on it is worth paying for.
              </P>
            </Section>

            <Section title="What good buying looks like now">
              <P>
                You have the advantage now. The standard is public, the label is open to anyone and asking for paperwork is normal. A good supplier will have heard your questions before.
              </P>
              <P>
                Check the container against the label as well. Hospira’s 30 mL vial is plastic and holds 0.9% benzyl alcohol. A second version comes in glass, with 20 mL of water and 1.1%. Both are genuine, so plastic is no reason to send one back.
              </P>
              <aside aria-labelledby="buyers-checklist" className="my-8 rounded-2xl border border-ink/20 bg-panel/40 p-6">
                <h3 id="buyers-checklist" className="font-display text-lg font-semibold">Buyer’s checklist</h3>
                <ul className="mt-4 space-y-3">
                  {CHECKLIST.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-7 text-ink/80">
                      <span aria-hidden className="text-accent">☐</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              <P>
                One rule stands apart from the list, and it is the easiest to follow. Newborns get preservative-free water, always. Medicine worked that out in 1982, and the answer is printed on the vial in your hand.
              </P>
            </Section>

            <FaqSection faqs={FAQS} />

            <div>
              <p className="mb-3 text-right font-mono text-xs text-ink/60">Status verified 22 December 2026</p>
              <GuideLink />
            </div>

            <AlsoOn essay={insight.slug} />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/how-to-reconstitute-peptides" label="How to reconstitute peptides" />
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

// The destination is a reference site that sells nothing, so the line describes
// what a reader finds there and makes no claim about stock.
function GuideLink() {
  return (
    <aside aria-label="Further reading on bacteriostatic water" className="rounded-2xl border-l-2 border-accent bg-accent/[0.06] p-5 text-[15px] leading-7 text-ink/80">
      Bacteriostatic water labels compared, with questions to ask a supplier:{" "}
      <Ref href={REF.guide}>BacteriostaticWater.com →</Ref>
    </aside>
  );
}
