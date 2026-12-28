import { track } from "@vercel/analytics";
import { useEffect, useRef, type MouseEvent } from "react";

type Action = "selection" | "differences" | "section" | "guide" | "profile" | "model"
  | "atlas" | "citation" | "copy_link" | "copy_data";

export function useComparisonEngagement(entry: "default" | "preselected") {
  const opened = useRef(false);
  const actions = useRef(new Set<Action>());

  useEffect(() => {
    // Analytics hydrates separately. Hold just the action categories until
    // the SDK queue exists, including interactions on a cold page load.
    let retry: number | undefined;
    let attempts = 0;
    function open() {
      window.clearTimeout(retry);
      if (document.hidden || opened.current) return;
      if (!window.va) {
        if (attempts++ < 50) retry = window.setTimeout(open, 100);
        return;
      }
      opened.current = true;
      track("comparison_tool_opened", { entry });
      Array.from(actions.current).forEach((action, i) =>
        track("comparison_action", { entry, action, first: i === 0 }));
    }
    open();
    document.addEventListener("visibilitychange", open);
    return () => {
      window.clearTimeout(retry);
      document.removeEventListener("visibilitychange", open);
    };
  }, [entry]);

  function record(action: Action) {
    if (document.hidden || actions.current.has(action)) return;
    actions.current.add(action);
    if (opened.current) track("comparison_action", { entry, action, first: actions.current.size === 1 });
  }

  // Classify links inside the tool only. Never send the destination or selection.
  function link(event: MouseEvent<HTMLElement>) {
    if (event.type === "auxclick" && event.button !== 1) return;
    const a = event.target instanceof Element && event.target.closest("a[href]");
    if (!(a instanceof HTMLAnchorElement)) return;
    if (a.origin !== location.origin) {
      if (a.protocol === "https:") record("citation");
    } else if (a.getAttribute("href")?.startsWith("#")) record("section");
    else if (a.pathname.startsWith("/compare/")) record("guide");
    else if (a.pathname.startsWith("/hormones/")) record("profile");
    else if (a.pathname.startsWith("/receptors/")) record("atlas");
    else if (a.pathname === "/tools" && a.hash === "#half-life") record("model");
  }

  return { record, link };
}
