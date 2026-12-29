import Link from "next/link";
import { getHormone } from "@/lib/hormones";
import { atlasSelection, atlasUrl, sequenceLinks } from "@/lib/sequence-atlas";
import { backboneFasta, registerFor, SEQUENCES, type PeptideSequence } from "@/lib/sequences";
import { SequenceViewer } from "@/components/SequenceViewer";

const label = (s: PeptideSequence) => {
  const h = getHormone(s.slug);
  return h?.abbr && h.abbr !== h.name ? `${h.name} (${h.abbr})` : h?.name ?? s.form;
};
const entries = [...SEQUENCES].sort((a, b) => label(a).localeCompare(label(b), "en"));
const link = "inline-flex min-h-11 items-center text-accent underline underline-offset-4";

function RecordPanel({ seq }: { seq: PeptideSequence }) {
  const fasta = backboneFasta(seq);
  const start = registerFor(seq.slug)?.start ?? 1;
  return (
    <article className="min-w-0 border-t border-ink/25 py-5 [overflow-wrap:anywhere]">
      <h2 className="font-display text-3xl">{label(seq)}</h2>
      <p className="my-3 font-mono text-sm text-secondary">
        {seq.chains ? seq.chains.map(c => c.id + " · " + c.residues.length).join(" / ") : seq.residues?.length} residues
        {start !== 1 && ` · numbering starts at ${start}`}
      </p>
      <div data-sequence-disclosure="" className="min-w-0">
        <SequenceViewer key={seq.slug} seq={seq} compact />
      </div>
      <div className="mt-5 border-t border-ink/15 pt-4 text-sm leading-6">
        <h3 className="font-semibold">Sequence source</h3>
        <p>{seq.source}</p>
        <div className="flex flex-wrap gap-x-5">
          {sequenceLinks(seq).map(({ label, href }) => <a className={link} key={href} href={href}>{label}</a>)}
          <Link className={link} href={`/hormones/${seq.slug}`}>Read monograph</Link>
        </div>
        {fasta ? <>
          <a className={link} download={seq.slug + ".fasta"} href={"data:text/plain;charset=utf-8," + encodeURIComponent(fasta)}>Download backbone FASTA</a>
          <p>Backbone letters only. The file omits attachments, bridges and terminal chemistry.</p>
        </> : <p>FASTA withheld because standard letters cannot represent the recorded residue or linkage chemistry.</p>}
      </div>
    </article>
  );
}

export function SequenceAtlas({ slug = "oxytocin", partner }: { slug?: string; partner?: string }) {
  const selection = atlasSelection(slug, partner);
  return (
    <div className="min-w-0 py-4">
      <Link className={link} href="/tools/compare">Analog comparison</Link>
      <h1 className="mt-2 font-display text-4xl">Molecular sequence atlas</h1>
      <p className="mt-3 max-w-2xl text-secondary">Explore {entries.length} documented forms. Select a residue to inspect its annotations. Outlined positions carry notes. X marks a position without a standard one-letter code.</p>
      <form action="/tools/compare" method="get" className="my-6 flex flex-wrap items-end gap-3">
        <input type="hidden" name="view" value="sequences" />
        <div className="grid min-w-0 w-full max-w-lg gap-2 font-medium">
          <label htmlFor="atlas-molecule">Molecule</label>
          <select id="atlas-molecule" className="min-h-11 w-full min-w-0 rounded border border-ink/40 bg-surface px-3 text-ink" name="molecule" defaultValue={selection?.primary.slug ?? ""}>
            <option value="" disabled>Choose a form</option>
            {entries.map(s => <option key={s.slug} value={s.slug}>{label(s)}</option>)}
          </select>
        </div>
        <button className="min-h-11 rounded bg-ink px-5 text-surface" type="submit">View sequence</button>
      </form>
      {!selection ? <p role="status">No documented sequence matches this selection. Choose a form above.</p> : <>
        <div className="mb-6">
          {selection.choices.length ? <nav aria-label="Compatible sequences" className="flex flex-wrap items-center gap-x-5">
            <strong>Compare positions with</strong>
            {selection.choices.map(s => <Link key={s.slug} className={link} aria-current={s === selection.secondary ? "page" : undefined}
              href={`${atlasUrl}&molecule=${slug}&partner=${s.slug}`}>{label(s)}</Link>)}
            {selection.secondary && <Link className={link} href={`${atlasUrl}&molecule=${slug}`}>Clear comparison</Link>}
          </nav> : <p>No other catalog form shares a documented numbering scheme with this sequence.</p>}
          {partner && !selection.secondary && <p role="status">This pair has no supported alignment.</p>}
          {selection.alignment && selection.secondary && (
            <div className="mt-4 border-l-2 border-accent bg-surface-deep p-4">
              <h2 className="font-semibold">{selection.alignment.group.name} · backbone differences</h2>
              <p className="mt-1 text-sm">{label(selection.primary)} → {label(selection.secondary)}. Compare chemical annotations separately.</p>
              <ul className="mt-3 flex flex-wrap gap-4 font-mono text-sm">
                {selection.alignment.changes.map(change => <li key={change}>{change}</li>)}
              </ul>
              {!selection.alignment.changes.length && <p>The recorded backbone letters match.</p>}
            </div>
          )}
        </div>
        <div className={selection.secondary ? "grid min-w-0 gap-8 lg:grid-cols-2" : "max-w-4xl"}>
          <RecordPanel seq={selection.primary} />
          {selection.secondary && <RecordPanel seq={selection.secondary} />}
        </div>
      </>}
    </div>
  );
}
