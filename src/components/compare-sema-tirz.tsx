import Link from "next/link";
import type { ReactNode } from "react";
import { Section, P, Callout, LINK } from "@/components/insight";
import { SEMA_TIRZ_COMPARISON, SEMA_TIRZ_SOURCES } from "@/lib/compare-editorials";

function Source({ id, children }: { id: keyof typeof SEMA_TIRZ_SOURCES; children: ReactNode }) {
  return (
    <a href={SEMA_TIRZ_SOURCES[id].url} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

export function SemaTirzComparison() {
  return (
    <div className="mt-12 max-w-3xl space-y-12">
      <div>
        <p className="text-xs leading-6 text-ink/50">
          Evidence synthesis:{" "}
          <time dateTime={SEMA_TIRZ_COMPARISON.updated}>{SEMA_TIRZ_COMPARISON.updated}</time>
        </p>
        <nav aria-label="On this comparison" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className={LINK} href="#same-brake">The same brake</a>
          <a className={LINK} href="#bowel">The bowel experience</a>
          <a className={LINK} href="#fades">Why it fades</a>
          <a className={LINK} href="#gip">What GIP may add</a>
          <a className={LINK} href="#next">The next molecules</a>
          <a className={LINK} href="#sources">Sources</a>
        </nav>
      </div>

      <Callout label="What the trial measured">
        The open-label <Source id="surmount5">SURMOUNT-5 trial</Source> randomly assigned participants to{" "}
        <Link href="/hormones/tirzepatide" className={LINK}>tirzepatide</Link> or{" "}
        <Link href="/hormones/semaglutide" className={LINK}>semaglutide</Link>. The primary outcome was
        percentage change in body weight. The trial did not isolate how much of that change came from slower gastric emptying.
      </Callout>

      <div id="same-brake" className="scroll-mt-24">
        <Section title="What moved more slowly in the first hour?">
          <P>
            One way to estimate how fast a meal leaves the stomach is to give paracetamol with it and
            measure how much reaches the bloodstream. In a study of oral semaglutide in 15 people with
            type 2 diabetes, <Source id="oralSemaGe">Dahl and colleagues</Source> measured 31% lower
            paracetamol exposure in the first hour than with placebo. That percentage describes drug
            absorption. It does not measure the fraction of the meal left in the stomach.
          </P>
          <P>
            The observation window matters. In a separate semaglutide study,{" "}
            <Source id="semaGe">Hjerpsted and colleagues</Source> found a delay in the first hour.
            Across the full five hours after the meal, gastric emptying was similar to placebo.
          </P>
        </Section>
      </div>

      <div id="bowel" className="scroll-mt-24">
        <Section title="What participants reported">
          <P>
            In <Source id="surmount5">SURMOUNT-5</Source>, gastrointestinal events were the most common
            adverse events in both groups. Most were mild or moderate and occurred as doses increased.
            The timing of nausea, vomiting, diarrhea or constipation alone cannot tell you how fast a
            participant’s stomach emptied.
          </P>
          <P>
            An endoscopy answers a different question. In{" "}
            <Source id="clinical">a review of GLP-1 receptor agonists</Source>, Jalleh and colleagues
            found that people taking these drugs more often had material left in the stomach at upper
            endoscopy. Aspiration was rare.
          </P>
        </Section>
      </div>

      <div id="fades" className="scroll-mt-24">
        <Section title="Where the two-week figure comes from">
          <P>
            <Source id="tirzGe">Urva and colleagues</Source> compared tirzepatide with semaglutide in
            mice. Both slowed gastric emptying after a single dose. After two weeks of treatment the
            researchers no longer detected that effect in the mice.
          </P>
          <P>
            The four-week human study in the same paper tested tirzepatide, dulaglutide and placebo.
            The delay diminished with repeated doses in healthy participants. In participants with type 2
            diabetes who received increasing doses of tirzepatide, some delay remained.
          </P>
          <P>
            A third drug illustrates why a smaller effect matters.{" "}
            <Source id="liraTachy">Halawi and colleagues</Source> measured how long it took half a solid
            meal to leave the stomach. With liraglutide, the delay was smaller at week 16 than at week 5,
            yet still significant compared with placebo. None of these time points predicts when nausea
            will resolve for an individual.
          </P>
        </Section>
      </div>

      <div id="gip" className="scroll-mt-24">
        <Section title="What the GIP experiments tested">
          <P>
            <Source id="giNausea">Borner and colleagues</Source> studied mice, rats and musk shrews.
            Across those models, activating GIP receptors reduced illness behavior or vomiting triggered
            by GLP-1 receptor activation. To isolate that effect in humans, researchers would need to
            vary GIP activity while holding other factors constant. Comparing the two drugs changes{" "}
            <Link href="/insights/not-two-drugs-in-one" className={LINK}>more than one receptor interaction</Link>.
          </P>
        </Section>
      </div>

      <div id="next" className="scroll-mt-24">
        <Section title="Does a third receptor change tolerability?">
          <P>
            <Link href="/hormones/retatrutide" className={LINK}>Retatrutide</Link> adds glucagon receptor
            activation to GIP and GLP-1 receptor activity. The{" "}
            <Link href="/insights/the-triple-agonist" className={LINK}>three targets</Link> explain the
            nickname GLP-3. It names no specific receptor.
          </P>
          <P>
            To check whether a <Link href="/insights/mechanism-is-not-proof" className={LINK}>proposed
            mechanism</Link> improves tolerability, look at the comparator and the events people reported.
            In the <Source id="reta2">phase 2 obesity trial</Source> and{" "}
            <Source id="reta3">TRIUMPH-1</Source>, the comparator was placebo. Gastrointestinal events
            remained the most common adverse events.
          </P>
        </Section>
      </div>

      <div id="sources" className="scroll-mt-24">
        <Section title="Sources">
          <ul className="space-y-3 text-sm leading-6 text-ink/60">
            {(Object.keys(SEMA_TIRZ_SOURCES) as (keyof typeof SEMA_TIRZ_SOURCES)[]).map((id) => (
              <li key={id}>
                <a href={SEMA_TIRZ_SOURCES[id].url} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {SEMA_TIRZ_SOURCES[id].title}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}
