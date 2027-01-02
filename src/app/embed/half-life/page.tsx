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

export default async function HalfLifeEmbedPage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string }>;
}) {
  const query = await searchParams;
  const molecules = halfLifeWidgetMolecules();
  const slugs = new Set(molecules.map((molecule) => molecule.slug));
  const defaultA = query.a && slugs.has(query.a) ? query.a : "semaglutide";
  const requestedB = query.b && slugs.has(query.b) ? query.b : "tirzepatide";
  const defaultB = requestedB === defaultA
    ? (defaultA === "semaglutide" ? "tirzepatide" : "semaglutide")
    : requestedB;
  return (
    <main id="main" tabIndex={-1} className="flex-1 p-3 outline-none">
      <HalfLifeEmbed molecules={molecules} defaultA={defaultA} defaultB={defaultB} />
    </main>
  );
}
