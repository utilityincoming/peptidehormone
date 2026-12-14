"use client";

import { useEffect, useState } from "react";
import { controlStates } from "@/lib/interaction-states";
import { usePathname } from "next/navigation";

const key = "ph:last-citation";
const selector = "main a[href]";

export function PassageReturn({ disabled = false }: { disabled?: boolean }) {
  const path = usePathname();
  const [target, setTarget] = useState<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const links = () => Array.from(document.querySelectorAll<HTMLAnchorElement>(selector));
    // A same-tab citation may unload the document. Recover only on history
    // traversal, and verify the exact occurrence in case the article changed.
    try {
      const saved = sessionStorage.getItem(key);
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (saved && nav?.type === "back_forward") {
        const { page, index, href } = JSON.parse(saved);
        const link = links()[index];
        if (page === path && link?.href === href) setTarget(link);
      }
    } catch { /* Storage is optional. */ }

    function remember(event: MouseEvent) {
      if (event.defaultPrevented || event.button > 1 || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>(selector) : null;
      if (!link || !/^https?:$/.test(link.protocol) || link.origin === location.origin) return;
      setTarget(link);
      if (link.target === "_blank" || event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1) return;
      try {
        sessionStorage.setItem(key, JSON.stringify({ page: path, index: links().indexOf(link), href: link.href }));
      } catch { /* The in-memory link still works on cached pages. */ }
    }

    document.addEventListener("click", remember);
    document.addEventListener("auxclick", remember);
    return () => {
      document.removeEventListener("click", remember);
      document.removeEventListener("auxclick", remember);
    };
  }, [path]);

  if (!target || !target.isConnected || !target.closest("main")) return <span hidden data-passage-empty />;

  function returnToLink() {
    if (target?.isConnected) {
      for (const details of document.querySelectorAll("details:not([open])")) {
        if (details.contains(target)) details.setAttribute("open", "");
      }
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center", behavior: "instant" });
    }
    setTarget(null);
    try { sessionStorage.removeItem(key); } catch { /* Storage is optional. */ }
  }

  return (
    <div className="flex justify-center px-4 py-6 print:hidden">
      <button data-passage-return disabled={disabled} type="button" onClick={returnToLink}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-5 text-sm font-medium text-ink enabled:hover:bg-panel focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50">
        <span aria-hidden="true" className="text-lg">↶</span> Back to passage
      </button>
    </div>
  );
}

PassageReturn.states = controlStates("[data-passage-return]", "[data-passage-empty]");
