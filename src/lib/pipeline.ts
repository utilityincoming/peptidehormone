import { LIVE_EVIDENCE } from "./evidence-live";
import { regulatoryFor } from "./regulatory";

export function pipelinePosition(slug: string, phase?: 1 | 2 | 3, excluded = false) {
  const reg = regulatoryFor(slug);
  const trials = LIVE_EVIDENCE[slug]?.trials;
  const stage =
    reg?.status === "approved"
      ? 5
      : reg?.milestone === "combination-filed"
        ? 4
        : reg?.milestone === "preclinical"
          ? 0
          : excluded || reg?.noRegisteredDrugTrial
            ? null
            : (phase ?? null);
  const group = stage && stage > 0 ? 0 : trials ? 1 : 2;
  const note = !group
    ? ""
    : !trials
      ? "Registry snapshot unavailable."
      : reg?.status === "withdrawn"
        ? "Former US product withdrawn. No trial record verified here."
        : reg?.status === "endogenous"
          ? "No verified intervention with the native hormone."
          : trials.total
            ? "No match verifies a trial of this molecule."
            : "No registered study in this search.";
  const counts = trials ? [trials.phase1, trials.phase2, trials.phase3, trials.phase4] : [];
  const matches = trials
    ? String(trials.total) + counts.map((n, i) => (n ? " · P" + (i + 1) + " " + n : "")).join("")
    : "unavailable";
  return { stage, group, note, matches };
}

export function readoutReason(slug: string) {
  if (slug === "ipamorelin") return "Development discontinued";
  if (slug === "retatrutide" || slug === "survodutide") return "Results reported. No further date listed.";
  if (!LIVE_EVIDENCE[slug]) return "Date unavailable without a registry snapshot";
  return "No registered readout in snapshot";
}
