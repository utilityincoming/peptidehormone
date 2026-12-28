import Link from "next/link";
import { ATLAS_DATE, ATLAS_METHOD, ATLAS_VERSION, atlasDownloads } from "@/lib/atlas-export";

export function AtlasDownloads({ showMethod = true }: { showMethod?: boolean }) {
  return (
    <div className="mt-6 border-t border-ink/15 pt-4 text-sm">
      <p className="font-medium">Receptor atlas CSV · <time dateTime={ATLAS_DATE}>{ATLAS_VERSION}</time></p>
      <div className="flex flex-wrap gap-x-5">
        {atlasDownloads.map(({ file, label, rows }) => (
          <a key={file} download href={`/data/receptor-atlas/${file}`}
            className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
            {label} ({rows.length})
          </a>
        ))}
        {showMethod && <Link href={ATLAS_METHOD} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
          Methods and citation
        </Link>}
      </div>
    </div>
  );
}
