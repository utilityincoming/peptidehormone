import { EvidenceUpdates } from "@/components/EvidenceUpdates";
import { Kicker } from "@/components/Kicker";
import { Children, Fragment, cloneElement, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import { statusNote } from "@/lib/status-note";
import { alsoOnFor } from "@/lib/insights";
import { getHormone } from "@/lib/hormones";
import { splitLabel } from "@/lib/link-labels";

// Shared presentational components for /insights long-form articles.

// Inline glossary term for article prose. Same component the monographs use:
// a dotted-underlined link to /glossary#<slug> that reveals the definition on
// hover and keyboard focus, with no JavaScript. Wrap the FIRST mention of a
// genuinely technical term; its dotted underline reads as "defined here",
// distinct from a solid-underline cross-link (LINK).
export { GlossaryTip as Term } from "@/components/GlossaryTip";

export const LINK =
  "text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent";

export function Section({ id, title, kicker, children }: { id?: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className={id ? "scroll-mt-24" : undefined}>
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">{title}</h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

/** Space before a parenthesis, space after an em dash, none inside parentheses, none after a compound hyphen. */
export function normalizeProse(children: ReactNode): ReactNode {
  const nodes = Children.toArray(children).flatMap((node) =>
    isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment
      ? Children.toArray(node.props.children)
      : [node],
  );
  const walked = nodes.map((node) =>
    isValidElement<{ children?: ReactNode }>(node) && node.props.children != null
      ? cloneElement(node, { ...node.props, children: normalizeProse(node.props.children) })
      : node,
  );
  const out: ReactNode[] = [];
  for (let i = 0; i < walked.length; i++) {
    const cur = walked[i];
    const prev = out[out.length - 1];
    const next = walked[i + 1];
    if (typeof cur !== "string") {
      out.push(cur);
      continue;
    }
    let text = cur.replace(/\(\s+/g, "(").replace(/[^\S\n]+\)/g, ")");
    text = text.replace(/—(?=\S)/g, "— ");
    if (text.trim() === "" && typeof prev === "string" && /\($/.test(prev) && isValidElement(next)) continue;
    if (text.trim() === "" && isValidElement(prev) && typeof next === "string" && /^\s*\)/.test(next)) continue;
    if (isValidElement(prev) && /^\(/.test(text)) text = ` ${text}`;
    if (isValidElement(next) && /-\s+$/.test(text)) text = text.replace(/-\s+$/, "-");
    if ((isValidElement(next) || (typeof next === "string" && /^\S/.test(next))) && /—$/.test(text)) text = `${text} `;
    out.push(text);
  }
  return out;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="article-prose">{normalizeProse(children)}</p>;
}

export function Em({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

export function Callout({ label = "Key insight", children, noteId }: {
  label?: string; children: ReactNode; noteId?: string;
}) {
  if (noteId) {
    return (
      <aside aria-labelledby={noteId} className="my-8 rounded-[var(--card-radius)] border border-ink/25 bg-surface p-5 sm:p-6">
        <h3 id={noteId} className="font-display text-xl font-semibold">{label}</h3>
        {children}
      </aside>
    );
  }
  return (
    <div className="rounded-2xl border-l-2 border-accent bg-accent/[0.06] p-5">
      <div className="mb-1 font-mono text-[11px] uppercase tracking-wide text-accent">{label}</div>
      <p className="text-[15px] leading-7 text-ink/80">{children}</p>
    </div>
  );
}

export function Bullets({ items }: { items: [string, ReactNode][] }) {
  return (
    <ul className="space-y-3">
      {items.map(([head, body]) => (
        <li key={head} className="flex gap-3 article-prose">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          <span>
            <strong className="font-semibold text-ink">{head}.</strong> {body}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The regulatory-status sentence for an article's disclaimer, written from the
 * regulatory table rather than by hand. `of` takes catalog slugs or WATCHED
 * keys; see lib/status-note.
 */
export function StatusNote({ of }: { of: string[] }) {
  return <>{statusNote(of)}</>;
}

export function CrossLink({ href, label }: { href: string; label: string }) {
  // The link text is the destination's one canonical label; whatever else the
  // writer said about it stays on the line as plain text.
  const { anchor, gloss } = splitLabel(href, label);
  return (
    <li>
      <div className="crosslink group flex items-start gap-2 py-3 text-ink/75 sm:py-0">
        <span className="mt-0.5 text-ink/30 transition-colors group-hover:text-accent" aria-hidden>→</span>
        <span>
          <Link href={href} className="transition-colors hover:text-accent">{anchor}</Link>
          {gloss && <span className="text-ink/55"> — {gloss}</span>}
        </span>
      </div>
    </li>
  );
}

/**
 * "Also on X": in a molecule's primary essay, the molecule's other essays.
 * Renders nothing in essays that are primary for no molecule.
 */
export function AlsoOn({ essay }: { essay: string }) {
  const groups = alsoOnFor(essay);
  if (!groups.length) return <EvidenceUpdates />;
  const names = (slugs: string[]) => {
    const n = slugs.map((s) => getHormone(s)?.name ?? s);
    return n.length < 3 ? n.join(" and ") : `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}`;
  };
  return (
    <>
    <aside className="mb-6 text-sm leading-6 text-secondary" aria-label="Other essays on this molecule">
      {groups.map((g) => (
        <p key={g.molecules.join()} className="mt-2">
          <span className="font-semibold text-ink/75">Also on {names(g.molecules)}:</span>{" "}
          {g.essays.map((i, k) => (
            <span key={i.slug}>
              {k > 0 && " · "}
              <Link href={`/insights/${i.slug}`} className="underline underline-offset-2 hover:text-accent">{i.title}</Link>
            </span>
          ))}
        </p>
      ))}
    </aside>
    <EvidenceUpdates />
    </>
  );
}

/**
 * The visible twin of an article's FAQPage schema. Pass the same array given to
 * insightLd() so every question and answer in the structured data is also on
 * the page, word for word, as Google's FAQ guidelines require.
 */
export function FaqSection({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  if (!faqs.length) return null;
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">Common questions</h2>
      <dl className="mt-6 space-y-5">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/40 p-5">
            <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
            <dd className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
