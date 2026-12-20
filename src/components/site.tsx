import { PassageReturn } from "@/components/PassageReturn";
import mark from "@/assets/brand.json";
import type { ReactNode } from "react";
import Link from "next/link";
import { FAMILIES } from "@/lib/families";
import SearchDialog from "@/components/SearchDialog";
import MobileNav from "@/components/MobileNav";
import SectionNavLink from "@/components/SectionNavLink";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`page-shell ${className}`}>{children}</div>;
}

export function PeptideMark({ className = "" }: { className?: string }) {
  return <svg viewBox={mark.viewBox} className={className} aria-hidden="true">
    <rect x={mark.bond.x} y={mark.bond.y} width={mark.bond.width} height={mark.bond.height} fill={mark.ligand} />
    <circle cx={mark.native.cx} cy={mark.native.cy} r={mark.native.r} fill={mark.teal} />
    <circle cx={mark.analog.cx} cy={mark.analog.cy} r={mark.analog.r} fill={mark.oxblood} />
  </svg>;
}

export function Wordmark({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link href="/" aria-label="Peptide Hormone" className={`brand-lockup inline-flex items-center gap-2 ${className}`}>
      <PeptideMark className="size-6 shrink-0" />
      <span className={`text-[15px] font-semibold tracking-[-0.01em] ${compact ? "max-[479px]:hidden" : ""}`}>
        Peptide Hormone
      </span>
    </Link>
  );
}

const PRIMARY_LINKS = [
  { href: "/catalog", label: "Catalog" },
  { href: "/insights", label: "Insights" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/tools", label: "Tools" },
];

/** `inlineSearch` names a page's own search field (the homepage lookup): the
 * header then shows no search button and its shortcuts focus that field. */
export function SiteHeader({ inlineSearch }: { inlineSearch?: string } = {}) {
  return (
    <header className="site-masthead sticky top-0 z-20 border-b border-ink/[0.06] bg-surface">
      <Container className="flex h-16 items-center justify-between">
        <Wordmark compact />
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-5">
          <nav id="primary-nav" aria-label="Site" className="hidden items-center gap-6 text-sm text-secondary lg:flex lg:gap-8">
            {PRIMARY_LINKS.map(({ href, label }) => (
              <SectionNavLink
                key={href}
                href={href}
                className="transition-colors hover:text-ink [&[aria-current]]:text-accent [&[aria-current]]:underline [&[aria-current]]:decoration-2 [&[aria-current]]:underline-offset-8"
              >
                {label}
              </SectionNavLink>
            ))}
          </nav>
          {inlineSearch ? (
            <SearchDialog inline={inlineSearch} />
          ) : (
            <div className="lg:border-l lg:border-ink/10 lg:pl-3">
              <SearchDialog />
            </div>
          )}
          <MobileNav primaryLinks={PRIMARY_LINKS} />
        </div>
      </Container>
    </header>
  );
}

export function SiteFooter({agent = true}: {agent?: boolean} = {}) {
  return (
    <>
    <PassageReturn />
    <footer className="site-colophon border-t border-ink/[0.06] bg-surface-deep">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-4 text-sm leading-6 text-muted">
            An independent reference on peptide hormones and the research behind them.
          </p>
          {agent && (
            <Link href="/research" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:underline">
              Ask the agent →
            </Link>
          )}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 text-sm sm:grid-cols-[max-content_max-content] sm:gap-x-16 md:shrink-0 lg:gap-x-24">
          <div>
            <p className="font-medium text-ink"><Link href="/families" className="hover:underline">Families</Link></p>
            <ul className="mt-2 text-secondary [&_a]:inline-flex [&_a]:min-h-10 [&_a]:items-center">
              {FAMILIES.slice(0, 3).map((f) => (
                <li key={f.slug}>
                  <Link href={`/families/${f.slug}`} className="hover:text-ink">{f.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium text-ink">Explore</p>
            <ul className="mt-2 text-secondary [&_a]:inline-flex [&_a]:min-h-10 [&_a]:items-center">
              <li><Link href="/catalog" className="hover:text-ink">Catalog</Link></li>
              <li><Link href="/insights" className="hover:text-ink">Insights</Link></li>
              <li><Link href="/tools" className="hover:text-ink">Tools</Link></li>
            </ul>
          </div>
        </nav>
      </Container>
      <Container className="border-t border-ink/[0.06] py-6 text-xs">
        <p data-reference-note className="mb-4 max-w-3xl leading-5 text-secondary">
          Reference material on mechanism, summarized from public literature and trial disclosures.
          Not medical advice, and not a prescription. Doses appear as reported by their source.
          Verify any claim against the linked record.
        </p>
        <p className="text-muted">© {process.env.BUILD_YEAR} Peptide Hormone</p>
      </Container>
    </footer>
    </>
  );
}
