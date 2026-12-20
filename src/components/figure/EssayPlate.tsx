import { Children, isValidElement, type ReactNode } from "react";
import { inkPairForFamily } from "@/lib/figure-palette";
import { FigurePlate } from "./FigurePlate";

/* ── Essay plate ──────────────────────────────────────────────────────────────
   Essay diagrams are editorial schematics, drawn for the essay from the studies
   it links inline. They go in the same plate as every other figure: numbered
   mark, serif caption, source credit and text version. The text version is
   the diagram's own aria-label, the full description it already carries, so
   the words a screen reader hears and the words a reader can expand are the
   same words. A diagram without one fails the build. */

function findDescription(node: ReactNode): string | undefined {
  let found: string | undefined;
  Children.forEach(node, (child) => {
    if (found || !isValidElement<{ "aria-label"?: unknown; children?: ReactNode }>(child)) return;
    const label = child.props["aria-label"];
    found = typeof label === "string" && label.length > 40 ? label : findDescription(child.props.children);
  });
  return found;
}

export function EssayPlate({ n, family, caption, children, textVersion }: {
  n: string;
  /** The essay's family slug; picks the plate's ink pair. */
  family: string;
  caption: ReactNode;
  children: ReactNode;
  /** Defaults to the diagram's aria-label. */
  textVersion?: ReactNode;
}) {
  const description = textVersion ?? findDescription(children);
  if (!description) throw new Error(`Essay figure ${n} has no text version: give its diagram an aria-label or pass textVersion.`);
  return (
    <FigurePlate
      n={n}
      className="my-2 essay-plate"
      label="Editorial diagram"
      reference="Schematic"
      pair={inkPairForFamily(family)}
      caption={caption}
      credit={<>Drawn for this essay from the studies it links in the text. A schematic, not deposited data.</>}
      textVersion={typeof description === "string" ? <p>{description}</p> : description}
    >
      {children}
    </FigurePlate>
  );
}
