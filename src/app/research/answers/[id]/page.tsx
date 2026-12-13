import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { kv } from "@/lib/store";

export const metadata = { title: "Shared research answer", description: "Read a time-limited answer from the Peptide Hormone research agent.", robots: {index:false, follow:false}, referrer: "no-referrer" as const };

export default async function Answer({params}: {params: Promise<{id:string}>}) {
  const {id} = await params;
  if (!/^[a-f0-9]{36}$/.test(id)) notFound();
  const answer = await kv("GET", "answer:" + id).catch(() => null);
  if (typeof answer !== "string") notFound();
  return <>
    <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbLd([
      {name:"Home",path:"/"}, {name:"Research",path:"/research"}, {name:"Shared answer",path:"/research/answers/" + id},
    ]) }} />
    <SiteHeader />
    <main id="main" className="flex-1">
      <Container className="py-12">
        <article className="max-w-2xl">
          <h1 className="font-display text-3xl font-semibold">Shared research answer</h1>
          <p className="my-6 text-secondary">AI-generated educational reference. Verify citations before relying on a claim. This link expires seven days after creation.</p>
          <div className="prose-agent break-words leading-7">
            <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{
              img: () => null,
              a: ({href, children}) => href && /^https:\/\/([\w-]+\.)*(nih\.gov|fda\.gov|clinicaltrials\.gov|uniprot\.org|doi\.org|peptidehormone\.com)\//i.test(href)
                ? <a href={href} rel="nofollow noreferrer">{children}</a> : <>{children}</>,
            }}>{answer}</ReactMarkdown>
          </div>
          <a className="mt-8 inline-block text-accent underline" href="/research">Ask the agent →</a>
        </article>
      </Container>
    </main>
    <SiteFooter agent={false} />
  </>;
}
