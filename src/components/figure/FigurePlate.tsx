import { RelayShape, type NodeKind } from "./Relay";
import { figureTranscript } from "./describe";
import { Inline } from "../Inline";
import type { ReactNode } from "react";
import { INK_PAIRS, ink, type InkPair } from "@/lib/figure-palette";

/* ── Figure plate ─────────────────────────────────────────────────────────────
   The only container a figure may render in. A hairline frame holds an inset
   surface; the caption block below carries a numbered mark, an italic serif
   caption,
  secondLine, an optional scale bar and legend, a mono source credit, and a text
   version. Caption, credit and text version are required props, so a figure
   cannot ship without them.

   The plate sets --plate-ligand and --plate-receptor from its ink pair. Legend
   swatches only accept figure roles, never a free color, so no figure can
   print outside the six sanctioned pairs.

   Everything here is semantic HTML. With CSS disabled the plate still reads
   in order: header, figure, mark, caption, scale, legend, text version and source. SVG inks fall back to literal values via ink(). */

export type LegendItem = {
  label: string;
  role: "ligand" | "trace" | "terminus" | NodeKind;
};

export type ScaleSpec = {
  /** Printed label, e.g. "10 Å". */
  label: string;
  /** Where the length comes from, e.g. "3.2 px/Å projection". */
  basis?: string;
};

export function FigurePlate({
  n,
  id,
  label,
  reference,
  model = false,
  pair,
  caption,
  secondLine,
  relay = false,
  credit,
  creditSubject,
  textVersion,
  requiredTerms,
  legend,
  scale,
  className = "",
  children,
}: {
  /** Figure number, printed as "Fig. 01". */
  n: string;
  id?: string;
  /** Instrument label, e.g. "Cryo-EM structures". */
  label: string;
  /** Accessions or scale shown at the right of the instrument header. */
  reference?: ReactNode;
  /** Mark deposited-model figures. */
  model?: boolean;
  pair: InkPair;
  caption: ReactNode;
  secondLine?: string;
  relay?: boolean;
  credit: ReactNode;
  /** Identify the record being cited when its credit belongs beside the figure. */
  creditSubject?: string;
  textVersion: ReactNode;
  requiredTerms?: string[];
  legend?: readonly LegendItem[];
  scale?: ScaleSpec;
  className?: string;
  children: ReactNode;
}) {
  const captionId = id ? `${id}-caption` : undefined;
  // Keep links out of the clipped preview. The complete rich caption, including
  // any links, travels with the transcript. Short authored captions fit as-is.
  const preview = figureTranscript(caption).trim();
  const extended = !secondLine && (typeof caption !== "string" || preview.length > 48);
  if (process.env.NODE_ENV === "development") {
    const opening = (value: string) => value.replace(/\s+/g, " ").trim().slice(0, 40);
    const lead = opening(figureTranscript(textVersion));
    if (lead.length === 40 && lead === opening([preview, secondLine].join(" "))) {
      throw new Error(`Figure ${id ?? n} repeats its caption in the text version.`);
    }
  }
  return (
    <figure data-required-terms={process.env.NODE_ENV === "development" ? JSON.stringify(requiredTerms) : undefined} id={id} className={`figure-plate ${className}`} data-ink-pair={pair} aria-describedby={captionId}>
      <div className="figure-plate-frame">
        <div className="instrument-header figure-plate-header">
          <Inline><span>{label}</span>
          {model && <span className="figure-plate-model">Model</span>}
          {reference && <span>{reference}</span>}</Inline>
        </div>
        <div className="figure-plate-inset">{children}</div>
      </div>
      <figcaption className="figure-plate-caption">
        <div className="figure-caption-line" data-lines={secondLine ? 2 : undefined}>
          <div className="figure-index"><p className="figure-mark">Fig. {n}</p>
            {relay && <span>Solid = cited. Dashed = unresolved.</span>}
          </div>
          <p id={captionId} className="figure-caption-serif">{preview || caption}{secondLine && <> <span>{secondLine}</span></>}</p>
        </div>
        {legend && (
          <div className="figure-plate-keys">
            <PlateLegend items={legend} pair={pair} />
          </div>
        )}
        {creditSubject && (
          <p className="figure-credit">
            <span className="figure-credit-label">{creditSubject} · Source</span>{" "}{credit}
          </p>
        )}
        <details className="figure-text">
          <summary>Full text version</summary>
          <div className="figure-text-body">
            {textVersion}
          </div>
          {extended && <p className="figure-caption-full">{caption}</p>}
          {scale && <p className="scale-bar numeral">{scale.label} {scale.basis}</p>}
          {!creditSubject && <p className="figure-credit"><span className="figure-credit-label">Source</span> {credit}</p>}
        </details>
      </figcaption>
    </figure>
  );
}

function PlateLegend({ items, pair }: { items: readonly LegendItem[]; pair: InkPair }) {
  return (
    <ul className="figure-legend" aria-label={`Legend, ${INK_PAIRS[pair].label.toLowerCase()} inks`}>
      {items.map((item) => (
        <li key={item.label}>
          <svg width="24" height="16" viewBox="-18 -12 36 24" aria-hidden="true">
            {item.role === "receptor" || item.role === "effector" || item.role === "messenger" ? (
              <RelayShape kind={item.role} pair={pair} />
            ) : item.role === "terminus" ? (
              <circle r="7" fill={ink("ligand", pair)} stroke={ink("receptor", pair)} strokeWidth="4" />
            ) : (
              <path d="M-15 0H15" stroke={ink(item.role === "trace" ? "receptor" : "ligand", pair)}
                strokeWidth={item.role === "ligand" ? 6 : 3} strokeLinecap="round" />
            )}
          </svg>
          {item.label}
        </li>
      ))}
    </ul>
  );
}
