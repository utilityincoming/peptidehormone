"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import type { AtlasId } from "@/lib/atlas";
import { controlStates } from "@/lib/interaction-states";

export function AtlasEngagement({ receptor, className, children }: {
  receptor: AtlasId;
  className: string;
  children: ReactNode;
}) {
  const main = useRef<HTMLElement>(null);
  const viewed = useRef<AtlasId | null>(null);
  useEffect(() => {
    const root = main.current;
    function assay({ target }: Event) {
      if (target instanceof HTMLDetailsElement && target.open && target.hasAttribute("data-binding-assay")) {
        track("binding_assay_expanded", { receptor });
      }
    }
    // SiteAnalytics hydrates separately. Wait for its queue on cold loads,
    // stopping after five seconds if analytics is unavailable.
    let retry: number | undefined;
    let attempts = 0;
    function opened() {
      window.clearTimeout(retry);
      if (document.hidden || viewed.current === receptor) return;
      if (!window.va) {
        if (attempts++ < 50) retry = window.setTimeout(opened, 100);
        return;
      }
      viewed.current = receptor;
      track("receptor_atlas_opened", { receptor });
    }
    opened();
    // Native details toggle events do not bubble.
    root?.addEventListener("toggle", assay, true);
    document.addEventListener("visibilitychange", opened);
    return () => {
      window.clearTimeout(retry);
      root?.removeEventListener("toggle", assay, true);
      document.removeEventListener("visibilitychange", opened);
    };
  }, [receptor]);

  function activation(event: MouseEvent<HTMLElement>) {
    if (event.type === "auxclick" && event.button !== 1) return;
    const link = event.target instanceof Element && event.target.closest("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    if (link.hasAttribute("data-atlas-compare")) {
      track("receptor_comparison_opened", { receptor });
    } else if (link.protocol === "https:" && link.origin !== location.origin) {
      track("receptor_source_opened", { receptor });
    }
  }

  return (
    <main id="main" tabIndex={-1} className={className}
      ref={main} onClick={activation} onAuxClick={activation}>
      {children}
    </main>
  );
}

AtlasEngagement.states = controlStates("#main :is(a[href], summary)", "#main:empty");
