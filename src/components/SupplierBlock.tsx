import type { supplierNote } from "@/lib/supplier-notes";

type Props = {
  note: NonNullable<ReturnType<typeof supplierNote>>;
  endogenous: boolean;
};

export function SupplierBlock({ note, endogenous }: Props) {
  return (
    <section aria-labelledby="sourcing" className="mt-8 border-y border-ink/10 py-6">
      <h2 id="sourcing" className="font-display text-2xl font-semibold">
        {endogenous ? "Where it comes from" : "Sourcing"}
      </h2>
      <p className="article-prose mt-4">{note.gap}</p>
      <p className="article-prose mt-2">{note.check}</p>
      <a href={note.href} rel="sponsored noopener" className="mt-4 inline-block text-accent underline underline-offset-2">
        {note.anchor}
      </a>
      <p className="mt-2 text-xs text-secondary">Research use only · affiliate link · see the lot report before you order</p>
    </section>
  );
}
