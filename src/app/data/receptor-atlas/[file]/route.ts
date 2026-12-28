import { ATLAS_VERSION, atlasCsv, atlasDownloads } from "@/lib/atlas-export";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return atlasDownloads.map(({ file }) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const download = atlasDownloads.find(item => item.file === file);
  if (!download) return new Response(null, { status: 404 });
  return new Response(atlasCsv(download.rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="peptide-hormone-${ATLAS_VERSION}-${file}"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
