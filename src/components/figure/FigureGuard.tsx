"use client";

import { useEffect } from "react";

/** Development-only guard for server HTML, streamed content and client navigation. */
export function FigureGuard() {
  useEffect(() => {
    const warned = new WeakSet<Element>();
    function check(node: Element) {
      if (!node.matches("figure:not(.figure-plate)") || warned.has(node)) return;
      warned.add(node);
      console.warn("Render figures through FigurePlate.", node);
    }
    document.querySelectorAll("figure").forEach(check);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        record.addedNodes.forEach(node => {
          if (!(node instanceof Element)) return;
          check(node);
          node.querySelectorAll("figure").forEach(check);
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return null;
}
