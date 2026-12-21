"use client";

import { validateFigures } from "@/lib/figure-registry";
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
    function validate() {
      document.querySelectorAll("figure").forEach(check);
      document.querySelectorAll("main:not([hidden])").forEach(main => {
        validateFigures(Array.from(main.querySelectorAll<HTMLElement>("figure.figure-plate"), plate => ({
          mark: plate.querySelector(".figure-mark")?.textContent ?? "",
          text: plate.querySelector(".figure-text-body")?.textContent ?? "",
          terms: [
            ...JSON.parse(plate.dataset.requiredTerms ?? "[]"),
            ...Array.from(plate.querySelectorAll(".figure-plate-inset :is(h3, th[scope=rowgroup], [data-axis], [data-panel])"),
              el => el.getAttribute("aria-label") ?? el.textContent?.trim() ?? ""),
          ],
        })));
      });
    }
    validate();
    const observer = new MutationObserver(validate);
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return null;
}
