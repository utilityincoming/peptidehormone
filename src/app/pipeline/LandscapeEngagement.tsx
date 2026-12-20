"use client";

import { controlStates } from "@/lib/interaction-states";
import { track } from "@vercel/analytics";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

const edition = "2026-q4";

export function citationCopied(format: string) {
  if (format === "Plain text" || format === "APA" || format === "Vancouver") {
    track("landscape_citation_copied", { edition, format });
  }
}

function reportClick(event: MouseEvent<HTMLElement>) {
  if (event.type === "auxclick" && event.button !== 1) return;
  const link = event.target instanceof Element && event.target.closest("a");
  if (!link) return;

  if (link.hasAttribute("download")) {
    const format = link.pathname.split(".").pop();
    if (format && ["csv", "svg", "png", "ris", "bib"].includes(format)) {
      track("landscape_download_clicked", { edition, format });
    }
  } else if (link.hostname === "clinicaltrials.gov") {
    track("landscape_source_opened", { edition, source: "ClinicalTrials.gov" });
  } else if (link.hostname === "www.fda.gov" || link.hostname === "www.accessdata.fda.gov") {
    track("landscape_source_opened", { edition, source: "FDA" });
  }
}

export function LandscapeEngagement({ children, className }: { children: ReactNode; className: string }) {
  const report = useRef<HTMLElement>(null);
  const viewed = useRef(false);

  useEffect(() => {
    const section = report.current;
    if (!section || viewed.current || !window.IntersectionObserver) return;
    // The report is taller than most screens. Observe any visible portion,
    // including arrivals directly at the citation anchor.
    const observer = new IntersectionObserver(entries => {
      if (viewed.current || document.hidden || !entries.some(entry => entry.isIntersecting)) return;
      viewed.current = true;
      observer.disconnect();
      track("landscape_viewed", { edition });
    });
    function observe() {
      observer.disconnect();
      if (section && !document.hidden && !viewed.current) observer.observe(section);
    }
    observe();
    document.addEventListener("visibilitychange", observe);
    return () => {
      document.removeEventListener("visibilitychange", observe);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="q4-2026" aria-labelledby="landscape-title" className={className}
      ref={report} onClick={reportClick} onAuxClick={reportClick}>
      {children}
    </section>
  );
}

// The report delegates events to its descendant controls.
LandscapeEngagement.states = controlStates(
  "#q4-2026 :is(a[href], select, button, summary)",
  "#q4-2026:empty",
);
