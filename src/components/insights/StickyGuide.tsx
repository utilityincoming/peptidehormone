"use client";

import { useEffect, useState, type ReactNode } from "react";
import { controlStates } from "@/lib/interaction-states";

export function StickyGuide({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const containerCheck = document.getElementById("container-check");
    const footer = document.querySelector(".site-colophon");
    if (!containerCheck || !footer) return;

    const mobile = window.matchMedia("(width < 768px)");
    const update = () => {
      setVisible(mobile.matches && containerCheck.getBoundingClientRect().bottom <= 0
        && footer.getBoundingClientRect().top >= window.innerHeight);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [dismissed]);

  return (
    <div data-sticky-guide hidden={!visible || dismissed}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/25 bg-surface px-4 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] min-[768px]:hidden print:hidden">
      <div className="flex items-center justify-between gap-2">
        {children}
        <button type="button" disabled={dismissed} aria-label="Dismiss guide" onClick={() => setDismissed(true)}
          className="size-11 shrink-0 cursor-pointer text-2xl text-muted">×</button>
      </div>
    </div>
  );
}

StickyGuide.states = controlStates("[data-sticky-guide] button", "[data-sticky-guide][hidden]");
