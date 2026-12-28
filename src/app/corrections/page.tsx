import { corrections } from "@/lib/corrections";
import { JsonLd } from "@/components/JsonLd";
import { standalonePageLd } from "@/lib/jsonld";
import Link from "next/link";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { LINK } from "@/components/insight";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({
  path: "/corrections",
  title: "Corrections",
  description: "Dated changes to Peptide Hormone, with the affected pages, the corrected claims and the records behind each change.",
});

export default function Corrections() {
  return <>
    <JsonLd data={standalonePageLd("/corrections", "Corrections")} />
    <SiteHeader />
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Container className="max-w-3xl py-16">
        <h1 className="page-title">Corrections</h1>
        <p className="page-summary">Each entry links to the corrected page and the record behind the change.</p>
        {Array.from(new Set(corrections.map(item => item.date))).map(date => <div key={date}>
          <h2 className="mt-10 font-display text-xl font-semibold"><time dateTime={date}>
            {new Date(date).toLocaleDateString("en-US", {dateStyle:"long", timeZone:"UTC"})}
          </time></h2>
          {corrections.filter(item => item.date === date).map(item => <section id={item.id} key={item.id} className="scroll-mt-24 space-y-3 border-b border-ink/10 py-6">
            <h3 className="font-display text-2xl font-semibold"><Link className={LINK} href={item.path}>{item.title}</Link></h3>
            <p className="leading-7">{item.change}</p>
            <a href={item.url} className={LINK}>{item.source}</a>
          </section>)}
        </div>)}
        <p className="mt-8"><Link href="/methodology" className={LINK}>Methodology and contact information →</Link></p>
      </Container>
    </main>
    <SiteFooter />
  </>;
}
