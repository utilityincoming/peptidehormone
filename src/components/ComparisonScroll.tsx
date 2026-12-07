"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

export function ComparisonScroll({ label, className, children }: {
  label: string;
  className: string;
  children: ReactNode;
}) {
  const [position, setPosition] = useState("");
  const hint = useId();
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) return;
    const region = event.currentTarget;
    const max = region.scrollWidth - region.clientWidth;
    if (!max) return;
    const step = Math.max(80, region.clientWidth / 2);
    const offsets: Record<string, number> = {
      Home: 0, End: max, ArrowLeft: region.scrollLeft - step, ArrowRight: region.scrollLeft + step,
    };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    region.scrollLeft = Math.max(0, Math.min(max, offsets[event.key]));
    setPosition(`Horizontal position ${Math.round(100 * region.scrollLeft / max)} percent`);
  }
  return <>
    <span className="sr-only" id={hint}>Use Left and Right to scroll across columns, or Home and End to reach either edge.</span>
    <div role="region" tabIndex={0} aria-label={label} aria-describedby={hint} className={className} onKeyDown={navigate}>
      {children}
    </div>
    <span className="sr-only" role="status">{position}</span>
  </>;
}
