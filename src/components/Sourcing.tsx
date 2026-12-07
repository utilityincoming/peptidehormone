import Link from "next/link";

export const CTA_PILL =
  "inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink/20 bg-surface px-3 py-2 text-sm text-secondary underline-offset-2 hover:text-ink hover:underline";

/** Affiliate disclosure, the same words everywhere. */
export function Disclosure({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-5 text-ink/40 ${className}`}>
      Affiliate links across the American Peptide network — a purchase supports this
      reference at no cost to you, and buys not one word of the catalog. Sold
      research-use-only; each vendor&rsquo;s page is authoritative for stock and lot detail.{" "}
      <Link
        href="/methodology"
        className="underline decoration-ink/20 underline-offset-2 hover:text-ink/60"
      >
        How we pick
      </Link>
      .
    </p>
  );
}
