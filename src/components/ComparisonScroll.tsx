"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";

const hint = "comparison-scroll-hint";

export function ComparisonInstructions() {
  return <span className="sr-only" id={hint}>Use Left and Right to scroll across columns, or Home and End to reach either edge.</span>;
}

export function ComparisonScroll({ id, label, className, children, disabled = false }: {
  id?: string; label: string; disabled?: boolean;
  className: string;
  children: ReactNode;
}) {
  const [position, setPosition] = useState("");
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled || event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) return;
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
  function revealControl(event: FocusEvent<HTMLDivElement>) {
    const region = event.currentTarget;
    const control = event.target;
    if (control === region || !control.matches(":focus-visible")) return;
    // Native focus scrolling treats the area behind the sticky header as visible.
    const header = document.querySelector("header");
    const top = (header?.getBoundingClientRect().bottom ?? 0) + 4;
    const offset = control.getBoundingClientRect().top - top;
    if (offset < 0) window.scrollBy({ top: offset, behavior: "instant" });
    const rowLabel = control.closest("tr")?.firstElementChild;
    if (!rowLabel || getComputedStyle(rowLabel).position !== "sticky" || rowLabel.contains(control)) return;
    const left = rowLabel.getBoundingClientRect().right + 4;
    const right = region.getBoundingClientRect().right - 4;
    const bounds = control.getBoundingClientRect();
    if (bounds.left < left) region.scrollLeft += bounds.left - left;
    else if (bounds.right > right) region.scrollLeft += bounds.right - right;
  }

  if (children == null) return <p data-scroll-empty>Choose comparison records to see the table.</p>;
  return <>
    <div id={id} data-comparison-scroll role="region" data-disabled={disabled || undefined} tabIndex={disabled ? -1 : 0} aria-label={label} aria-describedby={hint} className={className} onKeyDown={navigate} onFocus={revealControl}>
      {children}
    </div>
    <span className="sr-only" role="status">{position}</span>
  </>;
}

ComparisonScroll.states = { ...controlStates("[data-comparison-scroll]", "[data-scroll-empty]"), disabled: "[data-comparison-scroll][data-disabled=true]" };
