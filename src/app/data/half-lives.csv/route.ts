import { pkCsv, PK_VERSION } from "@/lib/pk-explorer";
export const dynamic = "force-static";
export function GET() {
  return new Response(pkCsv(), { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": `attachment; filename="half-lives-${PK_VERSION}.csv"`,
    "X-Robots-Tag": "noindex",
  } });
}
