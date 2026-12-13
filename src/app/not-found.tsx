import { AskResearch } from "@/components/AskResearch";
import { Container, SiteHeader, SiteFooter } from "@/components/site";

export default function NotFound() {
  return <>
    <SiteHeader />
    <main id="main" tabIndex={-1} className="flex-1">
      <Container className="py-16">
        <p className="text-sm text-secondary">404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 text-secondary">This address does not match a reference page. You can ask about a molecule, receptor or study by name.</p>
        <AskResearch source="404" />
      </Container>
    </main>
    <SiteFooter agent={false} />
  </>;
}
