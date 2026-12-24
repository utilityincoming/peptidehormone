import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-rail-that-kept-dying")!;

export const metadata: Metadata = insightMetadata(insight, "Peptides, Bitcoin and HGH: How the Gray Market Got Paid — Reference Guide");

const SOURCES = {
  rawDeal: {
    url: "https://www.justice.gov/archive/opa/pr/2007/September/07_crm_753.html",
    title: "DOJ, “International Law Enforcement Operation Targets Underground Manufacture of Anabolic Steroids” (Operation Raw Deal), 24 Sept 2007",
  },
  gearGrinder: {
    url: "https://www.legistorm.com/stormfeed/view_rss/385816/organization/95775/title/dea-leads-largest-steroid-bust-in-history-82-percent-of-all-dea-seized-and-analyzed-steroids-in-us-are-manufactured-in-mexico-large-majority-of-those-come-from-targets-in-operation-gear-grinder.html",
    title: "DEA, “DEA Leads Largest Steroid Bust in History” (Operation Gear Grinder), 15 Dec 2005",
  },
  chainalysis: {
    url: "https://www.chainalysis.com/blog/gray-market-peptide-crypto-boom/",
    title: "Chainalysis, “Inside the $100M Gray Market Peptide Crypto Boom,” 4 June 2026",
  },
  fortune: {
    url: "https://fortune.com/2026/06/04/peptides-crypto-looksmaxxing-economy-chainalysis-report-100-million/",
    title: "Fortune, “I bought peptides with crypto,” 4 June 2026",
  },
  importAlert: {
    url: "https://www.accessdata.fda.gov/cms_ia/importalert_204.html",
    title: "FDA Import Alert 66-71, 7 April 2026",
  },
  chokePoint: {
    url: "https://www.justice.gov/d9/testimonies/witnesses/attachments/2014/07/17/07-17-14-civ-delery-testimony-re-operation-choke-point.201487134.pdf",
    title: "US Department of Justice, Stuart Delery’s House testimony on Operation Choke Point, 17 July 2014",
  },
  chokePointReview: {
    url: "https://www.judiciary.senate.gov/download/2015-07-08-opr-letter-to-congresspdf",
    title: "DOJ Office of Professional Responsibility, letter on Operation Choke Point, 7 July 2015",
  },
  libertyReserve: {
    url: "https://www.reuters.com/article/technology/us-accuses-currency-exchange-of-laundering-6-billion-idUSBRE94R0KQ/",
    title: "Reuters, “US accuses currency exchange of laundering $6 billion,” May 2013",
  },
  chargebacks: {
    url: "https://www.tagada.io/payments/supplements/chargebacks",
    title: "Tagada, “Supplement Chargebacks: 2026 Thresholds and Prevention”",
  },
  ghTherapy: {
    url: "https://en.wikipedia.org/wiki/Growth_hormone_therapy",
    title: "Wikipedia, “Growth hormone therapy” (Protropin 1985, Humatrope 1987, Chinese brands)",
  },
} as const;

function Ref({ to, children }: { to: keyof typeof SOURCES; children: ReactNode }) {
  return <a href={SOURCES[to].url} target="_blank" rel="noopener noreferrer" className={LINK}>{children}</a>;
}

const EVENTS: readonly (readonly [year: string, event: string])[] = [
  ["2005", "Operation Gear Grinder"],
  ["2007", "Operation Raw Deal"],
  ["2007", "E-gold indicted"],
  ["2008", "E-gold founders plead guilty"],
  ["2013", "Liberty Reserve indicted"],
  ["2013", "Operation Choke Point subpoenas"],
  ["2013", "Silk Road seized"],
  ["2013–16", "Vendors begin listing BTC"],
  ["2017–21", "Stablecoins enter the mix"],
  ["2026", "Stablecoins dominate wholesale"],
];

function RailTimeline({ n }: { n: string }) {
  const y = (i: number) => 24 + i * 36;
  return (
    <EssayPlate n={n} family={insight.family}
      caption="Each enforcement action closed a route. The rail moved with the route, not ahead of it."
      credit="Drawn for this essay from the sources it links in the text. A schematic, not deposited data."
      textVersion={
        <ul className="list-disc space-y-1 pl-5">
          {EVENTS.map(([year, event]) => <li key={event}>{year}: {event}</li>)}
        </ul>
      }>
      <EssayDiagram plated smallestLabel={14} viewBox={`0 0 360 ${y(EVENTS.length - 1) + 24}`} className="mx-auto w-full max-w-md" role="img"
        aria-label="A timeline of ten events from Operation Gear Grinder in 2005 to stablecoins dominating wholesale orders in 2026">
        <line x1="88" y1={y(0)} x2="88" y2={y(EVENTS.length - 1)} stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" />
        {EVENTS.map(([year, event], i) => (
          <g key={event}>
            <text x="70" y={y(i) + 5} textAnchor="end" fill="var(--color-ink)" fillOpacity="0.7" fontSize="14">{year}</text>
            <circle cx="88" cy={y(i)} r="6" fill="var(--accent-blue)" />
            <text x="106" y={y(i) + 5} fill="var(--color-ink)" fontSize="15">{event}</text>
          </g>
        ))}
      </EssayDiagram>
    </EssayPlate>
  );
}

export default function Article() {
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family))} />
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
            <div className="space-y-4">
              <P>
                Before there was a wallet address, there was a folded bill in an envelope. Buyers mailed cash to a PO box and hoped. Others sent a Western Union transfer under a first name that was not theirs, because a surname would have to match an ID at the counter. In the 2000s the envelope gave way to e-gold, then Liberty Reserve, and for a few years those worked well enough that people stopped thinking about the rail at all.
              </P>
              <P>
                The rail is the part of this history that gets skipped. Crypto did not teach this market to exist. It arrived as the fourth or fifth attempt at a payment channel for goods that banks and card networks would not underwrite — and it is the first one that has survived contact with the people trying to close it.
              </P>
              <P>
                That is the defensible version of a claim usually stated more loosely: that the protein drugs hardest to get have always been bought with crypto, growth hormone first among them. Three corrections make it a better story than the slogan, and the corrections are the article.
              </P>
            </div>

            <Section title="The first correction: “always” is doing too much work">
              <P>
                Bitcoin’s genesis block is from January 2009. The underground growth hormone trade is older than that by two decades, and its payment history is a list of things that got shut down.
              </P>
              <P>
                Consider what actually preceded the wallets. In December 2005 the DEA closed a 21-month investigation called <Ref to="gearGrinder">Operation Gear Grinder</Ref> against eight Mexican manufacturers selling veterinary-labelled steroids across the border. The agency said 82 percent of the steroids it seized and analysed in the United States had been made in Mexico, most of them by the eight targets. The Mexican pharmacy era ended in a single morning.
              </P>
              <P>
                Buyers moved to Chinese raw powder and home brewing. In September 2007 the DEA answered that with <Ref to="rawDeal">Operation Raw Deal</Ref>: 124 arrests, 56 labs, 11.4 million dosage units and 242 kilograms of Chinese-origin powder, with an FBI official tracing the upstream supply to approximately 30 laboratories in China. The agency had learned to read the supply chain, which meant the supply chain had to become harder to read.
              </P>
              <P>
                The payment rail was already collapsing underneath it. A federal grand jury indicted e-gold that April. Its founders pleaded guilty to unlicensed money transmission in 2008 and the service wound down. Liberty Reserve, Costa Rica-based, became popular after that shutdown, and in May 2013 the United States <Ref to="libertyReserve">indicted it over more than $6 billion</Ref>.
              </P>
              <P>
                The same spring, the Department of Justice was running <Ref to="chokePoint">Operation Choke Point</Ref>, its program of subpoenaing banks and payment processors over consumer fraud. A House Oversight staff report in May 2014 said it forced banks to drop lawful merchants. The department denied that, and its <Ref to="chokePointReview">internal ethics review</Ref> reported in July 2015 that it had found no evidence of improper pressure on lawful businesses. Card networks were already risk-averse. The program gave acquirers a reason to be more so.
              </P>
              <RailTimeline n="01" />
              <P>
                By 2013 the pattern was legible to anyone paying attention: every centralized rail eventually gets a court date. Bitcoin’s contribution was not anonymity, which it largely lacks, but the absence of a defendant. There is no company to indict. That is the whole of its early appeal here, and it is why the steroid boards of the mid-2010s made the switch one source at a time, over the loud complaints of people who had been fine with a money order.
              </P>
            </Section>

            <Section title="The second correction: the best growth hormone is bought with insurance">
              <P>
                Pharma somatropin moves on prescriptions, prior authorizations and pharmacy benefit managers. Nobody pays list price for Genotropin in BTC. What crypto buys is the tier below — the generic and the “research” grade — and that tier has its own history, which is why growth hormone is the right molecule to argue about.
              </P>
              <P>
                In 1985 the FDA halted distribution of cadaver-derived growth hormone after recipients began dying of Creutzfeldt-Jakob disease, a prion contamination the extraction process could not clear. <Ref to="ghTherapy">Recombinant product arrived the same year</Ref>. Genentech’s Protropin carried 192 amino acids, one more than the human hormone, because the bacterial expression system left a methionine on the front. Humatrope, two years later, was the 191-residue sequence.
              </P>
              <P>
                The 191-versus-192 distinction became the first identity question a buyer could hold in their hand, and it never went away. Chinese manufacturers industrialized the cheap tier from the late 1990s — GeneScience’s Jintropin in 1998, then Ansomone, Hygetropin, Kefei — and with volume came colour tops, unmarked vials and a counterfeit problem that ran ahead of any testing infrastructure. A lyophilized vial of the wrong sequence looks exactly like the right one.
              </P>
              <P>
                Growth hormone also sits in a different legal category from every research peptide, and that is what makes it the purest case rather than a footnote. It is a licensed biologic. When the FDA republished <Ref to="importAlert">Import Alert 66-71</Ref> on 7 April 2026 it called imported lyophilized HGH a finished biologic drug product rather than an active ingredient, which removes it from the 503A and 503B compounding exemptions entirely. Compounding pharmacies cannot route around it. Shipments from six named firms on the alert’s Red List can be detained without physical inspection. The document logs the disguises: HGH manifested as L-alanine, as glutathione, as “peptides N.E.C.,” as general-purpose reagent.
              </P>
              <P>
                The penalties are not the ones people assume. The alert cites Section 303(e)(1) of the Food, Drug and Cosmetic Act, under which distributing HGH for bodybuilding or anti-aging carries up to five years, and ten where the recipient is a minor.
              </P>
              <P>
                Eight days later, on 15 April 2026, the FDA gave notice that twelve peptides would come off Category 2 of the do-not-compound list, BPC-157 and TB-500 among them. Two categories, two outcomes, in the same fortnight: the peptides moved off a list, and growth hormone stayed where it was.
              </P>
              <P>
                So the market that needed a rail was never the pharmacy shelf. It was high-value, cold-chain, prescription-gated and legally ambiguous at once — four properties that together read to a card processor as “decline.”
              </P>
            </Section>

            <Section title="The card side has a number">
              <P>That reading is not a vibe. It is a threshold.</P>
              <P>
                Visa’s acquirer monitoring program <Ref to="chargebacks">tightened its US dispute threshold to 1.5 percent</Ref> of settled transactions on 1 April 2026, measured on fraud plus disputes, with a floor of 1,500 combined events per month. The same merchant-processing guidance traces supplement disputes mostly to forgotten subscriptions, unclear trials, unrecognised descriptors and products that did not work. Processors usually act before Visa does, and one published set of nutraceutical terms asks for a rate under 2 percent just to approve the account.
              </P>
              <P>
                Add a product that is not an approved drug and a customer who may not recognise a charge from a Chinese storefront and the arithmetic stops working. A rail that cannot decline a transaction has an obvious appeal.
              </P>
            </Section>

            <Section title="The third correction: it is not bitcoin any more">
              <P>
                <Ref to="chainalysis">Chainalysis</Ref>, which tracks wallets attributed to these vendors, puts the ecosystem at roughly $1 million per quarter through 2024. Inflows went to $12 million in Q4 2025 and $32 million in Q1 2026, a 159 percent quarter-on-quarter jump and about a 700 percent increase on the year. The firm projects $39 million for Q2 and a run rate past $100 million annualized.
              </P>
              <P>
                That is the volume story. The asset story points away from the slogan. When Chainalysis isolated vendors averaging deposits of $1,000 or more, the mix flipped to a stablecoin majority. Above the retail tier the wholesale orders are denominated in dollars on a chain rather than in an asset that can move 15 percent between invoice and settlement.
              </P>
              <P>
                <Ref to="fortune">Fortune’s reporter</Ref> did not use bitcoin either. Quoted $49 for the product plus $60 for overnight shipping, the reporter paid in USDC. The vendor had also suggested Alipay. Bitcoin is now the retail and sentimental rail — the one an influencer’s bio links to — while the wholesale orders lean on stablecoins.
              </P>
            </Section>

            <Section title="What the money bought">
              <P>
                The provenance finding is the strangest part of the 2026 data. Some of the Chinese manufacturers behind these storefronts were, until recently, selling fentanyl and amphetamine precursors to trafficking networks. Chainalysis traced Shanghai Sigma Audley to over $1 million in bitcoin in a single year, $130,000 of it directly from darknet vendors, plus $3.59 million in stablecoins with exposure to a cartel-linked laundering operation. In early 2025 the company began posting on Reddit, steroidsourcetalk.cc and looksmax.org under the same +86 contact number it had used for precursors. It was selling growth hormone and retatrutide by mid-year and had shut down by September. Bigreat Technology ran the mirror-image play, spinning up a Zhengzhou alter ego called DEPU for peptides while its precursor business kept supplying Russian darknet markets.
              </P>
              <P>
                The pivot is arithmetic. A precursor supplier sells to a cartel that captures the retail margin. A peptide supplier sells to a teenager with a phone and captures it himself, at lower legal risk. In 2007 the FBI counted approximately 30 laboratories in China; the suppliers of 2026 have WhatsApp.
              </P>
            </Section>

            <Section title="The worked example, and the thing that did not scale">
              <P>
                In a GLP-1 community forum this year, a hyped batch of 30mg retatrutide went out from a supplier the community trusted, with a clean certificate of analysis for mass and purity. A buyer submitted a vial independently for sterility. The batch failed.
              </P>
              <P>
                The certificate was not forged. It answered the question it was asked. Mass is a mass spectrometry question and purity is an HPLC question. Together they will tell you the peptide is the right mass and 99 percent pure while saying nothing about whether anything is living in the water you will reconstitute it with. Sterility needs a different assay. Vendors post the cheap certificate because it is the one buyers have learned to ask for.
              </P>
              <P>
                Janoshik, the Czech laboratory that functions as the de facto referee for this market, has received over $12 million in crypto since 2023. Its monthly inflows grew more than sixfold, from about $187,000 to $502,000. Per-buyer testing spend fell an estimated 88 percent, to $8. The laboratory is busier than ever and the average buyer verifies less.
              </P>
              <P>Which is the better signal: the rail that carried the money, or the lot number on the vial?</P>
            </Section>

            <Section title="The uncertainty worth naming">
              <P>
                Attribution is the soft spot. Chainalysis identifies wallets heuristically, and the per-buyer testing figure is an estimate built from those attributions rather than a counted total. A vendor who has moved to a new wallet cluster reads as a decline in testing rather than a change of address. The magnitude is a modelled number and should be read as one.
              </P>
            </Section>

            <Section title="→ Check the lot, not the wallet">
              <P>
                Payment method tells you what a vendor is willing to risk with a bank. It tells you nothing about what is in the vial. Those two properties came bundled for a decade because the same small operators who would take a chance on a processor also had a reputation to protect on a forum. Scale separated them.
              </P>
              <P>
                The checkable things are a certificate matched to a lot number, an assay list that includes sterility rather than only purity, and a laboratory whose name you can look up independently of the vendor’s page. <Link href="/insights/how-to-read-a-peptide-coa" className={LINK}>How to read a peptide COA</Link> walks through an annotated example. <Link href="/insights/bacteriostatic-water-the-water-that-came-back" className={LINK}>The water that came back</Link> covers the diluent, which is where a sterility failure usually starts.
              </P>
            </Section>

            <AlsoOn essay={insight.slug} />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/how-to-read-a-peptide-coa" label="How to read a peptide COA: what the certificate can and can’t prove" />
                <CrossLink href="/insights/bacteriostatic-water-the-water-that-came-back" label="The water that came back" />
                <CrossLink href="/insights/where-the-powder-comes-from" label="Where the powder comes from" />
                <CrossLink href="/insights/insulin-to-the-peptide-boom" label="From insulin to the peptide boom" />
                <CrossLink href="/insights/two-ways-to-ask-for-growth" label="Two ways to ask for growth" />
              </ul>
            </div>

            <div id="sources" className="scroll-mt-24">
              <Section title="Sources">
                <ul className="space-y-3 text-sm leading-6 text-ink/60">
                  {Object.values(SOURCES).map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className={LINK}>{source.title}</a>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>
          </article>
          <EssayClose post={insight} />
        </Container>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}
