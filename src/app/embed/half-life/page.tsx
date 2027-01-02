import { HalfLifeEmbed } from "@/components/tools/HalfLifeEmbed";
import { halfLifeWidgetMolecules } from "@/lib/half-life-widget";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/embed/half-life",
  title: "Half-life comparison",
  description: "Compare two catalog half-lives. Missing values stay missing. Each molecule links to the full Peptide Hormone tool.",
  robots: { index: false, follow: true },
});

export default function HalfLifeEmbedPage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 p-3 outline-none">
      <HalfLifeEmbed molecules={halfLifeWidgetMolecules()} />
    </main>
  );
}
