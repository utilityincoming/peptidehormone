import { allShareCardFacts } from "@/lib/share-card-facts";

export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(allShareCardFacts(), null, 2) + "\n", {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="share-cards.json"',
      "X-Robots-Tag": "noindex",
    },
  });
}
