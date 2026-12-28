import type { ToolPreviewKind } from "@/components/home";

export const TOOLS: {
  href: string;
  name: string;
  blurb: string;
  tag: string;
  keywords?: string;
  accent: string;
  preview: ToolPreviewKind;
  action: string;
}[] = [
  {
    href: "/tools#concentration",
    name: "Concentration & unit conversion",
    blurb: "Calculate concentration after reconstitution from mass and final volume. Convert mg to µg and find the sample volume in mL.",
    keywords: "molarity molar mass micromoles serial dilution dilutions mass to moles mcg micrograms",
    tag: "Lab arithmetic",
    accent: "text-accent-teal",
    preview: "concentration",
    action: "Calculate concentration",
  },
  {
    href: "/tools/half-life",
    name: "Half-life & dosing calculator",
    blurb: "Model elimination from a half-life and dose interval, and watch repeated doses accumulate. An estimate of concentration over time — not of how long an effect lasts.",
    tag: "Pharmacokinetics",
    accent: "text-accent",
    preview: "half-life",
    action: "Model half-life",
  },
  {
    href: "/tools/compare",
    name: "Analog comparison",
    blurb: "Compare up to eight peptide hormones and analogs by half-life, receptor action, molecular weight and evidence tier. Share a link to your selection.",
    keywords: "sequence fasta backbone amino acid alignment disulfide",
    tag: "Structure–activity",
    accent: "text-accent-teal",
    preview: "compare",
    action: "Compare analogs",
  },
  {
    href: "/tools/cycle-planner",
    name: "Cycle planner",
    blurb: "Lay a research timeline beside each compound’s receptor, half-life evidence, and reference range. A reading aid, not a recommendation.",
    tag: "Research timelines",
    accent: "text-accent-amber",
    preview: "cycle",
    action: "Open cycle planner",
  },
];
