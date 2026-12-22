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

export const metadata: Metadata = insightMetadata(insight, "Bacteriostatic Water Is Back — and Sterile Shouldn't Be Hard to Buy");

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
  aggregation: "https://pubmed.ncbi.nlm.nih.gov/29147559/",
  guide: "https://www.bacteriostaticwater.com/",
} as const;

const GUIDE_EMAIL = "contact@bacteriostaticwater.com";

const FAQS = [
  {
    q: "Is bacteriostatic water available again?",
    a: "Yes, in limited supply. On 22 December 2026, US medical suppliers listed Hospira 30 mL vials as in stock for customers with a medical license on file. FDA still listed the product as Currently in Shortage that day. It is a prescription product, so individuals should ask a pharmacist or clinic.",
  },
  {
    q: "Why does Hospira cost more?",
    a: "The Hospira vial is an FDA-approved prescription drug with a public label, a National Drug Code and a traceable lot number. House-brand marketplace solutions reportedly sold for less, without that approval or the record that comes with it.",
  },
  {
    q: "Can clinics buy in case quantities?",
    a: "Yes. The 30 mL vial is packed in trays of 25, and licensed suppliers sell it by the tray. Expect to verify a medical license first. Supply is limited, so ask for the current allocation and ship date in writing.",
  },
  {
    q: "Is preserved water safe for everyone?",
    a: "No. Water preserved with benzyl alcohol must not be used in newborns, who need water without preservative. The label also rules out epidural and spinal anesthesia and fluid replacement. A pharmacist can confirm which diluent a particular medicine calls for.",
  },
];

const IN_SPEC = [
  "Lot-specific certificate that matches the vial",
  "Benzyl alcohol at the labeled strength, 0.9% or 1.1%",
  "pH between 4.5 and 7.0",
  "Sterility and endotoxin results for the lot",
  "Intact seal and clear liquid, in the container the label names",
  "Printed lot number and expiry date",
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
              Go straight to: <a href="#one-vial" className={LINK}>buying one vial</a> · <a href="#a-case" className={LINK}>buying a case</a>
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="The clever little vial">
              <P>
                Each milliliter of the familiar Hospira vial holds nine milligrams of benzyl alcohol. That is 0.9%, and it changes what the container is for.
              </P>
              <P>
                Plain sterile water is usually built for one use. You open it, draw what you need and discard the rest. Benzyl alcohol slows the growth of bacteria that might enter through the stopper, so one vial serves many withdrawals. The <Ref href={REF.label}>Hospira label</Ref> calls it a multiple-dose container for diluting or dissolving drugs for injection.
              </P>
              <P>
                This is elegant pharmaceutical engineering, and it was never a consumer hack. Hospitals were already using preserved flushes by the early 1980s. CDC’s <Ref href={REF.cdc}>injection-safety guidance</Ref> gives an opened multi-dose vial up to 28 days, unless its maker says otherwise. That is what makes one vial practical across several weeks.
              </P>
              <P>
                The medicine you mix keeps its own clock, often a shorter one. Its label gives you the date, and our <Link href="/insights/how-to-reconstitute-peptides" className={LINK}>reconstitution guide</Link> shows you where to look.
              </P>
              <P>
                All of it rests on purity. Sterile, preserved to spec and sealed: those three things are what you are paying for. The water is only the carrier.
              </P>
            </Section>

            <Section title="The problem science solved">
              <P>
                In June 1982, <Ref href={REF.mmwr}>CDC published a short report</Ref> from Southern Baptist Hospital in New Orleans and Oregon Health Sciences University in Portland. Sixteen preterm newborns had died. Each had a central catheter, flushed through the day with saline preserved with benzyl alcohol.
              </P>
              <P>
                The dose explained the pattern. These infants took in an estimated 99 to 405 mg per kilogram every day, far more than their bodies could clear. Doctors named the illness gasping syndrome. Once it had a name and a cause, it had a remedy. Both hospitals switched to flushes without preservative, and investigators reported the result:
              </P>
              <blockquote className="my-8 border-l-2 border-accent/50 pl-5 text-lg leading-8 text-ink/60">
                “…similar deaths have not occurred since flush solutions without preservatives have been substituted for those with the benzyl alcohol.”
                <cite className="mt-2 block font-mono text-xs not-italic">CDC, MMWR, 11 June 1982</cite>
              </blockquote>
              <P>
                FDA advised against preserved flushes for newborns, and the finding became a line in capitals on the vial: NOT FOR USE IN NEONATES. The system caught its own edge case and wrote the answer down. It has protected newborns for more than forty years.
              </P>
            </Section>

            <Section title="The improvisation era">
              <P>
                30 mL vials were still available in limited supply, said the <Ref href={REF.ashp}>ASHP shortage bulletin</Ref> of July 2025. It also explained the squeeze: manufacturing delays at Pfizer, Hospira’s owner and the only supplier. Demand from GLP-1 and peptide reconstitution had outrun one manufacturer.
              </P>
              <P>
                So the market improvised. Repackaged vials and house-brand reconstitution solutions reportedly filled the online marketplaces, and fast. They made buying water feel ordinary. By community accounts, they also taught a generation of buyers to ask for a certificate of analysis. That habit is worth keeping.
              </P>
              <P>
                Quality was uneven. In March 2026, independent testing <Ref href={REF.testing}>reportedly found</Ref> 9 of 11 marketplace products outside its limits for pH or benzyl alcohol. One reportedly read pH 8.8, against a ceiling of 7.0 on the Hospira label.
              </P>
              <P>
                pH is the quiet variable. It is one of the conditions that <Ref href={REF.aggregation}>affect whether peptides clump or break down</Ref>, and the vial can look perfect while it happens. You cannot see pH, but you can read it on a certificate. The testing gave buyers the right number to ask for.
              </P>
              <P>
                Marketplace listings reportedly thinned through 2025 and 2026. Regulators, meanwhile, said out loud what the cart already implied: sell the water beside the peptide, and the water is part of the injection. FDA told <Ref href={REF.gram}>Gram Peptides</Ref>: “The sale of these products together demonstrates that you intend for your ‘Bacteriostatic Water for Injection’ to be used in combination for injection.” <Ref href={REF.nuscience}>NuScience</Ref> and <Ref href={REF.txp}>TXP Innovations</Ref> received similar letters. The agency considered those waters unapproved drugs. For a buyer that points one way, to the vial that is approved.
              </P>
              <P>
                The era was the market improvising until the real thing could come back.
              </P>
            </Section>

            <Section title="The real thing is back">
              <P>
                You can stop improvising. Hospira bacteriostatic water is orderable today through licensed suppliers, in limited but real supply. On 22 December 2026, US medical suppliers listed the 30 mL vial as in stock. <Ref href={REF.pfizer}>Pfizer’s availability page</Ref> showed it moving through wholesalers and distributors, with no depletion notice.
              </P>
              <P>
                The <Ref href={REF.fdaShortage}>FDA database</Ref> still reads Currently in Shortage. That is a listing status, and vials are shipping while it stands.
              </P>
              <P>
                Here is where to go. The vial is <Em>Rx only</Em>, and the medical suppliers we checked ask for a license. If you hold one, order direct. If you don’t, start with your pharmacist or clinic.
              </P>
              <P>
                It costs more than the marketplace era did, and vendors report that it costs more than it used to. On 22 December 2026, four US sellers listed 25 vials at $272.95, $499.95, $530.50 and $599. That is about $11 to $24 a vial. The lowest price came from a supplier that checks licenses, so the licensed channel is a good place to start.
              </P>
              <P>
                Cost is not value. This liquid touches every dose drawn from the medicine it dissolves. Set $11 to $24 against a degraded peptide, a repeat order or a vial nobody can vouch for. It is the cheapest insurance in the stack.
              </P>
              <P>
                You are also buying a record. Sterility is a claim about how something was made, and it is only as good as the paper behind it. In 2019 Hospira <Ref href={REF.recall}>recalled a single lot</Ref> because it could not confirm sterilization for some vials. No related harm had been reported. A maker that can find one lot and call it back has a quality system that works.
              </P>
            </Section>

            <Section title="What good buying looks like now">
              <P>
                The advantage is yours. The standard is public, the paperwork exists and asking for it is normal. A lot-specific certificate is how a stranger becomes a supplier. Look for the same six things whether you want one vial or two hundred.
              </P>
              <aside aria-labelledby="in-spec" className="my-8 rounded-2xl border border-ink/20 bg-panel/40 p-6">
                <h3 id="in-spec" className="font-display text-lg font-semibold">What in spec looks like</h3>
                <ul className="mt-4 space-y-3">
                  {IN_SPEC.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-7 text-ink/80">
                      <span aria-hidden className="text-accent">☐</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              <P>
                A note on containers: Hospira’s 30 mL vial is plastic, at 0.9%. Its glass version holds 20 mL, at 1.1%. Both are the real thing.
              </P>

              <h3 id="one-vial" className="scroll-mt-24 pt-6 font-display text-xl font-semibold">If you’re buying one vial</h3>
              <P>
                This is easy again. Take the name of your medicine to a pharmacist and ask two questions. Is bacteriostatic water the right liquid for it? Can you order me a single 30 mL vial?
              </P>
              <P>
                When it arrives, give it one minute. The cap is sealed, the water is clear, and the lot number and expiry date are printed where you can read them. Write the date on the vial when you first open it. That is all “in spec” asks of you at a kitchen table.
              </P>

              <h3 id="a-case" className="scroll-mt-24 pt-6 font-display text-xl font-semibold">If you’re buying a case</h3>
              <P>
                You want a supplier you can put on a form. The 30 mL vial comes in trays of 25, listed on the label as NDC 0409-3977-03. Set up the account before you need it, because license checks come first. One supplier we checked ships prescription items only to a business address.
              </P>
              <P>
                Supply is limited, so ask for three things in writing: your allocation, the ship date and what happens if either changes. Ask whether the order will come from one lot or several, and request a certificate for each. File those with the invoice and your next audit is mostly done. Then settle payment terms and returns, since some suppliers do not take this item back.
              </P>
              <P>
                For everyone, one rule stands on its own. Newborns get water without preservative. It is printed on the vial, and it is the easiest rule here to follow.
              </P>
            </Section>

            <FaqSection faqs={FAQS} />

            <div>
              <p className="mb-3 text-right font-mono text-xs text-ink/60">Status verified 22 December 2026</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <GuideLink audience="b2c" title="Buying one vial">
                  Compare the labels and see what each date on a vial means.
                </GuideLink>
                <GuideLink audience="b2b" title="Buying a case">
                  Build a list of lot and quality questions for your supplier.
                </GuideLink>
              </div>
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

// The destination is a reference site that sells nothing, so neither block
// claims stock or trade terms. data-audience separates the two for analytics.
function GuideLink({ audience, title, children }: { audience: "b2c" | "b2b"; title: string; children: ReactNode }) {
  return (
    <aside data-audience={audience} aria-label={title} className="rounded-2xl border-l-2 border-accent bg-accent/[0.06] p-5 text-[15px] leading-7 text-ink/80">
      <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
      <p className="mt-1">{children}</p>
      <p className="mt-2"><Ref href={REF.guide}>BacteriostaticWater.com →</Ref></p>
      {audience === "b2b" && (
        <p className="mt-1">
          <a href={`mailto:${GUIDE_EMAIL}?subject=Question%20about%20case%20documentation`} className={LINK}>Email the guide a documentation question</a>
        </p>
      )}
    </aside>
  );
}
