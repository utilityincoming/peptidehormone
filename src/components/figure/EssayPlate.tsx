import type { ReactNode } from "react";
import { findDescription } from "./describe";
import { inkPairForFamily } from "@/lib/figure-palette";
import { FigurePlate } from "./FigurePlate";

/* ── Essay plate ──────────────────────────────────────────────────────────────
   Essay diagrams are editorial schematics, drawn for the essay from the studies
   it links inline. They go in the same plate as every other figure: numbered
   mark, serif caption, source credit and text version. The text version is
   the diagram's own aria-label, the full description it already carries, so
   the words a screen reader hears and the words a reader can expand are the
   same words. A diagram without one fails the build. */

export function EssayPlate({ n, id, family, caption, children, textVersion, setInText = false }: {
  n: string;
  id?: string;
  /** The essay's family slug; picks the plate's ink pair. */
  family: string;
  caption: ReactNode;
  children: ReactNode;
  /** Defaults to the diagram's aria-label. */
  textVersion?: ReactNode;
  /** A table or text layout is its own text version: say so instead of describing it. */
  setInText?: boolean;
}) {
  const description = textVersion ?? (setInText
    ? "This figure is set as text, not drawn: its contents above read in order with styles turned off, and a screen reader reads them as they stand."
    : findDescription(children));
  if (!description) throw new Error(`Essay figure ${n} has no text version: give its diagram an aria-label or pass textVersion.`);
  return (
    <FigurePlate
      n={n}
      id={id}
      className="my-2 essay-plate"
      reference="Schematic"
      pair={inkPairForFamily(family)}
      caption={caption}
      label={setInText ? "Editorial table" : "Editorial diagram"}
      credit={setInText
        ? <>Compiled for this essay from the studies it links in the text.</>
        : <>Drawn for this essay from the studies it links in the text. A schematic, not deposited data.</>}
      textVersion={typeof description === "string" ? <p>{description}</p> : description}
    >
      {children}
    </FigurePlate>
  );
}
