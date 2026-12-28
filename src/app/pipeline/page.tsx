import { CorrectionLink } from "@/components/CorrectionLink";
import { Landscape } from "./Landscape";
import { JsonLd } from "@/components/JsonLd";
import { pipelineLd } from "@/lib/jsonld";
import landscape from "./q4-2026.json";
import { Ladder } from "./Ladder";
import { getFamily } from "@/lib/families";
import { pipelinePosition, readoutReason } from "@/lib/pipeline";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { Kicker } from "@/components/Kicker";
import { outlooks } from "@/components/ResearchOutlook";

import { HORMONES, type Hormone } from "@/lib/hormones";
import { LIVE_EVIDENCE, LIVE_EVIDENCE_RETRIEVED } from "@/lib/evidence-live";
import { regulatoryFor } from "@/lib/regulatory";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({
  path: "/pipeline",
  title: "Peptide trial pipeline",
  description:
    "Compare registered studies, evidence tiers, regulatory milestones and trial results across the peptide catalog.",
});

function row(h: Hormone) {
  const { name, slug, evidence, family } = h;
  const outlook = outlooks[slug];
  const position = pipelinePosition(slug, outlook?.phase, outlook?.noTrial);
  const reg = regulatoryFor(slug);
  return {
    name,
    slug,
    tier: evidence ?? "Unrated",
    family: getFamily(family)?.name ?? family,
    ...position,
    note: outlook?.noTrial ? outlook.record : position.note,
    record: position.stage === 4 ? "CagriSema combination filing" : outlook?.record,
    year: outlook?.year ?? null,
    readout: outlook?.readout ?? readoutReason(slug),
    url: position.stage === 5 ? reg?.source?.url : LIVE_EVIDENCE[slug]?.urls.trials,
  };
}

export default function Pipeline() {
  return (
    <>
      <JsonLd data={pipelineLd(landscape.total)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <Container className="page-intro">
          <h1 className="page-title">The peptide trial pipeline</h1>
          <p className="page-summary">
            Follow catalog molecules from registered studies to US regulatory milestones.
          </p>
        </Container>
        <Container className="pb-12">
          <Kicker>Clinical development</Kicker>
          <h2 id="phase-ladder" className="scroll-mt-24 font-display text-2xl font-semibold">
            Trials by phase
          </h2>
          <p id="phase-key" className="my-4 max-w-prose text-sm leading-6 text-secondary">
            Registry snapshot · {LIVE_EVIDENCE_RETRIEVED}. The filled cell marks the furthest documented
            stage. Registry matches count interventional trials only. P1–P4 break them down by phase. Searches include analogs, so
            counts alone cannot establish a stage. Filed refers to the combination product. Unconfirmed means
            no stage could be verified. Trial records checked December 13, 2026. Primary completion marks
            the last data collection for the primary outcome. Results may appear later. Readout sorts by
            estimated primary completion year, with undated rows last within each group.
          </p>
          <a className="mb-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4" href="#q4-2026">Q4 2026 landscape and downloads ↓</a>
          <Ladder rows={HORMONES.map(row)} />
          <CorrectionLink path="/pipeline" />
        </Container>
        <Landscape />
      </main>
      <SiteFooter />
    </>
  );
}
