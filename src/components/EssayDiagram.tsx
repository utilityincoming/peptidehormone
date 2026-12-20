import { InstrumentHeader } from "./InstrumentHeader";
import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & {
  viewBox: string; smallestLabel?: number; subject?: string;
  /** Inside a figure plate, the plate carries the header. */
  plated?: boolean;
};

/** Keep the authored coordinate system and its smallest label readable at any column width. */
export function EssayDiagram({ viewBox, subject, smallestLabel = 10, plated = false, style, ...props }: Props) {
  const drawingWidth = Number(viewBox.split(/\s+/)[2]);
  const minWidth = Math.ceil(drawingWidth * 10 / smallestLabel);

  return (
    <>
      {!plated && <InstrumentHeader label="Figure" reference={subject ?? "Editorial diagram"} />}
      <div className="essay-diagram overflow-x-auto" tabIndex={0} role="region" aria-label={props["aria-label"]}>
        <span className="essay-scroll-hint" aria-hidden="true">Scroll across to read the full diagram.</span>
        <svg {...props} viewBox={viewBox} style={{ ...style, minWidth }} />
      </div>
    </>
  );
}
