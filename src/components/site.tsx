import { PassageReturn } from "@/components/PassageReturn";
import { chainPath } from "@/lib/chain.mjs";
import mark from "@/assets/brand.json";
import type { ReactNode } from "react";
import Link from "next/link";
import { FAMILIES } from "@/lib/families";
import { SearchIcon } from "./SearchPresentation";
import SearchDialog from "@/components/SearchDialog";
import MobileNav from "@/components/MobileNav";
import SectionNavLink from "@/components/SectionNavLink";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`page-shell ${className}`}>{children}</div>;
}

export function PeptideMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={mark.viewBox} width="28" height="28" className={`chain-mark ${className}`} aria-hidden="true" focusable="false" fill="currentColor">
      <path d={chainPath(mark)} fill="none" stroke="currentColor" strokeWidth={mark.stroke} />
      {mark.nodes.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={mark.radius} fill={i === mark.nodes.length - 1 ? "var(--oxblood)" : undefined} />
      ))}
    </svg>
  );
}

export function Wordmark({ className = "", withMark = false }: { className?: string; withMark?: boolean }) {
  return (
    <Link href="/" aria-label="Peptide Hormone" className={`brand-lockup inline-flex items-center ${className}`}>
      {withMark && <PeptideMark />}
      <span>Peptide <i>Hormone</i></span>
    </Link>
  );
}

const PRIMARY_LINKS = [
  { href: "/catalog", label: "Catalog" },
  { href: "/insights", label: "Insights" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/tools", label: "Tools" },
  { href: "/methodology", label: "Methodology" },
];

function MoleculeLookup({ id }: { id: string }) {
  return (
    <form className="masthead-search" action="/search" method="get" role="search" aria-label="Molecule lookup">
      <button aria-label="Search" type="submit"><SearchIcon className="size-5" /></button>
      <input id={id} type="search" name="q" required aria-label="Find a molecule" placeholder="Search molecules" />
      <kbd aria-hidden="true">/</kbd>
    </form>
  );
}

/** Inline shortcuts target the homepage lookup or the not-found page's recovery field. */
export function SiteHeader({ inlineSearch, lookup = false }: { inlineSearch?: string; lookup?: boolean } = {}) {
  return (
    <header className="site-masthead sticky top-0 z-20 border-b">
      <Container className="flex items-center justify-between">
        <Wordmark withMark />
        <nav id="primary-nav" aria-label="Site" className="hidden items-center text-base lg:flex lg:gap-7 xl:gap-10">
          {PRIMARY_LINKS.map(({ href, label }) => (
            <SectionNavLink
              key={href}
              href={href}
              className="transition-colors hover:text-accent [&[aria-current]]:text-accent [&[aria-current]]:underline [&[aria-current]]:decoration-2 [&[aria-current]]:underline-offset-8"
            >
              {label}
            </SectionNavLink>
          ))}
        </nav>
        {inlineSearch && lookup && <MoleculeLookup id={inlineSearch} />}
        <SearchDialog inline={inlineSearch} />
        <MobileNav primaryLinks={PRIMARY_LINKS} />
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
          <Wordmark withMark />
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
