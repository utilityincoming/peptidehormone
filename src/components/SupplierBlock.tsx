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
      {note.check && <p className="article-prose mt-2">{note.check}</p>}
    </section>
  );
}
