import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import Receipt from "./Receipt";

export const metadata = { title: "Your Research Pass", description: "View your single-use access code or recover an unused code by email.", robots: { index: false, follow: false } };

export default function Success() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbLd([
      {name:"Home",path:"/"}, {name:"Research Pass",path:"/research/pass"}, {name:"Receipt",path:"/research/pass/success"},
    ]) }} />
    <SiteHeader />
    <main id="main" className="flex-1">
      <Container className="py-12 md:py-20">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-accent">Research Pass</p>
          <h1 className="my-4 font-display text-4xl font-semibold">Your access code</h1>
          <Receipt />
        </div>
      </Container>
    </main>
    <SiteFooter agent={false} />
  </>;
}
