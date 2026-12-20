import Link from "next/link";
import { AskResearch } from "@/components/AskResearch";
import { Kicker } from "@/components/Kicker";
import { Container, SiteHeader, SiteFooter } from "@/components/site";

export default function NotFound() {
  return <>
    <SiteHeader inlineSearch="missing-page-query" />
    <main id="main" tabIndex={-1} className="flex-1">
      <Container className="py-12 md:py-20">
        <div className="mx-auto max-w-xl">
          <Kicker>404 · Broken bond</Kicker>
          <h1 className="page-title">Page not found</h1>
          <form action="/search" method="get" role="search" aria-label="Search the reference" className="mt-6">
            <label htmlFor="missing-page-query" className="block text-secondary">
              Search by molecule, receptor or topic.
            </label>
            <div className="lookup-bar mt-3">
              <input id="missing-page-query" name="q" type="search" required placeholder="Try oxytocin"
                className="h-12 min-w-0 flex-1 px-3 text-base placeholder:text-muted" />
              <button type="submit" className="h-12 bg-accent px-4 font-medium text-surface hover:bg-accent/90">Search</button>
            </div>
          </form>
          <nav aria-label="Browse the reference" className="mt-4 flex flex-wrap gap-x-6 text-sm font-medium text-accent">
            <Link className="py-3 underline underline-offset-4" href="/catalog">Catalog</Link>
            <Link className="py-3 underline underline-offset-4" href="/families">Families</Link>
            <Link className="py-3 underline underline-offset-4" href="/">Home</Link>
          </nav>
          <div className="mt-6 border-t border-ink/15">
            <AskResearch source="404" />
          </div>
        </div>
      </Container>
    </main>
    <SiteFooter agent={false} />
  </>;
}
