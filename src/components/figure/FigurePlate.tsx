import { Inline } from "../Inline";
import type { ReactNode } from "react";
import { INK_PAIRS, ink, type InkPair } from "@/lib/figure-palette";

/* ── Figure plate ─────────────────────────────────────────────────────────────
   The only container a figure may render in. A hairline frame holds an inset
   surface; the caption block below carries a numbered mark, an italic serif
   caption, an optional scale bar and legend, a mono source credit, and a text
   version. Caption, credit and text version are required props, so a figure
   cannot ship without them.

   The plate sets --plate-ligand and --plate-receptor from its ink pair. Legend
   swatches only accept figure roles, never a free color, so no figure can
   print outside the six sanctioned pairs.

   Everything here is semantic HTML. With CSS disabled the plate still reads
   in order: header, figure, mark, caption, scale, legend, source, text
   version. SVG inks fall back to literal values via ink(). */

export type LegendItem = {
  label: string;
  /** ligand: amber stroke. receptor: the pair's receptor ink. schematic: dashed ink. */
  role: "ligand" | "receptor" | "schematic";
};

export type ScaleSpec = {
  /** Printed label, e.g. "10 Å". */
  label: string;
  /** Bar length in CSS px at the plate's rendered size, when it is fixed. */
  px?: number;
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
  credit,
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
  credit: ReactNode;
  textVersion: ReactNode;
  requiredTerms?: string[];
  legend?: LegendItem[];
  scale?: ScaleSpec;
  className?: string;
  children: ReactNode;
}) {
  const captionId = id ? `${id}-caption` : undefined;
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
        <p className="figure-mark">Fig. {n}</p>
        <p id={captionId} className="figure-caption-serif">{caption}</p>
        {(scale || legend) && (
          <div className="figure-plate-keys">
            {scale && <PlateScale {...scale} />}
            {legend && <PlateLegend items={legend} pair={pair} />}
          </div>
        )}
        <p className="figure-credit"><span className="figure-credit-label">Source</span> {credit}</p>
        <details className="figure-text">
          <summary>Text version</summary>
          <div className="figure-text-body">{textVersion}</div>
        </details>
      </figcaption>
    </figure>
  );
}

function PlateScale({ label, px = 32, basis }: ScaleSpec) {
  const w = Math.max(16, Math.round(px));
  return (
    <p className="scale-bar numeral">
      <svg width={w + 2} height="9" viewBox={`0 0 ${w + 2} 9`} aria-hidden="true">
        <path d={`M1 7H${w + 1}M1 1.5V8.5M${w + 1} 1.5V8.5`} fill="none" stroke="currentColor" strokeWidth="1.25" />
      </svg>{" "}
      {label}
      {" "}{basis && <span className="scale-basis">{basis}</span>}
    </p>
  );
}

function PlateLegend({ items, pair }: { items: LegendItem[]; pair: InkPair }) {
  return (
    <ul className="figure-legend" aria-label={`Legend, ${INK_PAIRS[pair].label.toLowerCase()} inks`}>
      {items.map((item) => (
        <li key={item.label}>
          <svg width="22" height="10" viewBox="0 0 22 10" aria-hidden="true">
            <path
              d="M1 5H21"
              stroke={item.role === "schematic" ? ink("ink", pair) : ink(item.role, pair)}
              strokeWidth={item.role === "ligand" ? 4 : 2.5}
              strokeLinecap="round"
              strokeDasharray={item.role === "schematic" ? "3 3" : undefined}
            />
          </svg>
          {item.label}
        </li>
      ))}
    </ul>
  );
}
