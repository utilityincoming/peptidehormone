import { figureRegistry } from "@/lib/figure-registry";
import { NO_AFFILIATE } from "@/lib/trust";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { NEUTRAL_PAIR } from "@/lib/figure-palette";
import { Container, Wordmark, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { aboutPageLd } from "@/lib/jsonld";
import { HORMONES, getHormone } from "@/lib/hormones";
import { FAMILIES } from "@/lib/families";

const MOLECULES = HORMONES.length;
const FAMILY_COUNT = FAMILIES.length;

const DESCRIPTION =
  "The body already speaks in peptides — short chains of amino acids that carry almost every instruction worth giving. This is why Peptide Hormone exists: to map that language, and the engineering now rewriting it, with equal parts wonder and rigor.";

export const metadata: Metadata = pageMetadata({
  path: "/why-peptides",
  title: "Why peptides",
  // The visible lede runs long; the snippet gets its own sentence-length version.
  description: "The body already speaks in peptides. Why this reference exists: to map that language, and the engineering now rewriting it, with wonder and with rigor.",
});

export default function WhyPeptides() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd
        data={aboutPageLd({
          path: "/why-peptides",
          name: "Why peptides",
          crumb: "Why peptides",
          description: DESCRIPTION,
        })}
      />
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Why peptides
            </h1>
            <p className="mt-5 text-lg leading-8 text-ink/70">{DESCRIPTION}</p>
            <Wordmark className="manifesto-signature" />
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section kicker="Signaling biology" title="The body's shortest sentences">
              <P>
                Before there were drugs, there was the signal. Strip away the machinery
                and almost every instruction the body gives itself is a short chain of
                amino acids — a dozen residues, sometimes three, carrying a message
                between cells that have no other way to talk. <Em>Eat.</Em>{" "}
                <Em>Stop eating.</Em> <Em>Grow.</Em> <Em>Heal this.</Em>{" "}
                <Em>Sleep now.</Em> The vocabulary is tiny and the reach is enormous, and
                that disproportion is the single most interesting fact in the field.
              </P>
              <P>
                Brevity is not a limitation here; it is the design. A hormone is a
                sentence, and a sentence that never ends stops carrying information. So
                the body writes short and destroys fast — most of these molecules are
                taken apart within minutes of being made, on purpose, so the next
                instruction can mean something different from the last.
              </P>
              <SignalLadder n={nextFigure()} />
            </Section>

            <Section kicker="Drug development" title="Then medicine learned the grammar">
              <P>
                For most of a century that was the end of the story: a beautiful
                signaling language nobody could write in. The very properties that make
                peptides good messengers — small, fragile, gone in minutes — make them
                terrible drugs. You cannot swallow one, and injecting one buys you a few
                minutes of effect.
              </P>
              <P>
                Then, in the span of about fifteen years, the field learned to write.
                Native <Link href="/hormones/glp-1" className={LINK}>GLP-1</Link> survives
                roughly two minutes;{" "}
                <Link href="/hormones/semaglutide" className={LINK}>semaglutide</Link>{" "}
                carries the same message to the same receptor for about a week. That is a
                five-thousand-fold gap, and it was not won by making the molecule tougher
                — it was won by attaching it to something the body had already decided to
                keep. The same inversion is now producing pills where only needles worked,
                molecules that hit two receptors at once, and cadences stretching toward
                monthly.
              </P>
              <Callout label="The thesis">
                The interesting frontier is not any single molecule. It is that a
                signaling language the body has used for hundreds of millions of years
                turned out to be <Em>writable</Em> — and we are early enough in that
                turn that most of what will be built has not been built yet.
              </Callout>
            </Section>

            <Section kicker="Editorial standards" title="What a reference owes you">
              <P>
                A paper reports a change in a mouse. By the time the finding reaches a product
                description, the mouse has sometimes disappeared. Check the species in the
                methods section before you carry a result over to people.
              </P>
              <P>
                The catalog covers {MOLECULES} molecules across {FAMILY_COUNT} signaling families,
                every mechanism traced to primary literature and cited by PMID, every
                compound carrying a visible rigor grade from <Em>Established</Em> down to{" "}
                <Em>Limited</Em> so you can calibrate before you read. Raising a grade requires a source.
              </P>
              <P>
                {NO_AFFILIATE} The{" "}
                <Link href="/methodology" className={LINK}>methodology</Link> sets out how
                the reference is funded. The incentive that should shape a catalog is to
                be correct, not to sell. And because cataloged is not the same as reachable,
                we publish the{" "}
                <Link href="/available" className={LINK}>research-use status of catalog peptides</Link>{" "}
                as data rather than pretending the question does not exist.
              </P>
            </Section>

            <Section kicker="Method" title="Who makes this.">
              <P>
                One person maintains Peptide Hormone. Each entry links a claim to what a lab measured,
                a trial registered or a regulator decided. The authority rests with the records in
                those repositories. If you spot a mismatch, send the page and the record to{" "}
                <a href="mailto:corrections@peptidehormone.com" className={LINK}>corrections@peptidehormone.com</a>.
                The point is to correct the public entry so the next reader gets the better account.
              </P>
            </Section>

            <Section kicker="Evidence limits" title="Receptor binding and patient outcomes">
              <P>
                A receptor experiment tells you where a molecule binds. To find out whether
                anyone felt better, open the trial and look for the outcome it measured.
              </P>
              <P>
                We are bullish on the science and sceptical on the page. A signaling system
                this old, this economical and this suddenly writable has earned the first. A
                field where a mechanism can be three rungs above its evidence has earned the
                second.
              </P>
              <ul className="space-y-2.5 text-[15px] leading-7">
                <CrossLink href="/catalog" label="Browse the catalog — every molecule, graded and cross-linked" />
                <CrossLink href="/insights/peptide-half-life-engineering" label="How long does semaglutide last? Two minutes to seven days — How the gap was engineered." />
                <CrossLink href="/methodology" label="Methodology" />
              </ul>
            </Section>

          </article>
        </Container>
      </main>

      <SiteFooter />
    </>
  );
}

/* ── The same signal, said three ways ──────────────────────────────────────
   The site's thesis in one figure: the same message to the same receptor, at
   three wildly different durations. Every row reads its half-life from the
   catalog (lib/hormones) rather than carrying its own copy, so the figure
   cannot drift from the monographs it links to.

   The bars are genuinely logarithmic — log10(minutes) normalized to the
   longest-acting row. A linear axis would render native GLP-1 as a fraction of
   one pixel beside semaglutide, which is the point being made, so the scale is
   stated rather than quietly chosen. */
const LADDER = [
  { slug: "glp-1", label: "Native GLP-1", sub: "the body's own sentence", color: "var(--accent-teal)" },
  { slug: "liraglutide", label: "Liraglutide", sub: "acylated — holds onto albumin", color: "var(--accent-blue)" },
  { slug: "semaglutide", label: "Semaglutide", sub: "re-engineered to hold on far longer", color: "var(--accent)" },
] as const;

/**
 * The catalog's half-life strings carry a qualifying parenthetical for the
 * monograph ("~1–2 min (native; DPP-4 cleaved)"). In the figure that detail is
 * already carried by the row's own caption and wraps to two lines on a phone,
 * so the headline figure is shown here and the full string stays one click away
 * on the linked monograph.
 */
function headlineDuration(halfLife: string): string {
  return halfLife.split(" (")[0].trim();
}

function SignalLadder({ n }: { n: string }) {
  const rows = LADDER.map((row) => {
    const h = getHormone(row.slug);
    return { ...row, halfLife: h?.halfLife, minutes: h?.halfLifeMin };
  }).filter((r): r is typeof r & { halfLife: string; minutes: number } =>
    Boolean(r.halfLife && r.minutes),
  );
  if (rows.length === 0) return null;

  const maxLog = Math.max(...rows.map((r) => Math.log10(r.minutes)));

  return (
    <FigurePlate n={n} id="signal-ladder" label="One signal, three ways to say it" reference="Log scale" pair={NEUTRAL_PAIR}
      caption={<>
        Circulating half-life on a logarithmic scale, read from the catalog. On a linear
        axis the native peptide would be a fraction of a pixel beside semaglutide — which
        is precisely the gap the engineering had to close. A fourth route drops the
        peptide altogether:{" "}
        <Link href="/insights/glp-1-in-a-pill" className="underline decoration-ink/20 underline-offset-2 hover:text-accent">
          small molecules that trip the same receptor
        </Link>{" "}
        answer to a different clock entirely.
      </>}
      credit={<>Half-lives from each molecule&rsquo;s catalog entry, which cites its source.</>}
      requiredTerms={["Half-life", ...rows.map(r => r.label)]}
      textVersion={<><p>Half-life on a logarithmic scale.</p><ul>{rows.map((r) => <li key={r.slug}>{r.label}: {r.halfLife}. {r.sub}</li>)}</ul></>}>
      <ul className="space-y-4">
        {rows.map((r, i) => (
          <li key={r.slug}>
            <div className="flex items-baseline justify-between gap-4">
              <Link
                href={`/hormones/${r.slug}`}
                className="text-sm font-medium text-ink/85 transition-colors hover:text-accent"
              >
                {r.label}
              </Link>
              <span
                title={r.halfLife}
                className="font-mono text-xs tabular-nums text-ink/55"
              >
                {headlineDuration(r.halfLife)}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-ink/[0.07]">
              <div
                className="signal-bar h-full rounded-full"
                style={{
                  width: `${Math.max((Math.log10(r.minutes) / maxLog) * 100, 2)}%`,
                  background: r.color,
                  animationDelay: `${i * 0.14}s`,
                }}
              />
            </div>
            <p className="mt-1 text-xs leading-5 text-ink/45">{r.sub}</p>
          </li>
        ))}
      </ul>
    </FigurePlate>
  );
}
