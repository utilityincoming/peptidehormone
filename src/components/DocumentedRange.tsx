import Link from "next/link";
import { PEPTIDES, EVIDENCE_LABEL, type Evidence } from "@/lib/cycle-planner";
import { compoundTierClasses } from "@/components/evidence";
import type { CompoundTier } from "@/lib/evidence/compound";

// "Documented range" — a compact block for insight pages that reports the
// community/published reference range for a molecule, *labelled by provenance*,
// instead of leaving the reader to find an unsourced number elsewhere.
//
// This is the report-not-prescribe line made visible: the figure is reported as
// a convention with its evidence tier attached, never as a recommendation. The
// single source of truth is cycle-planner.ts — the range shown here is the same
// number the cycle planner already carries, so the two surfaces
// can never disagree. The link opens the planner seeded with this one molecule.
//
// The planner grades its reference peptides on a four-step ladder (clinical →
// anecdotal); map to the shared compound-tier palette so one colour system holds
// site-wide, mirroring CyclePlanner.tsx.

const TIER: Record<Evidence, CompoundTier> = {
  clinical: "Clinical",
  emerging: "Investigational",
  preclinical: "Preclinical",
  anecdotal: "Limited",
};

// Provenance prose, tier-aware: a clinical-tier figure comes from human trials
// or a labeled product, a preclinical one from animal/cell work, an anecdotal
// one from community convention. The sentence must never claim "no human
// trials" for a compound that has them — and must always stop short of
// prescribing.
const PROSE: Record<Evidence, (name: string) => string> = {
  clinical: (name) =>
    `A published maintenance or target span for ${name}, from the labeled product or the trial that reported it. Titration, when used, starts lower. This box is that span — not a dose to pick and not a prescription.`,
  emerging: (name) =>
    `A reference range from early human and strong preclinical work. ${name} has no approved human dosing, so treat this as investigational rather than clinical guidance.`,
  preclinical: (name) =>
    `A reference range from the preclinical research literature. ${name} has no controlled human trials, so this figure is drawn from animal and cell work, not clinical evidence of what is safe or effective.`,
  anecdotal: (name) =>
    `A reference range reported in the community literature. ${name} has no controlled human trials, so this figure is community convention — passed between research and bodybuilding communities — not clinical evidence of what is safe or effective.`,
};

/** Display milligrams once the figure is at least 1 mg; otherwise micrograms. */
function mgText(mcg: number): string {
  const mg = mcg / 1000;
  return Number.isInteger(mg) ? String(mg) : String(Number(mg.toFixed(2)));
}

function formatAmount(mcg: number): string {
  return mcg >= 1000 ? `${mgText(mcg)} mg` : `${mcg} mcg`;
}

function formatRange(low: number, high: number): string {
  if (low === high) return formatAmount(low);
  if (low >= 1000 && high >= 1000) return `${mgText(low)}–${mgText(high)} mg`;
  if (low < 1000 && high < 1000) return `${low}–${high} mcg`;
  return `${formatAmount(low)}–${formatAmount(high)}`;
}

export function DocumentedRange({ id }: { id: string }) {
  const p = PEPTIDES[id];
  if (!p) return null;
  const range = formatRange(p.doseLow, p.doseHigh);

  return (
    <aside className="rounded-2xl border border-ink/10 bg-panel/40 p-5">
      <p className="font-mono text-[10px] uppercase tracking-wide text-ink/40">
        Documented range — reported, not recommended
      </p>

      <p className="mt-2 font-display text-lg font-semibold text-ink">
        {range}
        <span className="font-mono text-sm font-normal text-ink/50">
          {" "}
          · {p.route} · {p.perWeek}×/wk
        </span>
      </p>

      <p className="mt-2 text-[13px] leading-6 text-ink/55">
        {PROSE[p.evidence](p.name)}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <span
          className={`rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize ${compoundTierClasses(
            TIER[p.evidence],
          )}`}
        >
          {EVIDENCE_LABEL[p.evidence]}
        </span>
        <Link
          href={`/tools/cycle-planner?p=${encodeURIComponent(p.id)}`}
          className="tap text-xs text-accent-blue underline underline-offset-2 hover:text-ink"
        >
          Full dosing reference →
        </Link>
      </div>
    </aside>
  );
}
