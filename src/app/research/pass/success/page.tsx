import { Container, SiteHeader, SiteFooter } from "@/components/site";
import Receipt from "./Receipt";

export const metadata = { title: "Your Research Pass", robots: { index: false, follow: false } };

export default function Success() {
  return <>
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
    <SiteFooter />
  </>;
}
