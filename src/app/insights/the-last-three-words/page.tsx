import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink, Term, AlsoOn } from "@/components/insight";
import { DocumentedRange } from "@/components/DocumentedRange";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-last-three-words")!;

export const metadata: Metadata = insightMetadata(insight, "What is KPV? The Anti-Inflammatory α-MSH Fragment — Reference Guide");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  pept1: "https://pubmed.ncbi.nlm.nih.gov/18061177/", // Dalmasso et al., Gastroenterology 2008 — PepT1 uptake, nanomolar, DSS/TNBS
  ibd: "https://pubmed.ncbi.nlm.nih.gov/18092346/", // KPV in murine IBD models, Inflamm Bowel Dis 2008
  cornea: "https://pubmed.ncbi.nlm.nih.gov/16965771/", // α-MSH(11-13) corneal epithelial wound healing, role of NO, 2006
  tbi: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0071056", // α-MSH(11-13) attenuates brain injury, PLoS One 2013
} as const;

export default function Article() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family))} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/melanocortins" className="text-accent-amber hover:text-ink">
                Melanocortins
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
            <DocumentedRange id="kpv" />
            <Section title="A hormone that says too much">
              <P>
                The thirteen residues of <Link href="/hormones/alpha-msh" className={LINK}>α-MSH</Link> include a central sequence involved in <Link href="/families/melanocortins" className={LINK}>melanocortin receptor</Link> recognition. The last three residues lie outside it.
              </P>
              <P>
                To test whether that short tail has activity of its own, researchers studied Lys-Pro-Val separately.
              </P>
            </Section>

            <Section title="Cut to the clause">
              <P>
                In α-MSH, the <Term slug="melanocortin">melanocortin</Term> recognition motif is <Em>His-Phe-Arg-Trp</Em>. Count from the other end and you find <Link href="/hormones/kpv" className={LINK}>KPV</Link>, Lys-Pro-Val.
              </P>
              <SequenceDiagram n={nextFigure()} />
              <P>
                A sequence gives you the position of the fragment. To measure activity, investigators exposed cells to KPV and recorded the response.
              </P>
            </Section>

            <Section title="The rule it breaks">
              <P>
                In the intestinal cell experiments, PepT1 transported KPV into the cell. The investigators then measured changes in inflammatory signaling.
              </P>
              <P>
                In <a href={REF.pept1} className={LINK}>Dalmasso and colleagues’ cell experiments</a>, nanomolar KPV reduced NF-κB and MAP kinase activation. The group studied intestinal epithelial cell lines and Jurkat T cells. The concentration describes the culture medium.
              </P>
              <Callout label="Which measurement matters?">Uptake measures entry into the cell. A change in cytokine secretion records a response. Neither measurement gives a binding affinity for each melanocortin receptor.
              </Callout>
            </Section>

            <Section title="How KPV entered the cells">
              <P>
                PepT1 transports dipeptides and tripeptides. In the cell experiments the investigators followed labeled KPV and measured competition for the transporter.
              </P>
              <P>
                The <a href={REF.pept1} className={LINK}>same investigators</a> also studied two mouse models of colitis, induced with DSS or TNBS. They reported lower expression of inflammatory cytokines after oral KPV.
              </P>
              <TransportDiagram n={nextFigure()} />
              <P>
                The <Link href="/insights/getting-the-molecule-in" className={LINK}>delivery question</Link> changes with the intended target. Exposure of intestinal cells tells you little about blood concentrations.
              </P>
            </Section>

            <Section title="What the evidence will and won&rsquo;t support">
              <P>
                A cell assay measures signaling under specified conditions. The mouse experiments measured inflammation after chemically induced colitis. Neither tells you how often patients with inflammatory bowel disease reach remission.
              </P>
              <P>
                Compare KPV with bremelanotide (<Link href="/hormones/pt-141" className={LINK}>PT-141</Link>). The receptor signal behind the approved drug comes from the middle of α-MSH. KPV starts at residue 11, two places beyond that region.
              </P>
            </Section>

            {/* Cross-links */}
            <AlsoOn essay="the-last-three-words" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/kpv" label="KPV — the reference monograph" />
                <CrossLink href="/hormones/alpha-msh" label="α-MSH — the thirteen-residue parent" />
                <CrossLink href="/families/melanocortins" label="Melanocortins — one ligand set, five receptors" />
                <CrossLink href="/hormones/pt-141" label="Bremelanotide — the parent dissected the other way" />
                <CrossLink href="/insights/wrong-end-of-the-hormone" label="Why KPV is not a desire peptide — the HSDD record" />
                <CrossLink href="/insights/getting-the-molecule-in" label="Why peptides need the needle — and why KPV's oral route is the exception" />
                <CrossLink href="/insights/keep-one-clause" label="Keep one clause — the fragment design playbook" />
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

/* ── One sentence, read two ways: the receptor pharmacophore (6–9) vs the KPV tail (11–13) ── */
function SequenceDiagram({ n }: { n: string }) {
  const residues = [
    "Ser", "Tyr", "Ser", "Met", "Glu", "His", "Phe", "Arg", "Trp", "Gly", "Lys", "Pro", "Val",
  ];
  const kind = (i: number) =>
    i >= 5 && i <= 8 ? "core" : i >= 10 ? "kpv" : "context"; // 0-indexed: 5–8 = His-Phe-Arg-Trp, 10–12 = Lys-Pro-Val
  const x = (i: number) => 14 + i * 44;
  return (
    <EssayPlate n={n} family={insight.family} caption={<>The central sequence occupies residues 6–9. The fragment tested separately starts at residue 11.</>}>
      <EssayDiagram plated
        viewBox="0 0 600 156"
        className="mx-auto w-full max-w-lg"
        role="img"
        aria-label="The central sequence at residues 6 to 9 of alpha-MSH is distinct from KPV at residues 11 to 13."
      >
        {residues.map((r, i) => {
          const k = kind(i);
          const fill =
            k === "kpv"
              ? "color-mix(in srgb, var(--accent-amber) 15%, transparent)"
              : k === "core"
                ? "color-mix(in srgb, var(--accent-blue) 12%, transparent)"
                : "var(--surface)";
          const stroke =
            k === "kpv" ? "var(--accent-amber)" : k === "core" ? "var(--accent-blue)" : "var(--color-ink)";
          const strokeOpacity = k === "context" ? 0.14 : 0.7;
          return (
            <g key={i}>
              <text x={x(i) + 20} y="40" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.35" fontSize="10" fontFamily="var(--font-mono, monospace)">{i + 1}</text>
              <rect x={x(i)} y="48" width="40" height="44" rx="8" fill={fill} stroke={stroke} strokeOpacity={strokeOpacity} strokeWidth={k === "kpv" ? 2 : 1} />
              <text x={x(i) + 20} y="75" textAnchor="middle" fill="var(--color-ink)" fillOpacity={k === "context" ? 0.45 : 0.9} fontSize="12.5" fontWeight={k === "context" ? 400 : 600} fontFamily="var(--font-space-grotesk), sans-serif">{r}</text>
            </g>
          );
        })}

        {/* pharmacophore bracket under residues 6–9 */}
        <path d="M 234 104 L 234 110 L 406 110 L 406 104" fill="none" stroke="var(--accent-blue)" strokeOpacity="0.5" strokeWidth="1.5" />
        <text x="320" y="126" textAnchor="middle" fill="var(--accent-blue)" fontSize="12" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">His-Phe-Arg-Trp</text>
        <text x="320" y="141" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="11">the receptor message</text>

        {/* KPV bracket under residues 11–13 */}
        <path d="M 454 104 L 454 110 L 582 110 L 582 104" fill="none" stroke="var(--accent-amber)" strokeOpacity="0.75" strokeWidth="1.5" />
        <text x="518" y="126" textAnchor="middle" fill="var(--accent-amber)" fontSize="12" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Lys-Pro-Val — KPV</text>
        <text x="518" y="141" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="11">the tail, kept</text>
      </EssayDiagram>
    </EssayPlate>
  );
}

/* ── Gut delivery: PepT1 (induced in inflammation) carries KPV in, where it blocks NF-κB from within ── */
function TransportDiagram({ n }: { n: string }) {
  return (
    <EssayPlate n={n} family={insight.family} caption={<>Dalmasso and colleagues measured peptide uptake, inflammatory signaling and cytokine secretion in cell cultures.</>}>
      <EssayDiagram plated
        viewBox="0 0 520 372"
        className="mx-auto w-full max-w-md"
        role="img"
        aria-label="PepT1 transported KPV into cultured cells. Investigators reported reduced activation of NF-κB and MAP kinase pathways."
      >
        {/* lumen */}
        <rect x="20" y="12" width="480" height="44" rx="10" fill="var(--surface-deep)" stroke="var(--color-ink)" strokeOpacity="0.1" />
        <text x="36" y="39" fill="var(--color-ink)" fillOpacity="0.42" fontSize="10.5" fontFamily="var(--font-mono, monospace)" letterSpacing="0.12em">GUT LUMEN · INFLAMED</text>
        <rect x="226" y="21" width="68" height="24" rx="12" fill="color-mix(in srgb, var(--accent-amber) 16%, transparent)" stroke="var(--accent-amber)" strokeWidth="1.5" />
        <text x="260" y="38" textAnchor="middle" fill="var(--color-ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">KPV</text>

        {/* membrane leaflets + PepT1 channel */}
        <line x1="20" y1="68" x2="500" y2="68" stroke="var(--color-ink)" strokeOpacity="0.18" strokeWidth="2.5" />
        <line x1="20" y1="82" x2="500" y2="82" stroke="var(--color-ink)" strokeOpacity="0.18" strokeWidth="2.5" />
        <rect x="232" y="60" width="56" height="30" rx="8" fill="color-mix(in srgb, var(--accent-amber) 14%, transparent)" stroke="var(--accent-amber)" strokeWidth="2" />
        <text x="260" y="79" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">PepT1</text>
        <text x="300" y="79" fill="var(--color-ink)" fillOpacity="0.5" fontSize="10" fontFamily="var(--font-mono, monospace)">← induced in the inflamed colon</text>

        {/* transport arrow through the channel */}
        <line x1="260" y1="45" x2="260" y2="60" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="260" y1="90" x2="260" y2="106" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M 255 98 L 260 106 L 265 98" fill="none" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="2" />

        {/* cell body */}
        <rect x="20" y="96" width="480" height="264" rx="14" fill="var(--panel)" stroke="var(--color-ink)" strokeOpacity="0.1" />
        <text x="36" y="119" fill="var(--color-ink)" fillOpacity="0.35" fontSize="10" fontFamily="var(--font-mono, monospace)" letterSpacing="0.12em">EPITHELIAL CELL · CYTOPLASM</text>

        {/* KPV, entered */}
        <rect x="226" y="132" width="68" height="26" rx="13" fill="color-mix(in srgb, var(--accent-amber) 16%, transparent)" stroke="var(--accent-amber)" strokeWidth="1.5" />
        <text x="260" y="150" textAnchor="middle" fill="var(--color-ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">KPV</text>

        {/* inhibition tee KPV ⊣ IKK */}
        <line x1="260" y1="158" x2="260" y2="172" stroke="var(--accent-amber)" strokeOpacity="0.85" strokeWidth="2" />
        <line x1="246" y1="172" x2="274" y2="172" stroke="var(--accent-amber)" strokeOpacity="0.85" strokeWidth="2.5" />

        {/* IKK node */}
        <rect x="168" y="176" width="184" height="46" rx="12" fill="var(--surface)" stroke="var(--color-ink)" strokeOpacity="0.2" />
        <text x="260" y="198" textAnchor="middle" fill="var(--color-ink)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">MAP kinase signaling</text>
        <text x="260" y="214" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="11">reduced activation</text>

        {/* arrow → NF-κB */}
        <line x1="260" y1="222" x2="260" y2="238" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M 255 230 L 260 238 L 265 230" fill="none" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="2" />

        {/* NF-κB node */}
        <rect x="150" y="240" width="220" height="44" rx="12" fill="var(--surface)" stroke="var(--color-ink)" strokeOpacity="0.2" />
        <text x="260" y="267" textAnchor="middle" fill="var(--color-ink)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">NF-κB activation reduced</text>

        {/* arrow → nucleus */}
        <line x1="260" y1="284" x2="260" y2="300" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M 255 292 L 260 300 L 265 292" fill="none" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="2" />

        {/* nucleus */}
        <rect x="118" y="302" width="284" height="52" rx="24" fill="var(--surface-deep)" stroke="var(--color-ink)" strokeOpacity="0.22" strokeWidth="1.5" />
        <text x="260" y="324" textAnchor="middle" fill="var(--color-ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Cytokine secretion decreased</text>
        <text x="260" y="343" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.55" fontSize="11.5">cell culture readout</text>
      </EssayDiagram>
    </EssayPlate>
  );
}
