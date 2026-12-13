import { Container, SiteHeader, SiteFooter } from "@/components/site";
import UpdatesForm from "@/components/UpdatesForm";
import { updatesEnabled } from "@/lib/updates";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";

export const metadata = {title:"Confirm evidence updates", robots:{index:false,follow:false}, referrer:"no-referrer" as const};

export default function ConfirmUpdates() {
  return <>
    <JsonLd data={{"@context":"https://schema.org", ...breadcrumbLd([{name:"Home",path:"/"},{name:"Confirm evidence updates",path:"/updates/confirm"}])}} />
    <SiteHeader />
    <main id="main" className="flex-1">
      <Container className="py-16">
        <h1 className="font-display text-3xl font-semibold">Confirm evidence updates</h1>
        <p className="my-4 max-w-lg">Subscribe to occasional emails from Peptide Hormone about changes to evidence grades and regulatory status.</p>
        {updatesEnabled() ? <UpdatesForm confirm /> : <p>Subscriptions are currently unavailable.</p>}
      </Container>
    </main>
    <SiteFooter />
  </>;
}
