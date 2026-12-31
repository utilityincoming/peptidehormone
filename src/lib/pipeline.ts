import { LIVE_EVIDENCE } from "./evidence-live";
import { regulatoryFor, type RegulatoryEntry } from "./regulatory";

// Stage numbers index the ladder. Only curated records can promote a molecule.
function documentedStage(reg: RegulatoryEntry | undefined, phase: 1 | 2 | 3 | undefined, excluded: boolean) {
  if (reg?.status === "approved") return 5;
  if (reg?.milestone === "combination-filed") return 4;
  if (reg?.milestone === "preclinical") return 0;
  if (excluded || reg?.noRegisteredDrugTrial) return null;
  return phase ?? null;
}

function noTrialNote(reg: RegulatoryEntry | undefined, matches?: number) {
  if (matches === undefined) return "Registry snapshot unavailable.";
  if (reg?.status === "withdrawn") return "Former US product withdrawn. No trial record verified here.";
  if (reg?.status === "endogenous") return "No verified intervention with the native hormone.";
  return matches ? "No match verifies a trial of this molecule." : "No registered study in this search.";
}

export function pipelinePosition(slug: string, phase?: 1 | 2 | 3, excluded = false) {
  const reg = regulatoryFor(slug);
  const trials = LIVE_EVIDENCE[slug]?.trials;
  const stage = documentedStage(reg, phase, excluded);
  const group = stage !== null && stage > 0 ? 0 : trials ? 1 : 2;
  const note = group !== 0 ? noTrialNote(reg, trials?.total) : "";
  const counts = trials ? [trials.phase1, trials.phase2, trials.phase3, trials.phase4] : [];
  const matches = trials
    ? String(trials.total) + counts.map((n, i) => (n ? " · P" + (i + 1) + " " + n : "")).join("")
    : "unavailable";
  return { stage, group, note, matches };
}

export function readoutReason(slug: string) {
  if (slug === "ipamorelin") return "Development discontinued. The registry has no posted results for this trial.";
  if (slug === "retatrutide") return "Investigators reported TRIUMPH results. The sponsor announced TRANSCEND-T2D-2 topline results in October 2026 and TRIUMPH-5 topline results in December 2026.";
  if (slug === "survodutide") return "SYNCHRONIZE-CVOT completed. No results posted in the registry at review.";
  if (!LIVE_EVIDENCE[slug]) return "Results date unavailable without a snapshot.";
  return "Results date not tracked.";
}
